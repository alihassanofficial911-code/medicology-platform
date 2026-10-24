/**
 * Server-Side Error Logger & Sentry Integration with Strict PII Redaction
 * 
 * Supports Sentry HTTP ingestion API directly without bulky native dependencies,
 * ensuring zero-lockfile disruption and 100% serverless/edge compatibility.
 */

interface ErrorContext {
  userId?: string;
  url?: string;
  method?: string;
  route?: string;
  statusCode?: number;
  tags?: Record<string, string>;
  extra?: Record<string, any>;
}

// Regex patterns for sensitive PII scrubbing
const EMAIL_REGEX = /[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/gi;
const PHONE_REGEX = /(\+?20|0)?1[0125][0-9]{8}/g; // Egyptian mobile format
const BEARER_AUTH_REGEX = /Bearer\s+([A-Za-z0-9_\-\.]+)/gi;
const CARD_REGEX = /\b(?:\d{4}[ -]?){3}\d{4}\b/g;
const SENSITIVE_KEYS = [
  'password', 'token', 'access_token', 'refresh_token', 'secret', 'apikey',
  'api_key', 'cookie', 'authorization', 'card', 'cvv', 'creditcard',
  'service_role_key', 'initial_admin_password'
];

/**
 * Recursively sanitize and scrub PII from strings, objects, and errors
 */
export function redactPII(input: any): any {
  if (input === null || input === undefined) return input;

  if (typeof input === 'string') {
    return input
      .replace(BEARER_AUTH_REGEX, 'Bearer [REDACTED_AUTH]')
      .replace(EMAIL_REGEX, '[REDACTED_EMAIL]')
      .replace(PHONE_REGEX, '[REDACTED_PHONE]')
      .replace(CARD_REGEX, '[REDACTED_CARD]');
  }

  if (Array.isArray(input)) {
    return input.map(redactPII);
  }

  if (typeof input === 'object') {
    if (input instanceof Error) {
      return {
        name: input.name,
        message: redactPII(input.message),
        stack: redactPII(input.stack),
      };
    }

    const cleaned: Record<string, any> = {};
    for (const [key, val] of Object.entries(input)) {
      const lowerKey = key.toLowerCase();
      if (SENSITIVE_KEYS.some(k => lowerKey.includes(k))) {
        cleaned[key] = '[REDACTED_SECRET]';
      } else {
        cleaned[key] = redactPII(val);
      }
    }
    return cleaned;
  }

  return input;
}

/**
 * Capture and log an exception with PII redaction
 */
export async function captureException(error: unknown, context: ErrorContext = {}): Promise<void> {
  const sanitizedContext = redactPII(context);
  const errObject = error instanceof Error ? error : new Error(String(error));
  const sanitizedError = redactPII(errObject);

  const timestamp = new Date().toISOString();
  const eventId = `err_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  // Formatted Console Diagnostic
  console.error(JSON.stringify({
    level: 'error',
    eventId,
    timestamp,
    error: {
      name: sanitizedError.name,
      message: sanitizedError.message,
      stack: sanitizedError.stack,
    },
    context: sanitizedContext,
  }, null, 2));

  // If SENTRY_DSN is configured, forward sanitized payload to Sentry Store API
  const dsn = process.env.SENTRY_DSN;
  if (dsn && typeof dsn === 'string' && dsn.startsWith('http')) {
    try {
      const parsedDsn = new URL(dsn);
      const projectId = parsedDsn.pathname.replace(/^\//, '');
      const sentryHost = parsedDsn.origin;
      const publicKey = parsedDsn.username;

      const sentryEndpoint = `${sentryHost}/api/${projectId}/store/`;
      const authHeader = `Sentry sentry_version=7, sentry_key=${publicKey}, sentry_client=med-qb-logger/1.0`;

      const payload = {
        event_id: eventId.replace(/[^a-f0-9]/gi, '').padEnd(32, '0').slice(0, 32),
        timestamp,
        logger: 'med-question-bank-server',
        platform: 'node',
        exception: {
          values: [
            {
              type: sanitizedError.name || 'Error',
              value: sanitizedError.message || 'Unknown error',
              stacktrace: sanitizedError.stack ? { frames: [{ filename: 'server', function: 'handler' }] } : undefined,
            }
          ]
        },
        tags: {
          environment: process.env.NODE_ENV || 'production',
          ...(sanitizedContext.tags || {}),
        },
        extra: {
          url: sanitizedContext.url,
          method: sanitizedContext.method,
          statusCode: sanitizedContext.statusCode,
          ...(sanitizedContext.extra || {}),
        },
        user: sanitizedContext.userId ? { id: sanitizedContext.userId } : undefined,
      };

      await fetch(sentryEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Sentry-Auth': authHeader,
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(3000),
      });
    } catch (sentryErr) {
      console.warn('[Logger] Failed to deliver event to Sentry DSN:', (sentryErr as Error).message);
    }
  }
}

/**
 * Capture a discrete warning or operational message
 */
export async function captureMessage(message: string, level: 'info' | 'warning' | 'error' = 'info', context: ErrorContext = {}): Promise<void> {
  const sanitizedMsg = redactPII(message);
  const sanitizedContext = redactPII(context);
  
  console.log(JSON.stringify({
    level,
    timestamp: new Date().toISOString(),
    message: sanitizedMsg,
    context: sanitizedContext,
  }));
}
