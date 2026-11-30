import crypto from 'crypto';
import { checkRateLimit, resetRateLimit } from '@/lib/server/rate-limit';

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const globalForTotp = globalThis as unknown as { __devTotpSecret?: string };

/**
 * Retrieve TOTP encryption secret.
 * Fails closed in production if neither TOTP_ENCRYPTION_KEY nor JWT_SECRET is set.
 */
function getTotpEncryptionSecret(): string {
  const envSecret = process.env.TOTP_ENCRYPTION_KEY?.trim() || process.env.JWT_SECRET?.trim();
  if (envSecret) {
    return envSecret;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      'CRITICAL SECURITY ERROR: TOTP_ENCRYPTION_KEY (or JWT_SECRET) environment variable must be set in production.'
    );
  }
  if (!globalForTotp.__devTotpSecret) {
    globalForTotp.__devTotpSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalForTotp.__devTotpSecret;
}

/**
 * Base32 Encoding for TOTP secrets (RFC 4648)
 */
export function base32Encode(buffer: Buffer): string {
  let bits = 0;
  let value = 0;
  let output = '';

  for (let i = 0; i < buffer.length; i++) {
    value = (value << 8) | buffer[i];
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }

  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }

  return output;
}

/**
 * Base32 Decoding for TOTP secrets
 */
export function base32Decode(input: string): Buffer {
  const cleanInput = input.toUpperCase().replace(/=+$/, '').replace(/\s+/g, '');
  let bits = 0;
  let value = 0;
  const bytes: number[] = [];

  for (let i = 0; i < cleanInput.length; i++) {
    const idx = BASE32_ALPHABET.indexOf(cleanInput[i]);
    if (idx === -1) {
      throw new Error(`Invalid Base32 character: ${cleanInput[i]}`);
    }
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }

  return Buffer.from(bytes);
}

/**
 * Encrypt TOTP Secret at Rest using AES-256-GCM
 */
export function encryptTotpSecret(plainSecret: string): string {
  const salt = crypto.randomBytes(16);
  const key = crypto.scryptSync(getTotpEncryptionSecret(), salt, 32);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(Buffer.from(plainSecret, 'utf8')), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return `enc:${salt.toString('hex')}:${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`;
}

/**
 * Decrypt TOTP Secret at Rest using AES-256-GCM
 */
export function decryptTotpSecret(encryptedString: string): string {
  if (!encryptedString.startsWith('enc:')) {
    // Legacy plaintext secret
    return encryptedString;
  }

  const parts = encryptedString.split(':');
  if (parts.length !== 5) {
    throw new Error('Invalid encrypted TOTP secret format');
  }

  const [, saltHex, ivHex, authTagHex, cipherHex] = parts;
  const salt = Buffer.from(saltHex, 'hex');
  const iv = Buffer.from(ivHex, 'hex');
  const authTag = Buffer.from(authTagHex, 'hex');
  const ciphertext = Buffer.from(cipherHex, 'hex');

  const key = crypto.scryptSync(getTotpEncryptionSecret(), salt, 32);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(authTag);
  const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);

  return decrypted.toString('utf8');
}

/**
 * Generates an RFC 6238 TOTP 6-digit token for a given timestamp and secret
 */
export function generateTotpToken(
  secret: string,
  timestampMs: number = Date.now(),
  stepSeconds: number = 30
): string {
  const plainSecret = decryptTotpSecret(secret);
  const key = base32Decode(plainSecret);
  const counter = Math.floor(timestampMs / 1000 / stepSeconds);

  const counterBuffer = Buffer.alloc(8);
  counterBuffer.writeBigUInt64BE(BigInt(counter));

  const hmac = crypto.createHmac('sha1', key);
  hmac.update(counterBuffer);
  const digest = hmac.digest();

  // Dynamic truncation (RFC 4226 section 5.4)
  const offset = digest[digest.length - 1] & 0x0f;
  const code =
    ((digest[offset] & 0x7f) << 24) |
    ((digest[offset + 1] & 0xff) << 16) |
    ((digest[offset + 2] & 0xff) << 8) |
    (digest[offset + 3] & 0xff);

  const tokenNumber = code % 1_000_000;
  return tokenNumber.toString().padStart(6, '0');
}

/**
 * Verifies an RFC 6238 TOTP token with +/- window tolerance (default: 1 step = 30s)
 */
export function verifyTotp(
  token: string,
  secret: string,
  options: { window?: number; timestampMs?: number; stepSeconds?: number } = {}
): boolean {
  if (!token || !secret) return false;
  const cleanToken = token.trim();
  if (!/^\d{6}$/.test(cleanToken)) return false;

  const window = options.window ?? 1;
  const stepSeconds = options.stepSeconds ?? 30;
  const now = options.timestampMs ?? Date.now();
  const plainSecret = decryptTotpSecret(secret);

  for (let offset = -window; offset <= window; offset++) {
    const testTime = now + offset * stepSeconds * 1000;
    try {
      const expectedToken = generateTotpToken(plainSecret, testTime, stepSeconds);
      if (crypto.timingSafeEqual(Buffer.from(cleanToken), Buffer.from(expectedToken))) {
        return true;
      }
    } catch {
      continue;
    }
  }

  return false;
}

/**
 * Replay Attack Protected TOTP Verification
 * Rejects codes reused in the same 30s step window
 */
export function verifyTotpWithReplayProtection(
  token: string,
  secret: string,
  lastUsedStep: number = 0,
  options: { window?: number; timestampMs?: number; stepSeconds?: number } = {}
): { valid: boolean; timeStep?: number; error?: string } {
  if (!token || !secret) return { valid: false, error: 'MISSING_TOKEN_OR_SECRET' };
  const cleanToken = token.trim();
  if (!/^\d{6}$/.test(cleanToken)) return { valid: false, error: 'INVALID_FORMAT' };

  const window = options.window ?? 1;
  const stepSeconds = options.stepSeconds ?? 30;
  const now = options.timestampMs ?? Date.now();
  const currentStep = Math.floor(now / 1000 / stepSeconds);
  const plainSecret = decryptTotpSecret(secret);

  for (let offset = -window; offset <= window; offset++) {
    const targetStep = currentStep + offset;
    // Prevent replay: target step must be strictly greater than last used step
    if (targetStep <= lastUsedStep) {
      continue;
    }

    try {
      const testTime = targetStep * stepSeconds * 1000;
      const expectedToken = generateTotpToken(plainSecret, testTime, stepSeconds);
      if (crypto.timingSafeEqual(Buffer.from(cleanToken), Buffer.from(expectedToken))) {
        return { valid: true, timeStep: targetStep };
      }
    } catch {
      continue;
    }
  }

  // If token matched a step that was already used:
  for (let offset = -window; offset <= window; offset++) {
    const targetStep = currentStep + offset;
    if (targetStep <= lastUsedStep) {
      try {
        const testTime = targetStep * stepSeconds * 1000;
        const expectedToken = generateTotpToken(plainSecret, testTime, stepSeconds);
        if (crypto.timingSafeEqual(Buffer.from(cleanToken), Buffer.from(expectedToken))) {
          return { valid: false, error: 'TOKEN_ALREADY_USED' };
        }
      } catch {}
    }
  }

  return { valid: false, error: 'INVALID_TOKEN' };
}

/**
 * Generates Single-Use Recovery Codes
 */
export function generateRecoveryCodes(count: number = 8): { codes: string[]; hashes: string[] } {
  const codes: string[] = [];
  const hashes: string[] = [];

  for (let i = 0; i < count; i++) {
    const part1 = crypto.randomBytes(2).toString('hex').toUpperCase();
    const part2 = crypto.randomBytes(2).toString('hex').toUpperCase();
    const code = `${part1}-${part2}`;
    const hash = crypto.createHash('sha256').update(code).digest('hex');
    codes.push(code);
    hashes.push(hash);
  }

  return { codes, hashes };
}

/**
 * Verifies and Burns a Single-Use Recovery Code
 */
export function verifyAndConsumeRecoveryCode(
  inputCode: string,
  storedHashes: string[]
): { valid: boolean; remainingHashes: string[] } {
  const cleanCode = inputCode.trim().toUpperCase();
  const inputHash = crypto.createHash('sha256').update(cleanCode).digest('hex');

  const matchIndex = storedHashes.findIndex((h) => {
    try {
      const a = Buffer.from(h);
      const b = Buffer.from(inputHash);
      return a.length === b.length && crypto.timingSafeEqual(a, b);
    } catch {
      return false;
    }
  });

  if (matchIndex === -1) {
    return { valid: false, remainingHashes: storedHashes };
  }

  // Burn the matched code
  const remainingHashes = storedHashes.filter((_, idx) => idx !== matchIndex);
  return { valid: true, remainingHashes };
}

/**
 * Dual Rate Limiting (Account + IP Compound Lockout)
 * Prevents an attacker from locking out the legitimate administrator from a different IP
 */
export function checkTotpRateLimit(
  email: string,
  ip: string
): { allowed: boolean; retryAfterSeconds: number; error?: string } {
  const cleanEmail = email.toLowerCase().trim();

  // 1. IP + Account Compound Key: Max 5 failed attempts per 15 minutes per IP
  const compoundKey = `totp:${cleanEmail}:${ip}`;
  const compoundCheck = checkRateLimit(compoundKey, 5, 15 * 60 * 1000);
  if (!compoundCheck.allowed) {
    return {
      allowed: false,
      retryAfterSeconds: compoundCheck.retryAfterSeconds,
      error: `تم تجاوز محاولات التحقق الثنائي من هذا الجهاز/الشبكة (${ip}). يرجى المحاولة بعد ${Math.ceil(compoundCheck.retryAfterSeconds / 60)} دقيقة.`,
    };
  }

  // 2. Account Global Limit (High threshold to protect from multi-IP DDoS): Max 20 attempts
  const globalKey = `totp_global:${cleanEmail}`;
  const globalCheck = checkRateLimit(globalKey, 20, 15 * 60 * 1000);
  if (!globalCheck.allowed) {
    return {
      allowed: false,
      retryAfterSeconds: globalCheck.retryAfterSeconds,
      error: `تم رصد محاولات مكثفة غير طبيعية على هذا الحساب عبر عدة عناوين IP. تم إيقاف التحقق مؤقتاً لحماية الحساب.`,
    };
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetTotpRateLimit(email: string, ip: string) {
  const cleanEmail = email.toLowerCase().trim();
  resetRateLimit(`totp:${cleanEmail}:${ip}`);
  resetRateLimit(`totp_global:${cleanEmail}`);
}

/**
 * Generates a fresh cryptographically secure random TOTP secret (160 bits / 20 bytes)
 */
export function generateTotpSecret(
  email: string = 'admin@medicology.local',
  issuer: string = 'MedQuestionBank'
): {
  secret: string;
  encryptedSecret: string;
  uri: string;
} {
  const randomBytes = crypto.randomBytes(20);
  const secret = base32Encode(randomBytes);
  const encryptedSecret = encryptTotpSecret(secret);
  const cleanEmail = encodeURIComponent(email);
  const cleanIssuer = encodeURIComponent(issuer);
  const uri = `otpauth://totp/${cleanIssuer}:${cleanEmail}?secret=${secret}&issuer=${cleanIssuer}&algorithm=SHA1&digits=6&period=30`;

  return { secret, encryptedSecret, uri };
}
