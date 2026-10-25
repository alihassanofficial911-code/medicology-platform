import * as Sentry from '@sentry/nextjs';

/**
 * Official Sentry SDK Client-Side Configuration
 */

const EMAIL_REGEX = /[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/gi;
const CREDIT_CARD_REGEX = /\b(?:\d[ -]*?){13,16}\b/g;

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN || process.env.SENTRY_DSN,
  tracesSampleRate: 0.1,
  debug: false,
  sendDefaultPii: false,

  beforeSend(event) {
    // Purge any accidental request payload
    if (event.request) {
      delete event.request.data;
    }

    if (event.user) {
      delete event.user.email;
      delete event.user.ip_address;
    }

    if (event.message) {
      event.message = event.message
        .replace(EMAIL_REGEX, '[REDACTED_EMAIL]')
        .replace(CREDIT_CARD_REGEX, '[REDACTED_CARD]');
    }

    // Scrub breadcrumbs
    if (event.breadcrumbs) {
      event.breadcrumbs = event.breadcrumbs.map((b) => {
        if (b.message) {
          b.message = b.message
            .replace(EMAIL_REGEX, '[REDACTED_EMAIL]')
            .replace(CREDIT_CARD_REGEX, '[REDACTED_CARD]');
        }
        return b;
      });
    }

    return event;
  },
});
