import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بالوصول لإدارة طلبات الاسترجاع' }, { status: 403 });
    }

    const refunds = await db.refunds.getAll();
    return NextResponse.json({ success: true, refunds });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to fetch refunds' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بمراجعة طلبات الاسترجاع' }, { status: 403 });
    }

    const body = await request.json();
    const { refundId, status, adminNote } = body;

    if (!refundId || !['approved', 'rejected'].includes(status)) {
      return NextResponse.json({ error: 'معرف الطلب والحالة (approved/rejected) مطلوبة' }, { status: 400 });
    }

    const success = await db.refunds.review(refundId, status, adminNote);
    if (!success) {
      return NextResponse.json({ error: 'طلب الاسترجاع غير موجود' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: status === 'approved' ? 'تمت الموافقة على طلب الاسترجاع وإلغاء الاشتراك' : 'تم رفض طلب الاسترجاع',
    });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to review refund' }, { status: 500 });
  }
}
