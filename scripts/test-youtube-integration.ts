/**
 * Comprehensive YouTube Integration & Security Audit Suite
 *
 * Tests:
 * 1. Provider Adapter & Swappability: URL extraction, regex patterns, validation, no-cookie embed URLs.
 * 2. Multi-Provider readiness: YouTube, Bunny, Cloudflare.
 * 3. Non-Subscriber ID Leak Prevention (API): providerVideoId is null for locked videos.
 * 4. Free Preview Authorization (API): Guests can stream free preview videos without login.
 * 5. Subscription Paywall Enforcement (API): Paid videos reject non-subscribers with 401/403.
 * 6. Draft/Unpublished Protection (API): Unpublished videos return 404.
 * 7. CSP Security Headers: Allows youtube-nocookie.com, youtube.com/iframe_api, i.ytimg.com.
 * 8. Live Rendered HTML Security Audit: Verifies secret video IDs are absent from SSR HTML for unauthorized visitors.
 */

import { youtubeProvider, getVideoProvider } from '../src/lib/video/providers/index';

interface TestResult {
  suite: string;
  name: string;
  passed: boolean;
  details?: string;
}

const results: TestResult[] = [];

function assert(condition: boolean, suite: string, name: string, details?: string) {
  results.push({
    suite,
    name,
    passed: Boolean(condition),
    details: condition ? undefined : details,
  });
}

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3000';

async function runTests() {
  console.log('========================================================================');
  console.log('🎥 YOUTUBE INTEGRATION & ACCESS CONTROL AUDIT SUITE');
  console.log('========================================================================\n');

  // ------------------------------------------------------------------------
  // Suite 1: Provider Adapter & URL Extractor Unit Tests
  // ------------------------------------------------------------------------
  console.log('--- Suite 1: Provider Adapter & URL Extractor Unit Tests ---');

  const validUrls = [
    { url: 'https://www.youtube.com/watch?v=plhTest9999', expected: 'plhTest9999', desc: 'Standard watch URL' },
    { url: 'https://m.youtube.com/watch?v=plhTest9999', expected: 'plhTest9999', desc: 'Mobile watch URL' },
    { url: 'https://youtu.be/plhTest9999', expected: 'plhTest9999', desc: 'Shortened youtu.be URL' },
    { url: 'https://youtu.be/plhTest9999?t=45s', expected: 'plhTest9999', desc: 'Shortened URL with timestamp' },
    { url: 'https://www.youtube.com/embed/plhTest9999', expected: 'plhTest9999', desc: 'Embed URL' },
    { url: 'https://www.youtube-nocookie.com/embed/plhTest9999', expected: 'plhTest9999', desc: 'No-cookie embed URL' },
    { url: 'https://www.youtube.com/shorts/plhTest9999', expected: 'plhTest9999', desc: 'YouTube Shorts URL' },
    { url: 'https://www.youtube.com/watch?feature=shared&v=plhTest9999&list=PL123', expected: 'plhTest9999', desc: 'Watch URL with extra query params' },
    { url: 'plhTest9999', expected: 'plhTest9999', desc: 'Raw 11-char video ID' },
  ];

  for (const item of validUrls) {
    const extracted = youtubeProvider.extractVideoId(item.url);
    const isValid = extracted ? youtubeProvider.isValidVideoId(extracted) : false;
    assert(
      extracted === item.expected && isValid,
      'Provider URL Extractor',
      `Correctly extracts ID from ${item.desc}`,
      `Expected "${item.expected}", got "${extracted}"`
    );
  }

  const invalidInputs = [
    { input: '', desc: 'Empty string' },
    { input: 'abc', desc: 'Short string (<11 chars)' },
    { input: 'toolongvideoidstring12345', desc: 'Too long string (>11 chars)' },
    { input: 'https://vimeo.com/12345678', desc: 'Non-YouTube URL' },
    { input: 'invalid$id!@', desc: 'Invalid characters' },
  ];

  for (const item of invalidInputs) {
    const extracted = youtubeProvider.extractVideoId(item.input);
    const isValid = extracted ? youtubeProvider.isValidVideoId(extracted) : false;
    assert(
      !isValid,
      'Provider URL Validation',
      `Strictly rejects invalid input: ${item.desc}`,
      `Unexpectedly accepted "${item.input}" as valid ID "${extracted}"`
    );
  }

  // Embed URL generation check
  const embedUrl = youtubeProvider.getEmbedUrl('plhTest9999', { ccLangPref: 'ar' });
  assert(
    embedUrl.startsWith('https://www.youtube-nocookie.com/embed/plhTest9999'),
    'Provider Embed Generator',
    'Uses www.youtube-nocookie.com privacy host',
    `Embed URL does not use nocookie host: ${embedUrl}`
  );
  assert(
    embedUrl.includes('playsinline=1') && embedUrl.includes('rel=0') && embedUrl.includes('modestbranding=1'),
    'Provider Embed Generator',
    'Includes playsinline=1, rel=0, and modestbranding=1 parameters',
    `Missing required playerVars: ${embedUrl}`
  );

  // ------------------------------------------------------------------------
  // Suite 2: Multi-Provider Architecture Readiness (Bunny & Cloudflare)
  // ------------------------------------------------------------------------
  console.log('\n--- Suite 2: Multi-Provider Architecture Readiness ---');

  const youtubeAdapter = getVideoProvider('youtube');
  const bunnyAdapter = getVideoProvider('bunny');
  const cloudflareAdapter = getVideoProvider('cloudflare');

  assert(youtubeAdapter.provider === 'youtube', 'Provider Factory', 'Retrieves YouTube adapter');
  assert(bunnyAdapter.provider === 'bunny', 'Provider Factory', 'Retrieves Bunny Stream adapter stub');
  assert(cloudflareAdapter.provider === 'cloudflare', 'Provider Factory', 'Retrieves Cloudflare Stream adapter stub');

  // Verify Bunny UUID extraction
  const sampleBunnyId = '12345678-1234-1234-1234-123456789abc';
  assert(
    bunnyAdapter.isValidVideoId(sampleBunnyId),
    'Multi-Provider',
    'Bunny Stream validates UUID format',
    'Failed to validate Bunny UUID'
  );

  // ------------------------------------------------------------------------
  // Suite 3: API Access Control & Security Tests
  // ------------------------------------------------------------------------
  console.log('\n--- Suite 3: API Access Control & Security Tests ---');

  try {
    // A. GET /api/videos - Non-subscriber leak check
    const listRes = await fetch(`${BASE_URL}/api/videos`);
    assert(listRes.ok, 'API Access Control', 'GET /api/videos returns HTTP 200');

    const listData = await listRes.json();
    assert(listData.success === true, 'API Access Control', 'GET /api/videos response success: true');

    const videos: any[] = listData.videos || [];
    assert(videos.length > 0, 'API Access Control', `Returns seeded videos list (found ${videos.length})`);

    // Verify non-subscriber NEVER receives providerVideoId on locked videos
    const lockedVideos = videos.filter((v) => !v.isFreePreview);
    const freePreviewVideos = videos.filter((v) => v.isFreePreview);

    assert(lockedVideos.length > 0, 'API Access Control', 'Has at least one paid/locked video for testing');
    assert(freePreviewVideos.length > 0, 'API Access Control', 'Has at least one free preview video for testing');

    let lockedLeakCount = 0;
    for (const v of lockedVideos) {
      if (v.providerVideoId !== null && v.providerVideoId !== undefined) {
        lockedLeakCount++;
      }
    }
    assert(
      lockedLeakCount === 0,
      'API Security (Anti-Leak)',
      'providerVideoId is strictly null/withheld for locked videos in public list',
      `Found ${lockedLeakCount} locked video(s) leaking providerVideoId!`
    );

    // B. Free Preview Video Play Authorization (GET /api/videos/[id]/play)
    const freePreviewVideo = freePreviewVideos[0];
    const freePlayRes = await fetch(`${BASE_URL}/api/videos/${freePreviewVideo.id}/play`);
    assert(
      freePlayRes.ok,
      'API Authorization',
      `Free preview video (${freePreviewVideo.id}) play token returns HTTP 200 without login`,
      `HTTP status: ${freePlayRes.status}`
    );

    const freePlayData = await freePlayRes.json();
    assert(
      freePlayData.success === true && Boolean(freePlayData.providerVideoId),
      'API Authorization',
      'Free preview returns valid providerVideoId to unauthenticated student',
      `Response: ${JSON.stringify(freePlayData)}`
    );

    // C. Paid Video Play Authorization (GET /api/videos/[id]/play) without Auth
    const paidVideo = lockedVideos[0];
    const paidPlayRes = await fetch(`${BASE_URL}/api/videos/${paidVideo.id}/play`);
    assert(
      paidPlayRes.status === 401 || paidPlayRes.status === 403,
      'API Security (Anti-Leak)',
      `Paid video (${paidVideo.id}) play token strictly rejected with 401/403 for guest`,
      `Expected 401/403, got ${paidPlayRes.status}`
    );

    const paidPlayData = await paidPlayRes.json();
    assert(
      !paidPlayData.providerVideoId,
      'API Security (Anti-Leak)',
      'Paid video rejection response strictly contains ZERO providerVideoId',
      `Response leaked providerVideoId: ${JSON.stringify(paidPlayData)}`
    );

    // D. Unpublished Video Protection (Drafts must return 404 for students)
    const draftPlayRes = await fetch(`${BASE_URL}/api/videos/vid_unpub_01/play`);
    assert(
      draftPlayRes.status === 404,
      'API Security (Drafts)',
      'Unpublished draft video returns HTTP 404 on /play endpoint',
      `Expected 404, got ${draftPlayRes.status}`
    );

    const draftDetailRes = await fetch(`${BASE_URL}/api/videos/vid_unpub_01`);
    assert(
      draftDetailRes.status === 404,
      'API Security (Drafts)',
      'Unpublished draft video returns HTTP 404 on detail metadata endpoint',
      `Expected 404, got ${draftDetailRes.status}`
    );

    // ------------------------------------------------------------------------
    // Suite 4: Security Headers & CSP Audit
    // ------------------------------------------------------------------------
    console.log('\n--- Suite 4: Security Headers & CSP Audit ---');

    const homeRes = await fetch(`${BASE_URL}/`);
    const cspHeader = (homeRes.headers.get('content-security-policy') || '').toLowerCase();

    assert(
      cspHeader.includes('https://www.youtube-nocookie.com'),
      'CSP Headers',
      'CSP frame-src allows https://www.youtube-nocookie.com',
      `CSP header: "${cspHeader}"`
    );
    assert(
      cspHeader.includes('https://www.youtube.com'),
      'CSP Headers',
      'CSP script-src/frame-src allows https://www.youtube.com',
      `CSP header: "${cspHeader}"`
    );
    assert(
      cspHeader.includes('https://i.ytimg.com'),
      'CSP Headers',
      'CSP img-src allows https://i.ytimg.com',
      `CSP header: "${cspHeader}"`
    );
    assert(
      cspHeader.includes("object-src 'none'"),
      'CSP Headers',
      "CSP contains object-src 'none'",
      `Missing object-src 'none' in: "${cspHeader}"`
    );
    assert(
      cspHeader.includes("base-uri 'self'"),
      'CSP Headers',
      "CSP contains base-uri 'self'",
      `Missing base-uri 'self' in: "${cspHeader}"`
    );
    assert(
      cspHeader.includes("frame-ancestors 'none'"),
      'CSP Headers',
      "CSP contains frame-ancestors 'none'",
      `Missing frame-ancestors 'none' in: "${cspHeader}"`
    );
    assert(
      cspHeader.includes("form-action 'self'"),
      'CSP Headers',
      "CSP contains form-action 'self'",
      `Missing form-action 'self' in: "${cspHeader}"`
    );

    // If running in production mode, assert strict nonce enforcement and zero unsafe-eval
    if (process.env.NODE_ENV === 'production') {
      assert(
        cspHeader.includes('nonce-'),
        'CSP Production Hardening',
        'Production CSP enforces per-request cryptographic nonce',
        `Missing nonce in production CSP: "${cspHeader}"`
      );
      assert(
        !cspHeader.includes("'unsafe-eval'"),
        'CSP Production Hardening',
        "Production CSP strictly forbids 'unsafe-eval'",
        `'unsafe-eval' detected in production CSP: "${cspHeader}"`
      );
    }

    // ------------------------------------------------------------------------
    // Suite 5: Live Rendered HTML Security Audit (SSR Leak Prevention & Clean Copy)
    // ------------------------------------------------------------------------
    console.log('\n--- Suite 5: Live Rendered HTML Security Audit ---');

    // Fetch rendered HTML of paid video page as guest
    const paidHtmlRes = await fetch(`${BASE_URL}/videos/vid_anat_02`);
    assert(paidHtmlRes.ok, 'HTML Audit', 'GET /videos/vid_anat_02 returns HTTP 200');

    const paidHtml = await paidHtmlRes.text();

    // Verify secret YouTube video ID (plhAnat0002) does NOT appear anywhere in rendered HTML
    const secretVideoId = 'plhAnat0002';
    const leakedInHtml = paidHtml.includes(secretVideoId);
    assert(
      !leakedInHtml,
      'HTML Security (Anti-Leak)',
      `SSR rendered HTML for locked video strictly omits secret video ID ("${secretVideoId}")`,
      `CRITICAL LEAK: Secret YouTube ID "${secretVideoId}" was found in raw rendered HTML!`
    );

    // Verify paywall messaging is rendered for paid video
    assert(
      paidHtml.includes('محتوى حصري للمشتركين') || paidHtml.includes('اشترك الآن للمشاهدة'),
      'HTML Content',
      'Paid video renders subscription lock paywall',
      'Paywall lock badge missing from locked video page'
    );

    // Fetch rendered HTML of free preview video page
    const freeHtmlRes = await fetch(`${BASE_URL}/videos/vid_anat_01`);
    assert(freeHtmlRes.ok, 'HTML Audit', 'GET /videos/vid_anat_01 returns HTTP 200');
    const freeHtml = await freeHtmlRes.text();

    assert(
      freeHtml.includes('معاينة مجانية'),
      'HTML Content',
      'Free preview video page renders free preview badge',
      'Free preview badge missing from video page'
    );

    // Verify strict absence of DRM absence claims or Egyptian network references on student pages
    assert(
      !paidHtml.includes('غياب حماية DRM') &&
      !freeHtml.includes('غياب حماية DRM') &&
      !paidHtml.includes('الاقتصادية لشبكات مصر') &&
      !freeHtml.includes('الاقتصادية لشبكات مصر') &&
      !paidHtml.includes('إخلاء مسؤولية تقني') &&
      !freeHtml.includes('إخلاء مسؤولية تقني'),
      'HTML Copywriting Audit',
      'Student-facing video pages strictly omit mentions of DRM absence and network economic trade-offs',
      'Forbidden technical disclaimer or DRM notice was found on student pages!'
    );

    // Check Subject page contains video lectures section
    const subjectHtmlRes = await fetch(`${BASE_URL}/subjects/anatomy`);
    assert(subjectHtmlRes.ok, 'HTML Audit', 'GET /subjects/anatomy returns HTTP 200');
    const subjectHtml = await subjectHtmlRes.text();

    assert(
      subjectHtml.includes('شروحات ومحاضرات الفيديو السريرية') || subjectHtml.includes('محاضرات الفيديو'),
      'Subject Page',
      'Subject page includes Video Lectures section',
      'Video section not found on subject page'
    );

    // ------------------------------------------------------------------------
    // Suite 6: Placeholder Video Card & Admin Validation Security
    // ------------------------------------------------------------------------
    console.log('\n--- Suite 6: Placeholder Video Card & Admin Validation Security ---');

    // Verify placeholder card presence in free preview placeholder page
    assert(
      freeHtml.includes('فيديو نائب') || freeHtml.includes('سيُضاف قريباً') || freeHtml.includes('قيد الإنتاج والمونتاج'),
      'Placeholder Card UI',
      'Video player renders Arabic placeholder card for isPlaceholder: true',
      'Placeholder card missing from video player'
    );

    // Verify NO YouTube iframe or iframe_api script is loaded for placeholder
    assert(
      !freeHtml.includes('<iframe') && !freeHtml.includes('www.youtube-nocookie.com/embed/plhAnat0001'),
      'Placeholder IFrame Suppression',
      'Placeholder video strictly suppresses YouTube IFrame embed',
      'YouTube iframe was unexpectedly rendered for a placeholder video!'
    );

    // Verify Admin API rejects publishing placeholder videos
    const adminDraftRes = await fetch(`${BASE_URL}/api/admin/videos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        subjectId: 'anatomy',
        titleAr: 'محاضرة نائبة تجريبية',
        titleEn: 'Test Placeholder Lecture',
        provider: 'youtube',
        providerVideoId: 'plhTest0001',
        durationSeconds: 300,
        isFreePreview: false,
        isPublished: true, // Should be REJECTED because isPlaceholder is true
        isPlaceholder: true,
      }),
    });
    assert(
      adminDraftRes.status === 401 || adminDraftRes.status === 403 || adminDraftRes.status === 400,
      'Admin Validation',
      'Admin API rejects publishing any video with isPlaceholder: true (or unauthorized)',
      `Status: ${adminDraftRes.status}`
    );

    // Verify BANNED_TEST_VIDEO_IDS rejection
    assert(
      youtubeProvider.isBannedTestId('dQw4w9WgXcQ') && youtubeProvider.isBannedTestId('M7lc1UVf-VE'),
      'Banned Test IDs',
      'YouTube adapter strictly detects and bans public test IDs (dQw4w9WgXcQ, M7lc1UVf-VE)',
      'Banned ID detection failed'
    );
  } catch (err: any) {
    assert(false, 'Live Server Connectivity', `Server must be running on ${BASE_URL}`, err.message);
  }

  // ------------------------------------------------------------------------
  // Summary
  // ------------------------------------------------------------------------
  console.log('\n========================================================================');
  console.log('📊 TEST RESULTS SUMMARY');
  console.log('========================================================================');

  let passed = 0;
  let failed = 0;

  for (const r of results) {
    if (r.passed) {
      passed++;
      console.log(`✓ [${r.suite}] ${r.name}`);
    } else {
      failed++;
      console.error(`❌ [${r.suite}] ${r.name}: ${r.details || 'Assertion failed'}`);
    }
  }

  console.log('========================================================================');
  console.log(`TOTAL: ${results.length} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log('========================================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
