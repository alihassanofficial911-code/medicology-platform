import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { extractClientIp, checkRateLimitDistributed } from '@/lib/server/rate-limit';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'يرجى تسجيل الدخول أولاً لتفعيل كود الخصم' }, { status: 401 });
    }

    const clientIp = extractClientIp(request);
    const rate = await checkRateLimitDistributed(`promo:redeem:${auth.user.id}:${clientIp}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: 'RATE_LIMITED',
          message: `تم تجاوز الحد المسموح لمحاولات تفعيل الأكواد. يرجى المحاولة بعد ${rate.retryAfterSeconds} ثانية.`,
          retryAfterSeconds: rate.retryAfterSeconds,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json();
    const { code } = body;

    if (!code || typeof code !== 'string') {
      return NextResponse.json({ error: 'يرجى إدخال رمز الكود' }, { status: 400 });
    }

    const result = await db.promoCodes.redeem(code, auth.user);
    if (!result.success) {
      return NextResponse.json({ error: result.message }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: result.message,
      subscription: result.subscription,
    });
  } catch (err) {
    console.error('Promo redeem error:', err);
    return NextResponse.json({ error: 'حدث خطأ أثناء معالجة كود الخصم' }, { status: 500 });
  }
}
