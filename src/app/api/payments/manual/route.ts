import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';
import { validateOrderSelection, sanitizePaymobError } from '@/lib/server/paymob';
import { captureException } from '@/lib/server/error-logger';
import { sanitizeSafeUrl } from '@/lib/utils';

const ALLOWED_MANUAL_METHODS = new Set(['vodafone_cash', 'instapay', 'fawry']);

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'يرجى تسجيل الدخول أولاً لإرسال طلب الاشتراك' }, { status: 401 });
    }

    const body = await request.json();
    const { planType, subjectId, yearLevel, method, senderNumber, transferRef, proofImageUrl } = body;

    if (!planType || !method) {
      return NextResponse.json({ error: 'يرجى تقديم تفاصيل الباقة وطريقة الدفع' }, { status: 400 });
    }

    if (typeof method !== 'string' || !ALLOWED_MANUAL_METHODS.has(method)) {
      return NextResponse.json({ error: 'طريقة الدفع اليدوي غير صالحة' }, { status: 400 });
    }

    const selection = validateOrderSelection({ planType, subjectId, yearLevel });
    if (!selection.valid) {
      return NextResponse.json({ error: selection.error }, { status: 400 });
    }

    let safeProofUrl: string | undefined;
    if (typeof proofImageUrl === 'string' && proofImageUrl.trim()) {
      const sanitized = sanitizeSafeUrl(proofImageUrl);
      if (!sanitized) {
        return NextResponse.json(
          { error: 'INVALID_PROOF_URL', message: 'رابط إثبات الدفع غير صالح أو غير آمن' },
          { status: 400 }
        );
      }
      safeProofUrl = sanitized;
    }

    try {
      const payment = await db.payments.createManual({
        userId: auth.user.id,
        userName: auth.user.name,
        userEmail: auth.user.email,
        planType: selection.planType,
        subjectId: selection.subjectId,
        yearLevel: selection.yearLevel,
        amount: selection.amountEgp,
        method: method as 'vodafone_cash' | 'instapay' | 'fawry',
        senderNumber,
        transferRef,
        proofImageUrl: safeProofUrl,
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
    const safeErr = sanitizePaymobError(err);
    await captureException(new Error(safeErr.message), {
      route: '/api/payments/manual',
      method: 'POST',
      statusCode: 500,
    });
    return NextResponse.json({ error: 'حدث خطأ في تسجيل طلب الدفع' }, { status: 500 });
  }
}
