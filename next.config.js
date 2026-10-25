/** @type {import('next').NextConfig} */
if (process.env.NODE_ENV === 'production') {
  const disallowed = [
    'admin123',
    'admin',
    'password',
    '123456',
    'MedAdmin@2026Secure',
    'MedAdmin2026',
    'admin@123',
    '12345678',
  ];
  const adminPass = process.env.INITIAL_ADMIN_PASSWORD;
  if (adminPass && disallowed.includes(adminPass)) {
    throw new Error(`[FATAL SECURITY ERROR] Build/Boot refused with default/known INITIAL_ADMIN_PASSWORD: ${adminPass}`);
  }
}

const nextConfig = {
  reactStrictMode: true,
  optimizeFonts: false,
  images: {
    domains: ['localhost', 'i.ytimg.com'],
  },
  async headers() {
    return [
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

