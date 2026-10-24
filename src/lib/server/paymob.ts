import crypto from 'crypto';

/**
 * Paymob HMAC-SHA512 verification helper
 */
export function verifyPaymobHMAC(obj: any, receivedHmac: string, hmacSecret: string): boolean {
  if (!hmacSecret || !receivedHmac) return false;

  const concatenatedString = [
    obj.amount_cents ?? '',
    obj.created_at ?? '',
    obj.currency ?? '',
    obj.error_occured ?? '',
    obj.has_parent_transaction ?? '',
    obj.id ?? '',
    obj.integration_id ?? '',
    obj.is_3d_secure ?? '',
    obj.is_auth ?? '',
    obj.is_capture ?? '',
    obj.is_refunded ?? '',
    obj.is_standalone_payment ?? '',
    obj.is_voided ?? '',
    obj.order?.id ?? '',
    obj.owner ?? '',
    obj.pending ?? '',
    obj.source_data?.pan ?? '',
    obj.source_data?.sub_type ?? '',
    obj.source_data?.type ?? '',
    obj.success ?? '',
  ].join('');

  const calculatedHmac = crypto
    .createHmac('sha512', hmacSecret)
    .update(concatenatedString)
    .digest('hex');

  try {
    return crypto.timingSafeEqual(
      Buffer.from(calculatedHmac.toLowerCase()),
      Buffer.from(receivedHmac.toLowerCase())
    );
  } catch {
    return false;
  }
}
