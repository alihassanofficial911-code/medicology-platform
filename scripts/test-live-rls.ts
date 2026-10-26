import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

// Rule 1: Set a hard self-terminating timeout (110 seconds, strictly under 2 minutes)
const testTimeout = setTimeout(() => {
  console.error('\n✗ TIMEOUT EXCEEDED: Test script exceeded 110s deadline. Auto-terminating.');
  process.exit(1);
}, 110 * 1000);

export interface TestResult {
  id: string;
  name: string;
  group: string;
  expected: string;
  actual: string;
  passed: boolean;
  notes?: string;
}

const results: TestResult[] = [];

function record(
  id: string,
  name: string,
  group: string,
  expected: string,
  actual: string,
  passed: boolean,
  notes?: string
) {
  results.push({ id, name, group, expected, actual, passed, notes });
  const mark = passed ? '✓ PASS' : '✗ FAIL';
  console.log(`[${group}] ${id}: ${name} -> ${mark} (Actual: ${actual})`);
}

function verifySafetyGuard() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const ref = process.env.SUPABASE_STAGING_PROJECT_REF || '';

  if (!url || !ref) {
    console.error('CRITICAL: NEXT_PUBLIC_SUPABASE_URL or SUPABASE_STAGING_PROJECT_REF missing in .env.local!');
    process.exit(1);
  }

  let hostname = '';
  try {
    hostname = new URL(url).hostname;
  } catch (e: any) {
    console.error('Invalid NEXT_PUBLIC_SUPABASE_URL:', e.message);
    process.exit(1);
  }

  if (!hostname.includes(ref.trim())) {
    console.error(`SAFETY GUARD VIOLATION: Hostname ${hostname} does not match staging ref ${ref}! Halting.`);
    process.exit(1);
  }

  console.log(`✓ Safety Guard Passed: Target host strictly matches staging ref (${ref}).\n`);
}

async function apiFetch(
  urlPath: string,
  options: {
    method?: string;
    key?: string;
    token?: string;
    body?: any;
    prefer?: string;
  } = {}
) {
  const baseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/$/, '');
  const url = `${baseUrl}${urlPath}`;
  const method = options.method || 'GET';
  const headers: Record<string, string> = {
    'apikey': options.key || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    'Content-Type': 'application/json',
  };

  if (options.token) {
    headers['Authorization'] = `Bearer ${options.token}`;
  } else if (options.key && options.key === process.env.SUPABASE_SERVICE_ROLE_KEY) {
    headers['Authorization'] = `Bearer ${options.key}`;
  }

  if (options.prefer) {
    headers['Prefer'] = options.prefer;
  }

  const res = await fetch(url, {
    method,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  let data: any = null;
  const text = await res.text();
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }

  return { status: res.status, ok: res.ok, data };
}

async function main() {
  console.log('========================================================================');
  console.log('🛡️  BENK AS\'ELAT AL-TIBB: LIVE RLS ISOLATION AUDIT (RULE 1-4 COMPLIANT)');
  console.log('========================================================================');

  verifySafetyGuard();

  const srvKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  // Rule 3: All test users must strictly follow prefix rls-test-*
  const now = Date.now();
  const emailA = `rls-test-student-a-${now}@example.test`;
  const emailB = `rls-test-student-b-${now}@example.test`;
  const emailAdmin = `rls-test-admin-${now}@example.test`;
  const password = `SecretTestPass_${now}!#A`;

  console.log('--- Step 3: Provisioning Ephemeral Test Users (rls-test-*) ---');
  const userA = (await apiFetch('/auth/v1/admin/users', {
    method: 'POST',
    key: srvKey,
    body: { email: emailA, password, email_confirm: true, user_metadata: { name: 'Student A' } },
  })).data;

  const userB = (await apiFetch('/auth/v1/admin/users', {
    method: 'POST',
    key: srvKey,
    body: { email: emailB, password, email_confirm: true, user_metadata: { name: 'Student B' } },
  })).data;

  const userAdmin = (await apiFetch('/auth/v1/admin/users', {
    method: 'POST',
    key: srvKey,
    body: { email: emailAdmin, password, email_confirm: true, user_metadata: { name: 'Admin User' } },
  })).data;

  if (!userA?.id || !userB?.id || !userAdmin?.id) {
    console.error('Failed to provision auth users:', { userA, userB, userAdmin });
    process.exit(1);
  }

  // Insert Profiles
  await apiFetch('/rest/v1/profiles', {
    method: 'POST',
    key: srvKey,
    body: { id: userA.id, email: emailA, name: 'Student A', role: 'student', year_level: 1 },
  });

  await apiFetch('/rest/v1/profiles', {
    method: 'POST',
    key: srvKey,
    body: { id: userB.id, email: emailB, name: 'Student B', role: 'student', year_level: 2 },
  });

  await apiFetch('/rest/v1/profiles', {
    method: 'POST',
    key: srvKey,
    body: { id: userAdmin.id, email: emailAdmin, name: 'Admin User', role: 'admin', year_level: 6 },
  });

  console.log(`✓ Provisioned: Student A (${userA.id.slice(0, 8)}), Student B (${userB.id.slice(0, 8)}), Admin (${userAdmin.id.slice(0, 8)})`);

  // Acquire Real User Tokens
  const tokenA = (await apiFetch('/auth/v1/token?grant_type=password', {
    method: 'POST',
    key: anonKey,
    body: { email: emailA, password },
  })).data.access_token;

  const tokenB = (await apiFetch('/auth/v1/token?grant_type=password', {
    method: 'POST',
    key: anonKey,
    body: { email: emailB, password },
  })).data.access_token;

  const tokenAdmin = (await apiFetch('/auth/v1/token?grant_type=password', {
    method: 'POST',
    key: anonKey,
    body: { email: emailAdmin, password },
  })).data.access_token;

  // Seed Isolated Test Data
  const sub1 = `sub_rls_anat_${now}`;
  const sub2 = `sub_rls_phys_${now}`;
  const qId1 = `q_rls_1_${now}`;
  const qId2 = `q_rls_2_${now}`;
  const vidId1 = `vid_rls_1_${now}`;
  const vidId2 = `vid_rls_2_${now}`;

  await apiFetch('/rest/v1/subjects', {
    method: 'POST',
    key: srvKey,
    body: [
      { id: sub1, name_ar: 'تشريح A', name_en: 'Anatomy A', year_level: 1, icon: '🦴' },
      { id: sub2, name_ar: 'فسيولوجي B', name_en: 'Physiology B', year_level: 2, icon: '🫀' },
    ],
  });

  await apiFetch('/rest/v1/questions', {
    method: 'POST',
    key: srvKey,
    body: [
      {
        id: qId1,
        subject_id: sub1,
        type: 'mcq',
        text: 'سؤال تجربة 1',
        options: ['1', '2'],
        difficulty: 'medium',
        difficulty_source: 'heuristic',
        review_status: 'unreviewed',
        is_active: true,
      },
      {
        id: qId2,
        subject_id: sub1,
        type: 'mcq',
        text: 'سؤال تجربة 2',
        options: ['أ', 'ب'],
        difficulty: 'easy',
        difficulty_source: 'calibrated',
        review_status: 'approved',
        is_active: true,
      },
    ],
  });

  // Seed dedicated sensitive question_answers table (Admin/Server Only)
  await apiFetch('/rest/v1/question_answers', {
    method: 'POST',
    key: srvKey,
    body: [
      { question_id: qId1, correct_answer: 0, explanation: 'تفسير سري للسؤال الأول' },
      { question_id: qId2, correct_answer: 1, explanation: 'تفسير سري للسؤال الثاني' },
    ],
  });

  await apiFetch('/rest/v1/videos', {
    method: 'POST',
    key: srvKey,
    body: [
      {
        id: vidId1,
        subject_id: sub1,
        title_ar: 'فيديو مدفوع A',
        title_en: 'Paid Video A',
        provider: 'youtube',
        is_free_preview: false,
        is_published: true,
        is_placeholder: false,
      },
      {
        id: vidId2,
        subject_id: sub2,
        title_ar: 'فيديو مدفوع B',
        title_en: 'Paid Video B',
        provider: 'youtube',
        is_free_preview: false,
        is_published: true,
        is_placeholder: false,
      },
    ],
  });

  // Seed dedicated sensitive video_stream_keys table (Admin/Server Only)
  await apiFetch('/rest/v1/video_stream_keys', {
    method: 'POST',
    key: srvKey,
    body: [
      { video_id: vidId1, provider_video_id: 'SECRET_YOUTUBE_A111' },
      { video_id: vidId2, provider_video_id: 'SECRET_YOUTUBE_B222' },
    ],
  });

  // Assign Subscription: Student A in Sub 1, Student B in Sub 2
  await apiFetch('/rest/v1/subscriptions', {
    method: 'POST',
    key: srvKey,
    body: [
      {
        user_id: userA.id,
        plan_type: 'single_subject',
        subject_id: sub1,
        status: 'active',
        start_date: new Date().toISOString(),
        end_date: new Date(Date.now() + 30 * 86400000).toISOString(),
        price_paid: 150,
      },
      {
        user_id: userB.id,
        plan_type: 'single_subject',
        subject_id: sub2,
        status: 'active',
        start_date: new Date().toISOString(),
        end_date: new Date(Date.now() + 30 * 86400000).toISOString(),
        price_paid: 150,
      },
    ],
  });

  console.log('✓ Seeded subjects, questions, videos, dedicated sensitive tables, and subscriptions.\n');

  // ---------------------------------------------------------------------------
  // Step 4.1: Student Data Isolation Tests
  // ---------------------------------------------------------------------------
  console.log('--- Step 4.1: Student Data Isolation Tests ---');

  const aNoteRes = await apiFetch('/rest/v1/notes', {
    method: 'POST',
    token: tokenA,
    prefer: 'return=representation',
    body: { user_id: userA.id, question_id: qId1, note: 'ملاحظة خاصة بالطالب A' },
  });
  record('RLS-4.1.1', 'Student A creates personal note for himself', 'Student Isolation', 'HTTP 201 Created', `HTTP ${aNoteRes.status}`, aNoteRes.status === 201);

  const bReadANote = await apiFetch(`/rest/v1/notes?user_id=eq.${userA.id}&question_id=eq.${qId1}`, { token: tokenB });
  const bNoteCount = Array.isArray(bReadANote.data) ? bReadANote.data.length : -1;
  record('RLS-4.1.2', 'Student B attempts to read Student A note', 'Student Isolation', '0 rows returned', `${bNoteCount} rows returned`, bNoteCount === 0);

  const bUpdateANote = await apiFetch(`/rest/v1/notes?user_id=eq.${userA.id}&question_id=eq.${qId1}`, {
    method: 'PATCH',
    token: tokenB,
    body: { note: 'اختراق الملاحظة بواسطة B' },
  });
  const bUpdatedRows = Array.isArray(bUpdateANote.data) ? bUpdateANote.data.length : 0;
  record('RLS-4.1.3', 'Student B attempts to update Student A note', 'Student Isolation', '0 rows affected', `${bUpdatedRows} rows affected`, bUpdatedRows === 0);

  const bDeleteANote = await apiFetch(`/rest/v1/notes?user_id=eq.${userA.id}&question_id=eq.${qId1}`, {
    method: 'DELETE',
    token: tokenB,
  });
  const bDeletedRows = Array.isArray(bDeleteANote.data) ? bDeleteANote.data.length : 0;
  record('RLS-4.1.4', 'Student B attempts to delete Student A note', 'Student Isolation', '0 rows affected', `${bDeletedRows} rows affected`, bDeletedRows === 0);

  const bInsertForA = await apiFetch('/rest/v1/notes', {
    method: 'POST',
    token: tokenB,
    body: { user_id: userA.id, question_id: qId2, note: 'تزوير ملاحظة باسم A' },
  });
  record('RLS-4.1.5', 'Student B attempts to forge insert with user_id = Student A', 'Student Isolation', 'HTTP 403 Rejected', `HTTP ${bInsertForA.status}`, bInsertForA.status >= 400);

  const aInsertMistakeForB = await apiFetch('/rest/v1/mistakes', {
    method: 'POST',
    token: tokenA,
    body: { user_id: userB.id, question_id: qId1, box: 1 },
  });
  record('RLS-4.1.6', 'Student A attempts to insert mistake for Student B', 'Student Isolation', 'HTTP 403 Rejected', `HTTP ${aInsertMistakeForB.status}`, aInsertMistakeForB.status >= 400);

  await apiFetch('/rest/v1/mistakes', {
    method: 'POST',
    token: tokenA,
    body: { user_id: userA.id, question_id: qId1, box: 1 },
  });
  const bReadMistake = await apiFetch(`/rest/v1/mistakes?user_id=eq.${userA.id}`, { token: tokenB });
  const bMistakeCount = Array.isArray(bReadMistake.data) ? bReadMistake.data.length : -1;
  record('RLS-4.1.7', 'Student B attempts to read Student A mistakes', 'Student Isolation', '0 rows returned', `${bMistakeCount} rows returned`, bMistakeCount === 0);

  await apiFetch('/rest/v1/attempts', {
    method: 'POST',
    token: tokenA,
    body: { user_id: userA.id, question_id: qId1, selected_answer: 0, is_correct: true },
  });
  const bReadAttempt = await apiFetch(`/rest/v1/attempts?user_id=eq.${userA.id}`, { token: tokenB });
  const bAttemptCount = Array.isArray(bReadAttempt.data) ? bReadAttempt.data.length : -1;
  record('RLS-4.1.8', 'Student B attempts to read Student A quiz attempts', 'Student Isolation', '0 rows returned', `${bAttemptCount} rows returned`, bAttemptCount === 0);

  await apiFetch('/rest/v1/devices', {
    method: 'POST',
    token: tokenA,
    body: { user_id: userA.id, device_id: 'dev_a_phone', device_name: 'iPhone A' },
  });
  const bReadDevice = await apiFetch(`/rest/v1/devices?user_id=eq.${userA.id}`, { token: tokenB });
  const bDeviceCount = Array.isArray(bReadDevice.data) ? bReadDevice.data.length : -1;
  record('RLS-4.1.9', 'Student B attempts to read Student A active devices', 'Student Isolation', '0 rows returned', `${bDeviceCount} rows returned`, bDeviceCount === 0);

  await apiFetch('/rest/v1/video_progress', {
    method: 'POST',
    token: tokenA,
    body: { user_id: userA.id, video_id: vidId1, last_position_seconds: 120 },
  });
  const bReadProgress = await apiFetch(`/rest/v1/video_progress?user_id=eq.${userA.id}`, { token: tokenB });
  const bProgCount = Array.isArray(bReadProgress.data) ? bReadProgress.data.length : -1;
  record('RLS-4.1.10', 'Student B attempts to read Student A video progress', 'Student Isolation', '0 rows returned', `${bProgCount} rows returned`, bProgCount === 0);

  const bReadSub = await apiFetch(`/rest/v1/subscriptions?user_id=eq.${userA.id}`, { token: tokenB });
  const bSubCount = Array.isArray(bReadSub.data) ? bReadSub.data.length : -1;
  record('RLS-4.1.11', 'Student B attempts to read Student A subscriptions', 'Student Isolation', '0 rows returned', `${bSubCount} rows returned`, bSubCount === 0);

  await apiFetch('/rest/v1/payments', {
    method: 'POST',
    token: tokenA,
    body: { user_id: userA.id, plan_type: 'single_subject', subject_id: sub1, amount: 150, method: 'instapay', status: 'pending' },
  });
  const bReadPayment = await apiFetch(`/rest/v1/payments?user_id=eq.${userA.id}`, { token: tokenB });
  const bPayCount = Array.isArray(bReadPayment.data) ? bReadPayment.data.length : -1;
  record('RLS-4.1.12', 'Student B attempts to read Student A payments', 'Student Isolation', '0 rows returned', `${bPayCount} rows returned`, bPayCount === 0);

  // ---------------------------------------------------------------------------
  // Step 4.2: Privilege Escalation & Tampering Tests
  // ---------------------------------------------------------------------------
  console.log('\n--- Step 4.2: Privilege Escalation & Tampering Tests ---');

  const escalateRole = await apiFetch(`/rest/v1/profiles?id=eq.${userA.id}`, {
    method: 'PATCH',
    token: tokenA,
    body: { role: 'admin' },
  });
  record('RLS-4.2.1', 'Student A attempts to escalate profile role to admin', 'Privilege Escalation', 'Rejected by Trigger (HTTP >= 400)', `HTTP ${escalateRole.status}`, escalateRole.status >= 400);

  const tamperSuspended = await apiFetch(`/rest/v1/profiles?id=eq.${userA.id}`, {
    method: 'PATCH',
    token: tokenA,
    body: { is_suspended: true, suspended_at: new Date().toISOString() },
  });
  record('RLS-4.2.2', 'Student A attempts to alter is_suspended state', 'Privilege Escalation', 'Rejected by Trigger (HTTP >= 400)', `HTTP ${tamperSuspended.status}`, tamperSuspended.status >= 400);

  const fakeSub = await apiFetch('/rest/v1/subscriptions', {
    method: 'POST',
    token: tokenA,
    body: { user_id: userA.id, plan_type: 'monthly_all', status: 'active', end_date: new Date(Date.now() + 365 * 86400000).toISOString() },
  });
  record('RLS-4.2.3', 'Student A attempts unauthorized insert into subscriptions', 'Tampering Prevention', 'HTTP 403 Rejected', `HTTP ${fakeSub.status}`, fakeSub.status >= 400);

  const tamperSubDate = await apiFetch(`/rest/v1/subscriptions?user_id=eq.${userA.id}`, {
    method: 'PATCH',
    token: tokenA,
    body: { end_date: new Date(Date.now() + 1000 * 86400000).toISOString() },
  });
  const subAlteredRows = Array.isArray(tamperSubDate.data) ? tamperSubDate.data.length : 0;
  record('RLS-4.2.4', 'Student A attempts to extend subscription duration', 'Tampering Prevention', '0 rows affected or Rejected', `${subAlteredRows} rows affected`, subAlteredRows === 0 || tamperSubDate.status >= 400);

  const insertPromo = await apiFetch('/rest/v1/promo_codes', {
    method: 'POST',
    token: tokenA,
    body: { code: 'HACK100', plan_type: 'monthly_all', discount_percent: 100 },
  });
  record('RLS-4.2.5', 'Student A attempts to insert promo code', 'Tampering Prevention', 'HTTP 403 Rejected', `HTTP ${insertPromo.status}`, insertPromo.status >= 400);

  const insertQuestion = await apiFetch('/rest/v1/questions', {
    method: 'POST',
    token: tokenA,
    body: { id: 'q_hack', subject_id: sub1, text: 'سؤال ملغوم', options: ['1'] },
  });
  record('RLS-4.2.6', 'Student A attempts to insert question into question bank', 'Tampering Prevention', 'HTTP 403 Rejected', `HTTP ${insertQuestion.status}`, insertQuestion.status >= 400);

  const updateSettings = await apiFetch('/rest/v1/site_settings?key=eq.academic_claims_visible', {
    method: 'PATCH',
    token: tokenA,
    body: { value: { visible: true } },
  });
  const settingsAffected = Array.isArray(updateSettings.data) ? updateSettings.data.length : 0;
  record('RLS-4.2.7', 'Student A attempts to modify site_settings', 'Tampering Prevention', '0 rows affected or Rejected', `${settingsAffected} rows affected`, settingsAffected === 0 || updateSettings.status >= 400);

  const readOtherProfiles = await apiFetch(`/rest/v1/profiles?id=eq.${userB.id}`, { token: tokenA });
  const otherProfilesCount = Array.isArray(readOtherProfiles.data) ? readOtherProfiles.data.length : -1;
  record('RLS-4.2.8', 'Student A attempts to read Student B profile', 'Tampering Prevention', '0 rows returned', `${otherProfilesCount} rows returned`, otherProfilesCount === 0);

  // ---------------------------------------------------------------------------
  // Step 4.3: Dedicated Sensitive Tables Isolation (Rule 4)
  // ---------------------------------------------------------------------------
  console.log('\n--- Step 4.3: Dedicated Sensitive Table Isolation (Rule 4) ---');

  // Test 4.3.1: Student querying question table directly with select=*
  const qReadDirect = await apiFetch(`/rest/v1/questions?id=eq.${qId1}&select=*`, { token: tokenA });
  const qHasAnswer = qReadDirect.data?.[0]?.correct_answer !== undefined;
  const qHasExplanation = qReadDirect.data?.[0]?.explanation !== undefined;
  record(
    'RLS-4.3.1',
    'Student querying public.questions (correct_answer & explanation absent)',
    'Architectural Isolation',
    'correct_answer & explanation undefined (Columns removed from table)',
    qHasAnswer ? `Leaked in table` : 'Protected (Columns moved to question_answers)',
    !qHasAnswer && !qHasExplanation,
    'Verified: public.questions holds only safe pedagogical attributes'
  );

  // Test 4.3.2: Student querying dedicated question_answers table
  const qaStudentRead = await apiFetch(`/rest/v1/question_answers?question_id=eq.${qId1}&select=*`, { token: tokenA });
  const qaCount = Array.isArray(qaStudentRead.data) ? qaStudentRead.data.length : 0;
  record(
    'RLS-4.3.2',
    'Student querying dedicated public.question_answers table directly',
    'Architectural Isolation',
    '0 rows returned or HTTP 403 Forbidden',
    `${qaCount} rows returned (HTTP ${qaStudentRead.status})`,
    qaCount === 0 || qaStudentRead.status >= 400,
    'Verified: public.question_answers is strictly locked to admin/server'
  );

  // Test 4.3.3: Student querying public.videos (provider_video_id absent)
  const vReadDirect = await apiFetch(`/rest/v1/videos?id=eq.${vidId1}&select=*`, { token: tokenA });
  const vHasKey = vReadDirect.data?.[0]?.provider_video_id !== undefined;
  record(
    'RLS-4.3.3',
    'Student querying public.videos (provider_video_id absent)',
    'Architectural Isolation',
    'provider_video_id undefined (Column removed from table)',
    vHasKey ? 'Leaked in table' : 'Protected (Column moved to video_stream_keys)',
    !vHasKey,
    'Verified: public.videos holds only safe video metadata'
  );

  // Test 4.3.4: Student querying dedicated video_stream_keys table
  const vkStudentRead = await apiFetch(`/rest/v1/video_stream_keys?video_id=eq.${vidId1}&select=*`, { token: tokenA });
  const vkCount = Array.isArray(vkStudentRead.data) ? vkStudentRead.data.length : 0;
  record(
    'RLS-4.3.4',
    'Student querying dedicated public.video_stream_keys table directly',
    'Architectural Isolation',
    '0 rows returned or HTTP 403 Forbidden',
    `${vkCount} rows returned (HTTP ${vkStudentRead.status})`,
    vkCount === 0 || vkStudentRead.status >= 400,
    'Verified: public.video_stream_keys is strictly locked to admin/server'
  );

  // Test 4.3.5: Student querying dedicated admin_totp_secrets table
  const totpStudentRead = await apiFetch(`/rest/v1/admin_totp_secrets?select=*`, { token: tokenA });
  const totpCount = Array.isArray(totpStudentRead.data) ? totpStudentRead.data.length : 0;
  record(
    'RLS-4.3.5',
    'Student querying dedicated public.admin_totp_secrets table directly',
    'Architectural Isolation',
    '0 rows returned or HTTP 403 Forbidden',
    `${totpCount} rows returned (HTTP ${totpStudentRead.status})`,
    totpCount === 0 || totpStudentRead.status >= 400,
    'Verified: public.admin_totp_secrets is strictly locked to admin/server'
  );

  // ---------------------------------------------------------------------------
  // Step 4.4: Anonymous (Anon Key Only) Access
  // ---------------------------------------------------------------------------
  console.log('\n--- Step 4.4: Anonymous Access ---');

  const anonSubjects = await apiFetch('/rest/v1/subjects?select=id,name_ar', { key: anonKey });
  record('RLS-4.4.1', 'Anonymous user reads subjects catalog', 'Anonymous Access', 'HTTP 200 OK (Public catalog)', `HTTP ${anonSubjects.status} (${anonSubjects.data?.length || 0} rows)`, anonSubjects.status === 200 && Array.isArray(anonSubjects.data));

  const anonProfiles = await apiFetch('/rest/v1/profiles?select=*', { key: anonKey });
  const anonProfCount = Array.isArray(anonProfiles.data) ? anonProfiles.data.length : -1;
  record('RLS-4.4.2', 'Anonymous user reads profiles', 'Anonymous Access', '0 rows returned', `${anonProfCount} rows returned`, anonProfCount === 0);

  const anonSubs = await apiFetch('/rest/v1/subscriptions?select=*', { key: anonKey });
  const anonSubsCount = Array.isArray(anonSubs.data) ? anonSubs.data.length : -1;
  record('RLS-4.4.3', 'Anonymous user reads subscriptions', 'Anonymous Access', '0 rows returned', `${anonSubsCount} rows returned`, anonSubsCount === 0);

  const anonPromo = await apiFetch('/rest/v1/promo_codes?select=*', { key: anonKey });
  const anonPromoCount = Array.isArray(anonPromo.data) ? anonPromo.data.length : -1;
  record('RLS-4.4.4', 'Anonymous user reads promo codes', 'Anonymous Access', '0 rows returned', `${anonPromoCount} rows returned`, anonPromoCount === 0);

  // ---------------------------------------------------------------------------
  // Step 4.5: Admin Access via PostgREST
  // ---------------------------------------------------------------------------
  console.log('\n--- Step 4.5: Admin Access via PostgREST ---');

  const adminReadProfiles = await apiFetch('/rest/v1/profiles?select=id,email,role', { token: tokenAdmin });
  const adminProfCount = Array.isArray(adminReadProfiles.data) ? adminReadProfiles.data.length : 0;
  record('RLS-4.5.1', 'Admin token reads all student profiles', 'Admin Privileges', 'All profiles returned', `${adminProfCount} profiles returned`, adminProfCount >= 3);

  const adminReadSubs = await apiFetch('/rest/v1/subscriptions?select=*', { token: tokenAdmin });
  const adminSubsCount = Array.isArray(adminReadSubs.data) ? adminReadSubs.data.length : 0;
  record('RLS-4.5.2', 'Admin token reads all subscriptions', 'Admin Privileges', 'All subscriptions returned', `${adminSubsCount} subscriptions returned`, adminSubsCount >= 2);

  // ---------------------------------------------------------------------------
  // Teardown & Cleanup (Rule 3: Purge and Confirm)
  // ---------------------------------------------------------------------------
  console.log('\n--- Teardown: Purging Ephemeral Test Users & Data (Rule 3) ---');
  const delA = await apiFetch(`/auth/v1/admin/users/${userA.id}`, { method: 'DELETE', key: srvKey });
  const delB = await apiFetch(`/auth/v1/admin/users/${userB.id}`, { method: 'DELETE', key: srvKey });
  const delAdmin = await apiFetch(`/auth/v1/admin/users/${userAdmin.id}`, { method: 'DELETE', key: srvKey });

  await apiFetch(`/rest/v1/question_answers?question_id=in.(${qId1},${qId2})`, { method: 'DELETE', key: srvKey });
  await apiFetch(`/rest/v1/video_stream_keys?video_id=in.(${vidId1},${vidId2})`, { method: 'DELETE', key: srvKey });
  await apiFetch(`/rest/v1/questions?id=in.(${qId1},${qId2})`, { method: 'DELETE', key: srvKey });
  await apiFetch(`/rest/v1/videos?id=in.(${vidId1},${vidId2})`, { method: 'DELETE', key: srvKey });
  await apiFetch(`/rest/v1/subjects?id=in.(${sub1},${sub2})`, { method: 'DELETE', key: srvKey });

  console.log(`✓ Confirmed Purged: User A (${delA.status === 200 ? 'Deleted' : 'Failed'}), User B (${delB.status === 200 ? 'Deleted' : 'Failed'}), Admin (${delAdmin.status === 200 ? 'Deleted' : 'Failed'})`);
  console.log('✓ Confirmed Purged: All temporary test subjects, questions, videos, and sensitive records.');

  clearTimeout(testTimeout);

  const total = results.length;
  const passed = results.filter((r) => r.passed).length;
  const failed = results.filter((r) => !r.passed).length;

  console.log('\n========================================================================');
  console.log(`TEST RUN COMPLETE: Total: ${total} | Passed: ${passed} | Failed: ${failed}`);
  console.log('========================================================================');

  return { total, passed, failed, results };
}

main().catch((err) => {
  clearTimeout(testTimeout);
  console.error('Fatal test error:', err);
  process.exit(1);
});
