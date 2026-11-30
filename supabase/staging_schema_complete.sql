-- ==============================================================================
-- BENK AS'ELAT AL-TIBB (بنك أسئلة الطب) - COMPREHENSIVE STAGING DATABASE SCHEMA
-- Target: Supabase PostgreSQL 15+ (Staging Project)
-- Date: 2026-10-25
-- Covers: All 22 Application Tables, Indexes, Constraints, Triggers & Strict RLS
-- ==============================================================================

-- 1. Enable Required Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 2. CORE ENUMS & HELPER FUNCTIONS
-- ==============================================================================

-- Function to safely verify if the caller is an authenticated admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Function to safely get caller's year level
CREATE OR REPLACE FUNCTION public.current_user_year()
RETURNS INTEGER AS $$
DECLARE
    yl INTEGER;
BEGIN
    SELECT year_level INTO yl FROM public.profiles WHERE id = auth.uid();
    RETURN COALESCE(yl, 1);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Function to check if user has an active subscription for a subject or entire year
CREATE OR REPLACE FUNCTION public.has_active_subject_subscription(sub_id TEXT)
RETURNS BOOLEAN AS $$
DECLARE
    sub_year INTEGER;
    is_active BOOLEAN;
BEGIN
    IF public.is_admin() THEN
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
          AND end_date > NOW()
          AND (
              (plan_type = 'single_subject' AND subject_id = sub_id) OR
              (plan_type = 'monthly_all') OR
              (plan_type = 'yearly_year' AND year_level = sub_year)
          )
    ) INTO is_active;

    RETURN is_active;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- ==============================================================================
-- 3. TABLES DEFINITION (22 FULL APPLICATION TABLES)
-- ==============================================================================

-- 1. PROFILES (Linked with Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
    university TEXT DEFAULT 'طب قصر العيني - جامعة القاهرة',
    year_level INTEGER DEFAULT 1 CHECK (year_level BETWEEN 1 AND 6),
    target_exam_date DATE,
    daily_streak INTEGER DEFAULT 0,
    is_suspended BOOLEAN DEFAULT FALSE,
    suspension_reason TEXT,
    suspended_at TIMESTAMPTZ,
    daily_answer_count INTEGER DEFAULT 0,
    daily_answer_date DATE DEFAULT CURRENT_DATE,
    api_requests_count INTEGER DEFAULT 0,
    totp_secret TEXT,
    recovery_codes JSONB DEFAULT '[]'::jsonb,
    last_active_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. DEVICES (Active Device Sessions)
CREATE TABLE IF NOT EXISTS public.devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    device_id TEXT NOT NULL,
    device_name TEXT NOT NULL,
    ip_address TEXT,
    user_agent TEXT,
    hardware_fingerprint TEXT,
    os_family TEXT,
    last_active_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (user_id, device_id)
);

-- 3. DEVICE SWITCH LOGS (Track device switches per month)
CREATE TABLE IF NOT EXISTS public.device_switches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    old_device_id TEXT NOT NULL,
    new_device_id TEXT NOT NULL,
    ip_address TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. DEVICE RESET AUDIT (Admin resets)
CREATE TABLE IF NOT EXISTS public.device_resets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    admin_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    reason TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. SUBJECTS
CREATE TABLE IF NOT EXISTS public.subjects (
    id TEXT PRIMARY KEY,
    name_ar TEXT NOT NULL,
    name_en TEXT NOT NULL,
    year_level INTEGER NOT NULL CHECK (year_level BETWEEN 1 AND 6),
    icon TEXT NOT NULL DEFAULT '🩺',
    description_ar TEXT,
    description_en TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. CHAPTERS
CREATE TABLE IF NOT EXISTS public.chapters (
    id TEXT PRIMARY KEY,
    subject_id TEXT NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    name_ar TEXT NOT NULL,
    name_en TEXT NOT NULL,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. QUESTIONS
CREATE TABLE IF NOT EXISTS public.questions (
    id TEXT PRIMARY KEY,
    subject_id TEXT NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    chapter_id TEXT REFERENCES public.chapters(id) ON DELETE SET NULL,
    type TEXT NOT NULL DEFAULT 'mcq' CHECK (type IN ('mcq', 'true_false', 'image', 'case')),
    text TEXT NOT NULL,
    options JSONB NOT NULL DEFAULT '[]'::jsonb,
    correct_answer INTEGER NOT NULL,
    explanation TEXT NOT NULL,
    difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    difficulty_source TEXT NOT NULL DEFAULT 'heuristic' CHECK (difficulty_source IN ('heuristic', 'calibrated')),
    review_status TEXT NOT NULL DEFAULT 'unreviewed' CHECK (review_status IN ('unreviewed', 'in_review', 'approved')),
    reference TEXT,
    university TEXT DEFAULT 'cairo',
    year INTEGER DEFAULT 2024,
    image_url TEXT,
    source TEXT DEFAULT NULL,
    reviewed_by TEXT DEFAULT NULL,
    reviewed_at TIMESTAMPTZ DEFAULT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. ATTEMPTS (Quiz Submissions)
CREATE TABLE IF NOT EXISTS public.attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    selected_answer INTEGER NOT NULL,
    is_correct BOOLEAN NOT NULL,
    mode TEXT NOT NULL DEFAULT 'practice' CHECK (mode IN ('practice', 'exam', 'custom')),
    session_id TEXT,
    time_spent_seconds INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. MISTAKES (Leitner Spaced Repetition Boxes 1 to 4)
CREATE TABLE IF NOT EXISTS public.mistakes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    box INTEGER NOT NULL DEFAULT 1 CHECK (box BETWEEN 1 AND 4),
    consecutive_correct INTEGER DEFAULT 0,
    last_reviewed_at TIMESTAMPTZ DEFAULT NOW(),
    next_review_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (user_id, question_id)
);

-- 10. NOTES (Student Personal Notes per Question)
CREATE TABLE IF NOT EXISTS public.notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    note TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (user_id, question_id)
);

-- 11. REPORTS (Student Feedback & Errors on Questions)
CREATE TABLE IF NOT EXISTS public.reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    user_email TEXT,
    user_name TEXT,
    question_id TEXT NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    reason TEXT NOT NULL CHECK (reason IN ('incorrect_answer', 'scientific_typo', 'outdated_reference', 'missing_explanation', 'other')),
    details TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved')),
    admin_note TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    resolved_at TIMESTAMPTZ
);

-- 12. SUBSCRIPTIONS
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plan_type TEXT NOT NULL CHECK (plan_type IN ('single_subject', 'monthly_all', 'yearly_year')),
    subject_id TEXT REFERENCES public.subjects(id) ON DELETE SET NULL,
    year_level INTEGER CHECK (year_level BETWEEN 1 AND 6),
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled')),
    start_date TIMESTAMPTZ DEFAULT NOW(),
    end_date TIMESTAMPTZ NOT NULL,
    price_paid NUMERIC(10, 2) DEFAULT 0.00,
    payment_method TEXT NOT NULL DEFAULT 'manual',
    payment_ref TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. PROMO CODES
CREATE TABLE IF NOT EXISTS public.promo_codes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE NOT NULL,
    plan_type TEXT NOT NULL CHECK (plan_type IN ('single_subject', 'monthly_all', 'yearly_year')),
    subject_id TEXT REFERENCES public.subjects(id) ON DELETE SET NULL,
    year_level INTEGER CHECK (year_level BETWEEN 1 AND 6),
    discount_percent INTEGER NOT NULL CHECK (discount_percent BETWEEN 1 AND 100),
    duration_days INTEGER NOT NULL DEFAULT 30,
    max_uses INTEGER NOT NULL DEFAULT 100,
    times_used INTEGER NOT NULL DEFAULT 0,
    expires_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT TRUE,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. REDEMPTIONS (Promo Code Usage History)
CREATE TABLE IF NOT EXISTS public.redemptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    promo_code_id UUID NOT NULL REFERENCES public.promo_codes(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    redeemed_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (promo_code_id, user_id)
);

-- 15. TESTIMONIALS (Approved Reviews Only)
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    university TEXT NOT NULL,
    year_level INTEGER NOT NULL CHECK (year_level BETWEEN 1 AND 6),
    rating INTEGER NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
    score_highlight TEXT,
    quote_ar TEXT NOT NULL,
    quote_en TEXT,
    is_approved BOOLEAN DEFAULT FALSE,
    is_generated BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. PAYMENTS (Transactions & Proofs)
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plan_type TEXT NOT NULL CHECK (plan_type IN ('single_subject', 'monthly_all', 'yearly_year')),
    subject_id TEXT REFERENCES public.subjects(id) ON DELETE SET NULL,
    year_level INTEGER CHECK (year_level BETWEEN 1 AND 6),
    amount NUMERIC(10, 2) NOT NULL,
    currency TEXT DEFAULT 'EGP',
    method TEXT NOT NULL CHECK (method IN ('vodafone_cash', 'instapay', 'fawry', 'paymob_card', 'paymob_wallet')),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'rejected', 'refunded', 'voided')),
    proof_image_url TEXT,
    sender_number TEXT,
    transfer_ref TEXT,
    paymob_order_id TEXT,
    paymob_transaction_id TEXT UNIQUE,
    admin_note TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ
);

-- 17. REFUNDS (Refund Requests Under Conditions)
CREATE TABLE IF NOT EXISTS public.refunds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    subscription_id UUID REFERENCES public.subscriptions(id) ON DELETE SET NULL,
    amount NUMERIC(10, 2) NOT NULL,
    reason TEXT NOT NULL,
    questions_solved_count INTEGER DEFAULT 0,
    days_since_purchase INTEGER DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    admin_note TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ
);

-- 18. SUSPENSION ALERTS (Automated Security Abuse Alerts)
CREATE TABLE IF NOT EXISTS public.suspension_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    user_email TEXT NOT NULL,
    user_name TEXT NOT NULL,
    reason TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    resolved_at TIMESTAMPTZ
);

-- 19. SITE SETTINGS (System Config & Academic Transparency)
CREATE TABLE IF NOT EXISTS public.site_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 20. VIDEOS (Lectures with YouTube / Bunny / Cloudflare Adapters)
CREATE TABLE IF NOT EXISTS public.videos (
    id TEXT PRIMARY KEY,
    subject_id TEXT NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    chapter_id TEXT REFERENCES public.chapters(id) ON DELETE SET NULL,
    title_ar TEXT NOT NULL,
    title_en TEXT NOT NULL,
    description_ar TEXT,
    description_en TEXT,
    provider TEXT NOT NULL DEFAULT 'youtube' CHECK (provider IN ('youtube', 'bunny', 'cloudflare')),
    provider_video_id TEXT NOT NULL,
    thumbnail_url TEXT,
    transcript_ar TEXT,
    transcript_en TEXT,
    duration_seconds INTEGER DEFAULT 0,
    display_order INTEGER DEFAULT 0,
    is_free_preview BOOLEAN DEFAULT FALSE,
    is_published BOOLEAN DEFAULT TRUE,
    is_placeholder BOOLEAN DEFAULT FALSE,
    linked_question_ids JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT chk_no_published_placeholders CHECK (NOT (is_published = TRUE AND is_placeholder = TRUE))
);

-- 21. VIDEO PROGRESS (Playback state per user)
CREATE TABLE IF NOT EXISTS public.video_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    video_id TEXT NOT NULL REFERENCES public.videos(id) ON DELETE CASCADE,
    last_position_seconds INTEGER DEFAULT 0,
    completed BOOLEAN DEFAULT FALSE,
    completed_at TIMESTAMPTZ,
    total_watch_seconds INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (user_id, video_id)
);

-- 22. VIDEO QUESTIONS (Explicit relational link between videos and question bank)
CREATE TABLE IF NOT EXISTS public.video_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    video_id TEXT NOT NULL REFERENCES public.videos(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (video_id, question_id)
);

-- ==============================================================================
-- 4. PERFORMANCE INDEXES
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_questions_subject_chapter ON public.questions(subject_id, chapter_id);
CREATE INDEX IF NOT EXISTS idx_questions_review_status ON public.questions(review_status);
CREATE INDEX IF NOT EXISTS idx_attempts_user_created ON public.attempts(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_mistakes_user_box ON public.mistakes(user_id, box);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_active ON public.subscriptions(user_id, status, end_date);
CREATE UNIQUE INDEX IF NOT EXISTS idx_subscriptions_paymob_ref_unique ON public.subscriptions(payment_ref) WHERE payment_ref LIKE 'PAYMOB:%';
CREATE INDEX IF NOT EXISTS idx_payments_paymob_order_id ON public.payments(paymob_order_id) WHERE paymob_order_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_devices_user ON public.devices(user_id);
CREATE INDEX IF NOT EXISTS idx_videos_subject ON public.videos(subject_id);
CREATE INDEX IF NOT EXISTS idx_video_progress_user ON public.video_progress(user_id);

-- ==============================================================================
-- 5. TAMPER-PROOF TRIGGERS (PRIVILEGE ESCALATION & SECURITY LOCKS)
-- ==============================================================================

-- Trigger: Strictly prevent non-admin users from changing role, is_suspended, or sensitive flags
CREATE OR REPLACE FUNCTION public.protect_profile_sensitive_columns()
RETURNS TRIGGER AS $$
BEGIN
    IF NOT public.is_admin() THEN
        -- Check Role Escalation
        IF NEW.role <> OLD.role THEN
            RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter account role.';
        END IF;
        -- Check Suspension Tampering
        IF NEW.is_suspended <> OLD.is_suspended OR NEW.suspended_at IS DISTINCT FROM OLD.suspended_at THEN
            RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter suspension state.';
        END IF;
        -- Check Daily Counters Manipulation
        IF NEW.daily_answer_count < OLD.daily_answer_count AND NEW.daily_answer_date = OLD.daily_answer_date THEN
            RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot decrement daily quota counters.';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_protect_profile ON public.profiles;
CREATE TRIGGER trg_protect_profile
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.protect_profile_sensitive_columns();

-- ==============================================================================
-- 6. ROW LEVEL SECURITY (RLS) POLICIES - APPLIED ON ALL 22 TABLES
-- ==============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.device_switches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.device_resets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mistakes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.redemptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refunds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.suspension_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.video_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.video_questions ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- 6.1 PROFILES POLICIES
-- ------------------------------------------------------------------------------
CREATE POLICY "profiles_select_own" ON public.profiles
    FOR SELECT USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "profiles_update_own" ON public.profiles
    FOR UPDATE USING (auth.uid() = id OR public.is_admin())
    WITH CHECK (auth.uid() = id OR public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.2 DEVICES & DEVICE LOGS POLICIES
-- ------------------------------------------------------------------------------
CREATE POLICY "devices_manage_own" ON public.devices
    FOR ALL USING (auth.uid() = user_id OR public.is_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "device_switches_user_read" ON public.device_switches
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "device_switches_admin_all" ON public.device_switches
    FOR ALL USING (public.is_admin());

CREATE POLICY "device_resets_user_read" ON public.device_resets
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "device_resets_admin_all" ON public.device_resets
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.3 SUBJECTS & CHAPTERS (Public Catalog, Admin Management)
-- ------------------------------------------------------------------------------
CREATE POLICY "subjects_public_read" ON public.subjects
    FOR SELECT USING (is_active = TRUE OR public.is_admin());

CREATE POLICY "subjects_admin_manage" ON public.subjects
    FOR ALL USING (public.is_admin());

CREATE POLICY "chapters_public_read" ON public.chapters
    FOR SELECT USING (TRUE);

CREATE POLICY "chapters_admin_manage" ON public.chapters
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.4 QUESTIONS (Content Security)
-- ------------------------------------------------------------------------------
CREATE POLICY "questions_read_active" ON public.questions
    FOR SELECT USING (is_active = TRUE OR public.is_admin());

CREATE POLICY "questions_admin_manage" ON public.questions
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.5 ATTEMPTS (Strict User Isolation)
-- ------------------------------------------------------------------------------
CREATE POLICY "attempts_select_own" ON public.attempts
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "attempts_insert_own" ON public.attempts
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "attempts_admin_all" ON public.attempts
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.6 MISTAKES (Strict User Isolation)
-- ------------------------------------------------------------------------------
CREATE POLICY "mistakes_manage_own" ON public.mistakes
    FOR ALL USING (auth.uid() = user_id OR public.is_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.7 NOTES (Strict User Isolation)
-- ------------------------------------------------------------------------------
CREATE POLICY "notes_manage_own" ON public.notes
    FOR ALL USING (auth.uid() = user_id OR public.is_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.8 REPORTS
-- ------------------------------------------------------------------------------
CREATE POLICY "reports_insert_auth" ON public.reports
    FOR INSERT WITH CHECK (auth.uid() IS NULL OR auth.uid() = user_id OR public.is_admin());

CREATE POLICY "reports_select_own" ON public.reports
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "reports_admin_manage" ON public.reports
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.9 SUBSCRIPTIONS (Strict: Read Own, Admin Modifies)
-- ------------------------------------------------------------------------------
CREATE POLICY "subscriptions_read_own" ON public.subscriptions
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "subscriptions_admin_manage" ON public.subscriptions
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.10 PROMO CODES & REDEMPTIONS
-- ------------------------------------------------------------------------------
CREATE POLICY "promo_codes_admin_only" ON public.promo_codes
    FOR ALL USING (public.is_admin());

CREATE POLICY "redemptions_read_own" ON public.redemptions
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "redemptions_admin_manage" ON public.redemptions
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.11 TESTIMONIALS
-- ------------------------------------------------------------------------------
CREATE POLICY "testimonials_public_read" ON public.testimonials
    FOR SELECT USING ((is_approved = TRUE AND is_generated = FALSE) OR public.is_admin());

CREATE POLICY "testimonials_admin_manage" ON public.testimonials
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.12 PAYMENTS (Users submit proof, admin verifies)
-- ------------------------------------------------------------------------------
CREATE POLICY "payments_select_own" ON public.payments
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "payments_insert_own" ON public.payments
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "payments_admin_manage" ON public.payments
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.13 REFUNDS
-- ------------------------------------------------------------------------------
CREATE POLICY "refunds_select_own" ON public.refunds
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "refunds_insert_own" ON public.refunds
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "refunds_admin_manage" ON public.refunds
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.14 SUSPENSION ALERTS
-- ------------------------------------------------------------------------------
CREATE POLICY "suspension_alerts_admin_only" ON public.suspension_alerts
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.15 SITE SETTINGS (Public Read, Admin Write)
-- ------------------------------------------------------------------------------
CREATE POLICY "site_settings_public_read" ON public.site_settings
    FOR SELECT USING (TRUE);

CREATE POLICY "site_settings_admin_write" ON public.site_settings
    FOR ALL USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 6.16 VIDEOS & PROGRESS & VIDEO QUESTIONS
-- ------------------------------------------------------------------------------
CREATE POLICY "videos_read_published" ON public.videos
    FOR SELECT USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "videos_admin_manage" ON public.videos
    FOR ALL USING (public.is_admin());

CREATE POLICY "video_progress_manage_own" ON public.video_progress
    FOR ALL USING (auth.uid() = user_id OR public.is_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "video_questions_read" ON public.video_questions
    FOR SELECT USING (TRUE);

CREATE POLICY "video_questions_admin_manage" ON public.video_questions
    FOR ALL USING (public.is_admin());

-- ==============================================================================
-- 7. INITIAL DEFAULTS FOR SITE SETTINGS
-- ==============================================================================
INSERT INTO public.site_settings (key, value)
VALUES
    ('academic_claims_visible', '{"visible": false}'::jsonb),
    ('sources_section_visible', '{"visible": false}'::jsonb),
    ('question_visibility_mode', '{"mode": "show_all_with_badge"}'::jsonb),
    ('free_trial_limit', '{"max_questions_per_subject": 5}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
