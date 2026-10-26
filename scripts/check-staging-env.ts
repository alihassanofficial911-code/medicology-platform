import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

interface CheckResult {
  hasUrl: boolean;
  hasAnonKey: boolean;
  hasServiceKey: boolean;
  hasStagingRef: boolean;
  hasDbUrl: boolean;
  refMatch: boolean;
  anonKeyFormat: string;
  serviceKeyFormat: string;
  projectRef: string;
}

async function checkEnvironment(): Promise<CheckResult> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '';
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  const stagingRef = process.env.SUPABASE_STAGING_PROJECT_REF || '';
  const dbUrl = process.env.SUPABASE_DB_URL || '';

  const hasUrl = Boolean(url && !url.includes('your-project'));
  const hasAnonKey = Boolean(anonKey && !anonKey.includes('your-anon'));
  const hasServiceKey = Boolean(serviceKey && !serviceKey.includes('your-supabase'));
  const hasStagingRef = Boolean(stagingRef.trim());
  const hasDbUrl = Boolean(dbUrl && !dbUrl.includes('[YOUR-PASSWORD]'));

  let refMatch = false;
  if (hasUrl && hasStagingRef) {
    try {
      const parsedUrl = new URL(url);
      refMatch = parsedUrl.hostname.includes(stagingRef.trim());
    } catch {
      refMatch = false;
    }
  }

  const getKeyFormat = (k: string) => {
    if (!k) return 'MISSING';
    if (k.startsWith('sb_publishable_')) return 'sb_publishable (New Format)';
    if (k.startsWith('sb_secret_')) return 'sb_secret (New Format)';
    if (k.split('.').length === 3) return 'JWT (Standard Format)';
    return 'Custom / Unknown Format';
  };

  return {
    hasUrl,
    hasAnonKey,
    hasServiceKey,
    hasStagingRef,
    hasDbUrl,
    refMatch,
    anonKeyFormat: getKeyFormat(anonKey),
    serviceKeyFormat: getKeyFormat(serviceKey),
    projectRef: stagingRef.trim() || 'NOT_SET',
  };
}

async function testConnection(url: string, key: string, isService: boolean = false) {
  if (!url || !key) return { success: false, status: 0, error: 'URL or Key missing' };
  try {
    const isNewSecret = key.startsWith('sb_secret_');
    const headers: Record<string, string> = {
      'apikey': key,
    };
    if (!isNewSecret && key.split('.').length === 3) {
      headers['Authorization'] = `Bearer ${key}`;
    }

    // Ping /rest/v1/ to check PostgREST
    const target = `${url.replace(/\/$/, '')}/rest/v1/`;
    const res = await fetch(target, { method: 'GET', headers });
    return { success: res.status < 500, status: res.status, statusText: res.statusText };
  } catch (err: any) {
    return { success: false, status: 0, error: err.message || String(err) };
  }
}

async function main() {
  console.log('========================================================================');
  console.log('🔍 SUPABASE STAGING ENVIRONMENT & CONNECTION VERIFICATION (STEP 1.1)');
  console.log('========================================================================');

  const envCheck = await checkEnvironment();

  console.log('1. Environment Variables Audit:');
  console.log(`   - NEXT_PUBLIC_SUPABASE_URL:     ${envCheck.hasUrl ? '✓ PRESENT' : '✗ MISSING'}`);
  console.log(`   - NEXT_PUBLIC_SUPABASE_ANON_KEY: ${envCheck.hasAnonKey ? `✓ PRESENT (${envCheck.anonKeyFormat})` : '✗ MISSING'}`);
  console.log(`   - SUPABASE_SERVICE_ROLE_KEY:     ${envCheck.hasServiceKey ? `✓ PRESENT (${envCheck.serviceKeyFormat})` : '✗ MISSING'}`);
  console.log(`   - SUPABASE_STAGING_PROJECT_REF:  ${envCheck.hasStagingRef ? `✓ PRESENT (${envCheck.projectRef})` : '✗ MISSING'}`);
  console.log(`   - SUPABASE_DB_URL:               ${envCheck.hasDbUrl ? '✓ PRESENT (Direct Postgres URL)' : '○ NOT_SET / OPTIONAL'}`);
  console.log(`   - ALLOW_LOCAL_DB:                ${process.env.ALLOW_LOCAL_DB}`);

  console.log('\n2. Safety Guard Verification:');
  if (!envCheck.hasStagingRef) {
    console.error('   ✗ CRITICAL: SUPABASE_STAGING_PROJECT_REF is not set in .env.local!');
    console.error('   Halting execution to prevent accidental production writes.');
    process.exit(1);
  }

  if (!envCheck.refMatch) {
    console.error(`   ✗ CRITICAL: NEXT_PUBLIC_SUPABASE_URL host does NOT contain SUPABASE_STAGING_PROJECT_REF (${envCheck.projectRef})!`);
    console.error('   Halting execution to prevent target mismatch.');
    process.exit(1);
  }
  console.log(`   ✓ SAFETY GUARD PASSED: Target host strictly matches staging project ref (${envCheck.projectRef}).`);

  console.log('\n3. Direct Supabase Connectivity Test:');
  const anonPing = await testConnection(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '',
    false
  );
  console.log(`   - Anon Key Request (/rest/v1/):     HTTP ${anonPing.status} ${anonPing.statusText || anonPing.error || ''} [${anonPing.success ? 'CONNECTED' : 'FAILED'}]`);

  const servicePing = await testConnection(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.SUPABASE_SERVICE_ROLE_KEY || '',
    true
  );
  console.log(`   - Service Role Request (/rest/v1/): HTTP ${servicePing.status} ${servicePing.statusText || servicePing.error || ''} [${servicePing.success ? 'CONNECTED' : 'FAILED'}]`);

  // Check auth endpoint as well
  try {
    const authTarget = `${(process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/$/, '')}/auth/v1/health`;
    const authRes = await fetch(authTarget);
    console.log(`   - Auth Health (/auth/v1/health):    HTTP ${authRes.status} ${authRes.statusText}`);
  } catch (e: any) {
    console.log(`   - Auth Health (/auth/v1/health):    Error: ${e.message}`);
  }

  console.log('========================================================================');
}

main().catch((e) => {
  console.error('Check failed:', e);
  process.exit(1);
});
