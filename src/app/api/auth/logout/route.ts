import { NextRequest, NextResponse } from 'next/server';
import { getAuthSessionFromRequest, clearAuthCookie } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const session = await getAuthSessionFromRequest(request);
    if (session && session.deviceId) {
      await db.devices.revokeDevice(session.userId, session.deviceId);
    }

    const response = NextResponse.json({ success: true, message: 'تم تسجيل الخروج بنجاح' });
    clearAuthCookie(response);
    return response;
  } catch (err) {
    return NextResponse.json({ error: 'Failed to logout' }, { status: 500 });
  }
}
