import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بالوصول (يتطلب صلاحية مدير)' }, { status: 403 });
    }

    const settings = await db.siteSettings.get();
    return NextResponse.json({ success: true, settings });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بتعديل إعدادات الموقع' }, { status: 403 });
    }

    const body = await request.json();
    const updated = await db.siteSettings.update(body);

    return NextResponse.json({
      success: true,
      message: 'تم حفظ إعدادات الموقع بنجاح',
      settings: updated,
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}
