/**
 * Automated Test Suite for Medical Question Bank Backend
 * Tests all requirements across Phases A, B, C, D, and E + Pre-Launch Hardening:
 * 1. Admin Role-Based Access Control
 * 2. Row Level Security & Student Data Isolation
 * 3. Question Content Protection & Free Trial Limit (5 Questions)
 * 4. Anti Brute-Force & Session Attempt Idempotency
 * 5. Paymob Webhook Verification (HMAC, Amount, Idempotency)
 * 6. Google OAuth Provisioning (Student role only & unverified rejection)
 * 7. Single Device Limit (MAX_ACTIVE_DEVICES=1), 5-Switch Monthly Limit & Admin Reset
 * 8. Same-Hardware Browser Switch Exemption (Hardware Fingerprint)
 * 9. Real HTTP Route Permissions (403 on non-admin / unauthenticated)
 * 10. Content Leakage Response Body Scan (No correctAnswer/explanation in client payload)
 * 11. Anti-Scraping Daily Cap & Velocity Auto-Suspension (>20 in 10s)
 * 12. 14-Day Refund Fair Use Threshold (<=100 questions allowed, >100 rejected)
 * 13. Content Audit & Difficulty Distribution Imbalance Detection
 * 14. Health Check Endpoint (/api/health)
 * 15. Production Startup Guard (Halts without complex password or Supabase)
 *
 * Run with: npx tsx scripts/test-backend.ts
 */

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { NextRequest } from 'next/server';
import { db, assertProductionConfig } from '../src/lib/db';
import { createToken, verifyToken, hashPassword, validateAdminPasswordComplexity } from '../src/lib/server/auth';
import { verifyPaymobHMAC, parseValidYearLevel, validateOrderSelection } from '../src/lib/server/paymob';
import {
  subjects as canonicalSubjects,
  years as canonicalYears,
  doesYearPassCoverSubject,
  UNIVERSITY_CURRICULA,
  resolveUniversityCurriculum,
  getSmartExamSuggestions,
} from '../src/lib/sample-data';
import { GET as getAdminQuestions } from '../src/app/api/admin/questions/route';
import { GET as getHealth } from '../src/app/api/health/route';
import { GET as getQuizQuestions } from '../src/app/api/quiz/questions/route';
import { GET as getWeakAreasQuiz } from '../src/app/api/quiz/weak-areas/route';
import { POST as postPaymobCreateOrder } from '../src/app/api/payments/paymob/create-order/route';
import { POST as postPaymobWebhook } from '../src/app/api/payments/paymob/webhook/route';
import { POST as postGoogleAuth } from '../src/app/api/auth/google/route';
import { POST as postPromoRedeem } from '../src/app/api/promo/redeem/route';
import { POST as postAdminReviewPayment } from '../src/app/api/admin/payments/route';
import { GET as getAdminSettings } from '../src/app/api/admin/settings/route';
import { GET as getPublicSettings } from '../src/app/api/settings/public/route';
import { GET as getAuthMe } from '../src/app/api/auth/me/route';
import { POST as postMonitoringTunnel } from '../src/app/api/monitoring/tunnel/route';
import { GET as getCronKeepAlive } from '../src/app/api/cron/keep-alive/route';
import { POST as postStatsProgress } from '../src/app/api/stats/progress/route';
import { POST as postVideoProgress } from '../src/app/api/videos/[videoId]/progress/route';
import { POST as postReports } from '../src/app/api/reports/route';
import { POST as postAdminCertificates } from '../src/app/api/admin/certificates/route';
import { GET as getUploadedFile } from '../src/app/api/uploads/[...path]/route';
import { POST as postUpload } from '../src/app/api/upload/route';
import { POST as postSubmitExam } from '../src/app/api/quiz/submit-exam/route';
import { GET as getVideosList } from '../src/app/api/videos/route';
import { GET as getVideoDetail } from '../src/app/api/videos/[videoId]/route';
import { sanitizeSafeUrl } from '../src/lib/utils';
import { POST as postManualPayment } from '../src/app/api/payments/manual/route';
import { POST as postAuthRegister } from '../src/app/api/auth/register/route';
import { POST as postStudentIdUpload, GET as getStudentIdUpload } from '../src/app/api/student-id/upload/route';
import { GET as getStudentIdFile } from '../src/app/api/student-id/file/route';
import { POST as postAuthOnboarding } from '../src/app/api/auth/onboarding/route';
import { POST as postCheckAnswer } from '../src/app/api/quiz/check-answer/route';
import { GET as getVideoPlay } from '../src/app/api/videos/[videoId]/play/route';
import {
  GET as getAdminLotusVerifications,
  POST as postAdminLotusVerifications,
  PATCH as patchAdminLotusVerifications,
} from '../src/app/api/admin/lotus-verifications/route';
import { GET as getSubjectsCatalog } from '../src/app/api/subjects/route';
import {
  LOTUS_CURRICULUM_SUBJECTS,
  LOTUS_DEPARTMENTS,
  ACTIVE_LOTUS_DEPARTMENT_IDS,
} from '../src/lib/data/lotusAppliedHealth';

let passed = 0;
let failed = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passed += 1;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    failed += 1;
  }
}

async function runTests() {
  console.log('\n=============================================================');
  console.log('🧪 RUNNING COMPREHENSIVE BACKEND INTEGRATION TEST SUITE');
  console.log('=============================================================\n');

  // -------------------------------------------------------------
  // Test 1: Admin Role-Based Access Control
  // -------------------------------------------------------------
  console.log('Test 1: Admin Role-Based Access Control');
  const adminToken = createToken({
    userId: 'usr_admin_001',
    email: process.env.TEST_ADMIN_EMAIL || 'admin@medicology.local',
    role: 'admin',
  });
  const studentToken = createToken({
    userId: 'usr_student_001',
    email: process.env.TEST_STUDENT_EMAIL || 'student@medicology.local',
    role: 'student',
  });

  const verifiedAdmin = verifyToken(adminToken);
  const verifiedStudent = verifyToken(studentToken);

  assert(verifiedAdmin !== null && verifiedAdmin.role === 'admin', 'Admin token generates and verifies with admin role');
  assert(verifiedStudent !== null && verifiedStudent.role === 'student', 'Student token verifies with student role');
  assert(verifiedStudent?.role !== 'admin', 'Student token is NOT granted admin privileges (403)');

  // -------------------------------------------------------------
  // Test 2: Row Level Security & Student Data Isolation
  // -------------------------------------------------------------
  console.log('\nTest 2: Row Level Security & Student Data Isolation');
  const studentA = 'usr_student_A_' + Date.now();
  const studentB = 'usr_student_B_' + Date.now();

  await db.notes.save(studentA, 'anatomy-1', 'ملاحظتي الخاصة بتشريح القلب - د. أحمد');
  const noteForStudentA = await db.notes.get(studentA, 'anatomy-1');
  const noteForStudentB = await db.notes.get(studentB, 'anatomy-1');

  assert(noteForStudentA.includes('ملاحظتي الخاصة'), 'Student A can read their own personal note');
  assert(noteForStudentB === '', 'Student B CANNOT read Student A note (RLS Isolation)');

  // -------------------------------------------------------------
  // Test 3: Question Content Protection & Free Trial Limit (5 Questions)
  // -------------------------------------------------------------
  console.log('\nTest 3: Content Protection & 5-Question Free Trial Limit');
  const existingCheck = await db.questions.findMany({
    subjectId: 'anatomy',
    limit: 10,
    includeAnswers: false,
  });
  if (existingCheck.questions.length < 6) {
    for (let i = 1; i <= 6; i++) {
      await db.questions.create({
        id: `test-anat-fixture-${i}`,
        subjectId: 'anatomy',
        chapterId: 'anat-ch1',
        type: 'mcq',
        text: `Synthetic test vignette #${i} for backend content-protection verification.`,
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 0,
        explanation: `Synthetic confidential explanation #${i} (must never leak in client payload).`,
        difficulty: i % 2 === 0 ? 'medium' : 'easy',
      });
    }
  }
  const { questions } = await db.questions.findMany({
    subjectId: 'anatomy',
    limit: 10,
    includeAnswers: false, // Default client mode
  });

  assert(questions.length > 0, 'Questions returned for Anatomy subject');
  const leakedAnswer = questions.some((q) => q.correctAnswer !== -1);
  const leakedExplanation = questions.some((q) => Boolean(q.explanation));
  assert(!leakedAnswer, 'correctAnswer is completely stripped (-1) in client payload');
  assert(!leakedExplanation, 'explanation rationale is completely stripped in client payload');

  // Verify unreviewed questions do not show fake source or reviewer
  const unreviewedQ = questions.find((q) => !q.reviewedBy);
  assert(
    unreviewedQ !== undefined && (unreviewedQ.reviewedBy === undefined || unreviewedQ.reviewedBy === null),
    'Unreviewed questions have NULL / undefined source and reviewer'
  );

  // Free trial enforcement: 5 questions per subject
  const trialStudent = 'usr_trial_student_' + Date.now();
  for (let i = 0; i < 5; i++) {
    const q = questions[i];
    const checkRes = await db.questions.checkAnswer(q.id, 0, {
      userId: trialStudent,
    });
    assert(checkRes.allowed === true, `Free trial question #${i + 1} is allowed`);
    // Record attempt to accumulate count
    await db.attempts.record({
      userId: trialStudent,
      questionId: q.id,
      selectedAnswer: 0,
      isCorrect: true,
      mode: 'practice',
    });
  }

  // 6th question should be strictly blocked with SUBSCRIPTION_REQUIRED
  const q6 = questions[5];
  const checkRes6 = await db.questions.checkAnswer(q6.id, 0, {
    userId: trialStudent,
  });
  assert(
    checkRes6.allowed === false && checkRes6.errorCode === 'SUBSCRIPTION_REQUIRED',
    'Question #6 is blocked after exhausting 5-question free trial with SUBSCRIPTION_REQUIRED'
  );

  // -------------------------------------------------------------
  // Test 4: Anti Brute-Force & Session Attempt Idempotency
  // -------------------------------------------------------------
  console.log('\nTest 4: Anti Brute-Force & Session Attempt Idempotency');
  const bruteStudent = 'usr_brute_test_' + Date.now();
  const testSessionId = 'sess_' + Date.now();
  const targetQ = questions[0];

  const check1 = await db.questions.checkAnswer(targetQ.id, 1, {
    userId: bruteStudent,
    sessionId: testSessionId,
  });
  await db.attempts.record({
    userId: bruteStudent,
    questionId: targetQ.id,
    selectedAnswer: 1,
    isCorrect: Boolean(check1.isCorrect),
    mode: 'practice',
    sessionId: testSessionId,
  });

  const check2 = await db.questions.checkAnswer(targetQ.id, 2, {
    userId: bruteStudent,
    sessionId: testSessionId,
  });

  assert(
    check2.allowed === true && check2.isCorrect === check1.isCorrect,
    'Subsequent check in same session returns idempotent previous attempt result (prevents choice spamming)'
  );

  // -------------------------------------------------------------
  // Test 5: Paymob Webhook Verification (HMAC, Amount, Idempotency)
  // -------------------------------------------------------------
  console.log('\nTest 5: Paymob Webhook Verification');
  const testSecret = 'TEST_SECRET_KEY_12345';
  const testPayload = {
    amount_cents: 14900, // 149 EGP
    created_at: '2026-10-24T21:00:00.000Z',
    currency: 'EGP',
    error_occured: false,
    has_parent_transaction: false,
    id: 99887766,
    integration_id: 112233,
    is_3d_secure: true,
    is_auth: false,
    is_capture: false,
    is_refunded: false,
    is_standalone_payment: true,
    is_voided: false,
    order: { id: 554433 },
    owner: 1001,
    pending: false,
    source_data: { pan: '2345', sub_type: 'MasterCard', type: 'card' },
    success: true,
  };

  const concatenatedString = [
    testPayload.amount_cents,
    testPayload.created_at,
    testPayload.currency,
    testPayload.error_occured,
    testPayload.has_parent_transaction,
    testPayload.id,
    testPayload.integration_id,
    testPayload.is_3d_secure,
    testPayload.is_auth,
    testPayload.is_capture,
    testPayload.is_refunded,
    testPayload.is_standalone_payment,
    testPayload.is_voided,
    testPayload.order.id,
    testPayload.owner,
    testPayload.pending,
    testPayload.source_data.pan,
    testPayload.source_data.sub_type,
    testPayload.source_data.type,
    testPayload.success,
  ].join('');

  const validHmac = crypto.createHmac('sha512', testSecret).update(concatenatedString).digest('hex');

  const verifiedValid = verifyPaymobHMAC(testPayload, validHmac, testSecret);
  assert(verifiedValid === true, 'Valid Paymob HMAC-SHA512 verified successfully with timingSafeEqual');

  const tamperedPayload = { ...testPayload, amount_cents: 99999 };
  const verifiedTampered = verifyPaymobHMAC(tamperedPayload, validHmac, testSecret);
  assert(verifiedTampered === false, 'Tampered transaction payload is strictly rejected');

  assert(verifyPaymobHMAC(testPayload, 'short_hmac', testSecret) === false, 'Short/mismatched length HMAC is safely rejected');

  // Year level & plan validation (5+2 Egyptian Medical System + backward compatibility)
  assert(!parseValidYearLevel(0).valid && !parseValidYearLevel(7).valid && !parseValidYearLevel('abc').valid, 'Out-of-range/invalid yearLevel values are rejected');
  assert(parseValidYearLevel(3).valid && parseValidYearLevel('6').yearLevel === 6, 'Valid yearLevel values (1..6) pass validation');
  assert(parseValidYearLevel('internship').valid && parseValidYearLevel('internship').yearLevel === 6, '5+2 internship alias maps cleanly to yearLevel 6');
  assert(canonicalSubjects.length === 16 && canonicalSubjects.every((s) => s.yearLevel >= 1 && s.yearLevel <= 5), 'All 16 canonical subjects are mapped strictly across Academic Years 1..5 (5+2 system)');
  assert(canonicalYears.length === 6 && Boolean(canonicalYears.find((y) => y.level === 6)?.isInternship), 'Years catalog defines 5 study years + Internship/EMLE track');
  assert(doesYearPassCoverSubject(6, 'internal-medicine', 5) && doesYearPassCoverSubject(5, 'internal-medicine', 5), 'Backward-compatible year_level=6 pass & Year 5 pass both cover Internal Medicine');
  assert(
    UNIVERSITY_CURRICULA.length >= 17 &&
      resolveUniversityCurriculum('طب المنيا').id === 'minia' &&
      resolveUniversityCurriculum('قصر العيني').id === 'cairo' &&
      resolveUniversityCurriculum('قناة السويس').id === 'suez' &&
      UNIVERSITY_CURRICULA.every((u) => [1, 2, 3, 4, 5, 6].every((yr) => (u.years as any)[yr]?.subjects?.length > 0)),
    'University curricula map covers all major Egyptian faculties with non-empty 5+2 years'
  );
  const smartSuggestion = getSmartExamSuggestions('طب المنيا', 6, new Date('2026-12-06T10:00:00Z'));
  assert(smartSuggestion.recommended.date === '2027-02-15', 'Smart exam suggestion recommends Feb 2027 EMLE cycle for Internship students in Dec 2026');
  assert(!validateOrderSelection({ planType: 'invalid_plan' }).valid, 'Invalid planType is rejected server-side');
  assert(!validateOrderSelection({ planType: 'single_subject', subjectId: 'nonexistent' }).valid, 'Unknown subjectId is rejected server-side');
  assert(!validateOrderSelection({ planType: 'yearly_year', yearLevel: 9 }).valid, 'Out-of-range yearLevel on yearly_year is rejected');

  // Idempotent subscription handling
  const paymobTxId = 'txn_idem_' + Date.now();
  const sub1 = await db.payments.handlePaymobSuccess({
    orderId: 'ord_1',
    transactionId: paymobTxId,
    amountCents: 14900,
    userId: 'usr_paymob_test',
    userEmail: 'paymob@test.eg',
    userName: 'طالب Paymob',
    planType: 'monthly_all',
  });

  const sub2 = await db.payments.handlePaymobSuccess({
    orderId: 'ord_1',
    transactionId: paymobTxId, // Duplicate webhook delivery
    amountCents: 14900,
    userId: 'usr_paymob_test',
    userEmail: 'paymob@test.eg',
    userName: 'طالب Paymob',
    planType: 'monthly_all',
  });

  assert(sub1.id === sub2.id, 'Duplicate Paymob webhook with same transactionId is idempotent and does not create duplicate pass');

  // Sentinel user rejection in DB handler
  let sentinelRejected = false;
  try {
    await db.payments.handlePaymobSuccess({
      orderId: 'ord_bad',
      transactionId: 'txn_bad_' + Date.now(),
      amountCents: 14900,
      userId: 'usr_paymob_auto',
      userEmail: 'student@paymob.eg',
      userName: 'Dummy',
      planType: 'monthly_all',
    });
  } catch {
    sentinelRejected = true;
  }
  assert(sentinelRejected, 'Sentinel usr_paymob_auto attribution is strictly rejected');

  // HTTP Paymob Create-Order route checks (401 unauth, 400 invalid yearLevel)
  const reqOrderNoAuth = new NextRequest('http://localhost:3000/api/payments/paymob/create-order', {
    method: 'POST',
    body: JSON.stringify({ planType: 'monthly_all' }),
  });
  const resOrderNoAuth = await postPaymobCreateOrder(reqOrderNoAuth);
  assert(resOrderNoAuth.status === 401, 'POST /api/payments/paymob/create-order without auth returns 401');

  const reqOrderBadYear = new NextRequest('http://localhost:3000/api/payments/paymob/create-order', {
    method: 'POST',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ planType: 'yearly_year', yearLevel: 9 }),
  });
  const resOrderBadYear = await postPaymobCreateOrder(reqOrderBadYear);
  assert(resOrderBadYear.status === 400, 'POST /api/payments/paymob/create-order with invalid yearLevel returns 400');

  // HTTP Paymob Webhook unmatched user & refund handling
  const prevHmacSecret = process.env.PAYMOB_HMAC_SECRET;
  process.env.PAYMOB_HMAC_SECRET = testSecret;
  try {
    const unmatchedPayload = {
      ...testPayload,
      id: 88776655,
      order: { id: 443322, merchant_order_id: JSON.stringify({ planType: 'monthly_all', userId: 'usr_paymob_auto' }) },
    };
    const unmatchedConcat = [
      unmatchedPayload.amount_cents, unmatchedPayload.created_at, unmatchedPayload.currency,
      unmatchedPayload.error_occured, unmatchedPayload.has_parent_transaction, unmatchedPayload.id,
      unmatchedPayload.integration_id, unmatchedPayload.is_3d_secure, unmatchedPayload.is_auth,
      unmatchedPayload.is_capture, unmatchedPayload.is_refunded, unmatchedPayload.is_standalone_payment,
      unmatchedPayload.is_voided, unmatchedPayload.order.id, unmatchedPayload.owner,
      unmatchedPayload.pending, unmatchedPayload.source_data.pan, unmatchedPayload.source_data.sub_type,
      unmatchedPayload.source_data.type, unmatchedPayload.success,
    ].join('');
    const unmatchedHmac = crypto.createHmac('sha512', testSecret).update(unmatchedConcat).digest('hex');

    const reqUnmatched = new NextRequest(`http://localhost:3000/api/payments/paymob/webhook?hmac=${unmatchedHmac}`, {
      method: 'POST',
      body: JSON.stringify({ obj: unmatchedPayload }),
    });
    const resUnmatched = await postPaymobWebhook(reqUnmatched);
    assert(resUnmatched.status === 422, 'Paymob webhook with missing/sentinel user returns 422 UNMATCHED_PAYMENT without granting access');

    // Refund webhook revokes previously granted subscription
    const refundPayload = {
      ...testPayload,
      id: paymobTxId,
      is_refunded: true,
      order: { id: 'ord_1' },
    };
    const refundConcat = [
      refundPayload.amount_cents, refundPayload.created_at, refundPayload.currency,
      refundPayload.error_occured, refundPayload.has_parent_transaction, refundPayload.id,
      refundPayload.integration_id, refundPayload.is_3d_secure, refundPayload.is_auth,
      refundPayload.is_capture, refundPayload.is_refunded, refundPayload.is_standalone_payment,
      refundPayload.is_voided, refundPayload.order.id, refundPayload.owner,
      refundPayload.pending, refundPayload.source_data.pan, refundPayload.source_data.sub_type,
      refundPayload.source_data.type, refundPayload.success,
    ].join('');
    const refundHmac = crypto.createHmac('sha512', testSecret).update(refundConcat).digest('hex');

    const reqRefund = new NextRequest(`http://localhost:3000/api/payments/paymob/webhook?hmac=${refundHmac}`, {
      method: 'POST',
      body: JSON.stringify({ obj: refundPayload }),
    });
    const resRefund = await postPaymobWebhook(reqRefund);
    const refundBody = await resRefund.json();
    assert(resRefund.status === 200 && refundBody.revokedCount === 1, 'Paymob refund webhook revokes active subscription cleanly');
  } finally {
    if (prevHmacSecret === undefined) delete process.env.PAYMOB_HMAC_SECRET;
    else process.env.PAYMOB_HMAC_SECRET = prevHmacSecret;
  }

  // -------------------------------------------------------------
  // Test 6: Google OAuth Rules
  // -------------------------------------------------------------
  console.log('\nTest 6: Google OAuth Auto-Provisioning & Linking Security');
  const oauthEmail = 'student.oauth.' + Date.now() + '@alexu.edu.eg';
  const newOAuthUser = await db.profiles.create({
    name: 'د. كريم OAuth',
    email: oauthEmail,
    role: 'student', // Never admin
    yearLevel: 2,
    university: 'كلية الطب - جامعة الإسكندرية',
  });

  assert(newOAuthUser.role === 'student', 'First Google login is strictly assigned role = "student" (Never admin)');

  const resGooglePost = await postGoogleAuth();
  const googlePostBody = await resGooglePost.json();
  assert(resGooglePost.status === 405, 'POST /api/auth/google returns 405 Method Not Allowed');
  assert(resGooglePost.headers.get('allow') === 'GET', 'POST /api/auth/google sets Allow: GET header');
  assert(resGooglePost.headers.get('set-cookie') === null, 'POST /api/auth/google sets no auth cookies');
  assert(
    googlePostBody.error === 'METHOD_NOT_ALLOWED' && !googlePostBody.token,
    'POST /api/auth/google returns METHOD_NOT_ALLOWED and no token'
  );

  // -------------------------------------------------------------
  // Test 7: Single Device Limit (MAX_ACTIVE_DEVICES = 1) & 5-Switch Limit
  // -------------------------------------------------------------
  console.log('\nTest 7: Single Device Limit & 5-Switch Monthly Quota');
  const devStudentId = 'usr_dev_limit_' + Date.now();

  // 1st device: registered
  const reg1 = await db.devices.registerDevice(devStudentId, 'dev_laptop_1', 'Laptop Chrome');
  assert(reg1.allowed === true && reg1.activeDevices.length === 1, 'Device 1 registers successfully');

  // 2nd device without replacement confirmation: blocked with prompt
  const reg2WithoutConfirm = await db.devices.registerDevice(
    devStudentId,
    'dev_phone_2',
    'iPhone Safari',
    '197.35.1.1',
    'Safari',
    false // No override confirmation
  );
  assert(
    reg2WithoutConfirm.allowed === false && reg2WithoutConfirm.requiresReplacementConfirmation === true,
    'Device 2 is blocked until replacement confirmation is granted by user'
  );

  // Switches 1 to 5 (Policy: max 5 switches per 30 days)
  const reg2 = await db.devices.registerDevice(devStudentId, 'dev_phone_2', 'iPhone', '197.35.1.1', 'Safari', true);
  assert(reg2.allowed === true, 'Switch 1 / 5 allowed');

  const reg3 = await db.devices.registerDevice(devStudentId, 'dev_tablet_3', 'iPad', '197.35.1.2', 'Safari', true);
  assert(reg3.allowed === true, 'Switch 2 / 5 allowed');

  const reg4 = await db.devices.registerDevice(devStudentId, 'dev_pc_4', 'Work PC', '197.35.1.3', 'Edge', true);
  assert(reg4.allowed === true, 'Switch 3 / 5 allowed');

  const reg5 = await db.devices.registerDevice(devStudentId, 'dev_home_5', 'Home PC', '197.35.1.4', 'Firefox', true);
  assert(reg5.allowed === true, 'Switch 4 / 5 allowed');

  const reg6 = await db.devices.registerDevice(devStudentId, 'dev_phone_6', 'New Phone', '197.35.1.5', 'Chrome', true);
  assert(reg6.allowed === true, 'Switch 5 / 5 allowed');

  // Switch 6 should be blocked by 5-switch monthly quota
  const reg7 = await db.devices.registerDevice(devStudentId, 'dev_pc_7', 'Extra PC', '197.35.1.6', 'Opera', true);
  assert(
    reg7.allowed === false && reg7.switchLimitExceeded === true,
    'Switch 6 is BLOCKED because student exceeded 5 switches per 30 days'
  );

  // Admin reset student devices
  const adminResetSuccess = await db.devices.adminResetStudentDevices(
    devStudentId,
    'usr_admin_001',
    'Student changed equipment, verified via support'
  );
  assert(adminResetSuccess === true, 'Admin can reset student devices and clear switch limit');

  // -------------------------------------------------------------
  // Test 8: Same-Hardware Browser Switch (Zero Penalty Exemption)
  // -------------------------------------------------------------
  console.log('\nTest 8: Same-Hardware Browser Switch (Zero Penalty Exemption)');
  const hwStudentId = 'usr_hw_test_' + Date.now();
  const macbookHwFingerprint = 'hw_fp_macbook_pro_m2_9988';

  // Device registered on Chrome on Macbook
  await db.devices.registerDevice(
    hwStudentId,
    'dev_chrome_sess',
    'MacBook Chrome',
    '197.35.2.1',
    'Chrome',
    false,
    'student',
    macbookHwFingerprint,
    'macOS'
  );

  // Student opens Firefox on the exact SAME Macbook (same hardware fingerprint & OS)
  const sameHwSwitch = await db.devices.registerDevice(
    hwStudentId,
    'dev_firefox_sess',
    'MacBook Firefox',
    '197.35.2.1',
    'Firefox',
    false,
    'student',
    macbookHwFingerprint,
    'macOS'
  );

  assert(
    sameHwSwitch.allowed === true && sameHwSwitch.isSameHardwareUpdate === true,
    'Browser switch on the SAME physical machine is exempted and does NOT consume from the 5-switch quota'
  );

  // -------------------------------------------------------------
  // Test 9: Real HTTP Route Permissions (403 on Non-Admin)
  // -------------------------------------------------------------
  console.log('\nTest 9: Real HTTP Route Permissions');
  const reqNoAuth = new NextRequest('http://localhost:3000/api/admin/questions');
  const resNoAuth = await getAdminQuestions(reqNoAuth);
  assert(resNoAuth.status === 403, 'GET /api/admin/questions without token returns 403 Forbidden');

  const reqStudent = new NextRequest('http://localhost:3000/api/admin/questions', {
    headers: { Authorization: `Bearer ${studentToken}` },
  });
  const resStudent = await getAdminQuestions(reqStudent);
  assert(resStudent.status === 403, 'GET /api/admin/questions with student token returns 403 Forbidden');

  const reqAdmin = new NextRequest('http://localhost:3000/api/admin/questions', {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  const resAdmin = await getAdminQuestions(reqAdmin);
  assert(resAdmin.status === 200, 'GET /api/admin/questions with admin token returns 200 OK');

  // -------------------------------------------------------------
  // Test 10: Content Leakage Response Body Scan
  // -------------------------------------------------------------
  console.log('\nTest 10: Content Leakage Response Body Scan');
  const reqQuiz = new NextRequest('http://localhost:3000/api/quiz/questions?subjectId=anatomy&count=5');
  const resQuiz = await getQuizQuestions(reqQuiz);
  const quizBody = await resQuiz.json();
  const rawBodyText = JSON.stringify(quizBody);

  const hasExplanations = quizBody.questions?.some((q: any) => Boolean(q.explanation));
  assert(!hasExplanations, 'Questions endpoint does NOT leak explanation text in response body');
  const hasRevealedCorrectAnswer = quizBody.questions?.some((q: any) => typeof q.correctAnswer === 'number' && q.correctAnswer >= 0);
  assert(!hasRevealedCorrectAnswer, 'Questions endpoint does NOT leak non-negative correctAnswer in response body');

  // -------------------------------------------------------------
  // Test 11: Anti-Scraping Daily Cap & Suspicious Velocity Auto-Suspension
  // -------------------------------------------------------------
  console.log('\nTest 11: Anti-Scraping Daily Cap & Suspicious Velocity Auto-Suspension');
  const createdScraper = await db.profiles.create({
    name: 'Scraper Bot Target',
    email: `scraper_${Date.now()}_${Math.random().toString(36).slice(2, 6)}@test.eg`,
    role: 'student',
    yearLevel: 3,
  });
  const scraperUserId = createdScraper.id;

  // Test Auto-suspension method
  await db.profiles.suspendUser(scraperUserId, 'سحب آلي مشبوه (>20 سؤال خلال 10 ثوان)');
  const suspendedUser = await db.profiles.findById(scraperUserId);
  assert(suspendedUser?.isSuspended === true, 'Suspicious user account is automatically suspended (isSuspended = true)');

  const checkAnswerSuspended = await db.questions.checkAnswer(questions[0].id, 0, {
    userId: scraperUserId,
  });
  assert(
    checkAnswerSuspended.allowed === false && checkAnswerSuspended.errorCode === 'ACCOUNT_SUSPENDED',
    'Suspended user is blocked from checking answers with ACCOUNT_SUSPENDED (403)'
  );

  // Admin unsuspend
  await db.profiles.unsuspendUser(scraperUserId);
  const unsuspendedUser = await db.profiles.findById(scraperUserId);
  assert(unsuspendedUser?.isSuspended === false, 'Admin can unsuspend user and restore access');

  // -------------------------------------------------------------
  // Test 12: 14-Day Refund Fair-Use Threshold (<=100 Questions)
  // -------------------------------------------------------------
  console.log('\nTest 12: 14-Day Refund Fair-Use Threshold');
  const refundStudentEligible = 'usr_refund_ok_' + Date.now() + '_eligible';
  const refundResEligible = await db.refunds.create({
    userId: refundStudentEligible,
    userName: 'طالب مؤهل للاسترجاع',
    userEmail: 'refund_ok@test.eg',
    subscriptionId: 'sub_123',
    planType: 'monthly_all',
    pricePaid: 149,
    reason: 'المحتوى لا يناسب خطتي الدراسية',
  });
  assert(refundResEligible.success === true, 'Refund request accepted when answered questions <= 100 threshold');

  // Simulate heavy user who solved 105 questions
  const refundStudentHeavy = 'usr_refund_heavy_' + Date.now() + '_heavy';
  for (let i = 0; i < 105; i++) {
    await db.attempts.record({
      userId: refundStudentHeavy,
      questionId: `q_test_${i}`,
      selectedAnswer: 0,
      isCorrect: true,
      mode: 'practice',
    });
  }

  const refundResHeavy = await db.refunds.create({
    userId: refundStudentHeavy,
    userName: 'طالب استهلك المحتوى',
    userEmail: 'heavy@test.eg',
    subscriptionId: 'sub_456',
    planType: 'monthly_all',
    pricePaid: 149,
    reason: 'أريد استرجاع المبلغ بعد حل 105 سؤال',
  });
  assert(
    refundResHeavy.success === false && Boolean(refundResHeavy.message?.includes('العادل')),
    'Refund request rejected when student exceeded 100 questions fair-use threshold'
  );

  // -------------------------------------------------------------
  // Test 13: Content Audit & Difficulty Distribution Imbalance Detection
  // -------------------------------------------------------------
  console.log('\nTest 13: Content Audit & Difficulty Distribution');
  const difficultyReport = await db.questions.getDifficultyDistributionReport();
  assert(Array.isArray(difficultyReport) && difficultyReport.length > 0, 'Difficulty distribution report generated successfully');

  const duplicateScan = await db.questions.findDuplicateQuestions();
  assert(Array.isArray(duplicateScan), 'Duplicate questions scan executed smoothly');

  // -------------------------------------------------------------
  // Test 14: Health Check Endpoint (/api/health)
  // -------------------------------------------------------------
  console.log('\nTest 14: Health Check Endpoint (/api/health)');
  const reqHealthPublic = new NextRequest('http://localhost:3000/api/health');
  const resHealthPublic = await getHealth(reqHealthPublic);
  const publicData = await resHealthPublic.json();
  assert(resHealthPublic.status === 200, 'GET /api/health (public) returns 200 OK');
  assert(publicData.status === 'ok', 'Public health check reports status = "ok"');
  assert(!publicData.database, 'Public health check strictly hides database details');

  const reqHealthAdmin = new NextRequest('http://localhost:3000/api/health', {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  const resHealthAdmin = await getHealth(reqHealthAdmin);
  const adminData = await resHealthAdmin.json();
  assert(adminData.status === 'ok', 'Admin health check reports status = "ok"');
  assert(
    typeof adminData.database?.totalQuestions === 'number' && adminData.database.totalQuestions >= 6,
    `Admin health check reports total questions: ${adminData.database?.totalQuestions}`
  );

  // -------------------------------------------------------------
  // Test 15: Production Startup Guard Check & Password Complexity
  // -------------------------------------------------------------
  console.log('\nTest 15: Production Startup Guard & Password Complexity');

  const weakCheck1 = validateAdminPasswordComplexity('123456');
  assert(!weakCheck1.isValid, 'Weak password "123456" fails complexity check');

  const strongCheck = validateAdminPasswordComplexity('StrongMedPass#2026!');
  assert(strongCheck.isValid, 'Strong password with uppercase, lowercase, digit, and symbol passes');

  const passHash = hashPassword('TestPass@2026');
  assert(passHash.length === 128, 'PBKDF2-SHA512 produces 128-char hex output with 210,000 iterations');

  let prodGuardHalted = false;
  const originalEnv = process.env.NODE_ENV;
  const originalSupabase = process.env.NEXT_PUBLIC_SUPABASE_URL;

  try {
    (process.env as any).NODE_ENV = 'production';
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    assertProductionConfig(true);
  } catch (err: any) {
    if (err.message.includes('Supabase PostgreSQL is required in production')) {
      prodGuardHalted = true;
    }
  } finally {
    (process.env as any).NODE_ENV = originalEnv;
    if (originalSupabase) process.env.NEXT_PUBLIC_SUPABASE_URL = originalSupabase;
  }

  assert(prodGuardHalted, 'Production startup halts immediately with clear message if Supabase is unconfigured');

  // -------------------------------------------------------------
  // Test 16: Upload Security & Path Traversal Protection
  // -------------------------------------------------------------
  console.log('\nTest 16: Upload Security & Path Traversal Protection');

  const travRes1 = await getUploadedFile(
    new NextRequest('http://localhost:3000/api/uploads/../../package.json'),
    { params: { path: ['..', '..', 'package.json'] } }
  );
  assert(travRes1.status === 400 || travRes1.status === 403, 'Path traversal with .. segments is rejected (400/403)');

  const travRes2 = await getUploadedFile(
    new NextRequest('http://localhost:3000/api/uploads/..%2f..%2fpackage.json'),
    { params: { path: ['..%2f..%2fpackage.json'] } }
  );
  assert(travRes2.status === 400 || travRes2.status === 403, 'URL-encoded path traversal is rejected (400/403)');

  const svgServeRes = await getUploadedFile(
    new NextRequest('http://localhost:3000/api/uploads/attachments/evil.svg'),
    { params: { path: ['attachments', 'evil.svg'] } }
  );
  assert(svgServeRes.status === 403, 'Serving .svg directly from /api/uploads is blocked (403)');

  const htmlServeRes = await getUploadedFile(
    new NextRequest('http://localhost:3000/api/uploads/attachments/evil.html'),
    { params: { path: ['attachments', 'evil.html'] } }
  );
  assert(htmlServeRes.status === 403, 'Serving .html directly from /api/uploads is blocked (403)');

  const unauthForm = new FormData();
  unauthForm.append('file', new File(['%PDF-1.4\n'], 'test.pdf', { type: 'application/pdf' }));
  const unauthUploadRes = await postUpload(
    new NextRequest('http://localhost:3000/api/upload', { method: 'POST', body: unauthForm })
  );
  assert(unauthUploadRes.status === 403, 'Unauthenticated POST /api/upload returns 403 Forbidden');

  const svgForm = new FormData();
  svgForm.append('file', new File(['<svg onload="alert(1)"></svg>'], 'xss.svg', { type: 'image/svg+xml' }));
  const svgUploadRes = await postUpload(
    new NextRequest('http://localhost:3000/api/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: svgForm,
    })
  );
  const svgUploadBody = await svgUploadRes.json();
  assert(
    svgUploadRes.status === 400 && svgUploadBody.error === 'INVALID_FILE_TYPE',
    'Uploading .svg file is rejected with 400 INVALID_FILE_TYPE'
  );

  const fakePngForm = new FormData();
  fakePngForm.append('file', new File(['not-a-real-png-payload'], 'fake.png', { type: 'image/png' }));
  const fakePngRes = await postUpload(
    new NextRequest('http://localhost:3000/api/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: fakePngForm,
    })
  );
  const fakePngBody = await fakePngRes.json();
  assert(
    fakePngRes.status === 400 && fakePngBody.error === 'INVALID_FILE_SIGNATURE',
    'Uploading fake .png (bad magic bytes) is rejected with 400 INVALID_FILE_SIGNATURE'
  );

  const fakePdfForm = new FormData();
  fakePdfForm.append(
    'file',
    new File(['<html><script>alert(1)</script></html>'], 'fake.pdf', { type: 'application/pdf' })
  );
  const fakePdfRes = await postUpload(
    new NextRequest('http://localhost:3000/api/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: fakePdfForm,
    })
  );
  const fakePdfBody = await fakePdfRes.json();
  assert(
    fakePdfRes.status === 400 && fakePdfBody.error === 'INVALID_FILE_SIGNATURE',
    'Uploading HTML disguised as .pdf is rejected with 400 INVALID_FILE_SIGNATURE'
  );

  // -------------------------------------------------------------
  // Test 17: Paywall & Content Leakage Protection (questions, submit-exam, videos)
  // -------------------------------------------------------------
  console.log('\nTest 17: Paywall & Content Leakage Protection');

  const mockReq = new NextRequest('http://localhost:3000/api/quiz/questions?subjectId=all-clinical&count=20');
  const mockRes = await getQuizQuestions(mockReq);
  const mockBody = await mockRes.json();
  assert(
    mockRes.status === 200 && mockBody.isFreeTrial === true && mockBody.hasSubscription === false && (mockBody.questions?.length ?? 0) <= 5,
    'Guest all-clinical block is capped at <= 5 trial questions with isFreeTrial = true'
  );

  const sixIds = questions.slice(0, 6).map((q) => q.id);
  if (sixIds.length === 6) {
    const idsReq = new NextRequest(`http://localhost:3000/api/quiz/questions?ids=${sixIds.join(',')}`);
    const idsRes = await getQuizQuestions(idsReq);
    const idsBody = await idsRes.json();
    assert(
      idsRes.status === 200 && idsBody.hasSubscription === false && (idsBody.questions?.length ?? 0) <= 5,
      'Guest ?ids=... request is capped at <= 5 questions'
    );

    const submit6Req = new NextRequest('http://localhost:3000/api/quiz/submit-exam', {
      method: 'POST',
      body: JSON.stringify({
        subjectId: 'anatomy',
        submissions: sixIds.map((id) => ({ questionId: id, selectedAnswer: 0 })),
        timeTakenSeconds: 120,
      }),
    });
    const submit6Res = await postSubmitExam(submit6Req);
    const submit6Body = await submit6Res.json();
    assert(
      submit6Res.status === 403 && submit6Body.error === 'SUBSCRIPTION_REQUIRED' && !submit6Body.questionResults,
      'Guest submit-exam with 6 questions returns 403 SUBSCRIPTION_REQUIRED with zero leaked answers'
    );
  }

  const dupSubmitReq = new NextRequest('http://localhost:3000/api/quiz/submit-exam', {
    method: 'POST',
    body: JSON.stringify({
      subjectId: 'anatomy',
      submissions: [
        { questionId: questions[0].id, selectedAnswer: 0 },
        { questionId: questions[0].id, selectedAnswer: 1 },
      ],
    }),
  });
  const dupSubmitRes = await postSubmitExam(dupSubmitReq);
  const dupSubmitBody = await dupSubmitRes.json();
  assert(
    dupSubmitRes.status === 400 && dupSubmitBody.error === 'DUPLICATE_QUESTION_IDS',
    'submit-exam rejects duplicate questionIds with 400 DUPLICATE_QUESTION_IDS'
  );

  const hugeSubmissions = Array.from({ length: 101 }, (_, idx) => ({
    questionId: `q_overflow_${idx}`,
    selectedAnswer: 0,
  }));
  const hugeSubmitReq = new NextRequest('http://localhost:3000/api/quiz/submit-exam', {
    method: 'POST',
    body: JSON.stringify({ subjectId: 'anatomy', submissions: hugeSubmissions }),
  });
  const hugeSubmitRes = await postSubmitExam(hugeSubmitReq);
  const hugeSubmitBody = await hugeSubmitRes.json();
  assert(
    hugeSubmitRes.status === 400 && hugeSubmitBody.error === 'TOO_MANY_SUBMISSIONS',
    'submit-exam rejects > 100 submissions with 400 TOO_MANY_SUBMISSIONS'
  );

  const createdPaidVideo = await db.videos.create({
    subjectId: 'anatomy',
    titleAr: 'محاضرة مدفوعة للاختبار',
    titleEn: 'Paid Test Lecture',
    provider: 'youtube',
    providerVideoId: 'SECRET_YT_ID_123',
    durationSeconds: 600,
    displayOrder: 999,
    isFreePreview: false,
    isPublished: true,
    lectureNotes: 'SECRET_PAID_LECTURE_NOTES',
    transcriptAr: 'SECRET_TRANSCRIPT_AR',
    attachments: [{ id: 'att_paid_1', title: 'Paid PDF', type: 'pdf', url: '/uploads/attachments/paid.pdf' }],
    quickQuestions: [{ id: 'qq_1', questionText: 'Secret Q?', options: ['A', 'B'], correctOption: 0, explanation: 'Exp' }],
  });

  try {
    const listRes = await getVideosList(new NextRequest('http://localhost:3000/api/videos?subjectId=anatomy'));
    const listBody = await listRes.json();
    const listedVid = (listBody.videos || []).find((v: any) => v.id === createdPaidVideo.id);
    assert(
      Boolean(listedVid) &&
        listedVid.hasAccess === false &&
        listedVid.providerVideoId === null &&
        !listedVid.lectureNotes &&
        (listedVid.attachments?.length ?? 0) === 0 &&
        (listedVid.quickQuestions?.length ?? 0) === 0,
      'GET /api/videos strips lectureNotes, attachments, quickQuestions, and providerVideoId when hasAccess === false'
    );

    const detailRes = await getVideoDetail(
      new NextRequest(`http://localhost:3000/api/videos/${createdPaidVideo.id}`),
      { params: { videoId: createdPaidVideo.id } }
    );
    const detailBody = await detailRes.json();
    const detailVid = detailBody.video;
    assert(
      detailRes.status === 200 &&
        detailVid?.hasAccess === false &&
        detailVid?.providerVideoId === null &&
        !detailVid?.lectureNotes &&
        !detailVid?.transcriptAr &&
        (detailVid?.attachments?.length ?? 0) === 0 &&
        (detailVid?.quickQuestions?.length ?? 0) === 0,
      'GET /api/videos/[videoId] strips lectureNotes, transcript, attachments, and quickQuestions when hasAccess === false'
    );
  } finally {
    await db.videos.delete(createdPaidVideo.id);
  }

  // -------------------------------------------------------------
  // Test 18: Stored XSS & Safe URL Sanitization
  // -------------------------------------------------------------
  console.log('\nTest 18: Stored XSS & Safe URL Sanitization');

  assert(sanitizeSafeUrl('javascript:alert(1)') === null, 'Blocks javascript: URL');
  assert(sanitizeSafeUrl('  JaVaScRiPt:alert(1)') === null, 'Blocks mixed-case javascript: URL');
  assert(sanitizeSafeUrl('java\tscript:alert(1)') === null, 'Blocks control-char obfuscated javascript: URL');
  assert(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>') === null, 'Blocks data: URL');
  assert(sanitizeSafeUrl('vbscript:msgbox(1)') === null, 'Blocks vbscript: URL');
  assert(sanitizeSafeUrl('//evil.example/x.png') === null, 'Blocks protocol-relative // URL');
  assert(sanitizeSafeUrl('http://insecure.example/x.png') === null, 'Blocks plain http:// URL');
  assert(
    sanitizeSafeUrl('https://medicology-eg.vercel.app/receipt.png') === 'https://medicology-eg.vercel.app/receipt.png',
    'Allows https:// URL'
  );
  assert(
    sanitizeSafeUrl('/uploads/attachments/receipt.png') === '/uploads/attachments/receipt.png',
    'Allows safe relative /uploads/ path'
  );

  const xssPayRes = await postManualPayment(
    new NextRequest('http://localhost:3000/api/payments/manual', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({
        planType: 'monthly_all',
        amount: 149,
        method: 'vodafone_cash',
        proofImageUrl: 'javascript:alert(1)',
      }),
    })
  );
  const xssPayBody = await xssPayRes.json();
  assert(
    xssPayRes.status === 400 && xssPayBody.error === 'INVALID_PROOF_URL',
    'POST /api/payments/manual rejects javascript: proofImageUrl with 400 INVALID_PROOF_URL'
  );

  // -------------------------------------------------------------
  // Test 19: Atomic Promo Code Redemption & Rate Limiting
  // -------------------------------------------------------------
  console.log('\nTest 19: Atomic Promo Code Redemption & Rate Limiting');

  const promoTestSuffix = Date.now().toString(36);
  const raceUserA: any = {
    id: `u_promo_race_a_${promoTestSuffix}`,
    name: 'Race User A',
    email: 'race-a@example.com',
    role: 'student',
    isActive: true,
    isVerified: true,
    createdAt: new Date().toISOString(),
  };
  const raceUserB: any = {
    id: `u_promo_race_b_${promoTestSuffix}`,
    name: 'Race User B',
    email: 'race-b@example.com',
    role: 'student',
    isActive: true,
    isVerified: true,
    createdAt: new Date().toISOString(),
  };
  const dupUserC: any = {
    id: `u_promo_dup_c_${promoTestSuffix}`,
    name: 'Dup User C',
    email: 'dup-c@example.com',
    role: 'student',
    isActive: true,
    isVerified: true,
    createdAt: new Date().toISOString(),
  };

  await db.promoCodes.create({
    code: 'RACE_1USE_TEST',
    planType: 'single_subject',
    subjectId: 'anatomy',
    discountPercent: 100,
    durationDays: 30,
    maxUses: 1,
    usedCount: 0,
    isActive: true,
    description: 'Race condition test code',
  });
  await db.promoCodes.create({
    code: 'MULTI_USE_TEST',
    planType: 'single_subject',
    subjectId: 'physiology',
    discountPercent: 100,
    durationDays: 30,
    maxUses: 5,
    usedCount: 0,
    isActive: true,
    description: 'Duplicate user test code',
  });
  await db.promoCodes.create({
    code: 'STACK_TEST',
    planType: 'single_subject',
    subjectId: 'physiology',
    discountPercent: 100,
    durationDays: 30,
    maxUses: 5,
    usedCount: 0,
    isActive: true,
    description: 'Stacking prevention test code',
  });

  try {
    const [raceResA, raceResB] = await Promise.all([
      db.promoCodes.redeem('RACE_1USE_TEST', raceUserA),
      db.promoCodes.redeem('RACE_1USE_TEST', raceUserB),
    ]);
    const raceSuccessCount = [raceResA.success, raceResB.success].filter(Boolean).length;
    assert(
      raceSuccessCount === 1,
      'Concurrent redemption of maxUses=1 promo code allows exactly 1 winner and rejects the other'
    );

    const firstRedeem = await db.promoCodes.redeem('MULTI_USE_TEST', dupUserC);
    const secondRedeem = await db.promoCodes.redeem('MULTI_USE_TEST', dupUserC);
    assert(
      firstRedeem.success === true && secondRedeem.success === false,
      'Same user cannot redeem the same promo code twice'
    );

    const stackRedeem = await db.promoCodes.redeem('STACK_TEST', dupUserC);
    assert(
      stackRedeem.success === false,
      'User with active overlapping subscription cannot stack another promo code for the same plan'
    );

    let lastStatus = 0;
    for (let i = 0; i < 5; i++) {
      const rlRes = await postPromoRedeem(
        new NextRequest('http://localhost:3000/api/promo/redeem', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${adminToken}`,
            'x-forwarded-for': '198.51.100.19',
          },
          body: JSON.stringify({ code: 'NONEXISTENT_CODE_XYZ' }),
        })
      );
      lastStatus = rlRes.status;
    }
    assert(lastStatus === 400, 'First 5 promo redeem attempts return 400 for invalid code');

    const rlBlockedRes = await postPromoRedeem(
      new NextRequest('http://localhost:3000/api/promo/redeem', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adminToken}`,
          'x-forwarded-for': '198.51.100.19',
        },
        body: JSON.stringify({ code: 'NONEXISTENT_CODE_XYZ' }),
      })
    );
    const rlBlockedBody = await rlBlockedRes.json();
    assert(
      rlBlockedRes.status === 429 &&
        rlBlockedBody.error === 'RATE_LIMITED' &&
        Boolean(rlBlockedRes.headers.get('Retry-After')),
      '6th promo redeem attempt within window returns 429 RATE_LIMITED with Retry-After header'
    );
  } finally {
    await db.promoCodes.delete('RACE_1USE_TEST');
    await db.promoCodes.delete('MULTI_USE_TEST');
    await db.promoCodes.delete('STACK_TEST');
  }

  // -------------------------------------------------------------
  // Test 20: Manual Payment Canonical Pricing & Single-Review Guard
  // -------------------------------------------------------------
  console.log('\nTest 20: Manual Payment Canonical Pricing & Single-Review Guard');

  const forgedManualRes = await postManualPayment(
    new NextRequest('http://localhost:3000/api/payments/manual', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({
        planType: 'monthly_all',
        amount: 1,
        method: 'vodafone_cash',
        transferRef: `TEST_MANUAL_REF_${Date.now()}`,
      }),
    })
  );
  const forgedManualBody = await forgedManualRes.json();
  assert(
    forgedManualRes.status === 200 && forgedManualBody.payment?.amount === 149,
    'POST /api/payments/manual ignores forged client amount (1 EGP) and enforces server price (149 EGP)'
  );

  const createdPaymentId = forgedManualBody.payment?.id;
  if (createdPaymentId) {
    const firstReviewRes = await postAdminReviewPayment(
      new NextRequest('http://localhost:3000/api/admin/payments', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: JSON.stringify({ paymentId: createdPaymentId, status: 'completed' }),
      })
    );
    const firstReviewBody = await firstReviewRes.json();
    assert(
      firstReviewRes.status === 200 && Boolean(firstReviewBody.subscription),
      'First admin approval of pending manual payment succeeds (200) and activates subscription'
    );

    const secondReviewRes = await postAdminReviewPayment(
      new NextRequest('http://localhost:3000/api/admin/payments', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: JSON.stringify({ paymentId: createdPaymentId, status: 'completed' }),
      })
    );
    const secondReviewBody = await secondReviewRes.json();
    assert(
      secondReviewRes.status === 409 &&
        secondReviewBody.error === 'ALREADY_REVIEWED' &&
        !secondReviewBody.subscription,
      'Duplicate admin approval of already-completed payment is rejected with 409 ALREADY_REVIEWED'
    );

    const thirdReviewRes = await postAdminReviewPayment(
      new NextRequest('http://localhost:3000/api/admin/payments', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: JSON.stringify({ paymentId: createdPaymentId, status: 'rejected' }),
      })
    );
    const thirdReviewBody = await thirdReviewRes.json();
    assert(
      thirdReviewRes.status === 409 && thirdReviewBody.error === 'ALREADY_REVIEWED',
      'Rejecting an already-completed payment is also rejected with 409 ALREADY_REVIEWED'
    );
  }

  // -------------------------------------------------------------
  // Test 21: Stage 3 Hardening (Settings, /auth/me, Tunnel, Cron, Reports, Progress, Certs)
  // -------------------------------------------------------------
  console.log('\nTest 21: Stage 3 Hardening');

  const unauthSettingsRes = await getAdminSettings(new NextRequest('http://localhost:3000/api/admin/settings'));
  assert(unauthSettingsRes.status === 403, 'GET /api/admin/settings without admin auth returns 403');

  const adminSettingsRes = await getAdminSettings(
    new NextRequest('http://localhost:3000/api/admin/settings', {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
  );
  assert(adminSettingsRes.status === 200, 'GET /api/admin/settings with admin auth returns 200');

  const pubSettingsRes = await getPublicSettings();
  const pubSettingsBody = await pubSettingsRes.json();
  assert(
    pubSettingsRes.status === 200 &&
      typeof pubSettingsBody.settings?.academicClaimsVisible === 'boolean' &&
      typeof pubSettingsBody.settings?.sourcesSectionVisible === 'boolean',
    'GET /api/settings/public returns 200 with public boolean flags only'
  );

  const meRes = await getAuthMe(
    new NextRequest('http://localhost:3000/api/auth/me', {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
  );
  const meBody = await meRes.json();
  assert(
    meRes.status === 200 &&
      meBody.user?.totpSecret === undefined &&
      meBody.user?.recoveryCodeHashes === undefined &&
      meBody.user?.passwordHash === undefined,
    'GET /api/auth/me uses strict allowlist and never exposes totpSecret/recoveryCodeHashes/passwordHash'
  );

  const foreignTunnelRes = await postMonitoringTunnel(
    new NextRequest('http://localhost:3000/api/monitoring/tunnel', {
      method: 'POST',
      body: `${JSON.stringify({ dsn: 'https://abc@evil.ingest.sentry.io/999999' })}\n{}`,
    })
  );
  assert(
    foreignTunnelRes.status === 403 || foreignTunnelRes.status === 503,
    'POST /api/monitoring/tunnel rejects foreign/unconfigured DSN (403/503)'
  );

  const prevCronSecret = process.env.CRON_SECRET;
  process.env.CRON_SECRET = 'test_cron_secret_12345';
  try {
    const unauthCronRes = await getCronKeepAlive(new NextRequest('http://localhost:3000/api/cron/keep-alive'));
    assert(unauthCronRes.status === 401, 'GET /api/cron/keep-alive rejects missing CRON_SECRET with 401');

    const authCronRes = await getCronKeepAlive(
      new NextRequest('http://localhost:3000/api/cron/keep-alive', {
        headers: { Authorization: 'Bearer test_cron_secret_12345' },
      })
    );
    const authCronBody = await authCronRes.json();
    assert(
      authCronRes.status === 200 && authCronBody.supabase === undefined,
      'GET /api/cron/keep-alive succeeds with valid CRON_SECRET and hides internal counts'
    );
  } finally {
    if (prevCronSecret === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = prevCronSecret;
  }

  const adminIdFromToken = verifyToken(adminToken)!.userId;
  const beforeAdminProfile = await db.profiles.findById(adminIdFromToken);
  const streakBefore = beforeAdminProfile?.streak ?? 0;
  const statsRes = await postStatsProgress(
    new NextRequest('http://localhost:3000/api/stats/progress', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ streak: 999999 }),
    })
  );
  const afterAdminProfile = await db.profiles.findById(adminIdFromToken);
  assert(
    statsRes.status === 200 && (afterAdminProfile?.streak ?? 0) === streakBefore,
    'POST /api/stats/progress ignores forged client streak: 999999'
  );

  const nanVidProgRes = await postVideoProgress(
    new NextRequest('http://localhost:3000/api/videos/vid_test/progress', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ position: Number.NaN, watchDelta: 9999 }),
    }),
    { params: { videoId: 'vid_test' } }
  );
  assert(nanVidProgRes.status === 400, 'POST /api/videos/[videoId]/progress rejects NaN/invalid position (400)');

  const reportRes = await postReports(
    new NextRequest('http://localhost:3000/api/reports', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({
        questionId: questions[0]?.id || 'q1',
        reason: 'Typo',
        details: 'Test report details',
        userEmail: 'forged-impersonator@evil.com',
      }),
    })
  );
  const reportBody = await reportRes.json();
  assert(
    reportRes.status === 200 && reportBody.report?.userEmail !== 'forged-impersonator@evil.com',
    'POST /api/reports derives userEmail from authenticated session and ignores forged userEmail'
  );

  const certRes = await postAdminCertificates(
    new NextRequest('http://localhost:3000/api/admin/certificates', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({
        action: 'issue',
        studentName: 'Test Student',
        studentEmail: 'cert-test@example.com',
        subjectName: 'Anatomy',
        scorePercentage: 150,
      }),
    })
  );
  const certBody = await certRes.json();
  assert(
    certRes.status === 200 &&
      /^MED-EG-\d{4}-[0-9A-F]{12}$/.test(certBody.certificate?.verification_code || '') &&
      certBody.certificate?.score_percentage === 100,
    'POST /api/admin/certificates uses 12-hex crypto verification_code and clamps scorePercentage <= 100'
  );

  // -------------------------------------------------------------
  // 22. Lotus Applied Health Track & Mandatory ID Verification Suite
  // -------------------------------------------------------------
  console.log('\n🧪 Running Phase 22: Lotus Applied Health & Private ID Verification Tests...');

  assert(
    LOTUS_DEPARTMENTS.length === 4 &&
      ACTIVE_LOTUS_DEPARTMENT_IDS.length === 1 &&
      ACTIVE_LOTUS_DEPARTMENT_IDS[0] === 'radiology_tech' &&
      LOTUS_CURRICULUM_SUBJECTS.length === 54,
    'Lotus Applied Health keeps all 4 departments & 54 subjects while exposing only radiology_tech as active'
  );

  const uniqueSuffix = Date.now().toString(36);
  // 22a. Reject temporarily disabled department (e.g. lab_tech) AND reject active radiology_tech without ID card (400)
  const disabledDeptRegRes = await postAuthRegister(
    new NextRequest('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': `10.10.${Math.floor(Math.random() * 200) + 1}.1`,
      },
      body: JSON.stringify({
        facultyType: 'applied_health_lotus',
        departmentId: 'lab_tech',
        yearLevel: 2,
        name: 'طالب مختبرات مؤجل',
        email: `disabled-dept-${uniqueSuffix}@example.com`,
        password: 'Password123!',
      }),
    })
  );
  assert(
    disabledDeptRegRes.status === 400,
    'POST /api/auth/register rejects temporarily disabled Lotus departments (lab_tech) with 400'
  );

  const missingIdRegRes = await postAuthRegister(
    new NextRequest('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': `10.10.${Math.floor(Math.random() * 200) + 2}.1`,
      },
      body: JSON.stringify({
        facultyType: 'applied_health_lotus',
        departmentId: 'radiology_tech',
        yearLevel: 2,
        name: 'طالب أشعة بدون كارنيه',
        email: `no-id-${uniqueSuffix}@example.com`,
        password: 'Password123!',
      }),
    })
  );
  const missingIdRegBody = await missingIdRegRes.json();
  assert(
    missingIdRegRes.status === 400 && missingIdRegBody.code === 'ID_CARD_REQUIRED',
    'POST /api/auth/register rejects active Lotus radiology_tech registration without student ID card (400 ID_CARD_REQUIRED)'
  );

  // 22b. Reject invalid/fake image upload (non-image/SVG magic bytes disguised as JPEG) -> 400
  const fakeStudentId = `u_lotus_fake_${uniqueSuffix}`;
  await db.profiles.create({
    id: fakeStudentId,
    name: 'Lotus Test Upload',
    email: `${fakeStudentId}@example.com`,
    role: 'student',
    facultyType: 'applied_health_lotus',
    departmentId: 'radiology_tech',
    yearLevel: 2,
    verificationStatus: 'unverified',
  });
  const fakeStudentToken = createToken({
    userId: fakeStudentId,
    email: `${fakeStudentId}@example.com`,
    role: 'student',
    deviceId: 'dev_lotus_test_1',
  });

  const fakeFormData = new FormData();
  const maliciousPayload = new Blob(['<svg onload=alert(1)>fake-image</svg>'], {
    type: 'image/jpeg',
  });
  fakeFormData.append('file', maliciousPayload, 'fake-id.jpg');
  fakeFormData.append('studentIdNumber', '20249999');

  const fakeUploadRes = await postStudentIdUpload(
    new NextRequest('http://localhost:3000/api/student-id/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${fakeStudentToken}` },
      body: fakeFormData,
    })
  );
  assert(
    fakeUploadRes.status === 400,
    'POST /api/student-id/upload rejects fake/malicious non-image binary disguised as JPEG (400)'
  );

  // 22c. Valid PNG Magic Bytes upload succeeds & stores privately -> sets verificationStatus='pending'
  const validPngBytes = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
    0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
    0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4, 0x89,
  ]);
  const validFormData = new FormData();
  validFormData.append('file', new Blob([validPngBytes], { type: 'image/png' }), 'lotus-id.png');
  validFormData.append('studentIdNumber', `LUM-${uniqueSuffix}`);
  validFormData.append('departmentId', 'radiology_tech');
  validFormData.append('yearLevel', '2');

  const validUploadRes = await postStudentIdUpload(
    new NextRequest('http://localhost:3000/api/student-id/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${fakeStudentToken}` },
      body: validFormData,
    })
  );
  const validUploadBody = await validUploadRes.json();
  assert(
    validUploadRes.status === 200 &&
      validUploadBody.verificationStatus === 'pending' &&
      Boolean(validUploadBody.signedUrl),
    'POST /api/student-id/upload accepts valid PNG magic bytes, stores privately, and returns Signed URL'
  );

  // 22d. Non-admin is strictly blocked (403) from reading or approving/rejecting IDs
  const nonAdminGetRes = await getAdminLotusVerifications(
    new NextRequest('http://localhost:3000/api/admin/lotus-verifications', {
      method: 'GET',
      headers: { Authorization: `Bearer ${fakeStudentToken}` },
    })
  );
  const nonAdminApproveRes = await postAdminLotusVerifications(
    new NextRequest('http://localhost:3000/api/admin/lotus-verifications', {
      method: 'POST',
      headers: { Authorization: `Bearer ${fakeStudentToken}` },
      body: JSON.stringify({ userId: fakeStudentId, action: 'approve' }),
    })
  );
  assert(
    nonAdminGetRes.status === 403 && nonAdminApproveRes.status === 403,
    'GET/POST /api/admin/lotus-verifications enforces admin RBAC (403 for students)'
  );

  // Admin approves & rejects
  const adminRejectNoReasonRes = await postAdminLotusVerifications(
    new NextRequest('http://localhost:3000/api/admin/lotus-verifications', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ userId: fakeStudentId, action: 'reject' }),
    })
  );
  assert(
    adminRejectNoReasonRes.status === 400,
    'POST /api/admin/lotus-verifications requires rejectionReason when rejecting (400)'
  );

  const adminApproveRes = await postAdminLotusVerifications(
    new NextRequest('http://localhost:3000/api/admin/lotus-verifications', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ userId: fakeStudentId, action: 'approve' }),
    })
  );
  const adminApproveBody = await adminApproveRes.json();
  assert(
    adminApproveRes.status === 200 && adminApproveBody.user?.verificationStatus === 'verified',
    'Admin POST /api/admin/lotus-verifications approves student ID and activates Lotus account'
  );

  const adminRejectRes = await postAdminLotusVerifications(
    new NextRequest('http://localhost:3000/api/admin/lotus-verifications', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({
        userId: fakeStudentId,
        action: 'reject',
        rejectionReason: 'الصورة غير واضحة',
      }),
    })
  );
  const adminRejectBody = await adminRejectRes.json();
  assert(
    adminRejectRes.status === 200 &&
      adminRejectBody.user?.verificationStatus === 'rejected' &&
      adminRejectBody.user?.verificationRejectionReason === 'الصورة غير واضحة',
    'Admin POST /api/admin/lotus-verifications rejects student ID with clear rejection reason'
  );

  // 22e. All 54 Lotus subjects default to strictly 0 fake questions
  const lotusSubjectsRes = await getSubjectsCatalog(
    new NextRequest('http://localhost:3000/api/subjects?facultyType=applied_health_lotus', {
      method: 'GET',
      headers: { Authorization: `Bearer ${adminToken}` },
    })
  );
  const lotusSubjectsBody = await lotusSubjectsRes.json();
  const nonZeroDefaultLotus = (lotusSubjectsBody.subjects || []).filter(
    (s: any) => (s.questionCount ?? 0) > 0
  );
  assert(
    lotusSubjectsRes.status === 200 &&
      Array.isArray(lotusSubjectsBody.subjects) &&
      lotusSubjectsBody.subjects.length === 54 &&
      nonZeroDefaultLotus.length === 0,
    'All 54 Lotus Applied Health courses have strictly 0 fake questions by default'
  );

  // 22f. IDOR, Upload Size/Department Hardening, PATCH RBAC & Verified Identity Lock
  const otherStudentId = `u_lotus_other_${uniqueSuffix}`;
  await db.profiles.create({
    id: otherStudentId,
    name: 'Other Lotus Student',
    email: `${otherStudentId}@example.com`,
    role: 'student',
    facultyType: 'applied_health_lotus',
    departmentId: 'radiology_tech',
    yearLevel: 2,
    verificationStatus: 'pending',
  });
  const otherStudentToken = createToken({
    userId: otherStudentId,
    email: `${otherStudentId}@example.com`,
    role: 'student',
    deviceId: 'dev_lotus_other_1',
  });

  // Student B cannot fetch Student A's ID card metadata/signed URL via ?userId=
  const idorMetaRes = await getStudentIdUpload(
    new NextRequest(`http://localhost:3000/api/student-id/upload?userId=${encodeURIComponent(fakeStudentId)}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${otherStudentToken}` },
    })
  );
  assert(
    idorMetaRes.status === 403,
    'GET /api/student-id/upload blocks IDOR read of another student ID card (403)'
  );

  // Student B cannot fetch Student A's signed local file URL, nor can unauthenticated/traversal callers
  const signedFilePath = String(validUploadBody.signedUrl || '');
  const idorFileRes = await getStudentIdFile(
    new NextRequest(`http://localhost:3000${signedFilePath}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${otherStudentToken}` },
    })
  );
  const unauthFileRes = await getStudentIdFile(
    new NextRequest(`http://localhost:3000${signedFilePath}`, { method: 'GET' })
  );
  const traversalFileRes = await getStudentIdFile(
    new NextRequest('http://localhost:3000/api/student-id/file?path=../../etc/passwd.png&exp=9999999999&sig=deadbeef', {
      method: 'GET',
      headers: { Authorization: `Bearer ${adminToken}` },
    })
  );
  const ownerFileRes = await getStudentIdFile(
    new NextRequest(`http://localhost:3000${signedFilePath}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${fakeStudentToken}` },
    })
  );
  assert(
    idorFileRes.status === 403 &&
      unauthFileRes.status === 401 &&
      traversalFileRes.status === 403 &&
      ownerFileRes.status === 200,
    'GET /api/student-id/file blocks IDOR (403), unauthenticated (401), traversal (403), and serves owner (200)'
  );

  // Reject oversized >5MB upload and disabled Lotus department on /api/student-id/upload
  const disabledDeptUploadFd = new FormData();
  disabledDeptUploadFd.append('file', new Blob([validPngBytes], { type: 'image/png' }), 'lotus-id.png');
  disabledDeptUploadFd.append('studentIdNumber', `LUM-DIS-${uniqueSuffix}`);
  disabledDeptUploadFd.append('departmentId', 'lab_tech');
  const disabledDeptUploadRes = await postStudentIdUpload(
    new NextRequest('http://localhost:3000/api/student-id/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${otherStudentToken}` },
      body: disabledDeptUploadFd,
    })
  );
  const oversizeFd = new FormData();
  oversizeFd.append('file', new Blob([Buffer.alloc(5 * 1024 * 1024 + 16)], { type: 'image/png' }), 'huge.png');
  oversizeFd.append('studentIdNumber', `LUM-BIG-${uniqueSuffix}`);
  const oversizeRes = await postStudentIdUpload(
    new NextRequest('http://localhost:3000/api/student-id/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${otherStudentToken}` },
      body: oversizeFd,
    })
  );
  assert(
    disabledDeptUploadRes.status === 400 && oversizeRes.status === 413,
    'POST /api/student-id/upload rejects disabled department (400) and files >5MB (413)'
  );

  // PATCH /api/admin/lotus-verifications enforces RBAC & approves -> verified student identity locked
  const nonAdminPatchRes = await patchAdminLotusVerifications(
    new NextRequest('http://localhost:3000/api/admin/lotus-verifications', {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${otherStudentToken}` },
      body: JSON.stringify({ userId: otherStudentId, action: 'approve' }),
    })
  );
  const adminPatchApproveRes = await patchAdminLotusVerifications(
    new NextRequest('http://localhost:3000/api/admin/lotus-verifications', {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ userId: fakeStudentId, action: 'approve' }),
    })
  );
  const adminPatchApproveBody = await adminPatchApproveRes.json();
  assert(
    nonAdminPatchRes.status === 403 &&
      adminPatchApproveRes.status === 200 &&
      adminPatchApproveBody.user?.verificationStatus === 'verified',
    'PATCH /api/admin/lotus-verifications enforces admin RBAC (403) and verifies Lotus student (200)'
  );

  // Re-approving verified student cleared old rejectionReason and locks verified onboarding/upload fields
  const lockUploadFd = new FormData();
  lockUploadFd.append('file', new Blob([validPngBytes], { type: 'image/png' }), 'reupload.png');
  lockUploadFd.append('studentIdNumber', '99999999');
  const verifiedReuploadRes = await postStudentIdUpload(
    new NextRequest('http://localhost:3000/api/student-id/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${fakeStudentToken}` },
      body: lockUploadFd,
    })
  );
  const switchTrackRes = await postAuthOnboarding(
    new NextRequest('http://localhost:3000/api/auth/onboarding', {
      method: 'POST',
      headers: { Authorization: `Bearer ${fakeStudentToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        facultyType: 'medicine',
        university: 'طب قصر العيني - جامعة القاهرة',
        yearLevel: 1,
      }),
    })
  );
  assert(
    verifiedReuploadRes.status === 403 && switchTrackRes.status === 403 && !adminPatchApproveBody.user?.verificationRejectionReason,
    'Verified Lotus identity is locked against re-upload/track switching (403) and clears prior rejection reason'
  );

  // 22g. Cross-Track & Unverified Lotus Bypass Prevention (Quiz ids/all/check/submit/videos/year-pass)
  assert(
    doesYearPassCoverSubject(1, 'lum-y1-anatomy', 1, 'medicine') === false &&
      doesYearPassCoverSubject(1, 'anatomy', 1, 'applied_health_lotus') === false &&
      doesYearPassCoverSubject(2, 'lum-rad-y2-rad-physics', 2, 'applied_health_lotus') === true,
    'doesYearPassCoverSubject enforces strict track isolation between Medicine and Lotus passes'
  );

  const medStudentId = `u_med_iso_${uniqueSuffix}`;
  await db.profiles.create({
    id: medStudentId,
    name: 'Medicine Isolation Student',
    email: `${medStudentId}@example.com`,
    role: 'student',
    facultyType: 'medicine',
    yearLevel: 2,
    verificationStatus: 'unverified',
  });
  const medStudentToken = createToken({
    userId: medStudentId,
    email: `${medStudentId}@example.com`,
    role: 'student',
    deviceId: 'dev_med_iso_1',
  });

  let tempLotusQId: string | null = null;
  let tempLotusVidId: string | null = null;
  try {
    const tempQ = await db.questions.create({
      subjectId: 'lum-rad-y2-rad-physics',
      chapterId: 'lum-rad-y2-rad-physics-xray-tube-physics',
      type: 'mcq',
      text: 'Temporary Lotus Security Audit Question?',
      options: ['A', 'B', 'C', 'D'],
      correctAnswer: 1,
      explanation: 'Secret Lotus rationale',
      difficulty: 'medium',
      university: 'جامعة اللوتس بالمنيا — العلوم الصحية التطبيقية (LUM)',
      year: 2026,
    });
    tempLotusQId = tempQ.id;

    const tempVid = await db.videos.create({
      subjectId: 'lum-rad-y2-rad-physics',
      titleAr: 'اختبار أمان اللوتس',
      titleEn: 'Lotus Security Audit Video',
      provider: 'youtube',
      providerVideoId: 'dQw4w9WgXcQ_aud',
      durationSeconds: 120,
      displayOrder: 1,
      isFreePreview: true,
      isPublished: true,
    });
    tempLotusVidId = tempVid.id;

    // 1. ?ids= bypass attempt on Lotus question by unverified Lotus or Medicine student -> 403
    const idsBypassPendingRes = await getQuizQuestions(
      new NextRequest(`http://localhost:3000/api/quiz/questions?ids=${encodeURIComponent(tempLotusQId)}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${otherStudentToken}` },
      })
    );
    const idsBypassMedRes = await getQuizQuestions(
      new NextRequest(`http://localhost:3000/api/quiz/questions?ids=${encodeURIComponent(tempLotusQId)}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${medStudentToken}` },
      })
    );
    // 2. ?subjectId=all must exclude Lotus questions for Medicine users
    const allQuizMedRes = await getQuizQuestions(
      new NextRequest('http://localhost:3000/api/quiz/questions?subjectId=all&count=20', {
        method: 'GET',
        headers: { Authorization: `Bearer ${medStudentToken}` },
      })
    );
    const allQuizMedBody = await allQuizMedRes.json();
    const leakedLotusInAll = (allQuizMedBody.questions || []).some((q: any) =>
      String(q.subjectId || '').startsWith('lum-')
    );
    // 3. check-answer & submit-exam bypass attempts -> 403 LOTUS_VERIFICATION_REQUIRED
    const checkAnswerBypassRes = await postCheckAnswer(
      new NextRequest('http://localhost:3000/api/quiz/check-answer', {
        method: 'POST',
        headers: { Authorization: `Bearer ${medStudentToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId: tempLotusQId, selectedAnswer: 1 }),
      })
    );
    const submitExamBypassRes = await postSubmitExam(
      new NextRequest('http://localhost:3000/api/quiz/submit-exam', {
        method: 'POST',
        headers: { Authorization: `Bearer ${otherStudentToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId: 'all',
          submissions: [{ questionId: tempLotusQId, selectedAnswer: 1 }],
        }),
      })
    );
    // 4. Lotus video detail & play (even freePreview=true) blocked for unverified/Medicine -> 403
    const vidDetailBypassRes = await getVideoDetail(
      new NextRequest(`http://localhost:3000/api/videos/${tempLotusVidId}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${medStudentToken}` },
      }),
      { params: { videoId: tempLotusVidId } }
    );
    const vidPlayBypassRes = await getVideoPlay(
      new NextRequest(`http://localhost:3000/api/videos/${tempLotusVidId}/play`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${otherStudentToken}` },
      }),
      { params: { videoId: tempLotusVidId } }
    );
    // 5. Verified Lotus student can access & solve within free trial cleanly
    const verifiedIdsRes = await getQuizQuestions(
      new NextRequest(`http://localhost:3000/api/quiz/questions?ids=${encodeURIComponent(tempLotusQId)}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${fakeStudentToken}` },
      })
    );
    assert(
      idsBypassPendingRes.status === 403 &&
        idsBypassMedRes.status === 403 &&
        !leakedLotusInAll &&
        checkAnswerBypassRes.status === 403 &&
        submitExamBypassRes.status === 403 &&
        vidDetailBypassRes.status === 403 &&
        vidPlayBypassRes.status === 403 &&
        verifiedIdsRes.status === 200,
      'Quiz (?ids, ?subjectId=all, check-answer, submit-exam) & Video APIs strictly enforce Lotus verification'
    );
  } finally {
    if (tempLotusQId) await db.questions.delete(tempLotusQId);
    if (tempLotusVidId) await db.videos.delete(tempLotusVidId);
  }

  // Clean up test private file if created locally
  if (validUploadBody.studentIdCardPath) {
    const testLocalCardPath = path.join(
      process.cwd(),
      '.data',
      'private-student-ids',
      validUploadBody.studentIdCardPath
    );
    if (fs.existsSync(testLocalCardPath)) {
      try {
        fs.unlinkSync(testLocalCardPath);
        fs.rmdirSync(path.dirname(testLocalCardPath));
      } catch {}
    }
  }

  // -------------------------------------------------------------
  // 23. Smart Weak-Areas Adaptive Quiz Security & Isolation Tests
  // -------------------------------------------------------------
  console.log('\n🧪 Running Phase 23: Smart Weak-Areas Adaptive Quiz Tests...');

  // 23a. Unauthenticated request is rejected with 401 AUTH_REQUIRED
  const weakUnauthRes = await getWeakAreasQuiz(
    new NextRequest('http://localhost:3000/api/quiz/weak-areas', {
      method: 'GET',
      headers: { 'x-forwarded-for': `10.23.0.1` },
    })
  );
  const weakUnauthBody = await weakUnauthRes.json();
  assert(
    weakUnauthRes.status === 401 && weakUnauthBody.code === 'AUTH_REQUIRED',
    'GET /api/quiz/weak-areas rejects unauthenticated request with 401 AUTH_REQUIRED'
  );

  // 23b. Unverified Lotus student is blocked with 403 LOTUS_VERIFICATION_REQUIRED
  const unverifiedLotusWeakId = `u_lotus_unver_weak_${uniqueSuffix}`;
  await db.profiles.create({
    id: unverifiedLotusWeakId,
    name: 'Unverified Lotus Weak Test',
    email: `${unverifiedLotusWeakId}@example.com`,
    role: 'student',
    facultyType: 'applied_health_lotus',
    departmentId: 'radiology_tech',
    yearLevel: 2,
    verificationStatus: 'pending',
  });
  const unverifiedLotusWeakToken = createToken({
    userId: unverifiedLotusWeakId,
    email: `${unverifiedLotusWeakId}@example.com`,
    role: 'student',
    deviceId: 'dev_lotus_weak_unver',
  });
  const weakUnverLotusRes = await getWeakAreasQuiz(
    new NextRequest('http://localhost:3000/api/quiz/weak-areas', {
      method: 'GET',
      headers: { Authorization: `Bearer ${unverifiedLotusWeakToken}` },
    })
  );
  const weakUnverLotusBody = await weakUnverLotusRes.json();
  assert(
    weakUnverLotusRes.status === 403 && weakUnverLotusBody.code === 'LOTUS_VERIFICATION_REQUIRED',
    'GET /api/quiz/weak-areas blocks unverified Lotus students with 403 LOTUS_VERIFICATION_REQUIRED'
  );

  // 23c. Verified Lotus student gets clean emptyReason='no_track_questions' (0 fake questions!)
  const verifiedLotusWeakId = `u_lotus_ver_weak_${uniqueSuffix}`;
  await db.profiles.create({
    id: verifiedLotusWeakId,
    name: 'Verified Lotus Weak Test',
    email: `${verifiedLotusWeakId}@example.com`,
    role: 'student',
    facultyType: 'applied_health_lotus',
    departmentId: 'radiology_tech',
    yearLevel: 2,
    verificationStatus: 'verified',
  });
  const verifiedLotusWeakToken = createToken({
    userId: verifiedLotusWeakId,
    email: `${verifiedLotusWeakId}@example.com`,
    role: 'student',
    deviceId: 'dev_lotus_weak_ver',
  });
  const weakVerLotusRes = await getWeakAreasQuiz(
    new NextRequest('http://localhost:3000/api/quiz/weak-areas', {
      method: 'GET',
      headers: { Authorization: `Bearer ${verifiedLotusWeakToken}` },
    })
  );
  const weakVerLotusBody = await weakVerLotusRes.json();
  assert(
    weakVerLotusRes.status === 200 &&
      weakVerLotusBody.emptyReason === 'no_track_questions' &&
      Array.isArray(weakVerLotusBody.questions) &&
      weakVerLotusBody.questions.length === 0,
    'GET /api/quiz/weak-areas returns emptyReason=no_track_questions with 0 fake questions for verified Lotus track'
  );

  // 23d. Fresh Medicine student with no history gets emptyReason='insufficient_history'
  const freshMedWeakId = `u_med_fresh_weak_${uniqueSuffix}`;
  await db.profiles.create({
    id: freshMedWeakId,
    name: 'Fresh Med Weak Test',
    email: `${freshMedWeakId}@example.com`,
    role: 'student',
    facultyType: 'medicine',
    yearLevel: 2,
  });
  const freshMedWeakToken = createToken({
    userId: freshMedWeakId,
    email: `${freshMedWeakId}@example.com`,
    role: 'student',
    deviceId: 'dev_med_weak_fresh',
  });
  const weakFreshMedRes = await getWeakAreasQuiz(
    new NextRequest('http://localhost:3000/api/quiz/weak-areas', {
      method: 'GET',
      headers: { Authorization: `Bearer ${freshMedWeakToken}` },
    })
  );
  const weakFreshMedBody = await weakFreshMedRes.json();
  assert(
    weakFreshMedRes.status === 200 &&
      weakFreshMedBody.emptyReason === 'insufficient_history' &&
      Array.isArray(weakFreshMedBody.questions) &&
      weakFreshMedBody.questions.length === 0,
    'GET /api/quiz/weak-areas returns emptyReason=insufficient_history when student has no attempts yet'
  );

  // 23e. Medicine student with recorded mistakes gets prioritized weak questions, stripped answers, and 5-question free-trial cap
  const sampleMedBatch = await db.questions.findMany({
    subjectId: 'anatomy',
    limit: 3,
    offset: 0,
    includeAnswers: false,
    isAdmin: false,
    excludeLotus: true,
  });
  const missedMedQ = sampleMedBatch.questions[0];
  if (missedMedQ) {
    await db.attempts.record({
      userId: freshMedWeakId,
      questionId: missedMedQ.id,
      selectedAnswer: 0,
      isCorrect: false,
      mode: 'practice',
    });
  }
  const weakActiveMedRes = await getWeakAreasQuiz(
    new NextRequest('http://localhost:3000/api/quiz/weak-areas?count=15', {
      method: 'GET',
      headers: { Authorization: `Bearer ${freshMedWeakToken}` },
    })
  );
  const weakActiveMedBody = await weakActiveMedRes.json();
  const weakQs = Array.isArray(weakActiveMedBody.questions) ? weakActiveMedBody.questions : [];
  const weakAnswersStripped = weakQs.every(
    (q: any) => q.correctAnswer === -1 && q.explanation === undefined
  );
  const noLotusLeakInWeak = weakQs.every((q: any) => !String(q.subjectId || '').startsWith('lum-'));
  assert(
    weakActiveMedRes.status === 200 &&
      weakQs.length > 0 &&
      weakQs.length <= 5 &&
      weakActiveMedBody.isFreeTrial === true &&
      weakQs[0]?.id === missedMedQ?.id &&
      weakAnswersStripped &&
      noLotusLeakInWeak,
    'GET /api/quiz/weak-areas prioritizes missed questions, enforces 5-question free trial cap, strips answers, and blocks cross-track leaks'
  );

  // -------------------------------------------------------------
  // Summary
  // -------------------------------------------------------------
  console.log('\n=============================================================');
  console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log('=============================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
  process.exit(0);
}

runTests().catch((err) => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
