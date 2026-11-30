-- ==============================================================================
-- BENK AS'ELAT AL-TIBB (بنك أسئلة الطب) - DATABASE SCHEMA & ROW LEVEL SECURITY
-- Supabase (PostgreSQL 15+) Schema
-- ==============================================================================

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ------------------------------------------------------------------------------
-- 1. PROFILES TABLE (Linked with Supabase Auth users)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
    university TEXT DEFAULT 'طب قصر العيني - جامعة القاهرة',
    year_level INTEGER DEFAULT 1 CHECK (year_level BETWEEN 1 AND 6),
    target_exam_date DATE,
    daily_streak INTEGER DEFAULT 0,
    last_active_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 2. DEVICES TABLE (Active Device Session Enforcement - Max 2 devices)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    device_id TEXT NOT NULL,
    device_name TEXT NOT NULL,
    ip_address TEXT,
    user_agent TEXT,
    last_active_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (user_id, device_id)
);

-- ------------------------------------------------------------------------------
-- 3. SUBJECTS TABLE
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 4. CHAPTERS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.chapters (
    id TEXT PRIMARY KEY,
    subject_id TEXT NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    name_ar TEXT NOT NULL,
    name_en TEXT NOT NULL,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 5. QUESTIONS TABLE
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 6. ATTEMPTS TABLE (Quiz Session Log)
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 7. MISTAKES TABLE (Leitner Spaced Repetition Boxes 1 to 4)
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 8. NOTES TABLE (Student Personal Notes & Mnemonics per Question)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    note TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (user_id, question_id)
);

-- ------------------------------------------------------------------------------
-- 9. REPORTS TABLE (Student Question Error & Feedback Reports)
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 10. SUBSCRIPTIONS TABLE
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 11. PROMO CODES TABLE
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 12. REDEMPTIONS TABLE (Promo Code Usages)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.redemptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    promo_code_id UUID NOT NULL REFERENCES public.promo_codes(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    redeemed_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (promo_code_id, user_id)
);

-- ------------------------------------------------------------------------------
-- 13. TESTIMONIALS TABLE (Student Reviews - Only real approved ones shown)
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 14. PAYMENTS TABLE (Manual Transfers + Paymob Transactions)
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 15. SITE SETTINGS TABLE (Academic claims toggle & pricing defaults)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 16. VIDEOS TABLE (Clinical & Academic Video Lectures with Multi-provider support)
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 17. VIDEO PROGRESS TABLE (Resume position & completion tracking per student)
-- ------------------------------------------------------------------------------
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

-- ==============================================================================
-- INDEXES FOR MAXIMUM QUERY PERFORMANCE
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_questions_subject_chapter ON public.questions(subject_id, chapter_id);
CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON public.questions(difficulty);
CREATE INDEX IF NOT EXISTS idx_attempts_user ON public.attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_mistakes_user_box ON public.mistakes(user_id, box);
CREATE INDEX IF NOT EXISTS idx_mistakes_due ON public.mistakes(user_id, next_review_at);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_status ON public.subscriptions(user_id, status);
CREATE UNIQUE INDEX IF NOT EXISTS idx_subscriptions_paymob_ref_unique ON public.subscriptions(payment_ref) WHERE payment_ref LIKE 'PAYMOB:%';
CREATE INDEX IF NOT EXISTS idx_devices_user ON public.devices(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON public.payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_paymob_order_id ON public.payments(paymob_order_id) WHERE paymob_order_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_videos_subject ON public.videos(subject_id);
CREATE INDEX IF NOT EXISTS idx_video_progress_user ON public.video_progress(user_id);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.devices ENABLE ROW LEVEL SECURITY;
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
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.video_progress ENABLE ROW LEVEL SECURITY;

-- Helper function to check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to strictly forbid non-admin users from escalating their role
CREATE OR REPLACE FUNCTION public.prevent_role_escalation()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.role <> OLD.role AND NOT public.is_admin() THEN
        RAISE EXCEPTION 'Non-admin users cannot alter their account role.';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_prevent_role_escalation ON public.profiles;
CREATE TRIGGER trg_prevent_role_escalation
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.prevent_role_escalation();

-- Profiles Policies
CREATE POLICY "Users can read own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users can update own profile except role" ON public.profiles
    FOR UPDATE USING (auth.uid() = id OR public.is_admin())
    WITH CHECK (auth.uid() = id OR public.is_admin());

-- Devices Policies
CREATE POLICY "Users can manage own devices" ON public.devices
    FOR ALL USING (auth.uid() = user_id OR public.is_admin());

-- Subjects & Chapters (Public read, admin write)
CREATE POLICY "Subjects are readable by everyone" ON public.subjects
    FOR SELECT USING (is_active = TRUE OR public.is_admin());

CREATE POLICY "Subjects manageable by admin" ON public.subjects
    FOR ALL USING (public.is_admin());

CREATE POLICY "Chapters are readable by everyone" ON public.chapters
    FOR SELECT USING (TRUE);

CREATE POLICY "Chapters manageable by admin" ON public.chapters
    FOR ALL USING (public.is_admin());

-- Questions (Public/student can view active questions, admin manages)
CREATE POLICY "Questions are readable by active users" ON public.questions
    FOR SELECT USING (is_active = TRUE OR public.is_admin());

CREATE POLICY "Questions manageable by admin" ON public.questions
    FOR ALL USING (public.is_admin());

-- Attempts (Own user read/insert)
CREATE POLICY "Users manage own attempts" ON public.attempts
    FOR ALL USING (auth.uid() = user_id OR public.is_admin());

-- Mistakes (Own user read/write)
CREATE POLICY "Users manage own mistakes" ON public.mistakes
    FOR ALL USING (auth.uid() = user_id OR public.is_admin());

-- Notes (Own user read/write)
CREATE POLICY "Users manage own notes" ON public.notes
    FOR ALL USING (auth.uid() = user_id OR public.is_admin());

-- Reports (Users can submit, admin can review)
CREATE POLICY "Users can insert reports" ON public.reports
    FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Users can view own reports" ON public.reports
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Admins can update reports" ON public.reports
    FOR UPDATE USING (public.is_admin());

-- Subscriptions (Users can read own, admin manages)
CREATE POLICY "Users view own subscriptions" ON public.subscriptions
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Admins manage subscriptions" ON public.subscriptions
    FOR ALL USING (public.is_admin());

-- Promo Codes (Public cannot read list, admins manage)
CREATE POLICY "Admins manage promo codes" ON public.promo_codes
    FOR ALL USING (public.is_admin());

-- Redemptions (Users view own, admins view all)
CREATE POLICY "Users view own redemptions" ON public.redemptions
    FOR ALL USING (auth.uid() = user_id OR public.is_admin());

-- Testimonials (Only approved non-generated visible to public)
CREATE POLICY "Public views approved real testimonials" ON public.testimonials
    FOR SELECT USING ((is_approved = TRUE AND is_generated = FALSE) OR public.is_admin());

CREATE POLICY "Admins manage testimonials" ON public.testimonials
    FOR ALL USING (public.is_admin());

-- Payments (Users view/insert own, admins manage all)
CREATE POLICY "Users view own payments" ON public.payments
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Users can submit payment proofs" ON public.payments
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins manage payments" ON public.payments
    FOR ALL USING (public.is_admin());

-- Site Settings (Public read, admin write)
CREATE POLICY "Public read site settings" ON public.site_settings
    FOR SELECT USING (TRUE);

CREATE POLICY "Admins update site settings" ON public.site_settings
    FOR ALL USING (public.is_admin());

-- Videos (Published videos viewable by all, admins manage all)
CREATE POLICY "Public can view published videos" ON public.videos
    FOR SELECT USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins manage all videos" ON public.videos
    FOR ALL USING (public.is_admin());

-- Video Progress (Students manage their own progress, admins can view)
CREATE POLICY "Users manage own video progress" ON public.video_progress
    FOR ALL USING (auth.uid() = user_id OR public.is_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_admin());

-- Initial Default Site Settings (Hidden by default until verified real data is configured)
INSERT INTO public.site_settings (key, value)
VALUES
    ('academic_claims_visible', '{"visible": false}'::jsonb),
    ('sources_section_visible', '{"visible": false}'::jsonb),
    ('free_trial_limit', '{"max_questions_per_subject": 5}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
