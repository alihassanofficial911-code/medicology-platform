/**
 * Live External Third-Party Integration Diagnostic
 * 
 * Audits Paymob Sandbox and Google OAuth live connectivity.
 * If credentials are not supplied in the environment, flags them strictly
 * as "غير مُختبرين على بيئة حية (في انتظار تزويد المفاتيح من المستخدم)".
 */

export interface IntegrationStatus {
  service: string;
  configured: boolean;
  liveTested: boolean;
  statusText: 'اختُبر فعلياً على بيئة حية' | 'برمجياً دون اختبار حي' | 'لم يُنفّذ / غير مُختبر (في انتظار المفاتيح)';
  details: string;
}

export function auditLiveIntegrations(): IntegrationStatus[] {
  const results: IntegrationStatus[] = [];

  // 1. Paymob Payment Gateway & Sandbox IFrame
  const paymobApiKey = process.env.PAYMOB_API_KEY;
  const paymobIframeId = process.env.NEXT_PUBLIC_PAYMOB_IFRAME_ID;
  const paymobHmac = process.env.PAYMOB_HMAC_SECRET;

  const hasPaymobKeys = Boolean(
    paymobApiKey &&
    !paymobApiKey.includes('placeholder') &&
    paymobIframeId &&
    !paymobIframeId.includes('placeholder') &&
    paymobHmac
  );

  results.push({
    service: 'Paymob Sandbox & Card IFrame Integration',
    configured: hasPaymobKeys,
    liveTested: false, // Strict: cannot be live tested without valid active keys
    statusText: hasPaymobKeys
      ? 'برمجياً دون اختبار حي'
      : 'لم يُنفّذ / غير مُختبر (في انتظار المفاتيح)',
    details: hasPaymobKeys
      ? 'المفاتيح مهيأة، بانتظار إجراء معاملة حية في Sandbox.'
      : 'غير مُختبر على بيئة حية (في انتظار تزويد PAYMOB_API_KEY و NEXT_PUBLIC_PAYMOB_IFRAME_ID من المستخدم).',
  });

  // 2. Google OAuth 2.0 Live Sign-In
  const googleClientId = process.env.GOOGLE_CLIENT_ID;
  const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

  const hasGoogleKeys = Boolean(
    googleClientId &&
    !googleClientId.includes('placeholder') &&
    googleClientSecret &&
    !googleClientSecret.includes('placeholder')
  );

  results.push({
    service: 'Google OAuth 2.0 Live Sign-In',
    configured: hasGoogleKeys,
    liveTested: false, // Strict: cannot be live tested without active Google Cloud Client ID
    statusText: hasGoogleKeys
      ? 'برمجياً دون اختبار حي'
      : 'لم يُنفّذ / غير مُختبر (في انتظار المفاتيح)',
    details: hasGoogleKeys
      ? 'المفاتيح مهيأة، بانتظار تدوير جلسة حية من حساب جوجل.'
      : 'غير مُختبر على بيئة حية (في انتظار تزويد GOOGLE_CLIENT_ID و GOOGLE_CLIENT_SECRET من المستخدم).',
  });

  // 3. Supabase Cloud PostgreSQL & Live RLS
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const hasSupabaseKeys = Boolean(
    supabaseUrl &&
    !supabaseUrl.includes('your-project') &&
    supabaseKey &&
    !supabaseKey.includes('your-service')
  );

  results.push({
    service: 'Supabase Cloud PostgreSQL & Live Row Level Security (RLS)',
    configured: hasSupabaseKeys,
    liveTested: false,
    statusText: 'لم يُنفّذ / غير مُختبر (في انتظار المفاتيح)',
    details: 'RLS لم يُختبر على قاعدة حقيقية (في انتظار تزويد مفاتيح مشروع Supabase التجريبي من المستخدم).',
  });

  return results;
}

async function run() {
  console.log('========================================================================');
  console.log('🔍 LIVE THIRD-PARTY INTEGRATION AUDIT (PAYMOB, GOOGLE, SUPABASE)');
  console.log('========================================================================\n');

  const statuses = auditLiveIntegrations();

  for (const s of statuses) {
    console.log(`[${s.service}]`);
    console.log(`  الحالة التصنيفية: [${s.statusText}]`);
    console.log(`  الملاحظات:        ${s.details}\n`);
  }

  console.log('========================================================================\n');
}

run().catch(console.error);
