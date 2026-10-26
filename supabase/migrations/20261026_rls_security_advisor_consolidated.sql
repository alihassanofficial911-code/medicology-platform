-- ==============================================================================
-- MIGRATION: 20261026_rls_security_advisor_consolidated.sql
-- الشاملة والموحدة: العزل المعماري التام للأعمدة الحساسة ومعالجة تحذيرات Security Advisor
-- 1. نقل إجابات وتفسيرات الأسئلة إلى جدول مستقل: public.question_answers
-- 2. نقل معرّفات الفيديو المشفرة إلى جدول مستقل: public.video_sources
-- 3. عزل أسرار TOTP في جدول: public.admin_totp_secrets (مغلق بدون أي سياسات للأدوار العامة)
-- 4. إزالة reference و university و year من عرض student_questions لحين اكتمال المراجعة والتوثيق
-- 5. إنشاء مخطط private لدوال السياسات مع SET search_path = '' وسحبها من PostgREST Data API
-- 6. تشديد دالة get_video_play_info مع SET search_path = '' وضبط الصلاحيات
-- 7. ضبط الامتيازات الافتراضية ALTER DEFAULT PRIVILEGES في public و private
-- قابلة لإعادة التشغيل الآمن (Repeatable Migration)
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. إنشاء المخطط الخاص (PRIVATE SCHEMA) ونقل دوال السياسات لحجبها عن API
-- ------------------------------------------------------------------------------
CREATE SCHEMA IF NOT EXISTS private;

-- منح إذن استخدام المخطط لأدوار قاعدة البيانات الضرورية لتقييم سياسات RLS
GRANT USAGE ON SCHEMA private TO anon, authenticated, service_role;

-- نقل الدوال للمخطط الخاص إن كانت موجودة في public
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace WHERE n.nspname = 'public' AND p.proname = 'is_admin') THEN
        ALTER FUNCTION public.is_admin() SET SCHEMA private;
    END IF;
    IF EXISTS (SELECT 1 FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace WHERE n.nspname = 'public' AND p.proname = 'current_user_year') THEN
        ALTER FUNCTION public.current_user_year() SET SCHEMA private;
    END IF;
    IF EXISTS (SELECT 1 FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace WHERE n.nspname = 'public' AND p.proname = 'has_active_subject_subscription') THEN
        ALTER FUNCTION public.has_active_subject_subscription(TEXT) SET SCHEMA private;
    END IF;
END $$;

-- 1.1 private.is_admin: فحص رتبة المدير اعتماداً على auth.uid() فقط مع مسار بحث ثابت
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

-- 1.2 private.current_user_year: استرجاع السنة الدراسية للمستخدم بأمان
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

-- 1.3 private.has_active_subject_subscription: التحقق من اشتراك المستخدم بمادة دون قبول معرفات من العميل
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

-- حظر استدعاء دوال المخطط الخاص من دور PUBLIC ومنحها صراحة لأدوار السياسات
REVOKE EXECUTE ON FUNCTION private.is_admin() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.current_user_year() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.has_active_subject_subscription(TEXT) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION private.is_admin() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.current_user_year() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.has_active_subject_subscription(TEXT) TO anon, authenticated, service_role;


-- ------------------------------------------------------------------------------
-- 2. جدول منفصل لإجابات الأسئلة (PUBLIC.QUESTION_ANSWERS)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.question_answers (
    question_id TEXT PRIMARY KEY REFERENCES public.questions(id) ON DELETE CASCADE,
    correct_answer INTEGER NOT NULL,
    explanation TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- نقل البيانات القائمة إن كانت الأعمدة موجودة في questions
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

-- سحب كافة الصلاحيات عن الأدوار العامة
REVOKE ALL ON public.question_answers FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.question_answers TO postgres, service_role;

DROP POLICY IF EXISTS "question_answers_admin_only" ON public.question_answers;
-- حظر قراءة أو تعديل الإجابات الصحيحة والتفسير على الطلاب وحصرها بالأدمن والسيرفر
CREATE POLICY "question_answers_admin_only" ON public.question_answers
    FOR ALL USING (private.is_admin())
    WITH CHECK (private.is_admin());


-- ------------------------------------------------------------------------------
-- 3. جدول منفصل لمعرفات تشغيل الفيديو (PUBLIC.VIDEO_SOURCES)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.video_sources (
    video_id TEXT PRIMARY KEY REFERENCES public.videos(id) ON DELETE CASCADE,
    provider_video_id TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- نقل البيانات القائمة من videos إن كانت موجودة
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' AND table_name = 'videos' AND column_name = 'provider_video_id'
    ) THEN
        INSERT INTO public.video_sources (video_id, provider_video_id)
        SELECT id, provider_video_id FROM public.videos
        ON CONFLICT (video_id) DO UPDATE 
        SET provider_video_id = EXCLUDED.provider_video_id;

        ALTER TABLE public.videos DROP COLUMN IF EXISTS provider_video_id;
    END IF;

    -- تنظيف أي جدول قديم مؤقت إن وجد
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'video_stream_keys') THEN
        INSERT INTO public.video_sources (video_id, provider_video_id)
        SELECT video_id, provider_video_id FROM public.video_stream_keys
        ON CONFLICT (video_id) DO UPDATE SET provider_video_id = EXCLUDED.provider_video_id;

        DROP TABLE IF EXISTS public.video_stream_keys CASCADE;
    END IF;
END $$;

ALTER TABLE public.video_sources ENABLE ROW LEVEL SECURITY;

-- سحب كافة الصلاحيات عن الأدوار العامة
REVOKE ALL ON public.video_sources FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.video_sources TO postgres, service_role;

DROP POLICY IF EXISTS "video_sources_admin_only" ON public.video_sources;
-- حظر قراءة أو تعديل معرّفات الفيديو المحمية على الطلاب وحصرها بالأدمن والسيرفر
CREATE POLICY "video_sources_admin_only" ON public.video_sources
    FOR ALL USING (private.is_admin())
    WITH CHECK (private.is_admin());


-- ------------------------------------------------------------------------------
-- 4. جدول منفصل لأسرار TOTP (PUBLIC.ADMIN_TOTP_SECRETS) - مغلق تماماً بدون سياسات عامة
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_totp_secrets (
    user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    encrypted_secret TEXT NOT NULL,
    recovery_codes JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- نقل البيانات القائمة قبل حذف الأعمدة من profiles
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' AND table_name = 'profiles' AND column_name = 'totp_secret'
    ) THEN
        INSERT INTO public.admin_totp_secrets (user_id, encrypted_secret, recovery_codes)
        SELECT id, totp_secret, COALESCE(recovery_codes, '[]'::jsonb) 
        FROM public.profiles 
        WHERE totp_secret IS NOT NULL
        ON CONFLICT (user_id) DO UPDATE 
        SET encrypted_secret = EXCLUDED.encrypted_secret,
            recovery_codes = EXCLUDED.recovery_codes;

        ALTER TABLE public.profiles DROP COLUMN IF EXISTS totp_secret;
        ALTER TABLE public.profiles DROP COLUMN IF EXISTS recovery_codes;
    END IF;
END $$;

ALTER TABLE public.admin_totp_secrets ENABLE ROW LEVEL SECURITY;

-- حذف أي سياسات سابقة: الجدول لا يمتلك أي سياسة للأدوار العامة أو الأدمن؛ لا يصله إلا السيرفر بمفتاحه السري
DROP POLICY IF EXISTS "admin_totp_secrets_admin_only" ON public.admin_totp_secrets;

-- سحب الصلاحيات بالكامل من الأدوار العامة
REVOKE ALL ON public.admin_totp_secrets FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.admin_totp_secrets TO postgres, service_role;


-- ------------------------------------------------------------------------------
-- 5. تحديث دالة استرجاع تشغيل الفيديو المصرح به فقط (PUBLIC.GET_VIDEO_PLAY_INFO)
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_video_play_info(p_video_id TEXT)
RETURNS JSONB AS $$
DECLARE
    v RECORD;
    s RECORD;
    is_auth BOOLEAN := FALSE;
BEGIN
    SELECT * INTO v FROM public.videos WHERE id = p_video_id AND is_published = TRUE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('error', 'Video not found', 'is_authorized', false);
    END IF;

    -- التحقق من صلاحية المشاهدة (معاينة مجانية أو اشتراك بالمادة أو رتبة مدير)
    IF v.is_free_preview = TRUE OR private.has_active_subject_subscription(v.subject_id) OR private.is_admin() THEN
        is_auth := TRUE;
    END IF;

    IF is_auth THEN
        SELECT provider_video_id INTO s FROM public.video_sources WHERE video_id = p_video_id;
        RETURN jsonb_build_object(
            'id', v.id,
            'provider', v.provider,
            'provider_video_id', s.provider_video_id,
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

REVOKE EXECUTE ON FUNCTION public.get_video_play_info(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_video_play_info(TEXT) TO anon, authenticated, service_role;


-- ------------------------------------------------------------------------------
-- 6. تحديث عرض أسئلة الطلاب (PUBLIC.STUDENT_QUESTIONS) - استبعاد الحقول غير المراجعة
-- ------------------------------------------------------------------------------
-- عرض آمن للأسئلة مخصص للطلاب يستبعد الإجابة الصحيحة والتفسير وحقول الجامعة والسنة غير الموثقة
DROP VIEW IF EXISTS public.student_questions;
CREATE VIEW public.student_questions WITH (security_invoker = true) AS
SELECT
    id,
    subject_id,
    chapter_id,
    type,
    text,
    options,
    difficulty,
    difficulty_source,
    review_status,
    image_url,
    is_active,
    created_at,
    updated_at
FROM public.questions
WHERE is_active = TRUE;

GRANT SELECT ON public.student_questions TO anon, authenticated, service_role;


-- ------------------------------------------------------------------------------
-- 7. تحديث دالة التريجر لحماية الملف الشخصي (PUBLIC.PROTECT_PROFILE_SENSITIVE_COLUMNS)
-- ------------------------------------------------------------------------------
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

REVOKE EXECUTE ON FUNCTION public.protect_profile_sensitive_columns() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.protect_profile_sensitive_columns() TO postgres, service_role;


-- ------------------------------------------------------------------------------
-- 8. تحديث سياسة قراءة الأسئلة النشطة بناء على إعداد question_visibility_mode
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
-- 9. الامتيازات الافتراضية المستقبلية (DEFAULT PRIVILEGES)
-- ------------------------------------------------------------------------------
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
ALTER DEFAULT PRIVILEGES IN SCHEMA private REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
