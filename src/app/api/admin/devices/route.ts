import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdminRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'userId مطلوب' }, { status: 400 });
    }

    const switches = await db.devices.getStudentSwitchHistory(userId);
    const devices = await db.devices.findByUserId(userId);

    return NextResponse.json({
      success: true,
      devices,
      switches,
    });
  } catch (err) {
    return NextResponse.json({ error: 'حدث خطأ في الخادم' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAdminRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 403 });
    }

    const body = await request.json();
    const { studentId, reason } = body;

    if (!studentId) {
      return NextResponse.json({ error: 'studentId مطلوب' }, { status: 400 });
    }

    const resetSuccess = await db.devices.adminResetStudentDevices(
      studentId,
      auth.user.id,
      reason || 'إعادة ضبط أجهزة الطالب من لوحة الإدارة'
    );

    return NextResponse.json({
      success: resetSuccess,
      message: 'تمت إعادة ضبط أجهزة الطالب بنجاح وإلغاء قفل التبديل',
    });
  } catch (err) {
    return NextResponse.json({ error: 'حدث خطأ في الخادم' }, { status: 500 });
  }
}
