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
    faculty_type TEXT NOT NULL DEFAULT 'medicine' CHECK (faculty_type IN ('medicine', 'applied_health_lotus')),
    department_id TEXT CHECK (department_id IS NULL OR department_id IN ('lab_tech', 'radiology_tech', 'dental_prosthetics', 'biomedical_equip')),
    university TEXT DEFAULT 'طب قصر العيني - جامعة القاهرة',
    year_level INTEGER DEFAULT 1 CHECK (year_level BETWEEN 1 AND 6),
    student_id_number TEXT,
    student_id_card_path TEXT,
    student_id_card_url TEXT,
    verification_status TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('unverified', 'pending', 'verified', 'rejected')),
    verification_rejection_reason TEXT,
    verified_at TIMESTAMPTZ,
    verified_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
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
    faculty_type TEXT NOT NULL DEFAULT 'medicine' CHECK (faculty_type IN ('medicine', 'applied_health_lotus')),
    department_id TEXT CHECK (department_id IS NULL OR department_id IN ('shared', 'lab_tech', 'radiology_tech', 'dental_prosthetics', 'biomedical_equip')),
    icon TEXT NOT NULL DEFAULT '🩺',
    description_ar TEXT,
    description_en TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    attachments JSONB NOT NULL DEFAULT '[]'::jsonb,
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
    attachments JSONB NOT NULL DEFAULT '[]'::jsonb,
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
DROP POLICY IF EXISTS "subjects_public_read" ON public.subjects;
CREATE POLICY "subjects_public_read" ON public.subjects
    FOR SELECT USING (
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
    FOR SELECT USING (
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

-- Questions (Server/Admin only via Next.js APIs; prevents direct PostgREST answer/Lotus leaks)
DROP POLICY IF EXISTS "questions_read_active" ON public.questions;
CREATE POLICY "questions_admin_select" ON public.questions
    FOR SELECT TO authenticated USING ((SELECT private.is_admin()));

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

-- Redemptions (Users view own only, admins manage)
CREATE POLICY "Users view own redemptions" ON public.redemptions
    FOR SELECT TO authenticated
    USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Admins manage redemptions" ON public.redemptions
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- Testimonials (Only approved non-generated visible to public)
CREATE POLICY "Public views approved real testimonials" ON public.testimonials
    FOR SELECT USING ((is_approved = TRUE AND is_generated = FALSE) OR public.is_admin());

CREATE POLICY "Admins manage testimonials" ON public.testimonials
    FOR ALL USING (public.is_admin());

-- Payments (Users view/insert own, admins manage all)
CREATE POLICY "Users view own payments" ON public.payments
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Users can submit payment proofs" ON public.payments
    FOR INSERT TO authenticated
    WITH CHECK (
        auth.uid() = user_id
        AND status = 'pending'
        AND reviewed_at IS NULL
        AND paymob_transaction_id IS NULL
        AND paymob_order_id IS NULL
        AND method IN ('vodafone_cash', 'instapay', 'fawry')
    );

CREATE POLICY "Admins manage payments" ON public.payments
    FOR ALL USING (public.is_admin());

-- Site Settings (Public read, admin write)
CREATE POLICY "Public read site settings" ON public.site_settings
    FOR SELECT USING (TRUE);

CREATE POLICY "Admins update site settings" ON public.site_settings
    FOR ALL USING (public.is_admin());

-- Videos (Published videos viewable by all, admins manage all)
-- Videos (Server/Admin only via Next.js APIs; prevents direct PostgREST stream-ID leaks)
DROP POLICY IF EXISTS "videos_read_published" ON public.videos;
CREATE POLICY "videos_admin_select" ON public.videos
    FOR SELECT TO authenticated USING ((SELECT private.is_admin()));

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


-- ============================================================================
-- Atomic Promo Code Redemption RPC
-- ============================================================================
CREATE OR REPLACE FUNCTION public.redeem_promo_code_atomic(
  p_code TEXT,
  p_user_id UUID
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_trimmed TEXT;
  v_now TIMESTAMPTZ := pg_catalog.now();
  v_end TIMESTAMPTZ;
  v_promo public.promo_codes%ROWTYPE;
  v_sub public.subscriptions%ROWTYPE;
  v_tier TEXT;
  v_plan_title TEXT;
BEGIN
  v_trimmed := pg_catalog.btrim(COALESCE(p_code, ''));
  IF v_trimmed = '' THEN
    RETURN pg_catalog.jsonb_build_object(
      'success', FALSE,
      'code', 'INVALID_CODE',
      'message', 'يرجى إدخال رمز الكود'
    );
  END IF;

  SELECT *
  INTO v_promo
  FROM public.promo_codes
  WHERE pg_catalog.lower(code) = pg_catalog.lower(v_trimmed)
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN pg_catalog.jsonb_build_object(
      'success', FALSE,
      'code', 'NOT_FOUND',
      'message', 'كود الخصم غير موجود'
    );
  END IF;

  IF NOT COALESCE(v_promo.is_active, FALSE) THEN
    RETURN pg_catalog.jsonb_build_object(
      'success', FALSE,
      'code', 'INACTIVE',
      'message', 'هذا الكود غير مفعّل حالياً'
    );
  END IF;

  IF COALESCE(v_promo.times_used, 0) >= v_promo.max_uses THEN
    RETURN pg_catalog.jsonb_build_object(
      'success', FALSE,
      'code', 'MAX_USES_REACHED',
      'message', 'وصل هذا الكود للحد الأقصى لمرات الاستخدام'
    );
  END IF;

  IF v_promo.expires_at IS NOT NULL AND v_promo.expires_at <= v_now THEN
    RETURN pg_catalog.jsonb_build_object(
      'success', FALSE,
      'code', 'EXPIRED',
      'message', 'انتهت صلاحية هذا الكود'
    );
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.redemptions
    WHERE promo_code_id = v_promo.id
      AND user_id = p_user_id
  ) THEN
    RETURN pg_catalog.jsonb_build_object(
      'success', FALSE,
      'code', 'ALREADY_REDEEMED',
      'message', 'لقد استخدمت هذا الكود مسبقاً'
    );
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.subscriptions s
    WHERE s.user_id = p_user_id
      AND s.status = 'active'
      AND s.end_date > v_now
      AND (
        s.plan_type = 'monthly_all'
        OR (
          s.plan_type = v_promo.plan_type
          AND COALESCE(s.subject_id, '') = COALESCE(v_promo.subject_id, '')
          AND COALESCE(s.year_level, -1) = COALESCE(v_promo.year_level, -1)
        )
      )
  ) THEN
    RETURN pg_catalog.jsonb_build_object(
      'success', FALSE,
      'code', 'ACTIVE_SUBSCRIPTION_EXISTS',
      'message', 'لديك اشتراك نشط بالفعل يغطي هذه الباقة'
    );
  END IF;

  v_end := v_now + (COALESCE(v_promo.duration_days, 30) * INTERVAL '1 day');

  INSERT INTO public.redemptions (promo_code_id, user_id, redeemed_at)
  VALUES (v_promo.id, p_user_id, v_now);

  UPDATE public.promo_codes
  SET times_used = COALESCE(times_used, 0) + 1
  WHERE id = v_promo.id;

  INSERT INTO public.subscriptions (
    user_id, plan_type, subject_id, year_level, status,
    start_date, end_date, price_paid, payment_method, payment_ref
  )
  VALUES (
    p_user_id, v_promo.plan_type, v_promo.subject_id, v_promo.year_level, 'active',
    v_now, v_end, 0, 'code', 'CODE:' || v_promo.code
  )
  RETURNING * INTO v_sub;

  v_tier := CASE
    WHEN v_promo.plan_type IN ('basic', 'pro', 'ultimate') THEN v_promo.plan_type
    ELSE 'pro'
  END;

  UPDATE public.profiles
  SET subscription_tier = v_tier
  WHERE id = p_user_id;

  v_plan_title := CASE
    WHEN v_promo.plan_type = 'monthly_all' THEN 'الباقة الشهرية الشاملة'
    WHEN v_promo.plan_type = 'yearly_year' THEN 'باقة العام الدراسي'
    ELSE 'اشتراك مادة واحدة'
  END;

  RETURN pg_catalog.jsonb_build_object(
    'success', TRUE,
    'code', 'REDEEMED',
    'message', pg_catalog.format('تم تفعيل الاشتراك بنجاح بخصم %s%%! 🎉', COALESCE(v_promo.discount_percent, 100)),
    'discount_percent', COALESCE(v_promo.discount_percent, 100),
    'subscription', pg_catalog.jsonb_build_object(
      'id', v_sub.id,
      'userId', v_sub.user_id,
      'planType', v_sub.plan_type,
      'planTitleAr', v_plan_title,
      'subjectId', v_sub.subject_id,
      'yearLevel', v_sub.year_level,
      'startDate', v_sub.start_date,
      'endDate', v_sub.end_date,
      'status', v_sub.status,
      'paymentMethod', 'code',
      'pricePaid', 0,
      'transactionRef', v_sub.payment_ref
    )
  );
EXCEPTION
  WHEN unique_violation THEN
    RETURN pg_catalog.jsonb_build_object(
      'success', FALSE,
      'code', 'ALREADY_REDEEMED',
      'message', 'لقد استخدمت هذا الكود مسبقاً'
    );
END;
$$;

REVOKE ALL ON FUNCTION public.redeem_promo_code_atomic(TEXT, UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.redeem_promo_code_atomic(TEXT, UUID) TO service_role;


-- ============================================================================
-- Distributed Rate Limits Store
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.rate_limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 1,
  reset_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT pg_catalog.now()
);

ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.rate_limits FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.check_rate_limit_atomic(
  p_key TEXT,
  p_max_attempts INTEGER,
  p_window_ms BIGINT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_now TIMESTAMPTZ := pg_catalog.now();
  v_window INTERVAL := (GREATEST(p_window_ms, 1000)::TEXT || ' milliseconds')::INTERVAL;
  v_count INTEGER;
  v_reset_at TIMESTAMPTZ;
  v_retry_seconds INTEGER;
BEGIN
  INSERT INTO public.rate_limits (key, count, reset_at, updated_at)
  VALUES (p_key, 1, v_now + v_window, v_now)
  ON CONFLICT (key) DO UPDATE
  SET
    count = CASE
      WHEN public.rate_limits.reset_at <= v_now THEN 1
      ELSE public.rate_limits.count + 1
    END,
    reset_at = CASE
      WHEN public.rate_limits.reset_at <= v_now THEN v_now + v_window
      ELSE public.rate_limits.reset_at
    END,
    updated_at = v_now
  RETURNING count, reset_at INTO v_count, v_reset_at;

  IF v_count > p_max_attempts THEN
    v_retry_seconds := GREATEST(1, CEIL(EXTRACT(EPOCH FROM (v_reset_at - v_now)))::INTEGER);
    RETURN pg_catalog.jsonb_build_object(
      'allowed', FALSE,
      'remaining', 0,
      'retryAfterSeconds', v_retry_seconds
    );
  END IF;

  RETURN pg_catalog.jsonb_build_object(
    'allowed', TRUE,
    'remaining', GREATEST(0, p_max_attempts - v_count),
    'retryAfterSeconds', 0
  );
END;
$$;

REVOKE ALL ON FUNCTION public.check_rate_limit_atomic(TEXT, INTEGER, BIGINT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_rate_limit_atomic(TEXT, INTEGER, BIGINT) TO service_role;

-- ============================================================================
-- Lotus University Applied Health Sciences & Private ID Verification Security
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_profiles_faculty_verification
  ON public.profiles(faculty_type, verification_status);
CREATE INDEX IF NOT EXISTS idx_profiles_department_year
  ON public.profiles(department_id, year_level);
CREATE INDEX IF NOT EXISTS idx_subjects_faculty_dept_year
  ON public.subjects(faculty_type, department_id, year_level, display_order);

CREATE OR REPLACE FUNCTION public.protect_profile_sensitive_columns()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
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
    IF NEW.verification_status IS DISTINCT FROM OLD.verification_status
       OR NEW.verification_rejection_reason IS DISTINCT FROM OLD.verification_rejection_reason
       OR NEW.verified_at IS DISTINCT FROM OLD.verified_at
       OR NEW.verified_by IS DISTINCT FROM OLD.verified_by THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter verification fields.';
    END IF;
    IF OLD.verification_status = 'verified' AND (
       NEW.faculty_type IS DISTINCT FROM OLD.faculty_type
       OR NEW.department_id IS DISTINCT FROM OLD.department_id
       OR NEW.student_id_number IS DISTINCT FROM OLD.student_id_number
       OR NEW.student_id_card_path IS DISTINCT FROM OLD.student_id_card_path
       OR NEW.student_id_card_url IS DISTINCT FROM OLD.student_id_card_url
    ) THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Verified university identity fields are locked.';
    END IF;
    IF NEW.daily_answer_count < OLD.daily_answer_count
       AND NEW.daily_answer_date = OLD.daily_answer_date THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot decrement daily quota counters.';
    END IF;

    RETURN NEW;
END;
$function$;

REVOKE ALL ON FUNCTION public.protect_profile_sensitive_columns() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.protect_profile_sensitive_columns() TO service_role;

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

-- Private Bucket for Student ID Cards (student-ids)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('student-ids', 'student-ids', false, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']::text[])
ON CONFLICT (id) DO UPDATE SET public = false, file_size_limit = 5242880, allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp']::text[];
