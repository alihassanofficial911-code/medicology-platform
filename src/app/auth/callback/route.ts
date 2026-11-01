import { NextRequest, NextResponse } from 'next/server';
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { createToken, setAuthCookie } from '@/lib/server/auth';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const origin = requestUrl.origin;

  if (!code) {
    return NextResponse.redirect(new URL('/login', origin));
  }

  try {
    const cookieStore = cookies();
    const supabase = createRouteHandlerClient({ cookies: () => cookieStore });
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (error || !data.session?.user) {
      console.error('OAuth exchange error:', error);
      return NextResponse.redirect(new URL('/login', origin));
    }

    const sessionUser = data.session.user;
    const email = (sessionUser.email || '').toLowerCase().trim();
    const fullName =
      sessionUser.user_metadata?.full_name ||
      sessionUser.user_metadata?.name ||
      email.split('@')[0];
    const avatarUrl =
      sessionUser.user_metadata?.avatar_url ||
      sessionUser.user_metadata?.picture ||
      null;

    // Query public.profiles to check if profile exists and onboarding_completed status
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', sessionUser.id)
      .maybeSingle();

    let targetPath = '/onboarding';

    if (!profile) {
      // If profile does NOT exist: Insert new record into profiles with onboarding_completed: false
      await supabase.from('profiles').insert({
        id: sessionUser.id,
        email: email,
        name: fullName,
        full_name: fullName,
        avatar_url: avatarUrl,
        avatar: avatarUrl,
        role: email === 'alihassanofficial911@gmail.com' ? 'admin' : 'student',
        onboarding_completed: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      // Synchronize with local fallback database if applicable
      await db.profiles.create({
        id: sessionUser.id,
        name: fullName,
        email: email,
        role: email === 'alihassanofficial911@gmail.com' ? 'admin' : 'student',
        yearLevel: 1,
        university: '',
        onboardingCompleted: false,
        streak: 1,
        createdAt: new Date().toISOString(),
        lastLoginDate: new Date().toISOString(),
      }).catch(() => {});

      targetPath = '/onboarding';
    } else if (!profile.onboarding_completed) {
      // If profile exists but onboarding_completed is false
      targetPath = '/onboarding';
    } else {
      // If profile exists and onboarding_completed is true
      targetPath = '/subjects';
    }

    // Set custom session cookies for application-wide authentication compatibility
    const token = createToken({
      userId: sessionUser.id,
      email: email,
      role: (profile?.role || (email === 'alihassanofficial911@gmail.com' ? 'admin' : 'student')) as any,
      deviceId: `dev_google_${Math.random().toString(36).substring(2, 9)}`,
    });

    const response = NextResponse.redirect(new URL(targetPath, origin));
    setAuthCookie(response, token);
    return response;
  } catch (err) {
    console.error('Error during auth callback processing:', err);
    return NextResponse.redirect(new URL('/login', origin));
  }
}
