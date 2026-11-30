-- ==============================================================================
-- MIGRATION: 20261126_paymob_hardening.sql
-- Description:
-- 1. Enforce DB-level UNIQUE constraint on payments.paymob_transaction_id
--    and partial UNIQUE index on subscriptions.payment_ref for Paymob transactions
-- 2. Extend payments.status check constraint to allow 'refunded' and 'voided'
-- 3. Add public.unmatched_payments table (admin-only RLS) for Paymob webhooks
--    missing valid user metadata (replaces silent dummy user fallback)
-- Repeatable Migration: Safe to run multiple times
-- ==============================================================================

-- 1. Unique constraint on Paymob transaction ID (NULLs remain allowed for manual transfers)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'payments_paymob_transaction_id_key'
          AND conrelid = 'public.payments'::regclass
    ) THEN
        ALTER TABLE public.payments
            ADD CONSTRAINT payments_paymob_transaction_id_key UNIQUE (paymob_transaction_id);
    END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_payments_paymob_order_id
    ON public.payments (paymob_order_id)
    WHERE paymob_order_id IS NOT NULL;

-- 2. Unique partial index on subscriptions.payment_ref for Paymob transactions
CREATE UNIQUE INDEX IF NOT EXISTS idx_subscriptions_paymob_ref_unique
    ON public.subscriptions (payment_ref)
    WHERE payment_ref LIKE 'PAYMOB:%';

-- 3. Allow 'refunded' and 'voided' statuses in public.payments
ALTER TABLE public.payments DROP CONSTRAINT IF EXISTS payments_status_check;
ALTER TABLE public.payments
    ADD CONSTRAINT payments_status_check
    CHECK (status IN ('pending', 'completed', 'rejected', 'refunded', 'voided'));

-- 4. Unmatched Paymob payments audit table for manual admin review
CREATE TABLE IF NOT EXISTS public.unmatched_payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    provider TEXT NOT NULL DEFAULT 'paymob',
    transaction_id TEXT NOT NULL,
    order_id TEXT,
    amount_cents INTEGER NOT NULL DEFAULT 0,
    currency TEXT NOT NULL DEFAULT 'EGP',
    plan_type TEXT,
    reason TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending_review' CHECK (status IN ('pending_review', 'resolved', 'ignored')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (provider, transaction_id)
);

ALTER TABLE public.unmatched_payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "unmatched_payments_admin_only" ON public.unmatched_payments;
CREATE POLICY "unmatched_payments_admin_only" ON public.unmatched_payments
    FOR ALL
    USING ((SELECT private.is_admin()))
    WITH CHECK ((SELECT private.is_admin()));
