import { NextRequest, NextResponse } from 'next/server';

/**
 * Edge-Compatible Web Crypto HMAC-SHA256 Signature Verification
 */
async function verifyHmacSha256(
  data: string,
  signatureBase64Url: string,
  secret: string
): Promise<boolean> {
  try {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    let base64 = signatureBase64Url.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return await crypto.subtle.verify('HMAC', key, bytes, encoder.encode(data));
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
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
    `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://fonts.gstatic.com`,
    `img-src 'self' data: blob: https://i.ytimg.com https://lh3.googleusercontent.com https://*.supabase.co`,
    `font-src 'self' data: https://fonts.gstatic.com https://fonts.googleapis.com`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `frame-ancestors 'none'`,
    `form-action 'self'`,
    `frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com https://accept.paymob.com https://*.paymob.com https://*.supabase.co`,
    `media-src 'self' blob: https://www.youtube-nocookie.com https://*.supabase.co`,
    `worker-src 'self'`,
    `manifest-src 'self'`,
    `connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com https://*.supabase.co https://*.sentry.io https://*.ingest.sentry.io https://*.ingest.de.sentry.io https://*.ingest.us.sentry.io https://sentry.io https://www.youtube.com https://www.youtube-nocookie.com https://accept.paymob.com https://*.paymob.com`,
  ];

  const contentSecurityPolicyHeaderValue = cspDirectives.join('; ');

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('content-security-policy', contentSecurityPolicyHeaderValue);

  // Dynamic Uploads Route: Map /uploads/* to streaming API /api/uploads/*
  if (request.nextUrl.pathname.startsWith('/uploads/')) {
    return NextResponse.rewrite(new URL(`/api${request.nextUrl.pathname}`, request.url));
  }

  // Server-Side Route Guard: Block non-admin access to /admin at the HTTP boundary
  // Non-admins receive an immediate HTTP 403 response with ZERO admin client JS bundles transmitted.
  if (request.nextUrl.pathname.startsWith('/admin')) {
    const authHeader = request.headers.get('authorization');
    let token =
      (authHeader?.startsWith('Bearer ') ? authHeader.substring(7).trim() : null) ||
      request.cookies.get('sb-access-token')?.value ||
      request.cookies.get('med_auth_token')?.value ||
      request.cookies.get('med_token')?.value;

    if (!token) {
      for (const cookie of request.cookies.getAll()) {
        if (cookie.name.startsWith('sb-') && cookie.name.endsWith('-auth-token')) {
          try {
            const val = decodeURIComponent(cookie.value);
            if (val.startsWith('{')) {
              const parsed = JSON.parse(val);
              token = parsed.access_token || parsed[0];
            } else if (val.startsWith('[')) {
              const parsed = JSON.parse(val);
              token = parsed[0];
            } else if (val.split('.').length === 3) {
              token = val;
            }
            if (token) break;
          } catch {}
        }
      }
    }

    let isAdmin = false;

    if (token) {
      try {
        const parts = token.split('.');
        if (parts.length === 3) {
          let base64Payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
          while (base64Payload.length % 4) base64Payload += '=';
          const payload = JSON.parse(atob(base64Payload));
          const jwtSecret = process.env.JWT_SECRET?.trim();

          // 1. Check local HMAC signature if role is admin (fail closed if JWT_SECRET is unset)
          if (jwtSecret && payload.role === 'admin' && typeof payload.exp === 'number' && Date.now() / 1000 < payload.exp) {
            const isSigValid = await verifyHmacSha256(
              `${parts[0]}.${parts[1]}`,
              parts[2],
              jwtSecret
            );
            if (isSigValid) {
              isAdmin = true;
            }
          }

          // 2. Cryptographic Supabase verification for Supabase Auth tokens (never trust unverified JWT payload)
          if (!isAdmin && payload.iss?.includes('supabase.co') && typeof payload.exp === 'number' && Date.now() / 1000 < payload.exp) {
            const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
            const sbKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
            if (sbUrl && sbKey) {
              try {
                const sbRes = await fetch(`${sbUrl}/auth/v1/user`, {
                  headers: {
                    Authorization: `Bearer ${token}`,
                    apikey: sbKey,
                  },
                });
                if (sbRes.ok) {
                  const sbUser = await sbRes.json();
                  const role = sbUser.app_metadata?.role || sbUser.user_metadata?.role;
                  const configuredAdmins = [
                    ...(process.env.ADMIN_EMAILS || '').split(','),
                    process.env.INITIAL_ADMIN_EMAIL || '',
                  ]
                    .map((e) => e.trim().toLowerCase())
                    .filter(Boolean);
                  const isConfiguredEmail = Boolean(
                    sbUser.email && configuredAdmins.includes(String(sbUser.email).trim().toLowerCase())
                  );
                  if (role === 'admin' || isConfiguredEmail) {
                    isAdmin = true;
                  }
                }
              } catch {}
            }
          }
        }
      } catch {}
    }

    if (!isAdmin) {
      if (!token && request.nextUrl.pathname === '/admin') {
        // Allow the direct admin login form on /admin to be displayed
        const response = NextResponse.next();
        response.headers.set('x-nonce', nonce);
        response.headers.set('Content-Security-Policy', cspDirectives.join('; '));
        response.headers.set('X-Content-Type-Options', 'nosniff');
        response.headers.set('X-Frame-Options', 'DENY');
        response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
        return response;
      }
      if (!token) {
        return NextResponse.redirect(new URL('/login?redirect=/admin', request.url));
      }
      return new NextResponse(
        `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <title>403 Forbidden - منطقة إدارية محمية</title>
  <meta name="robots" content="noindex, nofollow, nocache">
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #fff; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; }
    .card { background: #1e293b; border: 1px solid rgba(239,68,68,0.3); border-radius: 1rem; padding: 2.5rem; max-width: 420px; text-align: center; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }
    .badge { background: rgba(239,68,68,0.2); color: #f87171; border-radius: 9999px; width: 4rem; height: 4rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; font-size: 1.5rem; font-weight: bold; border: 1px solid rgba(239,68,68,0.3); }
    h1 { font-size: 1.25rem; margin: 0 0 0.75rem; font-weight: bold; }
    p { font-size: 0.875rem; color: #94a3b8; line-height: 1.6; margin: 0 0 1.5rem; }
    a { display: inline-block; background: #2563eb; color: #fff; padding: 0.625rem 1.25rem; border-radius: 0.75rem; text-decoration: none; font-size: 0.875rem; font-weight: bold; }
    a:hover { background: #1d4ed8; }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">403</div>
    <h1>منطقة إدارية محمية (HTTP 403)</h1>
    <p>غير مصرح بالوصول إلى لوحة التحكم الإدارية. يتطلب الدخول جلسة مسؤول موثقة وموقعة خادمياً مع التحقق الثنائي (TOTP).</p>
    <a href="/login">تسجيل الدخول كمسؤول</a>
  </div>
</body>
</html>`,
        {
          status: 403,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow, nocache',
            'Content-Security-Policy': contentSecurityPolicyHeaderValue,
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
          },
        }
      );
    }
  }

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
      source: '/((?!_next/static|_next/image|favicon.ico|sw.js|manifest.json).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
};
