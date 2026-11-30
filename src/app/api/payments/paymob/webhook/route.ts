import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyPaymobHMAC, validateOrderSelection, parseValidYearLevel, SENTINEL_PAYMOB_USER_IDS, sanitizePaymobError } from '@/lib/server/paymob';
import { captureException, captureMessage } from '@/lib/server/error-logger';

export const dynamic = 'force-dynamic';

function parseBool(value: unknown): boolean {
  return value === true || value === 'true';
}

interface ParsedWebhookMetadata {
  userId?: string;
  userEmail?: string;
  userName?: string;
  planType?: unknown;
  subjectId?: unknown;
  yearLevel?: unknown;
  merchantOrderId?: string;
}

function extractWebhookMetadata(obj: any): ParsedWebhookMetadata {
  const rawMerchantOrder = obj?.order?.merchant_order_id;
  let merchantObj: Record<string, any> = {};
  let merchantOrderId: string | undefined;

  if (typeof rawMerchantOrder === 'string') {
    const trimmed = rawMerchantOrder.trim();
    merchantOrderId = trimmed || undefined;
    if (trimmed.startsWith('{')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (parsed && typeof parsed === 'object') {
          merchantObj = parsed;
        }
      } catch {
        // Treat plain string as an order reference ID
      }
    }
  } else if (rawMerchantOrder && typeof rawMerchantOrder === 'object') {
    merchantObj = rawMerchantOrder;
  }

  const dataObj = obj?.data && typeof obj.data === 'object' ? obj.data : {};
  const shippingData = obj?.order?.shipping_data && typeof obj.order.shipping_data === 'object'
    ? obj.order.shipping_data
    : {};

  const rawUserId = merchantObj.userId || dataObj.userId || shippingData.extra_description;
  const userId = typeof rawUserId === 'string' ? rawUserId.trim() : undefined;

  const rawEmail = merchantObj.userEmail || dataObj.userEmail || shippingData.email;
  const userEmail = typeof rawEmail === 'string' ? rawEmail.trim() : undefined;

  const shippingFullName = `${shippingData.first_name || ''} ${shippingData.last_name || ''}`.trim();
  const rawName = merchantObj.userName || dataObj.userName || shippingFullName;
  const userName = typeof rawName === 'string' && rawName.trim() ? rawName.trim() : 'طالب مفعل عبر Paymob';

  return {
    userId,
    userEmail,
    userName,
    planType: merchantObj.planType ?? dataObj.planType,
    subjectId: merchantObj.subjectId ?? dataObj.subjectId,
    yearLevel: merchantObj.yearLevel ?? dataObj.yearLevel,
    merchantOrderId,
  };
}

export async function POST(request: NextRequest) {
  try {
    const hmacSecret = process.env.PAYMOB_HMAC_SECRET?.trim();
    if (!hmacSecret) {
      await captureMessage('Paymob webhook rejected: PAYMOB_HMAC_SECRET is not configured', 'error', {
        route: '/api/payments/paymob/webhook',
        method: 'POST',
      });
      return NextResponse.json(
        { error: 'WEBHOOK_MISCONFIGURED', message: 'Payment verification is not configured' },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);
    const receivedHmac = searchParams.get('hmac') || '';

    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'INVALID_JSON', message: 'Invalid JSON payload' }, { status: 400 });
    }

    const obj = body?.obj && typeof body.obj === 'object' ? body.obj : body;

    // 1. Verify Paymob HMAC-SHA512 timing-safely
    if (!verifyPaymobHMAC(obj, receivedHmac, hmacSecret)) {
      await captureMessage('Paymob webhook HMAC verification failed', 'warning', {
        route: '/api/payments/paymob/webhook',
        method: 'POST',
      });
      return NextResponse.json({ error: 'HMAC signature verification failed' }, { status: 401 });
    }

    const transactionId = obj?.id !== undefined && obj?.id !== null ? String(obj.id).trim() : '';
    const parentTransactionId =
      obj?.parent_transaction !== undefined && obj?.parent_transaction !== null
        ? String(obj.parent_transaction).trim()
        : undefined;
    const orderId = obj?.order?.id !== undefined && obj?.order?.id !== null ? String(obj.order.id).trim() : '';
    const amountCents = Number.parseInt(String(obj?.amount_cents ?? '0'), 10);
    const currency = String(obj?.currency || '').trim().toUpperCase();

    const isSuccess = parseBool(obj?.success);
    const isRefunded = parseBool(obj?.is_refunded);
    const isVoided = parseBool(obj?.is_voided);
    const isPending = parseBool(obj?.pending);
    const isError = parseBool(obj?.error_occured);

    if (!transactionId) {
      return NextResponse.json({ error: 'MISSING_TRANSACTION_ID' }, { status: 400 });
    }

    if (currency !== 'EGP') {
      await captureMessage(`Paymob webhook rejected: invalid currency ${currency}`, 'warning', {
        route: '/api/payments/paymob/webhook',
        method: 'POST',
        extra: { transactionId, orderId },
      });
      return NextResponse.json(
        { error: 'INVALID_CURRENCY', message: 'Transactions must be in EGP' },
        { status: 400 }
      );
    }

    // 2. Handle Refunded / Voided events BEFORE success handling so refunded transactions revoke access
    if (isRefunded || isVoided) {
      const revocation = await db.payments.handlePaymobRefundOrVoid({
        transactionId,
        parentTransactionId,
        orderId,
        amountCents: Number.isFinite(amountCents) ? amountCents : undefined,
        isRefunded,
        isVoided,
      });

      await captureMessage(
        `Paymob transaction ${isRefunded ? 'refunded' : 'voided'} processed`,
        'warning',
        {
          route: '/api/payments/paymob/webhook',
          method: 'POST',
          extra: {
            transactionId,
            orderId,
            found: revocation.found,
            revokedCount: revocation.revokedCount,
            alreadyRevoked: revocation.alreadyRevoked,
          },
        }
      );

      return NextResponse.json({
        success: true,
        status: isRefunded ? 'refunded' : 'voided',
        revokedCount: revocation.revokedCount,
        alreadyRevoked: revocation.alreadyRevoked,
      });
    }

    if (isPending) {
      return NextResponse.json({
        success: false,
        pending: true,
        message: 'Transaction is still pending',
      });
    }

    if (!isSuccess || isError) {
      return NextResponse.json({
        success: false,
        message: 'Transaction was not successful',
      });
    }

    if (!orderId) {
      return NextResponse.json({ error: 'MISSING_ORDER_ID' }, { status: 400 });
    }

    // 3. Resolve authoritative order metadata (server pending record first, never dummy user fallback)
    const meta = extractWebhookMetadata(obj);
    const serverOrder = await db.payments.findPaymobOrder(orderId, meta.merchantOrderId);

    const resolvedUserId = serverOrder?.userId || meta.userId;
    const isSentinelUser = !resolvedUserId || SENTINEL_PAYMOB_USER_IDS.has(resolvedUserId.toLowerCase());
    const resolvedProfile = !isSentinelUser && resolvedUserId
      ? await db.profiles.findById(resolvedUserId)
      : null;

    if (!resolvedUserId || isSentinelUser || !resolvedProfile) {
      const reason = !resolvedUserId || isSentinelUser
        ? 'MISSING_OR_SENTINEL_USER_ID'
        : 'USER_PROFILE_NOT_FOUND';

      await db.payments.recordUnmatchedPaymobEvent({
        transactionId,
        orderId,
        amountCents: Number.isFinite(amountCents) ? amountCents : 0,
        currency,
        planType: typeof meta.planType === 'string' ? meta.planType : undefined,
        reason,
      });

      await captureMessage('Unmatched Paymob payment received without valid user attribution', 'warning', {
        route: '/api/payments/paymob/webhook',
        method: 'POST',
        extra: { transactionId, orderId, amountCents, currency, reason },
      });

      return NextResponse.json(
        {
          success: false,
          error: 'UNMATCHED_PAYMENT',
          message: 'Payment recorded for manual review; missing or invalid user attribution',
        },
        { status: 422 }
      );
    }

    // 4. Validate planType, subjectId, and yearLevel strictly (no silent fallback)
    const rawYearLevel = serverOrder?.yearLevel ?? meta.yearLevel;
    const yearCheck = parseValidYearLevel(rawYearLevel);
    if (!yearCheck.valid) {
      return NextResponse.json(
        { error: 'INVALID_YEAR_LEVEL', message: yearCheck.error },
        { status: 400 }
      );
    }

    const selection = validateOrderSelection({
      planType: serverOrder?.planType ?? meta.planType,
      subjectId: serverOrder?.subjectId ?? meta.subjectId,
      yearLevel: yearCheck.yearLevel,
    });

    if (!selection.valid) {
      await db.payments.recordUnmatchedPaymobEvent({
        transactionId,
        orderId,
        amountCents: Number.isFinite(amountCents) ? amountCents : 0,
        currency,
        planType: typeof meta.planType === 'string' ? meta.planType : undefined,
        reason: selection.code,
      });

      await captureMessage(`Paymob webhook rejected: ${selection.code}`, 'warning', {
        route: '/api/payments/paymob/webhook',
        method: 'POST',
        extra: { transactionId, orderId, code: selection.code },
      });

      return NextResponse.json(
        { error: selection.code, message: selection.error },
        { status: 400 }
      );
    }

    // 5. Verify exact paid amount against server order / canonical price
    const expectedAmountCents = serverOrder?.amountCents || selection.amountCents;
    if (!Number.isFinite(amountCents) || amountCents !== expectedAmountCents) {
      await captureMessage('Paymob webhook amount mismatch', 'warning', {
        route: '/api/payments/paymob/webhook',
        method: 'POST',
        extra: { transactionId, orderId, amountCents, expectedAmountCents, planType: selection.planType },
      });
      return NextResponse.json(
        {
          error: 'AMOUNT_MISMATCH',
          message: `Transaction amount (${amountCents}) does not match expected price (${expectedAmountCents})`,
        },
        { status: 400 }
      );
    }

    // 6. Idempotent Subscription Activation
    const paymobMethod: 'paymob_card' | 'paymob_wallet' =
      obj?.source_data?.type === 'wallet' ? 'paymob_wallet' : 'paymob_card';

    const subscription = await db.payments.handlePaymobSuccess({
      orderId,
      transactionId,
      amountCents,
      userId: resolvedProfile.id,
      userEmail: resolvedProfile.email || meta.userEmail || '',
      userName: resolvedProfile.name || meta.userName || 'طالب مفعل عبر Paymob',
      planType: selection.planType,
      subjectId: selection.subjectId,
      yearLevel: selection.yearLevel,
      method: paymobMethod,
    });

    return NextResponse.json({
      success: true,
      message: 'Paymob transaction processed and subscription granted idempotently',
      subscriptionId: subscription.id,
    });
  } catch (err) {
    const safeErr = sanitizePaymobError(err);
    await captureException(new Error(safeErr.message), {
      route: '/api/payments/paymob/webhook',
      method: 'POST',
      statusCode: 500,
      tags: { integration: 'paymob' },
      extra: { errorName: safeErr.name, ...(safeErr.code ? { errorCode: safeErr.code } : {}) },
    });
    return NextResponse.json({ error: 'Internal webhook error' }, { status: 500 });
  }
}
