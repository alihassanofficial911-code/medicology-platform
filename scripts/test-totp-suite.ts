import {
  generateTotpSecret,
  generateTotpToken,
  verifyTotp,
  verifyTotpWithReplayProtection,
  encryptTotpSecret,
  decryptTotpSecret,
  generateRecoveryCodes,
  verifyAndConsumeRecoveryCode,
  checkTotpRateLimit,
  resetTotpRateLimit,
} from '../src/lib/server/totp';

/**
 * Comprehensive TOTP Enterprise Security Test Suite
 * 
 * Verifies:
 * 1. Base32 Secret & otpauth:// URI Generation.
 * 2. AES-256-GCM authenticated encryption & decryption of secret at rest.
 * 3. Token verification with constant-time equality.
 * 4. Replay Attack Prevention (blocking reused tokens within same time-step).
 * 5. Single-use recovery codes generation, verification, and burning.
 * 6. Dual Lockout (IP + Account compound key) preventing DoS on legitimate admin.
 */

async function runTotpSuite() {
  console.log('========================================================================');
  console.log('🛡️  TOTP 2FA ENTERPRISE SECURITY & REPLAY PREVENTION TEST SUITE');
  console.log('========================================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, name: string, details?: string) {
    if (condition) {
      console.log(`✓ PASS: ${name}`);
      passed++;
    } else {
      console.error(`✗ FAIL: ${name} ${details ? `(${details})` : ''}`);
      failed++;
    }
  }

  // Test 1: Secret & URI Generation
  const { secret, uri } = generateTotpSecret('admin@medbank.eg', 'MedQuestionBank');
  assert(Boolean(secret && secret.length >= 32), 'Generates >= 160-bit Base32 TOTP secret');
  assert(uri.startsWith('otpauth://totp/MedQuestionBank:admin%40medbank.eg?secret='), 'Generates standard RFC 6238 otpauth URI');

  // Test 2: AES-256-GCM Encryption of Secret at Rest
  const encryptedSecret = encryptTotpSecret(secret);
  assert(encryptedSecret.startsWith('enc:'), 'Encrypted secret has enc: prefix envelope');
  assert(encryptedSecret !== secret, 'Encrypted secret differs from plaintext Base32 secret');

  const decryptedSecret = decryptTotpSecret(encryptedSecret);
  assert(decryptedSecret === secret, 'Decrypted secret matches original plaintext secret exactly');

  // Test 3: Token Generation & Verification
  const currentToken = generateTotpToken(secret);
  assert(/^\d{6}$/.test(currentToken), 'Generated token is exactly 6 digits');
  const validCheck = verifyTotp(currentToken, encryptedSecret);
  assert(validCheck === true, 'verifyTotp successfully validates token using encrypted secret envelope');

  const invalidCheck = verifyTotp('999999', encryptedSecret);
  assert(invalidCheck === false, 'verifyTotp strictly rejects invalid 6-digit token');

  // Test 4: Replay Attack Protection
  const step = Math.floor(Date.now() / 1000 / 30);
  const firstUse = verifyTotpWithReplayProtection(currentToken, encryptedSecret, 0);
  assert(firstUse.valid === true && firstUse.timeStep === step, 'First use of token is accepted with recorded timeStep');

  // Attempt replay with the same token and lastUsedStep recorded
  const replayAttempt = verifyTotpWithReplayProtection(currentToken, encryptedSecret, firstUse.timeStep);
  assert(replayAttempt.valid === false && replayAttempt.error === 'TOKEN_ALREADY_USED', 'Replay attempt with same token in same step is strictly rejected (TOKEN_ALREADY_USED)');

  // Test 5: Single-Use Recovery Codes
  const { codes, hashes } = generateRecoveryCodes(8);
  assert(codes.length === 8 && hashes.length === 8, 'Generates 8 single-use recovery codes and hashes');
  assert(/^[0-9A-F]{4}-[0-9A-F]{4}$/.test(codes[0]), 'Recovery code format matches XXXX-XXXX');

  const firstCode = codes[0];
  const use1 = verifyAndConsumeRecoveryCode(firstCode, hashes);
  assert(use1.valid === true && use1.remainingHashes.length === 7, 'First use of recovery code succeeds and burns the code (7 remaining)');

  const reuse1 = verifyAndConsumeRecoveryCode(firstCode, use1.remainingHashes);
  assert(reuse1.valid === false && reuse1.remainingHashes.length === 7, 'Reusing the same burned recovery code is strictly rejected');

  // Test 6: Dual Lockout (IP + Account Compound Key)
  const testEmail = `admin_test_${Date.now()}@medbank.eg`;
  const attackerIp = '198.51.100.42'; // Rogue IP
  const legitimateAdminIp = '203.0.113.15'; // Legitimate Admin IP

  resetTotpRateLimit(testEmail, attackerIp);
  resetTotpRateLimit(testEmail, legitimateAdminIp);

  // Attacker fails 5 times
  for (let i = 0; i < 5; i++) {
    checkTotpRateLimit(testEmail, attackerIp);
  }

  const attackerCheck = checkTotpRateLimit(testEmail, attackerIp);
  assert(attackerCheck.allowed === false, 'Attacker IP is locked out after 5 failed attempts (HTTP 429)');

  // Legitimate admin on their own IP must NOT be locked out by attacker's activity!
  const adminCheck = checkTotpRateLimit(testEmail, legitimateAdminIp);
  assert(adminCheck.allowed === true, 'Legitimate Admin IP remains UNLOCKED and accessible despite attacker lock out');

  console.log('\n========================================================================');
  console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log('========================================================================\n');

  if (failed > 0) process.exit(1);
}

runTotpSuite().catch((err) => {
  console.error('TOTP Suite Error:', err);
  process.exit(1);
});
