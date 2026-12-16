/** @type {import('next').NextConfig} */
const crypto = require('crypto');

if (process.env.NODE_ENV === 'production') {
  const disallowedHashes = new Set([
    '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9',
    '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918',
    '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
    '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
    'bb6187e4c07d91f9b8c5d8b97d1ed7bc78a5bcea668fabf9e3f634dc12246c58',
    '3a679b8131d9c832276f0704bf6fb600cd52cf0a90e65e31c1e732d5316d0bb4',
  ]);
  const adminPass = process.env.INITIAL_ADMIN_PASSWORD;
  if (adminPass) {
    const h = crypto.createHash('sha256').update(adminPass).digest('hex');
    if (disallowedHashes.has(h)) {
      throw new Error(`[FATAL SECURITY ERROR] Build/Boot refused with default/known INITIAL_ADMIN_PASSWORD.`);
    }
  }
}

const nextConfig = {
  reactStrictMode: true,
  optimizeFonts: false,
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400,
    domains: ['localhost', 'i.ytimg.com'],
  },
  async rewrites() {
    return [
      {
        source: '/uploads/:path*',
        destination: '/api/uploads/:path*',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
          {
            key: 'Service-Worker-Allowed',
            value: '/',
          },
        ],
      },
      {
        source: '/manifest.json',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/manifest+json; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

