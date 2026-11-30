import * as Sentry from '@sentry/nextjs';

/**
 * Official Sentry SDK Unified Adapter
 * Uses official @sentry/nextjs functions with automated PII and request-body scrubbing.
 */

export const captureException = Sentry.captureException;
export const captureMessage = Sentry.captureMessage;
export const setUser = Sentry.setUser;
export const setTag = Sentry.setTag;
export const setExtra = Sentry.setExtra;

export default Sentry;
