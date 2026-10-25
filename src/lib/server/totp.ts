import crypto from 'crypto';

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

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
 * Generates an RFC 6238 TOTP 6-digit token for a given timestamp and secret
 */
export function generateTotpToken(secret: string, timestampMs: number = Date.now(), stepSeconds: number = 30): string {
  const key = base32Decode(secret);
  const counter = Math.floor(timestampMs / 1000 / stepSeconds);

  const counterBuffer = Buffer.alloc(8);
  // Write counter as 64-bit big endian integer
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

  for (let offset = -window; offset <= window; offset++) {
    const testTime = now + offset * stepSeconds * 1000;
    try {
      const expectedToken = generateTotpToken(secret, testTime, stepSeconds);
      // Constant-time string comparison to prevent timing attacks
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
 * Generates a fresh cryptographically secure random TOTP secret (160 bits / 20 bytes)
 */
export function generateTotpSecret(email: string = 'admin@medbank.eg', issuer: string = 'MedQuestionBank'): {
  secret: string;
  uri: string;
} {
  const randomBytes = crypto.randomBytes(20);
  const secret = base32Encode(randomBytes);
  const cleanEmail = encodeURIComponent(email);
  const cleanIssuer = encodeURIComponent(issuer);
  const uri = `otpauth://totp/${cleanIssuer}:${cleanEmail}?secret=${secret}&issuer=${cleanIssuer}&algorithm=SHA1&digits=6&period=30`;

  return { secret, uri };
}
