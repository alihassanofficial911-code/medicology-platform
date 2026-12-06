import crypto from 'crypto';
import { SubscriptionPlanType, YearLevel } from '@/lib/types';
import { allSubjectsCatalog } from '@/lib/sample-data';
import { redactPII } from '@/lib/server/error-logger';

export const VALID_PLAN_TYPES: readonly SubscriptionPlanType[] = [
  'monthly_all',
  'yearly_year',
  'single_subject',
] as const;

export const VALID_YEAR_LEVELS: readonly YearLevel[] = [1, 2, 3, 4, 5, 6] as const;

export const PLAN_PRICES_EGP: Record<SubscriptionPlanType, number> = {
  monthly_all: 149,
  yearly_year: 499,
  single_subject: 59,
};

export const PLAN_PRICES_CENTS: Record<SubscriptionPlanType, number> = {
  monthly_all: 14900,
  yearly_year: 49900,
  single_subject: 5900,
};

export const SENTINEL_PAYMOB_USER_IDS = new Set([
  'usr_paymob_auto',
  'student@paymob.eg',
  'anonymous',
  'guest',
]);

/**
 * Type guard verifying planType is one of the canonical subscription plan types.
 */
export function isValidPlanType(value: unknown): value is SubscriptionPlanType {
  return typeof value === 'string' && (VALID_PLAN_TYPES as readonly string[]).includes(value);
}

/**
 * Strictly parses and validates yearLevel against the Egyptian 5+2 medical system:
 * - 1..5: Academic study years (Year 1 to Year 5)
 * - 6 (or 'internship'): 2-Year Clinical Internship & EMLE Track (backward-compatible integer 6)
 * Returns { valid: true, yearLevel: undefined } only when value is omitted/empty.
 */
export function parseValidYearLevel(value: unknown): {
  valid: boolean;
  yearLevel?: YearLevel;
  error?: string;
} {
  if (value === undefined || value === null || value === '') {
    return { valid: true, yearLevel: undefined };
  }

  if (typeof value === 'string' && value.trim().toLowerCase() === 'internship') {
    return { valid: true, yearLevel: 6 };
  }

  let parsed: number;
  if (typeof value === 'number') {
    parsed = value;
  } else if (typeof value === 'string' && /^\d+$/.test(value.trim())) {
    parsed = Number.parseInt(value.trim(), 10);
  } else {
    return {
      valid: false,
      error: 'Invalid yearLevel: must be Academic Year 1-5 or 6 (Internship/EMLE 5+2)',
    };
  }

  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 6) {
    return {
      valid: false,
      error: 'Invalid yearLevel: must be between 1 and 5 (or 6 for Internship/EMLE 5+2)',
    };
  }

  return { valid: true, yearLevel: parsed as YearLevel };
}

export type ValidatedOrderSelection =
  | {
      valid: true;
      planType: SubscriptionPlanType;
      subjectId?: string;
      yearLevel?: YearLevel;
      amountEgp: number;
      amountCents: number;
    }
  | {
      valid: false;
      code: string;
      error: string;
    };

/**
 * Server-side validation for subscription planType, subjectId, yearLevel, and canonical EGP pricing.
 */
export function validateOrderSelection(params: {
  planType: unknown;
  subjectId?: unknown;
  yearLevel?: unknown;
}): ValidatedOrderSelection {
  if (!isValidPlanType(params.planType)) {
    return {
      valid: false,
      code: 'INVALID_PLAN_TYPE',
      error: 'Invalid subscription planType',
    };
  }

  const planType = params.planType;
  const yearCheck = parseValidYearLevel(params.yearLevel);
  if (!yearCheck.valid) {
    return {
      valid: false,
      code: 'INVALID_YEAR_LEVEL',
      error: yearCheck.error || 'Invalid yearLevel',
    };
  }

  let normalizedSubjectId: string | undefined;
  if (planType === 'single_subject') {
    if (typeof params.subjectId !== 'string' || !params.subjectId.trim()) {
      return {
        valid: false,
        code: 'MISSING_SUBJECT_ID',
        error: 'subjectId is required for single_subject plan',
      };
    }
    const candidate = params.subjectId.trim();
    const subjectExists = allSubjectsCatalog.some((s) => s.id === candidate);
    if (!subjectExists) {
      return {
        valid: false,
        code: 'INVALID_SUBJECT_ID',
        error: 'Unknown subjectId',
      };
    }
    normalizedSubjectId = candidate;
  }

  if (planType === 'yearly_year' && !yearCheck.yearLevel) {
    return {
      valid: false,
      code: 'MISSING_YEAR_LEVEL',
      error: 'yearLevel (1-5 or 6 for Internship/EMLE) is required for yearly_year plan',
    };
  }

  const amountEgp = PLAN_PRICES_EGP[planType];
  const amountCents = PLAN_PRICES_CENTS[planType];

  return {
    valid: true,
    planType,
    subjectId: normalizedSubjectId,
    yearLevel: yearCheck.yearLevel,
    amountEgp,
    amountCents,
  };
}

/**
 * Paymob HMAC-SHA512 verification helper.
 * Concatenates Paymob's 20 official callback fields in strict lexicographical order,
 * computes HMAC-SHA512 using PAYMOB_HMAC_SECRET, and compares buffers safely with timingSafeEqual.
 */
export function verifyPaymobHMAC(obj: any, receivedHmac: string, hmacSecret: string): boolean {
  if (
    !obj ||
    typeof obj !== 'object' ||
    typeof receivedHmac !== 'string' ||
    typeof hmacSecret !== 'string'
  ) {
    return false;
  }

  const normalizedSecret = hmacSecret.trim();
  const normalizedReceived = receivedHmac.trim().toLowerCase();
  if (!normalizedSecret || !normalizedReceived) {
    return false;
  }

  // SHA-512 hex digest must be 128 hex characters
  if (!/^[a-f0-9]{128}$/.test(normalizedReceived)) {
    return false;
  }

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
    .createHmac('sha512', normalizedSecret)
    .update(concatenatedString)
    .digest('hex')
    .toLowerCase();

  try {
    const calculatedBuf = Buffer.from(calculatedHmac, 'utf8');
    const receivedBuf = Buffer.from(normalizedReceived, 'utf8');

    if (calculatedBuf.length !== receivedBuf.length) {
      return false;
    }

    return crypto.timingSafeEqual(calculatedBuf, receivedBuf);
  } catch {
    return false;
  }
}

/**
 * Extracts only safe error metadata (name, optional code, redacted message)
 * so raw Paymob payloads or sensitive transaction objects are never logged.
 */
export function sanitizePaymobError(err: unknown): {
  name: string;
  code?: string;
  message: string;
} {
  if (err && typeof err === 'object') {
    const maybeErr = err as { name?: unknown; code?: unknown; message?: unknown };
    const name = typeof maybeErr.name === 'string' ? maybeErr.name : 'Error';
    const code =
      typeof maybeErr.code === 'string' || typeof maybeErr.code === 'number'
        ? String(maybeErr.code)
        : undefined;
    const rawMsg = typeof maybeErr.message === 'string' ? maybeErr.message : 'Unexpected payment processing error';
    const safeMsg = String(redactPII(rawMsg)).slice(0, 300);
    return { name, ...(code ? { code } : {}), message: safeMsg };
  }

  const safeMsg = String(redactPII(String(err ?? 'Unknown error'))).slice(0, 300);
  return { name: 'Error', message: safeMsg };
}
