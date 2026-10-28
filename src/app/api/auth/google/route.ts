import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const origin = request.nextUrl.origin;

    if (!supabaseUrl || !anonKey || supabaseUrl.includes('your-project')) {
      // In local dev without live Supabase credentials, provide seamless mock Google auth redirect
      return NextResponse.redirect(new URL('/auth/callback?mock_google=true', origin));
    }

    const supabase = createClient(supabaseUrl, anonKey);
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${origin}/auth/callback`,
      },
    });

    if (error || !data.url) {
      console.warn('Supabase Google OAuth not active:', error);
      return NextResponse.redirect(new URL('/login?notice=google_pending', origin));
    }

    // Ping check or redirect safely without exposing black JSON error page
    try {
      const pingCheck = await fetch(data.url, { method: 'HEAD', redirect: 'manual' });
      if (pingCheck.status === 400) {
        return NextResponse.redirect(new URL('/login?notice=google_pending', origin));
      }
    } catch {}

    return NextResponse.redirect(data.url);
  } catch (err) {
    console.warn('Google OAuth route error:', err);
    return NextResponse.redirect(new URL('/login?notice=google_pending', request.nextUrl.origin));
  }
}
