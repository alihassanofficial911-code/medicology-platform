-- ============================================================================
-- Medicology Security Audit Hardening Migration
-- 1. Enforce faculty-track isolation in private.has_active_subject_subscription
-- 2. Add private.is_verified_lotus_student helper
-- 3. Restrict direct PostgREST SELECT on public.questions & public.videos to admin/service_role
-- 4. Restrict Lotus Applied Health rows on public.subjects & public.chapters
-- ============================================================================

-- 1. Track-isolated subscription & Lotus verification helpers (private schema)
CREATE OR REPLACE FUNCTION private.has_active_subject_subscription(sub_id text)
RETURNS boolean
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
    sub_year INTEGER;
    sub_faculty TEXT;
    user_faculty TEXT;
    user_verif TEXT;
    is_active BOOLEAN;
BEGIN
    IF private.is_admin() THEN
        RETURN TRUE;
    END IF;

    IF auth.uid() IS NULL THEN
        RETURN FALSE;
    END IF;

    SELECT year_level, COALESCE(faculty_type, 'medicine')
    INTO sub_year, sub_faculty
    FROM public.subjects
    WHERE id = sub_id;

    SELECT COALESCE(faculty_type, 'medicine'), COALESCE(verification_status, 'unverified')
    INTO user_faculty, user_verif
    FROM public.profiles
    WHERE id = auth.uid();

    IF sub_faculty = 'applied_health_lotus' THEN
        IF user_faculty IS DISTINCT FROM 'applied_health_lotus' OR user_verif IS DISTINCT FROM 'verified' THEN
            RETURN FALSE;
        END IF;
    END IF;

    SELECT EXISTS (
        SELECT 1 FROM public.subscriptions
        WHERE user_id = auth.uid()
          AND status = 'active'
          AND end_date > pg_catalog.now()
          AND (
              (plan_type = 'single_subject' AND subject_id = sub_id) OR
              (plan_type = 'monthly_all') OR
              (plan_type = 'yearly_year' AND year_level = sub_year AND sub_faculty = user_faculty)
          )
    ) INTO is_active;

    RETURN is_active;
END;
$function$;

REVOKE EXECUTE ON FUNCTION private.has_active_subject_subscription(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION private.has_active_subject_subscription(TEXT) TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION private.is_verified_lotus_student(target_dept text DEFAULT NULL)
RETURNS boolean
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
    v_faculty TEXT;
    v_verif TEXT;
    v_dept TEXT;
BEGIN
    IF private.is_admin() THEN
        RETURN TRUE;
    END IF;

    IF auth.uid() IS NULL THEN
        RETURN FALSE;
    END IF;

    SELECT COALESCE(faculty_type, 'medicine'), COALESCE(verification_status, 'unverified'), department_id
    INTO v_faculty, v_verif, v_dept
    FROM public.profiles
    WHERE id = auth.uid();

    IF v_faculty IS DISTINCT FROM 'applied_health_lotus' OR v_verif IS DISTINCT FROM 'verified' THEN
        RETURN FALSE;
    END IF;

    IF target_dept IS NOT NULL AND target_dept <> 'shared' AND v_dept IS DISTINCT FROM target_dept THEN
        RETURN FALSE;
    END IF;

    RETURN TRUE;
END;
$function$;

REVOKE EXECUTE ON FUNCTION private.is_verified_lotus_student(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION private.is_verified_lotus_student(TEXT) TO anon, authenticated, service_role;

-- 2. Lock direct PostgREST reads on public.questions (protects answer keys & Lotus questions)
DROP POLICY IF EXISTS "questions_read_active" ON public.questions;
DROP POLICY IF EXISTS "questions_admin_select" ON public.questions;
CREATE POLICY "questions_admin_select" ON public.questions
    FOR SELECT TO authenticated
    USING ((SELECT private.is_admin()));

-- 3. Lock direct PostgREST reads on public.videos (protects provider_video_id & lecture materials)
DROP POLICY IF EXISTS "videos_read_published" ON public.videos;
DROP POLICY IF EXISTS "videos_admin_select" ON public.videos;
CREATE POLICY "videos_admin_select" ON public.videos
    FOR SELECT TO authenticated
    USING ((SELECT private.is_admin()));

-- 4. Restrict Lotus subjects & chapters from unverified/public PostgREST access
DROP POLICY IF EXISTS "subjects_public_read" ON public.subjects;
CREATE POLICY "subjects_public_read" ON public.subjects
    FOR SELECT
    USING (
        (SELECT private.is_admin())
        OR (
            is_active = TRUE
            AND (
                COALESCE(faculty_type, 'medicine') <> 'applied_health_lotus'
                OR (SELECT private.is_verified_lotus_student(department_id))
            )
        )
    );

DROP POLICY IF EXISTS "chapters_public_read" ON public.chapters;
CREATE POLICY "chapters_public_read" ON public.chapters
    FOR SELECT
    USING (
        (SELECT private.is_admin())
        OR EXISTS (
            SELECT 1
            FROM public.subjects s
            WHERE s.id = chapters.subject_id
              AND s.is_active = TRUE
              AND (
                  COALESCE(s.faculty_type, 'medicine') <> 'applied_health_lotus'
                  OR (SELECT private.is_verified_lotus_student(s.department_id))
              )
        )
    );
