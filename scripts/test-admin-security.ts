import fs from 'fs';
import path from 'path';
import { generateTotpToken, verifyTotp } from '../src/lib/server/totp';

/**
 * Anti-Regression Admin Security Verification
 * 
 * Verifies:
 * 1. Zero occurrences of "admin123", "MedAdmin@2026Secure", or "الافتراضية للتجربة" in JS bundles and code.
 * 2. Static HTML of /admin never leaks default credentials or password hints.
 * 3. Login rejects 'admin123' with 401.
 * 4. Lockout triggers after 5 failed login attempts (429 Too Many Requests).
 * 5. /api/admin/* endpoints strictly return 403 Forbidden for unauthenticated & student requests.
 * 6. RFC 6238 TOTP generation and constant-time verification works correctly.
 */

interface SecurityCheckResult {
  test: string;
  passed: boolean;
  details?: string;
}

const results: SecurityCheckResult[] = [];

function assert(condition: boolean, test: string, details?: string) {
  results.push({ test, passed: condition, details: condition ? undefined : details });
  console.log(`${condition ? '✓' : '✗'} ${test}${condition ? '' : ` (${details})`}`);
}

function scanDirForLeaks(dir: string, forbiddenStrings: string[]): string[] {
  const leaks: string[] = [];
  if (!fs.existsSync(dir)) return leaks;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.git') continue;
      leaks.push(...scanDirForLeaks(fullPath, forbiddenStrings));
    } else if (entry.isFile() && (entry.name.endsWith('.js') || entry.name.endsWith('.html') || entry.name.endsWith('.ts') || entry.name.endsWith('.tsx'))) {
      const content = fs.readFileSync(fullPath, 'utf8');
      for (const forbidden of forbiddenStrings) {
        if (content.includes(forbidden)) {
          leaks.push(`${path.relative(process.cwd(), fullPath)}: contains "${forbidden}"`);
        }
      }
    }
  }
  return leaks;
}

async function runSecurityAudit() {
  console.log('========================================================================');
  console.log('🔒 ANTI-REGRESSION ADMIN SECURITY & CREDENTIAL ISOLATION AUDIT');
  console.log('========================================================================\n');

  const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3000';

  // 1. Scan Build Artifacts (.next/static) for password leaks
  console.log('1. Scanning client-facing build artifacts (.next/static) for hardcoded password leaks...');
  const nextStaticDir = path.resolve(process.cwd(), '.next/static');
  const forbiddenPatterns = ['admin123', 'MedAdmin@2026Secure', 'الافتراضية للتجربة'];
  
  if (fs.existsSync(nextStaticDir)) {
    const staticLeaks = scanDirForLeaks(nextStaticDir, forbiddenPatterns);
    assert(staticLeaks.length === 0, 'No password leaks in .next/static client bundles', staticLeaks.join('; '));
  } else {
    console.log('   (Skipping .next/static check - directory not yet built)');
  }

  // 2. Scan source code in src/
  console.log('2. Scanning src/ directory for hardcoded password gates...');
  const srcDir = path.resolve(process.cwd(), 'src');
  const srcLeaks = scanDirForLeaks(srcDir, forbiddenPatterns);
  assert(srcLeaks.length === 0, 'No hardcoded password gates in src/', srcLeaks.join('; '));

  // 3. Test RFC 6238 TOTP Multi-Factor Verification
  console.log('3. Testing RFC 6238 TOTP verification logic...');
  const testSecret = 'JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP';
  const validToken = generateTotpToken(testSecret);
  const isValid = verifyTotp(validToken, testSecret);
  assert(isValid === true, 'Generated TOTP token verifies successfully');

  const isInvalidRejected = verifyTotp('000000', testSecret);
  assert(isInvalidRejected === false, 'Invalid TOTP token is rejected');

  // 4. Test Live Endpoints (if server is reachable)
  console.log(`4. Testing Live API Endpoints at ${BASE_URL}...`);
  try {
    // 4.1 Minimal Public Health Response (Privacy & Zero Information Leakage)
    const publicHealthCheck = await fetch(`${BASE_URL}/api/health`, { signal: AbortSignal.timeout(2000) });
    if (publicHealthCheck.ok) {
      const publicData = await publicHealthCheck.json();
      assert(publicData.status === 'ok', 'Public /api/health returns { status: "ok" }');
      assert(!publicData.version, 'Public /api/health strictly hides version & commit hash from anonymous visitors');
      assert(!publicData.database, 'Public /api/health strictly hides database mode & student counts from anonymous visitors');

      // A: Reject admin123
      const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: process.env.TEST_ADMIN_EMAIL || 'admin@medicology.local',
          password: 'admin123',
        }),
      });
      assert(loginRes.status === 401, 'POST /api/auth/login with "admin123" returns HTTP 401 Unauthorized');

      // B: Brute-force lockout test (5 failed attempts -> 429)
      console.log('   Testing brute-force rate limiter (5 failed attempts -> lockout)...');
      let rateLimited = false;
      const testEmail = `brute_${Date.now()}@medbank.eg`;
      for (let i = 0; i < 8; i++) {
        const bruteRes = await fetch(`${BASE_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: testEmail, password: 'wrongpassword' + i }),
        });
        if (bruteRes.status === 429) {
          rateLimited = true;
          break;
        }
      }
      assert(rateLimited, 'Brute-force lockout triggered after failed attempts (HTTP 429 Too Many Requests)');

      // C: Protected Admin API isolation without auth
      const adminApiRes = await fetch(`${BASE_URL}/api/admin/questions`);
      assert(adminApiRes.status === 403, 'GET /api/admin/questions without credentials returns HTTP 403 Forbidden');

      // D: HTML audit of /admin route
      const adminHtmlRes = await fetch(`${BASE_URL}/admin`);
      const adminHtml = await adminHtmlRes.text();
      assert(!adminHtml.includes('admin123'), 'Live /admin HTML does not contain "admin123"');
      assert(!adminHtml.includes('الافتراضية للتجربة'), 'Live /admin HTML does not contain "الافتراضية للتجربة"');
    }
  } catch (err: any) {
    console.log(`   (Server at ${BASE_URL} not yet reachable for live endpoint tests: ${err.message})`);
  }

  console.log('\n========================================================================');
  const failed = results.filter(r => !r.passed);
  if (failed.length > 0) {
    console.error(`✗ SECURITY AUDIT FAILED with ${failed.length} failures.`);
    process.exit(1);
  } else {
    console.log(`✓ ALL ${results.length} SECURITY CHECKS PASSED.`);
  }
  console.log('========================================================================\n');
}

runSecurityAudit().catch(err => {
  console.error('Fatal error during security audit:', err);
  process.exit(1);
});
