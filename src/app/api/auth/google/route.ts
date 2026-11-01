import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { db } from '@/lib/db';
import { createToken, setAuthCookie } from '@/lib/server/auth';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey || supabaseUrl.includes('your-project')) {
    return NextResponse.redirect(new URL('/login?google_dialog=true', origin));
  }

  try {
    const supabase = createClient(supabaseUrl, anonKey);
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${origin}/auth/callback`,
      },
    });

    if (error || !data.url) {
      return NextResponse.redirect(new URL('/login?google_dialog=true', origin));
    }

    // Ping check if provider is enabled
    try {
      const pingCheck = await fetch(data.url, { method: 'HEAD', redirect: 'manual' });
      if (pingCheck.status === 400) {
        return NextResponse.redirect(new URL('/login?google_dialog=true', origin));
      }
    } catch {}

    return NextResponse.redirect(data.url);
  } catch {
    return NextResponse.redirect(new URL('/login?google_dialog=true', origin));
  }
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
    const userAgent = request.headers.get('user-agent') || 'Google Browser Session';
    const body = await request.json();
    const { email, name } = body;

    const cleanEmail = typeof email === 'string' ? email.toLowerCase().trim() : '';
    let cleanName = typeof name === 'string' ? name.trim() : '';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        {
          success: false,
          error: 'يرجى إدخال بريد إلكتروني صحيح من Google (Gmail)',
          errorEn: 'Please enter a valid Google email address',
        },
        { status: 400 }
      );
    }

    if (!cleanName) {
      const prefix = cleanEmail.split('@')[0];
      cleanName = `د. ${prefix.replace(/[._-]/g, ' ')}`;
    }

    let userId: string | undefined;

    // 1. Supabase Auth synchronization (guarantees real auth.users record)
    if (isSupabaseServerConfigured && supabaseAdmin) {
      try {
        const { data: usersData } = await supabaseAdmin.auth.admin.listUsers();
        const existingSbUser = usersData?.users?.find(
          (u) => u.email?.toLowerCase() === cleanEmail
        );

        if (existingSbUser) {
          userId = existingSbUser.id;
        } else {
          const tempPassword = `GAuth_${crypto.randomUUID().substring(0, 12)}!2026`;
          const { data: created, error: createError } = await supabaseAdmin.auth.admin.createUser({
            email: cleanEmail,
            password: tempPassword,
            email_confirm: true,
            user_metadata: {
              full_name: cleanName,
              name: cleanName,
              role: cleanEmail === 'alihassanofficial911@gmail.com' ? 'admin' : 'student',
              provider: 'google',
            },
          });

          if (!createError && created?.user) {
            userId = created.user.id;
          }
        }
      } catch (err) {
        console.warn('Supabase auth search/create warning:', err);
      }
    }

    // 2. Profile lookup & verification
    let profile: any = null;
    if (userId) {
      profile = await db.profiles.findById(userId);
    }
    if (!profile) {
      profile = await db.profiles.findByEmail(cleanEmail);
      if (profile && !userId) {
        userId = profile.id;
      }
    }

    if (!userId) {
      userId = crypto.randomUUID();
    }

    const isExistingComplete = Boolean(
      (profile?.onboardingCompleted || profile?.onboarding_completed) &&
      profile?.university &&
      (profile?.yearLevel || profile?.year_level || profile?.academic_year)
    );

    if (!profile) {
      // Create new profile record with onboardingCompleted = false
      profile = await db.profiles.create({
        id: userId,
        name: cleanName,
        email: cleanEmail,
        role: cleanEmail === 'alihassanofficial911@gmail.com' ? 'admin' : 'student',
        yearLevel: 1,
        university: '',
        onboardingCompleted: false,
        streak: 1,
        createdAt: new Date().toISOString(),
        lastLoginDate: new Date().toISOString(),
      });

      if (isSupabaseServerConfigured && supabaseAdmin) {
        await supabaseAdmin.from('profiles').upsert({
          id: userId,
          email: cleanEmail,
          name: cleanName,
          full_name: cleanName,
          role: cleanEmail === 'alihassanofficial911@gmail.com' ? 'admin' : 'student',
          university: null,
          year_level: 1,
          academic_year: 1,
          onboarding_completed: false,
          status: 'active',
          subscription_tier: 'free',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }
    } else {
      await db.profiles.update(userId, { lastLoginDate: new Date().toISOString() });
      if (isSupabaseServerConfigured && supabaseAdmin) {
        await supabaseAdmin
          .from('profiles')
          .update({ last_active_at: new Date().toISOString() })
          .eq('id', userId);
      }
    }

    // Determine target redirect
    const redirectTo = isExistingComplete ? '/subjects' : '/onboarding';

    // 3. Register device session
    const deviceId = `dev_google_${Math.random().toString(36).substring(2, 9)}`;
    const deviceName = 'متصفح Google Sign-In';
    await db.devices.registerDevice(
      userId,
      deviceId,
      deviceName,
      ip,
      userAgent,
      true,
      profile.role || 'student'
    );

    // 4. Create Token and Set Cookie
    const token = createToken({
      userId,
      email: cleanEmail,
      role: profile.role || 'student',
      deviceId,
    });

    const response = NextResponse.json({
      success: true,
      token,
      user: {
        id: userId,
        name: profile.name || cleanName,
        email: cleanEmail,
        role: profile.role || 'student',
        isAdmin: cleanEmail === 'alihassanofficial911@gmail.com' || profile.role === 'admin',
        yearLevel: profile.yearLevel || 1,
        university: profile.university,
        phone: profile.phone,
        studyGoal: profile.studyGoal,
        onboardingCompleted: isExistingComplete,
      },
      redirectTo,
    });

    setAuthCookie(response, token);
    return response;
  } catch (error: any) {
    console.error('Google sign-in API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'حدث خطأ أثناء معالجة تسجيل الدخول بحساب Google',
        errorEn: 'An error occurred while processing Google Sign-In',
      },
      { status: 500 }
    );
  }
}
