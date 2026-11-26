import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { SubscriptionPlanType, YearLevel } from '@/lib/types';
import { verifyPaymobHMAC } from '@/lib/server/paymob';

export const dynamic = 'force-dynamic';

const EXPECTED_PLAN_PRICES_CENTS: Record<SubscriptionPlanType, number> = {
  monthly_all: 14900, // 149 EGP
  yearly_year: 49900, // 499 EGP
  single_subject: 5900, // 59 EGP
};

export async function POST(request: NextRequest) {
  try {
    const hmacSecret = process.env.PAYMOB_HMAC_SECRET;
    const { searchParams } = new URL(request.url);
    const receivedHmac = searchParams.get('hmac') || '';

    const body = await request.json();
    const obj = body.obj || body;

    // 1. Verify HMAC Timing-Safely (Phase D3) — fail closed if the secret is unset
    if (!hmacSecret) {
      console.error('[SECURITY] PAYMOB_HMAC_SECRET is not configured. Rejecting webhook (fail closed).');
      return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 });
    }
    const isValid = verifyPaymobHMAC(obj, receivedHmac, hmacSecret);
    if (!isValid) {
      console.warn('[SECURITY] Paymob Webhook HMAC Verification Failed');
      return NextResponse.json({ error: 'HMAC signature verification failed' }, { status: 401 });
    }

    const isSuccess = Boolean(obj.success === true || obj.success === 'true');
    const transactionId = String(obj.id || '');
    const orderId = String(obj.order?.id || '');
    const amountCents = parseInt(String(obj.amount_cents || '0'), 10);
    const currency = String(obj.currency || '').toUpperCase();

    // 2. Extract Plan Metadata
    const customData = obj.order?.merchant_order_id || obj.data || {};
    const userId = customData.userId || obj.order?.shipping_data?.extra_description || 'usr_paymob_auto';
    const userEmail = customData.userEmail || obj.order?.shipping_data?.email || 'student@paymob.eg';
    const userName =
      customData.userName ||
      `${obj.order?.shipping_data?.first_name || ''} ${obj.order?.shipping_data?.last_name || ''}`.trim() ||
      'طالب مفعل عبر Paymob';
    const planType: SubscriptionPlanType = customData.planType || 'monthly_all';
    const subjectId = customData.subjectId;
    const yearLevel = customData.yearLevel ? (parseInt(customData.yearLevel) as YearLevel) : undefined;

    // 3. Verify Currency and Amount (Phase D3)
    if (currency !== 'EGP') {
      console.warn(`[SECURITY] Invalid transaction currency: ${currency}, expected: EGP`);
      return NextResponse.json(
        { error: 'INVALID_CURRENCY', message: 'Transactions must be in EGP' },
        { status: 400 }
      );
    }

    const expectedAmount = EXPECTED_PLAN_PRICES_CENTS[planType] || 14900;
    if (amountCents !== expectedAmount) {
      console.warn(`[SECURITY] Amount mismatch: received ${amountCents} cents, expected ${expectedAmount} for ${planType}`);
      return NextResponse.json(
        {
          error: 'AMOUNT_MISMATCH',
          message: `Transaction amount (${amountCents}) does not match plan price (${expectedAmount})`,
        },
        { status: 400 }
      );
    }

    if (isSuccess) {
      // 4. Idempotent Subscription Activation
      const subscription = await db.payments.handlePaymobSuccess({
        orderId,
        transactionId,
        amountCents,
        userId,
        userEmail,
        userName,
        planType,
        subjectId,
        yearLevel,
      });

      return NextResponse.json({
        success: true,
        message: 'Paymob transaction processed and subscription granted idempotently',
        subscriptionId: subscription.id,
      });
    }

    return NextResponse.json({
      success: false,
      message: 'Transaction was not successful',
    });
  } catch (err) {
    console.error('Paymob webhook error:', err);
    return NextResponse.json({ error: 'Internal webhook error' }, { status: 500 });
  }
}
