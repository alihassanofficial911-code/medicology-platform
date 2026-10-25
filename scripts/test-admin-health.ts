import dotenv from 'dotenv';
dotenv.config({ path: '.env.production' });
import { createToken } from '../src/lib/server/auth';

async function main() {
  const adminToken = createToken({
    userId: 'usr_admin_001',
    email: 'admin@medbank.eg',
    role: 'admin',
    deviceId: 'admin_test_device',
  });

  console.log('JWT_SECRET used in test:', process.env.JWT_SECRET);
  const meRes = await fetch('http://localhost:3000/api/auth/me', {
    headers: {
      Cookie: `med_auth_token=${adminToken}`,
    },
  });
  console.log('/api/auth/me status:', meRes.status, await meRes.text());

  console.log('Admin /api/health status:', res.status);
  const json = await res.json();
  console.log('Admin /api/health body:', JSON.stringify(json, null, 2));

  if (res.status === 200 && json.database?.mode === 'local_json' && json.database?.status === 'not_configured') {
    console.log('✓ PASS: Admin /api/health accurately reports local_json / not_configured');
  } else {
    console.error('✗ FAIL: Unexpected health payload');
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Error in test:', err);
  process.exit(1);
});
