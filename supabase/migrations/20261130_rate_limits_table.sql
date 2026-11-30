-- ============================================================================
-- Distributed Rate Limits Store (PostgreSQL / Vercel Serverless)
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
