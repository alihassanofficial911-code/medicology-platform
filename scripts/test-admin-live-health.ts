import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env.production' });
import { generateTotpToken } from '../src/lib/server/totp';
import { db } from '../src/lib/db';

async function testAdminLive() {
  await db.profiles.setPassword('usr_admin_001', 'SetAComplexAdminPassword123!');
  console.log('0. Set admin password via db.profiles.setPassword');

  const secret = 'JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP';
  const totp = generateTotpToken(secret);
  console.log('1. Generated TOTP token for admin:', totp);

  const loginRes = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'admin@medbank.eg',
      password: process.env.INITIAL_ADMIN_PASSWORD || 'SetAComplexAdminPassword123!',
      totpCode: totp,
      deviceId: 'audit_terminal_' + Date.now(),
      replaceDevice: true,
      confirmDeviceReplace: true,
    }),
  });

  console.log('2. Login HTTP Status:', loginRes.status);
  const cookieHeader = loginRes.headers.get('set-cookie');
  console.log('3. Set-Cookie received:', !!cookieHeader);
  const loginBody = await loginRes.json();
  console.log('4. Login body user role:', loginBody.user?.role || loginBody);

  if (!cookieHeader) {
    console.error('Failed to get cookie from login');
    process.exit(1);
  }

  // Extract the cookie
  const cookie = cookieHeader.split(';')[0];
  console.log('5. Requesting /api/health with authenticated cookie...');
  const healthRes = await fetch('http://localhost:3000/api/health', {
    headers: {
      Cookie: cookie,
    },
  });

  console.log('6. Health HTTP Status:', healthRes.status);
  const healthJson = await healthRes.json();
  console.log('7. Full Health JSON:\n', JSON.stringify(healthJson, null, 2));

  // Verify the required assertions
  if (
    healthRes.status === 200 &&
    healthJson.status === 'ok' &&
    healthJson.version?.commit &&
    healthJson.database?.mode === 'local_json' &&
    healthJson.database?.status === 'not_configured'
  ) {
    console.log('\n✓ PASS: Authenticated Admin /api/health returns truthful telemetry!');
  } else {
    console.error('\n✗ FAIL: Admin /api/health does not match expected truthful state.');
    process.exit(1);
  }
}

testAdminLive().catch((e) => {
  console.error('Test execution error:', e);
  process.exit(1);
});
