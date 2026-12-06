import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';
import { validateOrderSelection, sanitizePaymobError } from '@/lib/server/paymob';
import { captureException } from '@/lib/server/error-logger';

export const dynamic = 'force-dynamic';

const PAYMOB_BASE_URL = 'https://accept.paymob.com/api';

function parseUserNameParts(fullName: string): { firstName: string; lastName: string } {
  const parts = (fullName || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: 'Medicology', lastName: 'Student' };
  if (parts.length === 1) return { firstName: parts[0], lastName: 'Student' };
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') };
}

export async function POST(request: NextRequest) {
  try {
    // 1. Strict server-side session authentication — never trust client userId
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json(
        { error: 'UNAUTHORIZED', message: 'يرجى تسجيل الدخول أولاً لإتمام الدفع الإلكتروني' },
        { status: 401 }
      );
    }

    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'INVALID_JSON', message: 'صيغة الطلب غير صالحة' },
        { status: 400 }
      );
    }

    // 2. Server-side validation of planType, subjectId, yearLevel, and canonical price
    const selection = validateOrderSelection({
      planType: body?.planType,
      subjectId: body?.subjectId,
      yearLevel: body?.yearLevel,
    });

    if (!selection.valid) {
      return NextResponse.json(
        { error: selection.code, message: selection.error },
        { status: 400 }
      );
    }

    const paymentMethod = body?.paymentMethod === 'wallet' ? 'wallet' : 'card';

    const paymobApiKey = process.env.PAYMOB_API_KEY?.trim();
    const integrationIdRaw =
      paymentMethod === 'wallet'
        ? process.env.PAYMOB_INTEGRATION_ID_WALLET?.trim()
        : process.env.PAYMOB_INTEGRATION_ID_CARD?.trim();
    const iframeId = process.env.PAYMOB_IFRAME_ID?.trim() || process.env.NEXT_PUBLIC_PAYMOB_IFRAME_ID?.trim();

    if (!paymobApiKey || paymobApiKey.includes('placeholder') || !integrationIdRaw) {
      return NextResponse.json(
        {
          error: 'PAYMOB_NOT_CONFIGURED',
          message: 'بوابة الدفع الإلكتروني غير مفعلة حالياً على الخادم',
        },
        { status: 503 }
      );
    }

    const integrationId = Number.parseInt(integrationIdRaw, 10);
    if (!Number.isInteger(integrationId) || integrationId <= 0) {
      return NextResponse.json(
        { error: 'PAYMOB_MISCONFIGURED', message: 'معرف تكامل Paymob غير صالح' },
        { status: 503 }
      );
    }

    if (paymentMethod === 'card' && (!iframeId || iframeId.includes('placeholder'))) {
      return NextResponse.json(
        { error: 'PAYMOB_NOT_CONFIGURED', message: 'معرف شاشة الدفع (iFrame) غير مضبوط' },
        { status: 503 }
      );
    }

    // 3. Create server-tracked pending order BEFORE invoking Paymob
    const merchantOrderId = `MED_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const pendingPayment = await db.payments.createPaymobPendingOrder({
      userId: auth.user.id,
      userName: auth.user.name,
      userEmail: auth.user.email,
      planType: selection.planType,
      subjectId: selection.subjectId,
      yearLevel: selection.yearLevel,
      amountCents: selection.amountCents,
      method: paymentMethod === 'wallet' ? 'paymob_wallet' : 'paymob_card',
      merchantOrderId,
    });

    // 4. Paymob Step 1: Auth Token
    const authRes = await fetch(`${PAYMOB_BASE_URL}/auth/tokens`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ api_key: paymobApiKey }),
      signal: AbortSignal.timeout(10000),
    });

    if (!authRes.ok) {
      return NextResponse.json(
        { error: 'PAYMOB_AUTH_FAILED', message: 'تعذر الاتصال ببوابة الدفع الإلكتروني' },
        { status: 502 }
      );
    }
    const authData = await authRes.json();
    const paymobToken = authData?.token;
    if (!paymobToken) {
      return NextResponse.json(
        { error: 'PAYMOB_AUTH_FAILED', message: 'استجابة غير صالحة من بوابة الدفع' },
        { status: 502 }
      );
    }

    // 5. Paymob Step 2: Order Registration with canonical server-computed amount_cents
    const orderRes = await fetch(`${PAYMOB_BASE_URL}/ecommerce/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        auth_token: paymobToken,
        delivery_needed: false,
        amount_cents: String(selection.amountCents),
        currency: 'EGP',
        merchant_order_id: merchantOrderId,
        items: [
          {
            name: `Medicology ${selection.planType}`,
            amount_cents: String(selection.amountCents),
            description:
              selection.subjectId ||
              (selection.yearLevel
                ? selection.yearLevel === 6
                  ? 'Internship & EMLE (5+2)'
                  : `Year ${selection.yearLevel}`
                : 'All Access'),
            quantity: '1',
          },
        ],
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!orderRes.ok) {
      return NextResponse.json(
        { error: 'PAYMOB_ORDER_FAILED', message: 'تعذر إنشاء طلب الدفع الإلكتروني' },
        { status: 502 }
      );
    }
    const orderData = await orderRes.json();
    const paymobOrderId = orderData?.id ? String(orderData.id) : '';
    if (!paymobOrderId) {
      return NextResponse.json(
        { error: 'PAYMOB_ORDER_FAILED', message: 'لم يتم استلام رقم الطلب من بوابة الدفع' },
        { status: 502 }
      );
    }

    await db.payments.updatePaymobOrderId(pendingPayment.id, paymobOrderId);

    // 6. Paymob Step 3: Payment Key using strictly authenticated user profile
    const { firstName, lastName } = parseUserNameParts(auth.user.name);
    const keyRes = await fetch(`${PAYMOB_BASE_URL}/acceptance/payment_keys`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        auth_token: paymobToken,
        amount_cents: String(selection.amountCents),
        expiration: 3600,
        order_id: paymobOrderId,
        billing_data: {
          apartment: 'NA',
          email: auth.user.email,
          floor: 'NA',
          first_name: firstName,
          street: 'NA',
          building: 'NA',
          phone_number: auth.user.phone || '+201000000000',
          shipping_method: 'NA',
          postal_code: 'NA',
          city: 'Cairo',
          country: 'EG',
          last_name: lastName,
          state: 'Cairo',
          extra_description: auth.user.id,
        },
        currency: 'EGP',
        integration_id: integrationId,
        lock_order_when_paid: true,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!keyRes.ok) {
      return NextResponse.json(
        { error: 'PAYMOB_KEY_FAILED', message: 'تعذر إصدار مفتاح الدفع الإلكتروني' },
        { status: 502 }
      );
    }
    const keyData = await keyRes.json();
    const paymentKey = keyData?.token;
    if (!paymentKey) {
      return NextResponse.json(
        { error: 'PAYMOB_KEY_FAILED', message: 'لم يتم استلام مفتاح الدفع من Paymob' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      orderId: paymobOrderId,
      merchantOrderId,
      paymentKey,
      iframeUrl:
        paymentMethod === 'card' && iframeId
          ? `https://accept.paymob.com/api/acceptance/iframes/${iframeId}?payment_token=${paymentKey}`
          : undefined,
      amountCents: selection.amountCents,
      currency: 'EGP',
    });
  } catch (err) {
    const safeErr = sanitizePaymobError(err);
    await captureException(new Error(safeErr.message), {
      route: '/api/payments/paymob/create-order',
      method: 'POST',
      statusCode: 500,
      tags: { integration: 'paymob' },
      extra: { errorName: safeErr.name, ...(safeErr.code ? { errorCode: safeErr.code } : {}) },
    });
    return NextResponse.json(
      { error: 'INTERNAL_ERROR', message: 'حدث خطأ أثناء تجهيز طلب الدفع' },
      { status: 500 }
    );
  }
}
