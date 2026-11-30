-- ==============================================================================
-- MIGRATION: 20261026_security_advisor_fixes.sql
-- Description: Fix Supabase Security Advisor warnings (12 warnings resolved)
-- 1. Create 'private' schema (not exposed via PostgREST Data API)
-- 2. Move helper functions to 'private' and harden with SET search_path = ''
-- 3. Revoke public execution and restrict trigger execution
-- 4. Set future default privileges
-- ==============================================================================

-- 1. CREATE PRIVATE SCHEMA
CREATE SCHEMA IF NOT EXISTS private;

-- Grant usage on private schema to database roles required for RLS evaluation
GRANT USAGE ON SCHEMA private TO anon, authenticated, service_role;

-- 2. MIGRATE FUNCTIONS TO PRIVATE SCHEMA IF STILL IN PUBLIC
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
        WHERE n.nspname = 'public' AND p.proname = 'current_user_year'
    ) THEN
        ALTER FUNCTION public.current_user_year() SET SCHEMA private;
    END IF;

    IF EXISTS (
        SELECT 1 FROM pg_proc p 
        JOIN pg_namespace n ON n.oid = p.pronamespace 
        WHERE n.nspname = 'public' AND p.proname = 'has_active_subject_subscription'
    ) THEN
        ALTER FUNCTION public.has_active_subject_subscription(TEXT) SET SCHEMA private;
    END IF;
END $$;

-- 3. HARDEN FUNCTION DEFINITIONS (SET search_path = '' and fully qualified names)

-- 3.1 private.is_admin: Checks caller admin role using auth.uid() without client parameters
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

-- 3.2 private.current_user_year: Retrieves caller academic year level safely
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

-- 3.3 private.has_active_subject_subscription: Validates caller subscription strictly via auth.uid()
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

-- 3.4 public.protect_profile_sensitive_columns: Trigger function preventing unauthorized tampering
CREATE OR REPLACE FUNCTION public.protect_profile_sensitive_columns()
RETURNS TRIGGER AS $$
BEGIN
    IF NOT private.is_admin() THEN
        -- Check Role Escalation
        IF NEW.role <> OLD.role THEN
            RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter account role.';
        END IF;
        -- Check Suspension Tampering
        IF NEW.is_suspended <> OLD.is_suspended OR NEW.suspended_at IS DISTINCT FROM OLD.suspended_at THEN
            RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter suspension state.';
        END IF;
        -- Check Daily Quota Counter Manipulation
        IF NEW.daily_answer_count < OLD.daily_answer_count AND NEW.daily_answer_date = OLD.daily_answer_date THEN
            RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot decrement daily quota counters.';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER
SET search_path = '';

-- 3.5 public.get_video_play_info: Also harden search_path to prevent warnings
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
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE
SET search_path = '';

-- 4. FUNCTION EXECUTION PRIVILEGES (Least Privilege Principle)

-- Revoke all execution from PUBLIC role
REVOKE EXECUTE ON FUNCTION private.is_admin() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.current_user_year() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION private.has_active_subject_subscription(TEXT) FROM PUBLIC;

-- Grant execution to explicit roles required for evaluating RLS policies
GRANT EXECUTE ON FUNCTION private.is_admin() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.current_user_year() TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.has_active_subject_subscription(TEXT) TO anon, authenticated, service_role;

-- Revoke trigger execution from PUBLIC, anon, and authenticated (Trigger executes via PostgreSQL engine)
REVOKE EXECUTE ON FUNCTION public.protect_profile_sensitive_columns() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.protect_profile_sensitive_columns() TO postgres, service_role;

-- 5. FUTURE DEFAULT PRIVILEGES HARDENING
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
ALTER DEFAULT PRIVILEGES IN SCHEMA private REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
