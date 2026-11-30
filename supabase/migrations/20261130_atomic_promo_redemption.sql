-- ============================================================================
-- Atomic Promo Code Redemption & Stacking Prevention
-- ============================================================================

-- 1. Ensure unique constraint on redemptions(promo_code_id, user_id)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = 'public.redemptions'::regclass
      AND conname = 'redemptions_promo_code_id_user_id_key'
  ) THEN
    ALTER TABLE public.redemptions
      ADD CONSTRAINT redemptions_promo_code_id_user_id_key
      UNIQUE (promo_code_id, user_id);
  END IF;
END;
$$;

-- 2. Atomic promo code redemption RPC (runs in a single transaction with row lock)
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

  -- Lock the promo code row to serialize concurrent redemptions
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

  -- Prevent duplicate redemption by the same user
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

  -- Prevent stacking an overlapping active subscription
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

  -- 1. Record redemption
  INSERT INTO public.redemptions (promo_code_id, user_id, redeemed_at)
  VALUES (v_promo.id, p_user_id, v_now);

  -- 2. Increment usage counter
  UPDATE public.promo_codes
  SET times_used = COALESCE(times_used, 0) + 1
  WHERE id = v_promo.id;

  -- 3. Create subscription
  INSERT INTO public.subscriptions (
    user_id,
    plan_type,
    subject_id,
    year_level,
    status,
    start_date,
    end_date,
    price_paid,
    payment_method,
    payment_ref
  )
  VALUES (
    p_user_id,
    v_promo.plan_type,
    v_promo.subject_id,
    v_promo.year_level,
    'active',
    v_now,
    v_end,
    0,
    'code',
    'CODE:' || v_promo.code
  )
  RETURNING * INTO v_sub;

  -- 4. Update profile subscription tier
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
