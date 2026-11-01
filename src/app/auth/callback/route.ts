import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { db } from '@/lib/db';
import { createToken, setAuthCookie } from '@/lib/server/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const mockGoogle = searchParams.get('mock_google');
  const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
  const userAgent = request.headers.get('user-agent') || 'Browser';

  try {
    let email = '';
    let name = '';
    let emailVerified = false;

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (code && supabaseUrl && anonKey && !supabaseUrl.includes('your-project')) {
      const supabase = createClient(supabaseUrl, anonKey);
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);

      if (error || !data.user) {
        console.error('Code exchange failed:', error);
        return NextResponse.redirect(new URL('/login?error=oauth_exchange_failed', origin));
      }

      email = data.user.email || '';
      name =
        data.user.user_metadata?.full_name ||
        data.user.user_metadata?.name ||
        email.split('@')[0];
      emailVerified = Boolean(
        data.user.user_metadata?.email_verified ?? (data.user.confirmed_at ? true : false)
      );
    } else if (mockGoogle) {
      // Local development test identity
      email = 'student.google@kasralainy.edu.eg';
      name = 'د. عبد الرحمن Google';
      emailVerified = true;
    } else {
      return NextResponse.redirect(new URL('/login?error=no_auth_code', origin));
    }

    if (!email) {
      return NextResponse.redirect(new URL('/login?error=no_email_returned', origin));
    }

    const cleanEmail = email.toLowerCase().trim();

    // 1. Account Linking & Security Check (Phase B2)
    let user = await db.profiles.findByEmail(cleanEmail);

    if (user) {
      // Do not link if email is not verified by Google
      if (!emailVerified) {
        return NextResponse.redirect(
          new URL(
            '/login?error=' +
              encodeURIComponent('البريد الإلكتروني غير مؤكد من مزود الخدمة (Google). يرجى تأكيده أولاً.'),
            origin
          )
        );
      }
    } else {
      // Auto-provision profile: STRICTLY role = 'student' (Never admin through OAuth)
      user = await db.profiles.create({
        name: name || cleanEmail.split('@')[0],
        email: cleanEmail,
        role: 'student', // Never admin
        yearLevel: 1,
        university: 'كلية الطب البشري',
        streak: 1,
        createdAt: new Date().toISOString(),
        lastLoginDate: new Date().toISOString(),
      });
    }

    // 2. Single Active Device Management
    const deviceId = `dev_google_${Math.random().toString(36).substring(2, 9)}`;
    const deviceName = 'متصفح Google OAuth';

    const deviceResult = await db.devices.registerDevice(
      user.id,
      deviceId,
      deviceName,
      ip,
      userAgent,
      true, // Auto-replace or register
      user.role
    );

    // 3. Create Session Token and Set HTTP-only Cookie
    const token = createToken({
      userId: user.id,
      email: user.email,
      role: user.role || 'student',
      deviceId,
    });

    const isComplete = Boolean(
      user.onboardingCompleted ||
      (user.university && user.university !== 'كلية الطب البشري' && user.yearLevel)
    );
    const redirectPath = isComplete ? '/subjects' : '/onboarding';
    const response = NextResponse.redirect(new URL(redirectPath, origin));
    setAuthCookie(response, token);

    return response;
  } catch (err) {
    console.error('Auth callback error:', err);
    return NextResponse.redirect(new URL('/login?error=oauth_internal_error', origin));
  }
}
