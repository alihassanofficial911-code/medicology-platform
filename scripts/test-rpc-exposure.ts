import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function testRpcExposure() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/$/, '');
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  const srv = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

  console.log('========================================================================');
  console.log('🔍 TESTING RPC EXPOSURE FOR THE 4 SECURITY ADVISOR FUNCTIONS');
  console.log('========================================================================');

  // Create temporary student to get authenticated token
  const email = `test-rpc-audit-${Date.now()}@example.test`;
  const password = `RpcAuditPass123!#${Date.now()}`;

  const userRes = await fetch(`${url}/auth/v1/admin/users`, {
    method: 'POST',
    headers: { 'apikey': srv, 'Authorization': `Bearer ${srv}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, email_confirm: true }),
  });
  const user = await userRes.json();

  const loginRes = await fetch(`${url}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { 'apikey': anon, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const token = (await loginRes.json()).access_token;

  const endpoints = [
    { name: 'is_admin', body: {} },
    { name: 'current_user_year', body: {} },
    { name: 'has_active_subject_subscription', body: { sub_id: 'anatomy' } },
    { name: 'protect_profile_sensitive_columns', body: {} },
  ];

  console.log('\n1. Anonymous Token Requests:');
  for (const ep of endpoints) {
    const res = await fetch(`${url}/rest/v1/rpc/${ep.name}`, {
      method: 'POST',
      headers: { 'apikey': anon, 'Content-Type': 'application/json' },
      body: JSON.stringify(ep.body),
    });
    const text = await res.text();
    console.log(`   - /rest/v1/rpc/${ep.name}: HTTP ${res.status} ${res.statusText} -> ${text.slice(0, 120)}`);
  }

  console.log('\n2. Authenticated Student Token Requests:');
  for (const ep of endpoints) {
    const res = await fetch(`${url}/rest/v1/rpc/${ep.name}`, {
      method: 'POST',
      headers: { 'apikey': anon, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(ep.body),
    });
    const text = await res.text();
    console.log(`   - /rest/v1/rpc/${ep.name}: HTTP ${res.status} ${res.statusText} -> ${text.slice(0, 120)}`);
  }

  // Cleanup
  if (user?.id) {
    await fetch(`${url}/auth/v1/admin/users/${user.id}`, {
      method: 'DELETE',
      headers: { 'apikey': srv, 'Authorization': `Bearer ${srv}` },
    });
  }
  console.log('\n✓ Cleaned up temporary test user.');
  console.log('========================================================================');
}

testRpcExposure().catch((err) => {
  console.error('Test error:', err);
  process.exit(1);
});
