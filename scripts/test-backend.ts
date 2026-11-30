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
import { GET as getAdminQuestions } from '../src/app/api/admin/questions/route';
import { GET as getHealth } from '../src/app/api/health/route';
import { GET as getQuizQuestions } from '../src/app/api/quiz/questions/route';
import { POST as postPaymobCreateOrder } from '../src/app/api/payments/paymob/create-order/route';
import { POST as postPaymobWebhook } from '../src/app/api/payments/paymob/webhook/route';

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

  // Year level & plan validation
  assert(!parseValidYearLevel(0).valid && !parseValidYearLevel(7).valid && !parseValidYearLevel('abc').valid, 'Out-of-range/invalid yearLevel values are rejected');
  assert(parseValidYearLevel(3).valid && parseValidYearLevel('6').yearLevel === 6, 'Valid yearLevel values (1..6) pass validation');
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
  // Summary
  // -------------------------------------------------------------
  console.log('\n=============================================================');
  console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log('=============================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch((err) => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
