import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'يرجى تسجيل الدخول' }, { status: 401 });
    }

    const body = await request.json();
    const { userId, deviceId } = body;

    if (!userId || !deviceId) {
      return NextResponse.json({ error: 'Missing userId or deviceId' }, { status: 400 });
    }

    // Security Guard: Users can only revoke devices from their own account, unless admin
    if (auth.user.id !== userId && auth.user.role !== 'admin') {
      return NextResponse.json({ error: 'غير مصرح بتعديل أجهزة حساب آخر' }, { status: 403 });
    }

    const revoked = await db.devices.revokeDevice(userId, deviceId);
    const activeDevices = await db.devices.findByUserId(userId);

    return NextResponse.json({
      success: revoked,
      message: 'تم إزالة الجهاز بنجاح ويمكنك الآن تسجيل الدخول',
      activeDevices,
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to revoke device' }, { status: 500 });
  }
}
