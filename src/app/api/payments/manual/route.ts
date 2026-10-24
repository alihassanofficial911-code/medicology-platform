import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'يرجى تسجيل الدخول أولاً لإرسال طلب الاشتراك' }, { status: 401 });
    }

    const body = await request.json();
    const { planType, subjectId, yearLevel, amount, method, senderNumber, transferRef, proofImageUrl } = body;

    if (!planType || !amount || !method) {
      return NextResponse.json({ error: 'يرجى تقديم تفاصيل الباقة والمبلغ وطريقة الدفع' }, { status: 400 });
    }

    try {
      const payment = await db.payments.createManual({
        userId: auth.user.id,
        userName: auth.user.name,
        userEmail: auth.user.email,
        planType,
        subjectId,
        yearLevel,
        amount,
        method,
        senderNumber,
        transferRef,
        proofImageUrl,
      });

      return NextResponse.json({
        success: true,
        message: 'تم إرسال طلب الدفع بنجاح! سيتم مراجعة التحويل وتفعيل الحساب خلال دقائق.',
        payment,
      });
    } catch (createErr: any) {
      if (createErr.message?.includes('DUPLICATE_TRANSFER_REF')) {
        return NextResponse.json(
          {
            error: 'DUPLICATE_TRANSFER_REF',
            message: 'رقم الحوالة أو إثبات التحويل مستخدم مسبقاً في طلب آخر.',
          },
          { status: 400 }
        );
      }
      throw createErr;
    }
  } catch (err) {
    console.error('Manual payment error:', err);
    return NextResponse.json({ error: 'حدث خطأ في تسجيل طلب الدفع' }, { status: 500 });
  }
}
