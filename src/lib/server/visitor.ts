import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const VISITOR_COOKIE_NAME = 'med_visitor_sig';
const globalForVisitor = globalThis as unknown as { __devVisitorSecret?: string };

function getVisitorSecret(): string {
  const envSecret = process.env.JWT_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) return envSecret;
  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      'CRITICAL SECURITY ERROR: JWT_SECRET environment variable must be configured in production.'
    );
  }
  if (!globalForVisitor.__devVisitorSecret) {
    globalForVisitor.__devVisitorSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalForVisitor.__devVisitorSecret;
}

// Track new visitor sessions per IP to prevent clearing cookies to reset trials
// Limit: max 10 fresh visitor sessions per IP per 24 hours
const ipVisitorCreationTracker = new Map<string, { count: number; date: string }>();

function signVisitorId(id: string): string {
  const hmac = crypto.createHmac('sha256', getVisitorSecret()).update(id).digest('base64url');
  return `${id}.${hmac}`;
}

function verifyVisitorId(cookieValue: string): string | null {
  try {
    const parts = cookieValue.split('.');
    if (parts.length !== 2) return null;
    const [id, hmac] = parts;
    const expected = crypto.createHmac('sha256', getVisitorSecret()).update(id).digest('base64url');
    if (crypto.timingSafeEqual(Buffer.from(hmac), Buffer.from(expected))) {
      return id;
    }
    return null;
  } catch {
    return null;
  }
}

export function getVisitorIdentity(request: NextRequest): {
  visitorId: string;
  isNew: boolean;
  rateLimitBlocked: boolean;
  rawCookieToSet?: string;
} {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
  const cookieVal = request.cookies.get(VISITOR_COOKIE_NAME)?.value;

  if (cookieVal) {
    const verified = verifyVisitorId(cookieVal);
    if (verified) {
      return { visitorId: verified, isNew: false, rateLimitBlocked: false };
    }
  }

  // Check IP limit for fresh guest sessions today
  const today = new Date().toISOString().split('T')[0];
  const ipRecord = ipVisitorCreationTracker.get(ip);

  if (ipRecord && ipRecord.date === today) {
    if (ipRecord.count >= 15) {
      // Reached max guest sessions from this IP today
      return {
        visitorId: `blocked_${ip.replace(/[^a-zA-Z0-9]/g, '_')}`,
        isNew: false,
        rateLimitBlocked: true,
      };
    }
    ipRecord.count += 1;
  } else {
    ipVisitorCreationTracker.set(ip, { count: 1, date: today });
  }

  // Create new signed visitor identity
  const newId = `vis_${Date.now().toString(36)}_${crypto.randomBytes(6).toString('hex')}`;
  const signed = signVisitorId(newId);

  return {
    visitorId: newId,
    isNew: true,
    rateLimitBlocked: false,
    rawCookieToSet: signed,
  };
}

export function attachVisitorCookie(response: NextResponse, signedCookieValue: string) {
  response.cookies.set(VISITOR_COOKIE_NAME, signedCookieValue, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 30 * 86400, // 30 days
  });
}
