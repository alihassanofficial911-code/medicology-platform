import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest, validateAdminPasswordComplexity } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAdminRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'صلاحيات غير كافية - يتطلب حساب المدير' }, { status: 403 });
    }

    const body = await request.json();
    const { newPassword, confirmPassword } = body;

    if (!newPassword || newPassword !== confirmPassword) {
      return NextResponse.json({ error: 'كلمات المرور غير متطابقة' }, { status: 400 });
    }

    const validation = validateAdminPasswordComplexity(newPassword);
    if (!validation.isValid) {
      return NextResponse.json({ error: validation.message }, { status: 400 });
    }

    const updated = await db.profiles.setPassword(auth.user.id, newPassword);
    if (!updated) {
      return NextResponse.json({ error: 'فشل تحديث كلمة المرور' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: 'تم تغيير كلمة مرور المدير بنجاح وتأمين الحساب',
    });
  } catch (err) {
    console.error('Change admin password error:', err);
    return NextResponse.json({ error: 'حدث خطأ في الخادم' }, { status: 500 });
  }
}
