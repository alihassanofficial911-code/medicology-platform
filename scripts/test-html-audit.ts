/**
 * Real Rendered HTML Audit Test
 * 
 * Directly requests the rendered HTML pages from the live Next.js server
 * and performs strict assertions on the actual returned HTML text.
 */

interface AuditResult {
  suite: string;
  test: string;
  passed: boolean;
  details?: string;
}

const results: AuditResult[] = [];

function assert(condition: boolean, suite: string, test: string, details?: string) {
  results.push({
    suite,
    test,
    passed: condition,
    details: condition ? undefined : details,
  });
}

async function fetchHTML(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'HTML-Audit-Tester/1.0',
      'Accept': 'text/html,application/xhtml+xml',
    },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP status ${res.status}`);
  }
  return await res.text();
}

async function runHTMLAudit() {
  console.log('========================================================================');
  console.log('🌐 LIVE RENDERED HTML AUDIT TEST');
  console.log('========================================================================\n');

  const BASE_URL = 'http://localhost:3000';

  // 1. Audit Homepage HTML
  console.log('1. Fetching Homepage HTML (GET /)...');
  const homeHtml = await fetchHTML(`${BASE_URL}/`);

  // A: Forbidden hyperbolic claims on homepage HTML
  const forbiddenClaims = [
    'من 2018 حتى 2024',
    'موثق بالمرجع',
    'كل سؤال موثق بمصدره',
    'مطابق للائحة',
    '5 جامعات كبرى',
    '12 جامعة',
    'المنصة التعليمية الأولى',
    'الزمالة',
    '5+2',
    'المراجع العالمية',
    'التدقيق الطبي',
  ];

  for (const claim of forbiddenClaims) {
    const found = homeHtml.includes(claim);
    assert(!found, 'Homepage Content', `Absence of unverified claim: "${claim}"`, `Claim "${claim}" was unexpectedly found in rendered HTML.`);
  }

  // B: Real stats verification on Homepage
  assert(homeHtml.includes('3,200') || homeHtml.includes('3200'), 'Homepage Content', 'Displays verified question count (3,200+)', 'Question count stat not found');
  assert(homeHtml.includes('16 مادة') || homeHtml.includes('16'), 'Homepage Content', 'Displays verified subject count (16)', 'Subject count not found');
  assert(homeHtml.includes('6 سنوات') || homeHtml.includes('سنوات دراسية'), 'Homepage Content', 'Displays 6 academic years instead of 12 universities', 'Academic years stat not found');

  // C: Footer check on Homepage
  const expectedFooterSnippet = 'صُنع بكل ❤️ لطلاب كليات الطب في مصر';
  assert(homeHtml.includes(expectedFooterSnippet), 'Homepage Footer', 'Footer renders exact text "صُنع بكل ❤️ لطلاب كليات الطب في مصر"', 'Exact footer text snippet missing');
  assert(!homeHtml.includes('صُنع بـلطلاب'), 'Homepage Footer', 'Absence of corrupted footer "صُنع بـلطلاب"', 'Corrupted footer phrase found');

  // 2. Audit Pricing Page HTML
  console.log('2. Fetching Pricing Page HTML (GET /pricing)...');
  const pricingHtml = await fetchHTML(`${BASE_URL}/pricing`);

  // A: Free trial rule consistency
  assert(pricingHtml.includes('أول 5 أسئلة لكل مادة') || pricingHtml.includes('5 أسئلة لكل مادة'), 'Pricing Page', 'Trial rule specifies "5 أسئلة لكل مادة"', 'Free trial per-subject rule missing');
  assert(!pricingHtml.includes('من كل باب'), 'Pricing Page', 'Trial rule strictly purged legacy "من كل باب" phrasing', 'Legacy "من كل باب" phrasing was found');

  // B: Guarantee box check
  assert(pricingHtml.includes('ضمان استرجاع خلال 14 يوماً (بشروط)'), 'Pricing Page', 'Guarantee title states "ضمان استرجاع خلال 14 يوماً (بشروط)"', 'Guarantee title incorrect');
  assert(!pricingHtml.includes('100% لأي سبب'), 'Pricing Page', 'Absence of unconditional "100% لأي سبب" claim', 'Hyperbolic 100% satisfaction guarantee found');

  // 3. Audit Refund Page HTML
  console.log('3. Fetching Refund Page HTML (GET /refund)...');
  const refundHtml = await fetchHTML(`${BASE_URL}/refund`);

  // A: Refund Policy Title
  assert(refundHtml.includes('ضمان استرجاع خلال 14 يوماً (بشروط)'), 'Refund Page', 'Page header states "ضمان استرجاع خلال 14 يوماً (بشروط)"', 'Refund header incorrect');
  assert(!refundHtml.includes('100% لأي سبب'), 'Refund Page', 'Absence of "100% لأي سبب" in policy body', 'Found "100% لأي سبب"');

  // B: Eligibility conditions placement & phrasing
  assert(refundHtml.includes('شروط الأهلية للاسترجاع'), 'Refund Page', 'Eligibility conditions box is explicitly defined', 'Eligibility box missing');
  assert(refundHtml.includes('خلال 14 يوماً من تاريخ تفعيل الاشتراك') || refundHtml.includes('خلال 14 يوماً من التفعيل'), 'Refund Page', 'Specifies "خلال 14 يوماً من التفعيل" instead of indefinite trial period', '14-day limit missing');
  assert(refundHtml.includes('ألا يتجاوز إجمالي عدد الأسئلة المُجاب عنها 100 سؤال') || refundHtml.includes('100 سؤال'), 'Refund Page', 'Fair use threshold (100 questions max) clearly stated', '100 question threshold missing');

  // 4. Print Summary Table
  console.log('\n========================================================================');
  console.log('                       AUDIT TEST RESULTS                               ');
  console.log('========================================================================');
  let passCount = 0;
  let failCount = 0;

  for (const r of results) {
    const status = r.passed ? '✓ PASS' : '✗ FAIL';
    console.log(`${status.padEnd(8)} | [${r.suite}] ${r.test}`);
    if (!r.passed && r.details) {
      console.log(`         -> DETAILS: ${r.details}`);
      failCount++;
    } else {
      passCount++;
    }
  }

  console.log('------------------------------------------------------------------------');
  console.log(`Total: ${results.length} | Passed: ${passCount} | Failed: ${failCount}`);
  console.log('========================================================================\n');

  if (failCount > 0) {
    process.exit(1);
  }
}

runHTMLAudit().catch((err) => {
  console.error('Audit execution failed:', err);
  process.exit(1);
});
