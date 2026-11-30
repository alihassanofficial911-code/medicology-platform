import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { extractClientIp, checkRateLimitDistributed } from '@/lib/server/rate-limit';

export async function POST(request: NextRequest) {
  try {
    const ip = extractClientIp(request);
    const ipRate = await checkRateLimitDistributed(`forgot:ip:${ip}`, 5, 15 * 60 * 1000);
    if (!ipRate.allowed) {
      return NextResponse.json(
        {
          error: 'RATE_LIMITED',
          message: `تم تجاوز الحد المسموح للطلبات. يرجى المحاولة بعد ${ipRate.retryAfterSeconds} ثانية.`,
        },
        { status: 429, headers: { 'Retry-After': String(ipRate.retryAfterSeconds) } }
      );
    }

    const body = await request.json().catch(() => ({}));
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'INVALID_EMAIL', message: 'يرجى إدخال بريد إلكتروني صحيح' },
        { status: 400 }
      );
    }

    const emailRate = await checkRateLimitDistributed(`forgot:email:${email}`, 3, 15 * 60 * 1000);
    if (!emailRate.allowed) {
      return NextResponse.json(
        {
          error: 'RATE_LIMITED',
          message: `تم تجاوز الحد المسموح لهذا البريد. يرجى المحاولة بعد ${emailRate.retryAfterSeconds} ثانية.`,
        },
        { status: 429, headers: { 'Retry-After': String(emailRate.retryAfterSeconds) } }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (supabaseUrl && anonKey && !supabaseUrl.includes('your-project')) {
      const supabase = createClient(supabaseUrl, anonKey);
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${request.nextUrl.origin}/login`,
      });
      if (error) {
        console.warn('resetPasswordForEmail warning:', error.message);
      }
    }

    // Always return uniform 200 to prevent email enumeration
    return NextResponse.json({
      success: true,
      message: 'إذا كان البريد الإلكتروني مسجلاً لدينا، فسيصلك رابط إعادة تعيين كلمة المرور خلال دقائق.',
    });
  } catch (err) {
    console.error('Forgot password error:', err);
    return NextResponse.json(
      { error: 'INTERNAL_ERROR', message: 'تعذّر معالجة الطلب حالياً' },
      { status: 500 }
    );
  }
}
