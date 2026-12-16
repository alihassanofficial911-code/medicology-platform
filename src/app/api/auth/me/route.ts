import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ user: null }, { headers: { 'Cache-Control': 'private, no-store' } });
    }

    const subscriptions = await db.subscriptions.getActive(auth.user.id);
    const devices = await db.devices.findByUserId(auth.user.id);

    const u = auth.user as any;
    return NextResponse.json({
      user: {
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        isAdmin: u.role === 'admin',
        facultyType: u.facultyType || 'medicine',
        departmentId: u.departmentId || undefined,
        yearLevel: u.yearLevel,
        university: u.university,
        studentIdNumber: u.studentIdNumber || undefined,
        studentIdCardPath: u.studentIdCardPath || undefined,
        verificationStatus: u.verificationStatus || 'unverified',
        verificationRejectionReason: u.verificationRejectionReason || undefined,
        verifiedAt: u.verifiedAt || undefined,
        avatar: u.avatar,
        streak: u.streak ?? 0,
        onboardingCompleted: Boolean(u.onboardingCompleted),
        mustChangePassword: Boolean(u.mustChangePassword),
        createdAt: u.createdAt,
        lastLoginDate: u.lastLoginDate,
        totpEnabled: Boolean(u.totpEnabled),
        subscriptions,
        activeDevices: devices.map((d) => ({
          ...d,
          isCurrent: d.deviceId === auth.session.deviceId,
        })),
      },
    }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to verify session' }, { status: 500 });
  }
}
