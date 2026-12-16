import type { Metadata } from 'next';
import { headers, cookies } from 'next/headers';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import { SubscriptionProvider } from '@/context/SubscriptionContext';
import { ContentProvider } from '@/context/ContentContext';
import { QuizProvider } from '@/context/QuizContext';
import { LanguageProvider, Language } from '@/context/LanguageContext';
import { ToastProvider } from '@/context/ToastContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import RouteProgressBar from '@/components/layout/RouteProgressBar';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import FloatingSupportButton from '@/components/layout/FloatingSupportButton';
import MedicalIntroSplash from '@/components/layout/MedicalIntroSplash';

const RAW_APP_URL = (process.env.NEXT_PUBLIC_APP_URL || '').trim();
const APP_URL = /^https?:\/\//i.test(RAW_APP_URL)
  ? RAW_APP_URL
  : 'https://medicology-eg.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: 'Medicology — Smart Medical Platform & Clinical Question Bank',
  description:
    'Medicology: The premier smart clinical question bank for medical students in Egypt. 16 comprehensive modules and 4,800+ clinical vignettes with in-depth explanations and continuous performance tracking.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Medicology',
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=10', sizes: 'any' },
      { url: '/medicology-icon-192.png?v=10', type: 'image/png', sizes: '192x192' },
      { url: '/medicology-icon-512.png?v=10', type: 'image/png', sizes: '512x512' },
      { url: '/icon.svg?v=10', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-touch-icon.png?v=10', sizes: '180x180', type: 'image/png' },
    ],
  },
  keywords: ['Medicology', 'Medical School', 'Egypt', 'USMLE', 'EMLE', 'Clinical Cases', 'MCQ', 'Question Bank', 'قصر العيني', 'عين شمس'],
  authors: [{ name: 'Medicology' }],
  openGraph: {
    title: 'Medicology | المنصة الطبية الذكية — Smart Medical Platform',
    description:
      '+4,800 clinical vignettes • 16 medical courses • Smart Weak-Areas training & EMLE/USMLE explanations | المنصة الطبية الذكية وبنك الأسئلة الإكلينيكي لطلاب الطب في مصر.',
    url: APP_URL,
    type: 'website',
    locale: 'ar_EG',
    alternateLocale: ['en_US'],
    siteName: 'Medicology',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medicology | المنصة الطبية الذكية — Smart Medical Platform',
    description:
      '+4,800 clinical vignettes • 16 medical courses • Smart Weak-Areas training & EMLE/USMLE explanations.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = headers().get('x-nonce') || undefined;
  const cookieStore = cookies();
  const cookieLang = cookieStore.get('med_lang')?.value || cookieStore.get('med-lang')?.value;
  const initialLang: Language = (cookieLang === 'ar' || cookieLang === 'en') ? cookieLang : 'en';
  const initialDir = initialLang === 'ar' ? 'rtl' : 'ltr';

  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Medicology - Smart Medical Platform',
    description: 'Medicology: Smart clinical question bank and interactive training for medical students in Egypt.',
    url: APP_URL,
    logo: `${APP_URL}/medicology-icon-512.png?v=10`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'EG',
    },
  };

  return (
    <html lang={initialLang} dir={initialDir} className="font-sans" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#0d9488" />
        <meta name="mobile-web-app-capable" content="yes" />
        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
        />
        {/* Prevent flash of light/dark theme or wrong direction & Register SW */}
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var storedTheme = localStorage.getItem('theme') || localStorage.getItem('med_theme');
                  if (storedTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                  var storedLang = localStorage.getItem('med_lang') || localStorage.getItem('med-lang') || localStorage.getItem('language');
                  if (storedLang === 'ar') {
                    document.documentElement.setAttribute('lang', 'ar');
                    document.documentElement.setAttribute('dir', 'rtl');
                    document.title = 'Medicology — المنصة الطبية الذكية وبنك الأسئلة الإكلينيكي';
                  } else if (storedLang === 'en') {
                    document.documentElement.setAttribute('lang', 'en');
                    document.documentElement.setAttribute('dir', 'ltr');
                    document.title = 'Medicology — Smart Medical Platform & Clinical Question Bank';
                  }
                  // Purge old cache storage from browser immediately (preserve v10)
                  if ('caches' in window) {
                    caches.keys().then(function(names) {
                      names.forEach(function(n) {
                        if (n !== 'med-qbank-v10-clean') {
                          caches.delete(n);
                        }
                      });
                    }).catch(function() {});
                  }
                  if (
                    'serviceWorker' in navigator &&
                    (window.location.protocol === 'https:' ||
                      window.location.hostname === 'localhost' ||
                      window.location.hostname === '127.0.0.1')
                  ) {
                    var registerSW = function() {
                      navigator.serviceWorker
                        .register('/sw.js', { scope: '/', updateViaCache: 'none' })
                        .then(function(reg) {
                          if (reg) {
                            reg.update();
                          }
                        })
                        .catch(function() {});
                    };
                    if (document.readyState === 'complete') {
                      registerSW();
                    } else {
                      window.addEventListener('load', registerSW);
                    }
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className="font-cairo bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased"
      >
        <LanguageProvider initialLang={initialLang}>
          <ThemeProvider>
            <ToastProvider>
              <AuthProvider>
                <SubscriptionProvider>
                  <ContentProvider>
                    <QuizProvider>
                      <MedicalIntroSplash />
                      <div className="flex flex-col min-h-screen bg-slate-50/70 dark:bg-slate-950">
                        <RouteProgressBar />
                        <Navbar />
                        <main className="flex-1 pb-24 md:pb-0">{children}</main>
                        <Footer />
                        <MobileBottomNav />
                        <FloatingSupportButton />
                      </div>
                    </QuizProvider>
                  </ContentProvider>
                </SubscriptionProvider>
              </AuthProvider>
            </ToastProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
