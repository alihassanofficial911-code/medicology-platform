// Medicology - Progressive Web App Service Worker (Standalone WebAPK)
const CACHE_NAME = 'med-qbank-v10-clean';

// Only cache essential static assets (NO HTML pages!)
const STATIC_ASSETS = [
  '/manifest.json',
  '/favicon.ico',
  '/apple-touch-icon.png',
  '/medicology-icon-192.png',
  '/medicology-icon-512.png',
  '/medicology-icon-192-maskable.png',
  '/medicology-icon-512-maskable.png',
  '/medicology-icon-192.png?v=10',
  '/medicology-icon-512.png?v=10',
  '/medicology-icon-192-maskable.png?v=10',
  '/medicology-icon-512-maskable.png?v=10',
  '/icon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        STATIC_ASSETS.map((asset) => cache.add(asset).catch(() => null))
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => {
        return Promise.all(
          keys.map((key) => {
            if (key !== CACHE_NAME) {
              return caches.delete(key);
            }
            return Promise.resolve();
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // 1. Bypass all external origins, Google Fonts, CDNs, APIs, HMR, and authentication completely
  if (
    url.origin !== self.location.origin ||
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/admin') ||
    url.pathname.startsWith('/auth') ||
    url.pathname.startsWith('/_next/webpack-hmr')
  ) {
    return;
  }

  // 2. HTML Navigation / Document requests: Network-first with clean offline fallback (HTTP 200 for WebAPK criteria)
  const isNavigation =
    event.request.mode === 'navigate' ||
    event.request.destination === 'document' ||
    event.request.headers.get('accept')?.includes('text/html');

  if (isNavigation) {
    event.respondWith(
      fetch(event.request).catch(() => {
        return new Response(
          '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Medicology — أنت غير متصل بالإنترنت</title></head><body style="font-family:sans-serif;text-align:center;padding:50px;background:#ffffff;color:#0f172a;"><h2>أنت غير متصل بالإنترنت</h2><p>يرجى التحقق من اتصالك بالإنترنت وإعادة المحاولة.</p><button onclick="location.reload()" style="padding:12px 24px;font-size:16px;background:#0d9488;color:#fff;border:none;border-radius:10px;cursor:pointer;font-weight:bold;">إعادة المحاولة</button></body></html>',
          {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          }
        );
      })
    );
    return;
  }

  // 3. Same-origin static assets (manifest, icons, bundles) - Network-first with cache fallback
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return response;
      })
      .catch(() => {
        return caches.match(event.request).then((cached) => {
          if (cached) return cached;
          return new Response('', { status: 408, statusText: 'Request Timeout' });
        });
      })
  );
});
