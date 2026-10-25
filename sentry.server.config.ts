import * as Sentry from '@sentry/nextjs';

/**
 * Official Sentry SDK Server Configuration
 * 
 * Strict Data Privacy:
 * 1. Purges all request bodies (POST/PUT/PATCH bodies are never captured or logged).
 * 2. Redacts all PII (emails, phone numbers, auth headers, passwords).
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

Sentry.init({
  dsn: process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
  debug: false,
  sendDefaultPii: false, // Strictly disable default PII transmission

  beforeSend(event, hint) {
    // 1. Strictly purge request body data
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

    // 3. User info redaction (keep only opaque ID if present)
    if (event.user) {
      delete event.user.email;
      delete event.user.username;
      delete event.user.ip_address;
    }

    return event;
  },
});
