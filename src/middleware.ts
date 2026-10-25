import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Generate cryptographically random base64 nonce per request
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const isProduction = process.env.NODE_ENV === 'production';

  // In production: Strictly NO 'unsafe-eval'. Use per-request nonce with 'strict-dynamic'
  // In development: Retain 'unsafe-eval' and 'unsafe-inline' for Next.js Fast Refresh / HMR
  const scriptDirectives = isProduction
    ? `'self' 'nonce-${nonce}' 'strict-dynamic' https://www.youtube.com https://s.ytimg.com`
    : `'self' 'unsafe-inline' 'unsafe-eval' https://www.youtube.com https://s.ytimg.com`;

  const cspDirectives = [
    `default-src 'self'`,
    `script-src ${scriptDirectives}`,
    `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,
    `img-src 'self' data: blob: https://i.ytimg.com https://lh3.googleusercontent.com`,
    `font-src 'self' data: https://fonts.gstatic.com`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `frame-ancestors 'none'`,
    `form-action 'self'`,
    `frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com https://accept.paymob.com https://*.paymob.com`,
    `media-src 'self' blob: https://www.youtube-nocookie.com`,
    `connect-src 'self' https://*.supabase.co https://*.sentry.io https://*.ingest.sentry.io https://www.youtube.com https://www.youtube-nocookie.com https://accept.paymob.com https://*.paymob.com`,
  ];

  const contentSecurityPolicyHeaderValue = cspDirectives.join('; ');

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('content-security-policy', contentSecurityPolicyHeaderValue);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // Attach hardened security headers to response
  response.headers.set('content-security-policy', contentSecurityPolicyHeaderValue);
  response.headers.set('x-content-type-options', 'nosniff');
  response.headers.set('referrer-policy', 'strict-origin-when-cross-origin');

  return response;
}

export const config = {
  matcher: [
    {
      source: '/((?!_next/static|_next/image|favicon.ico).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
};
