import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey || supabaseUrl.includes('your-project')) {
    return NextResponse.redirect(new URL('/login?error=oauth_not_configured', origin));
  }

  try {
    const supabase = createClient(supabaseUrl, anonKey);
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${origin}/auth/callback`,
        queryParams: {
          prompt: 'select_account',
        },
      },
    });

    if (error || !data.url) {
      console.error('Google OAuth init error:', error);
      return NextResponse.redirect(new URL('/login?error=oauth_init_failed', origin));
    }

    return NextResponse.redirect(data.url);
  } catch (err: any) {
    console.error('Google OAuth route error:', err);
    return NextResponse.redirect(new URL('/login?error=oauth_init_failed', origin));
  }
}

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      error: 'METHOD_NOT_ALLOWED',
      message: 'Direct POST sign-in is disabled. Use GET /api/auth/google for verified OAuth sign-in.',
    },
    {
      status: 405,
      headers: { Allow: 'GET' },
    }
  );
}
