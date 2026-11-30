import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بالوصول (يتطلب صلاحية مدير)' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') as 'pending' | 'completed' | 'rejected' | undefined;
    const payments = await db.payments.getAll(status);

    return NextResponse.json({ success: true, payments });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch payments' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بتنفيذ هذا الإجراء' }, { status: 403 });
    }

    const body = await request.json();
    const { paymentId, status, adminNote } = body;

    if (!paymentId || !['completed', 'rejected'].includes(status)) {
      return NextResponse.json({ error: 'Missing paymentId or invalid status' }, { status: 400 });
    }

    const result = await db.payments.reviewPayment(paymentId, status, adminNote);
    if (!result.success) {
      if (result.error === 'ALREADY_REVIEWED') {
        return NextResponse.json(
          {
            error: 'ALREADY_REVIEWED',
            message: 'تمت مراجعة طلب الدفع هذا مسبقاً ولا يمكن معالجته مرة أخرى',
          },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: 'Payment request not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: status === 'completed' ? 'تم اعتماد الدفع وتفعيل اشتراك الطالب بنجاح! 🎉' : 'تم رفض طلب الدفع.',
      subscription: result.subscription,
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to process payment review' }, { status: 500 });
  }
}
