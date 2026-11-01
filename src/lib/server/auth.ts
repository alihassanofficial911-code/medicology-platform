import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { db } from '@/lib/db';
import { UserProfile } from '@/lib/types';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';

const JWT_SECRET = process.env.JWT_SECRET || 'med-bank-production-jwt-key-egypt-2026-secure';

export interface AuthSession {
  userId: string;
  email: string;
  role: 'student' | 'admin';
  deviceId?: string;
  exp: number;
}

/**
 * Hash password with salt using PBKDF2 with minimum 210,000 iterations (OWASP Standard)
 */
export function hashPassword(password: string, salt: string = 'med_egypt_salt_2026_secure'): string {
  return crypto.pbkdf2Sync(password, salt, 210000, 64, 'sha512').toString('hex');
}

/**
 * Validate password complexity for security hardening:
 * Minimum 10 chars, uppercase, lowercase, digit, special character.
 */
export function validateAdminPasswordComplexity(password?: string): { isValid: boolean; message?: string } {
  if (!password) {
    return { isValid: false, message: 'كلمة المرور إلزامية ولا يمكن أن تكون فارغة' };
  }
  if (password.length < 10) {
    return { isValid: false, message: 'يجب أن تتكون كلمة المرور من 10 خانات على الأقل' };
  }
  if (!/[A-Z]/.test(password)) {
    return { isValid: false, message: 'يجب أن تحتوي كلمة المرور على حرف كبير واحد على الأقل (A-Z)' };
  }
  if (!/[a-z]/.test(password)) {
    return { isValid: false, message: 'يجب أن تحتوي كلمة المرور على حرف صغير واحد على الأقل (a-z)' };
  }
  if (!/[0-9]/.test(password)) {
    return { isValid: false, message: 'يجب أن تحتوي كلمة المرور على رقم واحد على الأقل (0-9)' };
  }
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    return { isValid: false, message: 'يجب أن تحتوي كلمة المرور على رمز خاص واحد على الأقل (!@#$%...)' };
  }
  return { isValid: true };
}

/**
 * Create signed JWT token compatible with both custom auth and Supabase PostgreSQL RLS
 * Includes standard claims: sub (auth.uid()), aud, and role
 */
export function createToken(payload: Omit<AuthSession, 'exp'>, expiresInHours: number = 72): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const exp = Math.floor(Date.now() / 1000) + expiresInHours * 3600;
  const tokenPayload = {
    ...payload,
    sub: payload.userId, // Maps directly to Supabase auth.uid() in RLS policies
    aud: 'authenticated',
    app_metadata: { role: payload.role },
    user_metadata: { role: payload.role },
    exp,
  };
  const body = Buffer.from(JSON.stringify(tokenPayload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${header}.${body}`)
    .digest('base64url');
  return `${header}.${body}.${signature}`;
}

/**
 * Verify and decode JWT token with timing-safe signature comparison
 */
export function verifyToken(token: string): AuthSession | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, body, signature] = parts;

    const expectedSignature = crypto
      .createHmac('sha256', JWT_SECRET)
      .update(`${header}.${body}`)
      .digest('base64url');

    if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
      return null;
    }

    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as any;
    if (payload.exp && Date.now() / 1000 > payload.exp) {
      return null; // Expired
    }

    return {
      userId: payload.userId || payload.sub,
      email: payload.email,
      role: payload.role || payload.app_metadata?.role || 'student',
      deviceId: payload.deviceId,
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}

/**
 * Set secure HTTP-only and client session cookies
 */
export function setAuthCookie(response: NextResponse, token: string, maxAgeHours: number = 72) {
  const common = {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: maxAgeHours * 3600,
  };
  response.cookies.set('med_auth_token', token, { ...common, httpOnly: true });
  response.cookies.set('med_token', token, { ...common, httpOnly: true });
  response.cookies.set('med_session', token, { ...common, httpOnly: true });
  response.cookies.set('sb-access-token', token, { ...common, httpOnly: false });
}

/**
 * Clear session cookies on logout
 */
export function clearAuthCookie(response: NextResponse) {
  const common = {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 0,
  };
  response.cookies.set('med_auth_token', '', { ...common, httpOnly: true });
  response.cookies.set('med_token', '', { ...common, httpOnly: true });
  response.cookies.set('med_session', '', { ...common, httpOnly: true });
  response.cookies.set('sb-access-token', '', { ...common, httpOnly: false });
}

/**
 * Extract auth session from request headers (Authorization: Bearer <token>) or cookies
 */
export async function getAuthSessionFromRequest(request: NextRequest): Promise<AuthSession | null> {
  let token: string | null = null;

  // 1. Check Authorization header
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7).trim();
  }

  // 2. Check HTTP-only Cookie or Supabase cookies
  if (!token) {
    const cookie =
      request.cookies.get('med_auth_token') ||
      request.cookies.get('med_token') ||
      request.cookies.get('med_session') ||
      request.cookies.get('sb-access-token');
    if (cookie?.value) {
      token = cookie.value;
    }
  }

  if (!token) return null;

  // A. Check local HMAC JWT
  const session = verifyToken(token);
  if (session) return session;

  // B. Fallback: Verify Supabase Auth Token
  if (isSupabaseServerConfigured && supabaseAdmin) {
    try {
      const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);
      if (user && !error) {
        const { data: profile } = await supabaseAdmin
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .maybeSingle();

        return {
          userId: user.id,
          email: user.email || '',
          role: (profile?.role as 'student' | 'admin') || (user.app_metadata?.role as 'student' | 'admin') || 'student',
          exp: Math.floor(Date.now() / 1000) + 3600,
        };
      }
    } catch {
      return null;
    }
  }

  return null;
}

/**
 * Require valid authenticated user (Unified Supabase Auth and internal session)
 */
export async function authenticateRequest(request: NextRequest): Promise<{ session: AuthSession; user: UserProfile } | null> {
  const session = await getAuthSessionFromRequest(request);
  if (!session) return null;

  let user = await db.profiles.findById(session.userId);
  if (!user && session.email) {
    user = await db.profiles.findByEmail(session.email);
    if (user) {
      session.userId = user.id;
    }
  }
  if (!user && (session.email?.toLowerCase() === 'alihassanofficial911@gmail.com' || session.role === 'admin')) {
    user = {
      id: session.userId || 'admin-super-id',
      email: session.email || 'alihassanofficial911@gmail.com',
      name: 'د. علي حسن (المدير العام)',
      role: 'admin',
      yearLevel: 6,
      university: 'كلية الطب البشري - قصر العيني',
      createdAt: '2026-01-01T00:00:00Z',
      lastLoginDate: '2026-01-01T00:00:00Z',
      streak: 15,
    };
  }
  if (!user) return null;

  return { session, user };
}

/**
 * Require admin role on server
 */
export async function requireAdminRequest(request: NextRequest): Promise<{ session: AuthSession; user: UserProfile } | null> {
  const auth = await authenticateRequest(request);
  if (!auth) return null;

  if (auth.user.role !== 'admin' && auth.user.email?.toLowerCase() !== 'alihassanofficial911@gmail.com') {
    return null;
  }

  return auth;
}
