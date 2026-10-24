import { NextRequest, NextResponse } from 'next/server';
import { getAuthSessionFromRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const session = getAuthSessionFromRequest(request);
    if (session && session.deviceId) {
      await db.devices.revokeDevice(session.userId, session.deviceId);
    }

    const response = NextResponse.json({ success: true, message: 'تم تسجيل الخروج بنجاح' });
    response.cookies.delete('med_auth_token');
    return response;
  } catch (err) {
    return NextResponse.json({ error: 'Failed to logout' }, { status: 500 });
  }
}
