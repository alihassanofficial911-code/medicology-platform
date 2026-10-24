import * as Sentry from '@sentry/nextjs';

/**
 * Official Sentry SDK Edge Configuration
 */

Sentry.init({
  dsn: process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1,
  sendDefaultPii: false,

  beforeSend(event) {
    if (event.request) {
      delete event.request.data;
    }
    return event;
  },
});
