// ============================================
// Server-Side Rate Limiter (Sliding Window + Supabase Distributed Store)
// ============================================
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitRecord>();

/**
 * Extract trusted client IP from Vercel/Cloudflare/proxy headers.
 */
export function extractClientIp(request: Request): string {
  const vercelIp = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim();
  if (vercelIp) return vercelIp;
  const cfIp = request.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp;
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (forwarded) return forwarded;
  return '127.0.0.1';
}

/**
 * Check and record a rate limit attempt
 * @param key unique identifier (e.g. `login:ip:email`)
 * @param maxAttempts maximum allowed attempts within window
 * @param windowMs window duration in milliseconds
 */
export function checkRateLimit(
  key: string,
  maxAttempts: number = 5,
  windowMs: number = 15 * 60 * 1000
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  const record = rateLimitStore.get(key);

  if (!record || now >= record.resetAt) {
    rateLimitStore.set(key, {
      count: 1,
      resetAt: now + windowMs,
    });
    return {
      allowed: true,
      remaining: maxAttempts - 1,
      retryAfterSeconds: 0,
    };
  }

  if (record.count >= maxAttempts) {
    const retryAfterSeconds = Math.ceil((record.resetAt - now) / 1000);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  record.count += 1;
  return {
    allowed: true,
    remaining: maxAttempts - record.count,
    retryAfterSeconds: 0,
  };
}

/**
 * Reset rate limit counter on successful action (e.g. successful login)
 */
export function resetRateLimit(key: string) {
  rateLimitStore.delete(key);
}

/**
 * Distributed rate limit backed by Supabase PostgreSQL (`public.rate_limits`).
 * Falls back to in-memory `checkRateLimit` when Supabase is not configured or unavailable.
 */
export async function checkRateLimitDistributed(
  key: string,
  maxAttempts: number = 5,
  windowMs: number = 15 * 60 * 1000
): Promise<{ allowed: boolean; remaining: number; retryAfterSeconds: number }> {
  if (isSupabaseServerConfigured && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin.rpc('check_rate_limit_atomic', {
        p_key: key,
        p_max_attempts: maxAttempts,
        p_window_ms: windowMs,
      });

      if (!error && data && typeof (data as any).allowed === 'boolean') {
        const res = data as { allowed: boolean; remaining: number; retryAfterSeconds: number };
        return {
          allowed: res.allowed,
          remaining: Number(res.remaining ?? 0),
          retryAfterSeconds: Number(res.retryAfterSeconds ?? 0),
        };
      }
    } catch {
      // Fall back to in-memory limiter if RPC is temporarily unreachable
    }
  }
  return checkRateLimit(key, maxAttempts, windowMs);
}

/**
 * Reset distributed rate limit counter on successful action.
 */
export async function resetRateLimitDistributed(key: string): Promise<void> {
  rateLimitStore.delete(key);
  if (isSupabaseServerConfigured && supabaseAdmin) {
    try {
      await supabaseAdmin.from('rate_limits').delete().eq('key', key);
    } catch {
      // Ignore cleanup errors
    }
  }
}

/**
 * Cleanup expired entries periodically
 */
if (typeof setInterval !== 'undefined') {
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, record] of rateLimitStore.entries()) {
      if (now >= record.resetAt) {
        rateLimitStore.delete(key);
      }
    }
  }, 5 * 60 * 1000);

  if (typeof (cleanupTimer as { unref?: () => void }).unref === 'function') {
    (cleanupTimer as { unref: () => void }).unref();
  }
}
