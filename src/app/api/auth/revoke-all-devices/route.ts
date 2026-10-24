import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest, clearAuthCookie } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'يرجى تسجيل الدخول' }, { status: 401 });
    }

    await db.devices.revokeAllDevices(auth.user.id);

    const response = NextResponse.json({
      success: true,
      message: 'تم تسجيل الخروج من جميع الأجهزة بنجاح',
    });

    clearAuthCookie(response);
    return response;
  } catch (err) {
    return NextResponse.json({ error: 'حدث خطأ في الخادم' }, { status: 500 });
  }
}
