import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بالوصول لإدارة الإيقافات' }, { status: 403 });
    }

    const suspended = await db.profiles.getSuspendedUsers();
    const topConsumers = await db.profiles.getTopApiConsumers(25);

    return NextResponse.json({
      success: true,
      suspendedUsers: suspended,
      topConsumers,
    });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to fetch suspensions' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بإدارة إيقاف الحسابات' }, { status: 403 });
    }

    const body = await request.json();
    const { action, userId, reason } = body;

    if (!userId) {
      return NextResponse.json({ error: 'معرف المستخدم مطلوب' }, { status: 400 });
    }

    if (action === 'unsuspend') {
      const ok = await db.profiles.unsuspendUser(userId);
      return NextResponse.json({
        success: ok,
        message: ok ? 'تم رفع الإيقاف عن الحساب بنجاح وإعادة تفعيل صلاحيات الاستخدام' : 'المستخدم غير موجود',
      });
    } else if (action === 'suspend') {
      const ok = await db.profiles.suspendUser(userId, reason || 'إيقاف يدوي بواسطة مسؤول النظام');
      return NextResponse.json({
        success: ok,
        message: ok ? 'تم إيقاف الحساب بنجاح' : 'المستخدم غير موجود',
      });
    }

    return NextResponse.json({ error: 'إجراء غير معروف. استخدم "unsuspend" أو "suspend"' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to process suspension action' }, { status: 500 });
  }
}
