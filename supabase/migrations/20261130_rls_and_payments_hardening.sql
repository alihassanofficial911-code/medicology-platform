-- ==============================================================================
-- MIGRATION: 20261130_rls_and_payments_hardening.sql
-- Consolidated Security Hardening for Medicology:
-- 1. Move SECURITY DEFINER policy helpers from public -> private schema
-- 2. Harden protect_profile_sensitive_columns() trigger (subscription_tier, status, streaks, etc.)
-- 3. Restrict public.redemptions for students to SELECT only
-- 4. Restrict public.payments student INSERT to pending manual transfers only
-- 5. Harden RLS policies on quiz_sessions, certificates, user_stats, user_mistakes,
--    question_reports, modules, reports, and unmatched_payments
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. Move policy helper functions to private schema (hides from PostgREST Data API)
-- ------------------------------------------------------------------------------
CREATE SCHEMA IF NOT EXISTS private;
GRANT USAGE ON SCHEMA private TO anon, authenticated, service_role;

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

CREATE OR REPLACE FUNCTION private.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    IF auth.uid() IS NULL THEN
        RETURN FALSE;
    END IF;
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = '';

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

REVOKE EXECUTE ON FUNCTION private.is_admin() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.current_user_year() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.has_active_subject_subscription(TEXT) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION private.is_admin() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.current_user_year() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.has_active_subject_subscription(TEXT) TO anon, authenticated, service_role;

-- Convert get_video_play_info to SECURITY INVOKER so public schema has zero SECURITY DEFINER RPCs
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

    IF v.is_free_preview = TRUE OR private.has_active_subject_subscription(v.subject_id) OR private.is_admin() THEN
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
$$ LANGUAGE plpgsql SECURITY INVOKER STABLE
SET search_path = '';

REVOKE EXECUTE ON FUNCTION public.get_video_play_info(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_video_play_info(TEXT) TO anon, authenticated, service_role;

-- ------------------------------------------------------------------------------
-- 2. Harden protect_profile_sensitive_columns() trigger on public.profiles
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_profile_sensitive_columns()
RETURNS TRIGGER AS $$
BEGIN
    IF current_user IN ('postgres', 'supabase_admin', 'service_role')
       OR COALESCE(current_setting('request.jwt.claim.role', true), '') = 'service_role'
       OR private.is_admin() THEN
        RETURN NEW;
    END IF;

    IF NEW.role IS DISTINCT FROM OLD.role THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter account role.';
    END IF;
    IF NEW.is_suspended IS DISTINCT FROM OLD.is_suspended
       OR NEW.suspended_at IS DISTINCT FROM OLD.suspended_at
       OR NEW.suspension_reason IS DISTINCT FROM OLD.suspension_reason THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter suspension state.';
    END IF;
    IF NEW.subscription_tier IS DISTINCT FROM OLD.subscription_tier THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter subscription_tier.';
    END IF;
    IF NEW.status IS DISTINCT FROM OLD.status THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter account status.';
    END IF;
    IF NEW.streak_count IS DISTINCT FROM OLD.streak_count
       OR NEW.daily_streak IS DISTINCT FROM OLD.daily_streak THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter streak counters.';
    END IF;
    IF NEW.verification_status IS DISTINCT FROM OLD.verification_status THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter verification_status.';
    END IF;
    IF NEW.daily_answer_count < OLD.daily_answer_count
       AND NEW.daily_answer_date = OLD.daily_answer_date THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot decrement daily quota counters.';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = '';

REVOKE ALL ON FUNCTION public.protect_profile_sensitive_columns() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.protect_profile_sensitive_columns() TO postgres, service_role;

-- ------------------------------------------------------------------------------
-- 3. Harden public.redemptions (SELECT only for students, write for admins)
-- ------------------------------------------------------------------------------
ALTER TABLE public.redemptions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users view own redemptions" ON public.redemptions;
DROP POLICY IF EXISTS "redemptions_read_own" ON public.redemptions;
DROP POLICY IF EXISTS "redemptions_admin_insert" ON public.redemptions;
DROP POLICY IF EXISTS "redemptions_admin_update" ON public.redemptions;
DROP POLICY IF EXISTS "redemptions_admin_delete" ON public.redemptions;

CREATE POLICY "redemptions_read_own" ON public.redemptions
    FOR SELECT TO authenticated
    USING ((SELECT auth.uid()) = user_id OR (SELECT private.is_admin()));

CREATE POLICY "redemptions_admin_insert" ON public.redemptions
    FOR INSERT TO authenticated
    WITH CHECK ((SELECT private.is_admin()));

CREATE POLICY "redemptions_admin_update" ON public.redemptions
    FOR UPDATE TO authenticated
    USING ((SELECT private.is_admin()))
    WITH CHECK ((SELECT private.is_admin()));

CREATE POLICY "redemptions_admin_delete" ON public.redemptions
    FOR DELETE TO authenticated
    USING ((SELECT private.is_admin()));

-- ------------------------------------------------------------------------------
-- 4. Harden public.payments (students can only insert pending manual transfers)
-- ------------------------------------------------------------------------------
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can submit payment proofs" ON public.payments;
DROP POLICY IF EXISTS "payments_insert_own" ON public.payments;
DROP POLICY IF EXISTS "payments_admin_insert" ON public.payments;

CREATE POLICY "payments_insert_own" ON public.payments
    FOR INSERT TO authenticated
    WITH CHECK (
        (SELECT auth.uid()) = user_id
        AND status = 'pending'
        AND reviewed_at IS NULL
        AND paymob_transaction_id IS NULL
        AND paymob_order_id IS NULL
        AND method IN ('vodafone_cash', 'instapay', 'fawry')
    );

CREATE POLICY "payments_admin_insert" ON public.payments
    FOR INSERT TO authenticated
    WITH CHECK ((SELECT private.is_admin()));

-- ------------------------------------------------------------------------------
-- 5. Harden the 6 live tables + reports + unmatched_payments
-- ------------------------------------------------------------------------------

-- 5.1 public.quiz_sessions
ALTER TABLE public.quiz_sessions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "quiz_sessions_user_access" ON public.quiz_sessions;
DROP POLICY IF EXISTS "quiz_sessions_owner_access" ON public.quiz_sessions;

CREATE POLICY "quiz_sessions_owner_access" ON public.quiz_sessions
    FOR ALL TO authenticated
    USING ((SELECT auth.uid()) = user_id OR (SELECT private.is_admin()))
    WITH CHECK ((SELECT auth.uid()) = user_id OR (SELECT private.is_admin()));

-- 5.2 public.certificates
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "certificates_select_policy" ON public.certificates;
DROP POLICY IF EXISTS "certificates_select_own_or_admin" ON public.certificates;
DROP POLICY IF EXISTS "certificates_admin_insert" ON public.certificates;
DROP POLICY IF EXISTS "certificates_admin_update" ON public.certificates;
DROP POLICY IF EXISTS "certificates_admin_delete" ON public.certificates;

CREATE POLICY "certificates_select_own_or_admin" ON public.certificates
    FOR SELECT TO authenticated
    USING (
        (SELECT auth.uid()) = user_id
        OR lower(student_email) = lower(coalesce((SELECT auth.jwt() ->> 'email'), ''))
        OR (SELECT private.is_admin())
    );

CREATE POLICY "certificates_admin_insert" ON public.certificates
    FOR INSERT TO authenticated
    WITH CHECK ((SELECT private.is_admin()));

CREATE POLICY "certificates_admin_update" ON public.certificates
    FOR UPDATE TO authenticated
    USING ((SELECT private.is_admin()))
    WITH CHECK ((SELECT private.is_admin()));

CREATE POLICY "certificates_admin_delete" ON public.certificates
    FOR DELETE TO authenticated
    USING ((SELECT private.is_admin()));

-- 5.3 public.user_stats (students read-only; server/admin writes)
ALTER TABLE public.user_stats ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "user_stats_owner_access" ON public.user_stats;
DROP POLICY IF EXISTS "user_stats_select_own" ON public.user_stats;
DROP POLICY IF EXISTS "user_stats_admin_write" ON public.user_stats;

CREATE POLICY "user_stats_select_own" ON public.user_stats
    FOR SELECT TO authenticated
    USING ((SELECT auth.uid()) = user_id OR (SELECT private.is_admin()));

CREATE POLICY "user_stats_admin_write" ON public.user_stats
    FOR ALL TO authenticated
    USING ((SELECT private.is_admin()))
    WITH CHECK ((SELECT private.is_admin()));

-- 5.4 public.user_mistakes
ALTER TABLE public.user_mistakes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "user_mistakes_owner_access" ON public.user_mistakes;

CREATE POLICY "user_mistakes_owner_access" ON public.user_mistakes
    FOR ALL TO authenticated
    USING ((SELECT auth.uid()) = user_id OR (SELECT private.is_admin()))
    WITH CHECK ((SELECT auth.uid()) = user_id OR (SELECT private.is_admin()));

-- 5.5 public.question_reports
ALTER TABLE public.question_reports ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "question_reports_user_insert" ON public.question_reports;
DROP POLICY IF EXISTS "question_reports_admin_select" ON public.question_reports;
DROP POLICY IF EXISTS "question_reports_select_own_or_admin" ON public.question_reports;
DROP POLICY IF EXISTS "question_reports_admin_update" ON public.question_reports;
DROP POLICY IF EXISTS "question_reports_admin_delete" ON public.question_reports;

CREATE POLICY "question_reports_user_insert" ON public.question_reports
    FOR INSERT TO authenticated
    WITH CHECK (
        user_id = (SELECT auth.uid())
        AND status = 'pending'
        AND admin_note IS NULL
        AND resolved_at IS NULL
        AND length(trim(question_id)) > 0
        AND length(trim(reason)) > 0
        AND length(trim(details)) > 0
    );

CREATE POLICY "question_reports_select_own_or_admin" ON public.question_reports
    FOR SELECT TO authenticated
    USING ((SELECT auth.uid()) = user_id OR (SELECT private.is_admin()));

CREATE POLICY "question_reports_admin_update" ON public.question_reports
    FOR UPDATE TO authenticated
    USING ((SELECT private.is_admin()))
    WITH CHECK ((SELECT private.is_admin()));

CREATE POLICY "question_reports_admin_delete" ON public.question_reports
    FOR DELETE TO authenticated
    USING ((SELECT private.is_admin()));

-- 5.6 public.modules
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "modules_public_read" ON public.modules;
DROP POLICY IF EXISTS "modules_admin_insert" ON public.modules;
DROP POLICY IF EXISTS "modules_admin_update" ON public.modules;
DROP POLICY IF EXISTS "modules_admin_delete" ON public.modules;

CREATE POLICY "modules_public_read" ON public.modules
    FOR SELECT TO anon, authenticated
    USING (true);

CREATE POLICY "modules_admin_insert" ON public.modules
    FOR INSERT TO authenticated
    WITH CHECK ((SELECT private.is_admin()));

CREATE POLICY "modules_admin_update" ON public.modules
    FOR UPDATE TO authenticated
    USING ((SELECT private.is_admin()))
    WITH CHECK ((SELECT private.is_admin()));

CREATE POLICY "modules_admin_delete" ON public.modules
    FOR DELETE TO authenticated
    USING ((SELECT private.is_admin()));

-- 5.7 public.reports
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "reports_insert_auth" ON public.reports;
CREATE POLICY "reports_insert_auth" ON public.reports
    FOR INSERT TO authenticated
    WITH CHECK (
        ((SELECT auth.uid()) = user_id OR (SELECT private.is_admin()))
        AND status = 'pending'
    );

-- 5.8 public.unmatched_payments
ALTER TABLE public.unmatched_payments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "unmatched_payments_admin_only" ON public.unmatched_payments;
CREATE POLICY "unmatched_payments_admin_only" ON public.unmatched_payments
    FOR ALL TO authenticated
    USING ((SELECT private.is_admin()))
    WITH CHECK ((SELECT private.is_admin()));
