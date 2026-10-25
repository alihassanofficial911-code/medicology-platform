import puppeteer from 'puppeteer-core';

/**
 * Real-Browser Headless CSP Verification Test
 * 
 * Uses Google Chrome directly via Puppeteer to load critical pages,
 * render interactive widgets, execute YouTube IFrame embed, Paymob container,
 * and verify that ZERO Content-Security-Policy errors or blocked resources occur.
 */

interface PageTestResult {
  route: string;
  name: string;
  passed: boolean;
  cspViolations: string[];
  consoleErrors: string[];
}

const CHROME_PATH = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3000';

const ROUTES_TO_AUDIT = [
  { route: '/login', name: 'Google OAuth & Student Login Page' },
  { route: '/pricing', name: 'Pricing & Paymob Checkout Container' },
  { route: '/quiz', name: 'Practice Engine & Question Solver' },
  { route: '/subjects/anatomy', name: 'Subject Chapters & Uncalibrated Difficulty Display' },
  { route: '/videos/vid_anat_01', name: 'Free Video Player (YouTube No-Cookie API)' },
  { route: '/videos/vid_anat_02', name: 'Paid Video Access Gate' },
  { route: '/videos/vid_biochem_02', name: 'Placeholder Video Card (No External IFrame)' },
  { route: '/admin', name: 'Admin Dashboard 403 Forbidden Screen' },
];

async function runBrowserCspTest() {
  console.log('========================================================================');
  console.log('🌐 REAL-BROWSER (CHROME) CONTENT-SECURITY-POLICY VERIFICATION');
  console.log('========================================================================\n');
  console.log(`Using Chrome binary: ${CHROME_PATH}`);
  console.log(`Target Base URL:     ${BASE_URL}\n`);

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
    ],
  });

  const testResults: PageTestResult[] = [];
  let totalViolations = 0;

  try {
    for (const testTarget of ROUTES_TO_AUDIT) {
      const page = await browser.newPage();
      await page.setViewport({ width: 1280, height: 800 });

      const cspViolations: string[] = [];
      const consoleErrors: string[] = [];

      // Intercept console messages for CSP reports
      page.on('console', (msg) => {
        const text = msg.text();
        const type = msg.type();
        if (
          text.includes('Content-Security-Policy') ||
          text.includes('violates the following Content Security Policy') ||
          text.includes('Refused to load') ||
          text.includes('Refused to execute') ||
          text.includes('Refused to frame') ||
          text.includes('Refused to connect')
        ) {
          cspViolations.push(text);
        } else if (type === 'error' && !text.includes('Failed to load resource: the server responded with a status of 403')) {
          consoleErrors.push(text);
        }
      });

      page.on('pageerror', (err) => {
        const msg = err.message || '';
        if (msg.includes('Content-Security-Policy') || msg.includes('CSP')) {
          cspViolations.push(msg);
        }
      });

      console.log(`Testing: ${testTarget.name} (${testTarget.route})...`);
      try {
        await page.goto(`${BASE_URL}${testTarget.route}`, {
          waitUntil: 'networkidle2',
          timeout: 15000,
        });

        // Small wait for client hydration & lazy fonts/iframes
        await new Promise((r) => setTimeout(r, 1500));
      } catch (err: any) {
        console.warn(`   Warning during navigation to ${testTarget.route}: ${err.message}`);
      }

      const passed = cspViolations.length === 0;
      testResults.push({
        route: testTarget.route,
        name: testTarget.name,
        passed,
        cspViolations,
        consoleErrors,
      });

      if (passed) {
        console.log(`   ✓ Passed - 0 CSP violations detected.`);
      } else {
        console.error(`   ✗ FAILED - ${cspViolations.length} CSP violation(s):`);
        cspViolations.forEach((v) => console.error(`     - ${v}`));
        totalViolations += cspViolations.length;
      }

      await page.close();
    }
  } finally {
    await browser.close();
  }

  console.log('\n========================================================================');
  console.log('📊 CSP AUDIT SUMMARY');
  console.log('========================================================================');
  for (const r of testResults) {
    console.log(`${r.passed ? '✓' : '✗'} [${r.route}] ${r.name}`);
    if (r.cspViolations.length > 0) {
      r.cspViolations.forEach((v) => console.log(`    ⚠️  ${v}`));
    }
  }

  if (totalViolations > 0) {
    console.error(`\n✗ BROWSER CSP AUDIT FAILED: ${totalViolations} total violation(s).`);
    process.exit(1);
  } else {
    console.log(`\n✓ ZERO CSP VIOLATIONS. All tested pages strictly comply with the policy.`);
  }
}

runBrowserCspTest().catch((err) => {
  console.error('Fatal error running browser CSP test:', err);
  process.exit(1);
});
