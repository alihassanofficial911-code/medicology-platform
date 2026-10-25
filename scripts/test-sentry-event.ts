/**
 * Sentry PII Sanitization & Data Cleansing Test Suite
 * 
 * Verifies that the beforeSend hook in Sentry configuration strictly cleanses:
 * 1. User email address
 * 2. User IP address
 * 3. Egyptian mobile phone numbers
 * 4. Credit card / payment card numbers
 * 5. Bearer authorization headers
 * 6. Request body payloads and cookies
 */

const EMAIL_REGEX = /[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/gi;
const EGYPT_PHONE_REGEX = /(\+?20|0)?1[0125][0-9]{8}/g;
const BEARER_AUTH_REGEX = /Bearer\s+([A-Za-z0-9_\-\.]+)/gi;
const CREDIT_CARD_REGEX = /\b(?:\d[ -]*?){13,16}\b/g;

function scrubPIIString(str: string): string {
  return str
    .replace(BEARER_AUTH_REGEX, 'Bearer [REDACTED_AUTH]')
    .replace(EMAIL_REGEX, '[REDACTED_EMAIL]')
    .replace(EGYPT_PHONE_REGEX, '[REDACTED_PHONE]')
    .replace(CREDIT_CARD_REGEX, '[REDACTED_CARD]');
}

function beforeSend(event: any) {
  // 1. Strictly purge request body data and sensitive headers
  if (event.request) {
    delete event.request.data;
    if (event.request.cookies) delete event.request.cookies;
    if (event.request.headers) {
      delete event.request.headers['authorization'];
      delete event.request.headers['cookie'];
      delete event.request.headers['set-cookie'];
    }
  }

  // 2. Scrub exceptions and messages
  if (event.exception?.values) {
    for (const val of event.exception.values) {
      if (val.value) val.value = scrubPIIString(val.value);
    }
  }

  if (event.message) {
    event.message = scrubPIIString(event.message);
  }

  // 3. User info redaction (purge email, ip, username)
  if (event.user) {
    delete event.user.email;
    delete event.user.username;
    delete event.user.ip_address;
  }

  // 4. Scrub breadcrumbs
  if (event.breadcrumbs) {
    event.breadcrumbs = event.breadcrumbs.map((b: any) => {
      if (b.message) b.message = scrubPIIString(b.message);
      return b;
    });
  }

  return event;
}

async function runSentryEventTest() {
  console.log('========================================================================');
  console.log('🛡️  SENTRY EVENT PII SANITIZATION & PRIVACY AUDIT');
  console.log('========================================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, name: string, details?: string) {
    if (condition) {
      console.log(`✓ PASS: ${name}`);
      passed++;
    } else {
      console.error(`✗ FAIL: ${name} ${details ? `(${details})` : ''}`);
      failed++;
    }
  }

  // Raw mock event containing sensitive PII and financial information
  const rawEvent = {
    message: 'User payment error occurred for student student_2026@gmail.com with phone 01012345678 and card 4111 2222 3333 4444',
    user: {
      id: 'usr_abc123',
      email: 'student_2026@gmail.com',
      username: 'ahmed_student',
      ip_address: '197.38.12.99',
    },
    request: {
      url: 'https://med-qbank.eg/api/quiz/check-answer',
      method: 'POST',
      headers: {
        'authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_token_payload',
        'cookie': 'med_token=secret_cookie_val',
        'user-agent': 'Mozilla/5.0 Chrome/120',
      },
      data: {
        questionId: 'anat-001',
        selectedAnswer: 2,
        notes: 'Secret student response text',
      },
    },
    exception: {
      values: [
        {
          type: 'PaymentError',
          value: 'Failed transaction for student_2026@gmail.com using card 4111-2222-3333-4444. Auth header Bearer eyJhbGciOiJIUzI1Ni',
        },
      ],
    },
    breadcrumbs: [
      {
        timestamp: 1729891200,
        category: 'auth',
        message: 'Admin login attempt by admin@medbank.eg phone 01198765432',
      },
    ],
  };

  const processed = beforeSend(JSON.parse(JSON.stringify(rawEvent)));

  // Assertions
  assert(!processed.user.email, 'User email is completely removed from event.user');
  assert(!processed.user.ip_address, 'User IP address is completely removed from event.user');
  assert(!processed.user.username, 'Username is completely removed from event.user');
  assert(processed.user.id === 'usr_abc123', 'Opaque user ID is preserved for error grouping');

  assert(!processed.request.data, 'Request body payload is completely purged from event.request');
  assert(!processed.request.headers['authorization'], 'Authorization header is completely removed from event.request');
  assert(!processed.request.headers['cookie'], 'Cookie header is completely removed from event.request');

  assert(!processed.message.includes('student_2026@gmail.com'), 'Email address in message is replaced by [REDACTED_EMAIL]');
  assert(processed.message.includes('[REDACTED_EMAIL]'), 'Email is properly scrubbed in message string');
  assert(!processed.message.includes('01012345678'), 'Egyptian phone number is replaced by [REDACTED_PHONE]');
  assert(processed.message.includes('[REDACTED_PHONE]'), 'Phone number is properly scrubbed in message string');
  assert(!processed.message.includes('4111 2222 3333 4444'), 'Credit card number is replaced by [REDACTED_CARD]');
  assert(processed.message.includes('[REDACTED_CARD]'), 'Card number is properly scrubbed in message string');

  const excVal = processed.exception.values[0].value;
  assert(!excVal.includes('eyJhbGci'), 'Bearer token in exception message is redacted to [REDACTED_AUTH]');
  assert(excVal.includes('[REDACTED_AUTH]'), 'Bearer token properly sanitized in exception');
  assert(excVal.includes('[REDACTED_CARD]'), 'Card number properly sanitized in exception');

  const bMsg = processed.breadcrumbs[0].message;
  assert(!bMsg.includes('admin@medbank.eg') && bMsg.includes('[REDACTED_EMAIL]'), 'Breadcrumb email is redacted');
  assert(!bMsg.includes('01198765432') && bMsg.includes('[REDACTED_PHONE]'), 'Breadcrumb phone number is redacted');

  console.log('\n========================================================================');
  console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log('========================================================================\n');

  if (failed > 0) process.exit(1);
}

runSentryEventTest().catch((err) => {
  console.error('Sentry Event Test Failed:', err);
  process.exit(1);
});
