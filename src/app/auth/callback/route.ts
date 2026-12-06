import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { db } from '@/lib/db';
import { createToken, setAuthCookie, isConfiguredAdminEmail } from '@/lib/server/auth';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const error = searchParams.get('error');
  const errorDescription = searchParams.get('error_description');
  const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
  const userAgent = request.headers.get('user-agent') || 'Google Browser Session';

  if (error) {
    console.error('Google OAuth error callback:', error, errorDescription);
    const rawError = errorDescription || error;
    return NextResponse.redirect(
      new URL(`/login?error=${encodeURIComponent(rawError)}`, origin)
    );
  }

  if (!code) {
    return NextResponse.redirect(new URL('/login?error=no_auth_code', origin));
  }

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !anonKey || supabaseUrl.includes('your-project')) {
      return NextResponse.redirect(new URL('/login?error=supabase_not_configured', origin));
    }

    let data: any = null;
    let exchangeError: any = null;

    // 1. Try exchange with Next.js cookie-aware client (PKCE support)
    try {
      const cookieStore = cookies();
      const supabaseRoute = createRouteHandlerClient({ cookies: () => cookieStore });
      const res = await supabaseRoute.auth.exchangeCodeForSession(code);
      data = res.data;
      exchangeError = res.error;
    } catch (err: any) {
      exchangeError = err;
    }

    // 2. Fallback to standalone client if needed
    if (!data?.user) {
      try {
        const supabaseStandalone = createClient(supabaseUrl, anonKey);
        const res = await supabaseStandalone.auth.exchangeCodeForSession(code);
        if (res.data?.user) {
          data = res.data;
          exchangeError = null;
        } else if (res.error) {
          exchangeError = res.error;
        }
      } catch (err: any) {
        if (!exchangeError) exchangeError = err;
      }
    }

    if (exchangeError || !data?.user) {
      console.error('Code exchange failed:', exchangeError);
      return NextResponse.redirect(new URL('/login?error=oauth_exchange_failed', origin));
    }

    const authUser = data.user;
    const cleanEmail = (authUser.email || '').toLowerCase().trim();
    if (!cleanEmail) {
      return NextResponse.redirect(new URL('/login?error=no_email_returned', origin));
    }

    const name =
      authUser.user_metadata?.full_name ||
      authUser.user_metadata?.name ||
      authUser.user_metadata?.user_name ||
      cleanEmail.split('@')[0];

    const avatarUrl =
      authUser.user_metadata?.avatar_url ||
      authUser.user_metadata?.picture ||
      null;

    const isAdmin = isConfiguredAdminEmail(cleanEmail);
    const role = isAdmin ? 'admin' : 'student';

    // 1. Fetch student profile from Supabase PostgreSQL
    let profile: any = null;
    if (isSupabaseServerConfigured && supabaseAdmin) {
      const { data: p } = await supabaseAdmin
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .maybeSingle();
      profile = p;

      if (!profile) {
        const { data: pByEmail } = await supabaseAdmin
          .from('profiles')
          .select('*')
          .ilike('email', cleanEmail)
          .maybeSingle();
        profile = pByEmail;
      }
    }

    const isComplete = Boolean(
      (profile?.onboarding_completed || profile?.onboardingCompleted) &&
      profile?.university &&
      profile.university !== 'كلية الطب البشري' &&
      (profile?.year_level || profile?.academic_year || profile?.yearLevel)
    );

    // 2. Create or update profile in public.profiles
    if (isSupabaseServerConfigured && supabaseAdmin) {
      if (!profile) {
        await supabaseAdmin.from('profiles').upsert({
          id: authUser.id,
          email: cleanEmail,
          name: name,
          full_name: name,
          avatar: avatarUrl,
          role: role,
          university: null,
          year_level: 1,
          academic_year: 1,
          onboarding_completed: false,
          status: 'active',
          subscription_tier: 'free',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          last_active_at: new Date().toISOString(),
        });
      } else {
        const updates: any = {
          last_active_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        if (avatarUrl && !profile.avatar) updates.avatar = avatarUrl;
        if (name && (!profile.name || profile.name === 'طالب')) {
          updates.name = name;
          updates.full_name = name;
        }
        await supabaseAdmin.from('profiles').update(updates).eq('id', profile.id);
      }
    }

    // Sync with local db cache
    let localProfile = await db.profiles.findById(authUser.id);
    if (!localProfile) {
      localProfile = await db.profiles.findByEmail(cleanEmail);
    }
    if (!localProfile) {
      await db.profiles.create({
        id: authUser.id,
        name,
        email: cleanEmail,
        role: role as any,
        facultyType: (profile?.faculty_type as any) || 'medicine',
        departmentId: profile?.department_id || undefined,
        yearLevel: profile?.year_level || 1,
        university: profile?.university || '',
        studentIdNumber: profile?.student_id_number || undefined,
        studentIdCardPath: profile?.student_id_card_path || undefined,
        verificationStatus: (profile?.verification_status as any) || 'unverified',
        onboardingCompleted: isComplete,
        avatar: avatarUrl || undefined,
        createdAt: new Date().toISOString(),
        lastLoginDate: new Date().toISOString(),
      });
    }

    // Security: Admin accounts with TOTP enabled cannot bypass 2FA via OAuth callback
    const hasTotpEnabled = Boolean(profile?.totp_enabled || (localProfile as any)?.totpEnabled);
    if (role === 'admin' && hasTotpEnabled) {
      return NextResponse.redirect(
        new URL('/login?error=admin_totp_required&redirect=/admin', origin)
      );
    }

    // 3. Register device session
    const deviceId = `dev_google_${Math.random().toString(36).substring(2, 9)}`;
    const deviceName = 'متصفح Google OAuth';
    await db.devices.registerDevice(
      authUser.id,
      deviceId,
      deviceName,
      ip,
      userAgent,
      true,
      role
    );

    // 4. Create Session Token and Set HTTP-only Cookie
    const token = createToken({
      userId: authUser.id,
      email: cleanEmail,
      role: role as any,
      deviceId,
    });

    // 5. Determine redirection
    const isPendingLotus =
      profile?.faculty_type === 'applied_health_lotus' &&
      profile?.verification_status !== 'verified' &&
      isComplete;
    const redirectPath = isPendingLotus
      ? '/verification-pending'
      : isComplete
      ? '/subjects'
      : '/onboarding';
    const response = NextResponse.redirect(new URL(redirectPath, origin));

    // Set official session cookies (med_auth_token, med_token, med_session, sb-access-token)
    setAuthCookie(response, token);
    if (data.session?.access_token) {
      response.cookies.set('sb-access-token', data.session.access_token, {
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 72 * 3600,
        httpOnly: false,
      });
    }

    return response;
  } catch (err) {
    console.error('Auth callback unhandled error:', err);
    return NextResponse.redirect(new URL('/login?error=oauth_internal_error', origin));
  }
}
