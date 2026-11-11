// Med Question Bank - Progressive Web App Service Worker
const CACHE_NAME = 'med-qbank-v9-clean';

// Only cache essential static assets (NO HTML pages!)
const STATIC_ASSETS = [
  '/manifest.json',
  '/favicon.ico',
  '/apple-touch-icon.png',
  '/medicology-icon-192.png',
  '/medicology-icon-512.png',
  '/icon.svg',
  '/icons/medicology-app-192.png',
  '/icons/medicology-app-512.png',
  '/icons/medicology-app.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // 1. Bypass all external origins, Google Fonts, CDNs, APIs, and authentication completely
  // Never intercept cross-origin font/css requests to avoid CSP & TypeError: Failed to convert value to Response
  if (
    url.origin !== self.location.origin ||
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/admin') ||
    url.pathname.startsWith('/auth')
  ) {
    return;
  }

  // 2. CRITICAL: HTML Navigation / Document requests MUST ALWAYS be Network-Only
  // Never serve stale HTML from cache, ensuring user always gets fresh production pages!
  const isNavigation =
    event.request.mode === 'navigate' ||
    event.request.destination === 'document' ||
    event.request.headers.get('accept')?.includes('text/html');

  if (isNavigation) {
    event.respondWith(
      fetch(event.request).catch(() => {
        return new Response(
          '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"/><title>أنت غير متصل بالإنترنت</title></head><body style="font-family:sans-serif;text-align:center;padding:50px;"><h2>أنت غير متصل بالإنترنت</h2><p>يرجى التحقق من اتصالك بالإنترنت وإعادة المحاولة.</p><button onclick="location.reload()" style="padding:10px 20px;font-size:16px;background:#0d9488;color:#fff;border:none;border-radius:8px;cursor:pointer;">إعادة المحاولة</button></body></html>',
          {
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          }
        );
      })
    );
    return;
  }

  // 3. Same-origin static assets only (icons, manifest) - Network-first with cache fallback
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => {
          if (cached) return cached;
          return new Response('', { status: 408, statusText: 'Request Timeout' });
        });
    })
  );
});
