-- ==============================================================================
-- MIGRATION: 20261026_rls_hardening.sql
-- Description: Strict Column-Level Protection, TOTP Secret Isolation, 
-- Schema Audit RPC & Content Security Hardening
-- Repeatable Migration: Safe to run multiple times
-- ==============================================================================

-- 1. ISOLATE SENSITIVE TOTP CREDENTIALS INTO SERVER/ADMIN-ONLY TABLE
-- يمنع تسريب المفتاح السري وأكواد الاسترداد عبر PostgREST حتى لصاحب الحساب
CREATE TABLE IF NOT EXISTS public.admin_totp_secrets (
    user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    encrypted_secret TEXT NOT NULL,
    recovery_codes JSONB DEFAULT '[]'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.admin_totp_secrets ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_totp_secrets_admin_only" ON public.admin_totp_secrets;
-- سياسة تحصر قراءة وتعديل أسرار المصادقة الثنائية في الأدمن الموثق فقط
CREATE POLICY "admin_totp_secrets_admin_only" ON public.admin_totp_secrets
    FOR ALL USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- Remove totp_secret and recovery_codes from public.profiles if they exist
ALTER TABLE public.profiles DROP COLUMN IF EXISTS totp_secret;
ALTER TABLE public.profiles DROP COLUMN IF EXISTS recovery_codes;


-- 2. COLUMN PRIVILEGES: REVOKE DIRECT SENSITIVE COLUMN READS FOR STUDENTS
-- منع استرجاع الإجابة الصحيحة والتفسير ومعرف الفيديو عند الاستعلام المباشر بـ select=*
REVOKE SELECT (correct_answer, explanation) ON public.questions FROM anon, authenticated;
REVOKE SELECT (provider_video_id) ON public.videos FROM anon, authenticated;


-- 3. SECURE VIEW FOR STUDENT QUESTIONS WITH SECURITY INVOKER
-- عرض آمن للأسئلة مخصص للطلاب يستبعد الإجابة الصحيحة والتفسير ويعمل بصلاحيات المستعلم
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
    reference,
    university,
    year,
    image_url,
    is_active,
    created_at,
    updated_at
FROM public.questions
WHERE is_active = TRUE;

GRANT SELECT ON public.student_questions TO anon, authenticated;


-- 4. REFINED QUESTION POLICY RESPECTING REVIEW STATUS & SITE SETTINGS
-- سياسة تتيح قراءة الأسئلة النشطة بناء على إعداد ظهور الأسئلة المعتمدة أو قيد المراجعة
DROP POLICY IF EXISTS "questions_read_active" ON public.questions;
CREATE POLICY "questions_read_active" ON public.questions
    FOR SELECT USING (
        (is_active = TRUE AND (
            review_status = 'approved' OR
            EXISTS (
                SELECT 1 FROM public.site_settings 
                WHERE key = 'question_visibility_mode' 
                  AND value->>'mode' = 'show_all_with_badge'
            )
        )) OR public.is_admin()
    );


-- 5. RPC FUNCTION FOR AUTHORIZED VIDEO PLAYBACK ACCESS
-- دالة آمنة تعيد معرف الفيديو فقط للمشترك في المادة أو للفيديوهات التجريبية المجانية
CREATE OR REPLACE FUNCTION public.get_video_play_info(p_video_id TEXT)
RETURNS JSONB AS $$
DECLARE
    v RECORD;
    is_auth BOOLEAN := FALSE;
BEGIN
    SELECT * INTO v FROM public.videos WHERE id = p_video_id AND is_published = TRUE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('error', 'Video not found', 'is_authorized', false);
    END IF;

    IF v.is_free_preview = TRUE OR public.has_active_subject_subscription(v.subject_id) OR public.is_admin() THEN
        is_auth := TRUE;
    END IF;

    IF is_auth THEN
        RETURN jsonb_build_object(
            'id', v.id,
            'provider', v.provider,
            'provider_video_id', v.provider_video_id,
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
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

GRANT EXECUTE ON FUNCTION public.get_video_play_info(TEXT) TO anon, authenticated;


-- 6. RPC FUNCTION FOR INTERNAL DATABASE CATALOG AUDIT (pg_class, pg_policies, pg_trigger, pg_proc)
-- دالة إدارية موثقة تستعلم من فهارس النظام الداخلية للتحقق من سلامة سياسات الأمان
CREATE OR REPLACE FUNCTION public.get_schema_audit_info()
RETURNS JSONB AS $$
DECLARE
    result JSONB;
BEGIN
    -- Only allow admin or service role callers
    IF NOT (public.is_admin() OR auth.role() = 'service_role') THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Schema audit restricted to administrators.';
    END IF;

    SELECT jsonb_build_object(
        'tables', (
            SELECT jsonb_agg(
                jsonb_build_object(
                    'table_name', c.relname,
                    'rls_enabled', c.relrowsecurity,
                    'policies_count', (SELECT COUNT(*) FROM pg_policies p WHERE p.schemaname = 'public' AND p.tablename = c.relname)
                ) ORDER BY c.relname
            )
            FROM pg_class c
            JOIN pg_namespace n ON n.oid = c.relnamespace
            WHERE n.nspname = 'public' AND c.relkind = 'r'
        ),
        'policies', (
            SELECT jsonb_agg(
                jsonb_build_object(
                    'table_name', tablename,
                    'policy_name', policyname,
                    'permissive', permissive,
                    'roles', roles,
                    'cmd', cmd,
                    'qual', qual,
                    'with_check', with_check
                ) ORDER BY tablename, policyname
            )
            FROM pg_policies
            WHERE schemaname = 'public'
        ),
        'triggers', (
            SELECT jsonb_agg(
                jsonb_build_object(
                    'table_name', c.relname,
                    'trigger_name', t.tgname
                ) ORDER BY c.relname, t.tgname
            )
            FROM pg_trigger t
            JOIN pg_class c ON c.oid = t.tgrelid
            JOIN pg_namespace n ON n.oid = c.relnamespace
            WHERE n.nspname = 'public' AND NOT t.tgisinternal
        ),
        'procedures', (
            SELECT jsonb_agg(
                jsonb_build_object(
                    'function_name', p.proname,
                    'security_definer', p.prosecdef
                ) ORDER BY p.proname
            )
            FROM pg_proc p
            JOIN pg_namespace n ON n.oid = p.pronamespace
            WHERE n.nspname = 'public'
        )
    ) INTO result;

    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

GRANT EXECUTE ON FUNCTION public.get_schema_audit_info() TO authenticated, service_role;
