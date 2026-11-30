import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ user: null });
    }

    const subscriptions = await db.subscriptions.getActive(auth.user.id);
    const devices = await db.devices.findByUserId(auth.user.id);

    return NextResponse.json({
      user: {
        ...auth.user,
        isAdmin: auth.user.role === 'admin',
        subscriptions,
        activeDevices: devices.map((d) => ({
          ...d,
          isCurrent: d.deviceId === auth.session.deviceId,
        })),
      },
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to verify session' }, { status: 500 });
  }
}
