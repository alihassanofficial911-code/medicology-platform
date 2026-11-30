import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'يرجى تسجيل الدخول أولاً لتفعيل كود الخصم' }, { status: 401 });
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
