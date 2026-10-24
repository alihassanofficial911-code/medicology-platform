import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, deviceId } = body;

    if (!userId || !deviceId) {
      return NextResponse.json({ error: 'Missing userId or deviceId' }, { status: 400 });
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
