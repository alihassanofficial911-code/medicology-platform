-- ==============================================================================
-- MIGRATION: 20261026_isolate_sensitive_tables.sql
-- Description: Complete Architectural Isolation of Sensitive Attributes
-- 1. Moves (correct_answer, explanation) -> public.question_answers (Admin/Server Only)
-- 2. Moves (provider_video_id) -> public.video_stream_keys (Admin/Server Only)
-- 3. Moves (totp_secret, recovery_codes) -> public.admin_totp_secrets (Admin/Server Only)
-- 4. Creates 'private' schema for helper functions with SET search_path = ''
-- 5. Enables strict RLS on dedicated tables (0 access for student/anon roles)
-- Repeatable Migration: Safe to execute multiple times
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. PRIVATE SCHEMA & SEARCH PATH HARDENING
-- ------------------------------------------------------------------------------
CREATE SCHEMA IF NOT EXISTS private;
GRANT USAGE ON SCHEMA private TO anon, authenticated, service_role;

-- Move helper functions to private if currently in public
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM pg_proc p 
        JOIN pg_namespace n ON n.oid = p.pronamespace 
        WHERE n.nspname = 'public' AND p.proname = 'is_admin'
    ) THEN
        ALTER FUNCTION public.is_admin() SET SCHEMA private;
    END IF;

    IF EXISTS (
        SELECT 1 FROM pg_proc p 
        JOIN pg_namespace n ON n.oid = p.pronamespace 
        WHERE n.nspname = 'current_user_year'
    ) THEN
        ALTER FUNCTION public.current_user_year() SET SCHEMA private;
    END IF;

    IF EXISTS (
        SELECT 1 FROM pg_proc p 
        JOIN pg_namespace n ON n.oid = p.pronamespace 
        WHERE n.nspname = 'has_active_subject_subscription'
    ) THEN
        ALTER FUNCTION public.has_active_subject_subscription(TEXT) SET SCHEMA private;
    END IF;
END $$;

-- 1.1 private.is_admin
CREATE OR REPLACE FUNCTION private.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = '';

-- 1.2 private.current_user_year
CREATE OR REPLACE FUNCTION private.current_user_year()
RETURNS INTEGER AS $$
DECLARE
    yl INTEGER;
BEGIN
    SELECT year_level INTO yl FROM public.profiles WHERE id = auth.uid();
    RETURN COALESCE(yl, 1);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = '';

-- 1.3 private.has_active_subject_subscription
CREATE OR REPLACE FUNCTION private.has_active_subject_subscription(sub_id TEXT)
RETURNS BOOLEAN AS $$
DECLARE
    sub_year INTEGER;
    is_active BOOLEAN;
BEGIN
    IF private.is_admin() THEN
        RETURN TRUE;
    END IF;

    IF auth.uid() IS NULL THEN
        RETURN FALSE;
    END IF;

    SELECT year_level INTO sub_year FROM public.subjects WHERE id = sub_id;

    SELECT EXISTS (
        SELECT 1 FROM public.subscriptions
        WHERE user_id = auth.uid()
          AND status = 'active'
          AND end_date > pg_catalog.now()
          AND (
              (plan_type = 'single_subject' AND subject_id = sub_id) OR
              (plan_type = 'monthly_all') OR
              (plan_type = 'yearly_year' AND year_level = sub_year)
          )
    ) INTO is_active;

    RETURN is_active;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = '';

-- 1.4 public.protect_profile_sensitive_columns
CREATE OR REPLACE FUNCTION public.protect_profile_sensitive_columns()
RETURNS TRIGGER AS $$
BEGIN
    IF NOT private.is_admin() THEN
        IF NEW.role <> OLD.role THEN
            RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter account role.';
        END IF;
        IF NEW.is_suspended <> OLD.is_suspended OR NEW.suspended_at IS DISTINCT FROM OLD.suspended_at THEN
            RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter suspension state.';
        END IF;
        IF NEW.daily_answer_count < OLD.daily_answer_count AND NEW.daily_answer_date = OLD.daily_answer_date THEN
            RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot decrement daily quota counters.';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = '';


-- ------------------------------------------------------------------------------
-- 2. DEDICATED TABLE: QUESTION ANSWERS & EXPLANATIONS (SERVER/ADMIN ONLY)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.question_answers (
    question_id TEXT PRIMARY KEY REFERENCES public.questions(id) ON DELETE CASCADE,
    correct_answer INTEGER NOT NULL,
    explanation TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Migrate existing data if columns still exist on public.questions
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' AND table_name = 'questions' AND column_name = 'correct_answer'
    ) THEN
        INSERT INTO public.question_answers (question_id, correct_answer, explanation)
        SELECT id, correct_answer, explanation FROM public.questions
        ON CONFLICT (question_id) DO UPDATE 
        SET correct_answer = EXCLUDED.correct_answer,
            explanation = EXCLUDED.explanation;

        ALTER TABLE public.questions DROP COLUMN IF EXISTS correct_answer;
        ALTER TABLE public.questions DROP COLUMN IF EXISTS explanation;
    END IF;
END $$;

ALTER TABLE public.question_answers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "question_answers_admin_only" ON public.question_answers;
-- حظر قراءة أو تعديل الإجابات الصحيحة والتفسير على الطلاب وحصرها بالأدمن والسيرفر
CREATE POLICY "question_answers_admin_only" ON public.question_answers
    FOR ALL USING (private.is_admin())
    WITH CHECK (private.is_admin());


-- ------------------------------------------------------------------------------
-- 3. DEDICATED TABLE: VIDEO STREAM KEYS (SERVER/ADMIN ONLY)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.video_stream_keys (
    video_id TEXT PRIMARY KEY REFERENCES public.videos(id) ON DELETE CASCADE,
    provider_video_id TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Migrate existing data if provider_video_id column still exists on public.videos
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' AND table_name = 'videos' AND column_name = 'provider_video_id'
    ) THEN
        INSERT INTO public.video_stream_keys (video_id, provider_video_id)
        SELECT id, provider_video_id FROM public.videos
        ON CONFLICT (video_id) DO UPDATE 
        SET provider_video_id = EXCLUDED.provider_video_id;

        ALTER TABLE public.videos DROP COLUMN IF EXISTS provider_video_id;
    END IF;
END $$;

ALTER TABLE public.video_stream_keys ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "video_stream_keys_admin_only" ON public.video_stream_keys;
-- حظر قراءة أو تعديل معرّفات الفيديو المحمية على الطلاب وحصرها بالأدمن والسيرفر
CREATE POLICY "video_stream_keys_admin_only" ON public.video_stream_keys
    FOR ALL USING (private.is_admin())
    WITH CHECK (private.is_admin());


-- ------------------------------------------------------------------------------
-- 4. DEDICATED TABLE: ADMIN TOTP SECRETS (SERVER/ADMIN ONLY)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_totp_secrets (
    user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    encrypted_secret TEXT NOT NULL,
    recovery_codes JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.admin_totp_secrets ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_totp_secrets_admin_only" ON public.admin_totp_secrets;
-- حظر قراءة المفتاح السري الثنائي وأكواد الاسترداد وحصرها بالأدمن الموثق
CREATE POLICY "admin_totp_secrets_admin_only" ON public.admin_totp_secrets
    FOR ALL USING (private.is_admin())
    WITH CHECK (private.is_admin());

ALTER TABLE public.profiles DROP COLUMN IF EXISTS totp_secret;
ALTER TABLE public.profiles DROP COLUMN IF EXISTS recovery_codes;


-- ------------------------------------------------------------------------------
-- 5. RPC FUNCTION: GET AUTHORIZED VIDEO PLAYBACK (IN PRIVATE SCHEMA)
-- ------------------------------------------------------------------------------
-- دالة آمنة تعيد معرف الفيديو من الجدول المعزول فقط للمشترك في المادة أو المعاينة المجانية
CREATE OR REPLACE FUNCTION private.get_video_play_info(p_video_id TEXT)
RETURNS JSONB AS $$
DECLARE
    v RECORD;
    k RECORD;
    is_auth BOOLEAN := FALSE;
BEGIN
    SELECT * INTO v FROM public.videos WHERE id = p_video_id AND is_published = TRUE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('error', 'Video not found', 'is_authorized', false);
    END IF;

    IF v.is_free_preview = TRUE OR private.has_active_subject_subscription(v.subject_id) OR private.is_admin() THEN
        is_auth := TRUE;
    END IF;

    IF is_auth THEN
        SELECT provider_video_id INTO k FROM public.video_stream_keys WHERE video_id = p_video_id;
        RETURN jsonb_build_object(
            'id', v.id,
            'provider', v.provider,
            'provider_video_id', k.provider_video_id,
            'title_ar', v.title_ar,
            'is_authorized', true
        );
    ELSE
        RETURN jsonb_build_object(
            'id', v.id,
            'provider', v.provider,
            'provider_video_id', NULL,
            'title_ar', v.title_ar,
            'is_authorized', false,
            'message', 'Subscription required to view this lecture'
        );
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = '';


-- ------------------------------------------------------------------------------
-- 6. RPC FUNCTION: SERVER-SIDE ANSWER VALIDATION
-- ------------------------------------------------------------------------------
-- دالة آمنة لمطابقة إجابة الطالب واستخراج التفسير من الجدول السري بعد الحل فقط
CREATE OR REPLACE FUNCTION private.check_question_answer(
    p_question_id TEXT,
    p_selected_answer INTEGER
)
RETURNS JSONB AS $$
DECLARE
    ans RECORD;
    is_correct BOOLEAN;
BEGIN
    SELECT * INTO ans FROM public.question_answers WHERE question_id = p_question_id;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('error', 'Question answer not found');
    END IF;

    is_correct := (ans.correct_answer = p_selected_answer);

    RETURN jsonb_build_object(
        'question_id', p_question_id,
        'selected_answer', p_selected_answer,
        'correct_answer', ans.correct_answer,
        'is_correct', is_correct,
        'explanation', ans.explanation
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = '';


-- ------------------------------------------------------------------------------
-- 7. REFINED QUESTIONS POLICY (ACADEMIC CLAIMS / VISIBILITY MODE)
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "questions_read_active" ON public.questions;
-- سياسة تتيح قراءة الأسئلة النشطة بناء على إعداد ظهور الأسئلة المعتمدة أو قيد المراجعة
CREATE POLICY "questions_read_active" ON public.questions
    FOR SELECT USING (
        (is_active = TRUE AND (
            review_status = 'approved' OR
            EXISTS (
                SELECT 1 FROM public.site_settings 
                WHERE key = 'question_visibility_mode' 
                  AND value->>'mode' = 'show_all_with_badge'
            )
        )) OR private.is_admin()
    );


-- ------------------------------------------------------------------------------
-- 8. PERMISSIONS & LEAST PRIVILEGE ENFORCEMENT
-- ------------------------------------------------------------------------------
REVOKE EXECUTE ON FUNCTION private.is_admin() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.current_user_year() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.has_active_subject_subscription(TEXT) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.get_video_play_info(TEXT) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.check_question_answer(TEXT, INTEGER) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION private.is_admin() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.current_user_year() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.has_active_subject_subscription(TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.get_video_play_info(TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.check_question_answer(TEXT, INTEGER) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.protect_profile_sensitive_columns() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.protect_profile_sensitive_columns() TO postgres, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
ALTER DEFAULT PRIVILEGES IN SCHEMA private REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
