import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Cairo, Tajawal } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import { SubscriptionProvider } from '@/context/SubscriptionContext';
import { ContentProvider } from '@/context/ContentContext';
import { QuizProvider } from '@/context/QuizContext';
import { LanguageProvider } from '@/context/LanguageContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import RouteProgressBar from '@/components/layout/RouteProgressBar';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import FloatingSupportButton from '@/components/layout/FloatingSupportButton';
import MedicalIntroSplash from '@/components/layout/MedicalIntroSplash';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-cairo',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-tajawal',
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://med-question-bank.vercel.app'),
  title: 'Medicology — المنصة الطبية الذكية وبنك الأسئلة الإكلينيكي',
  description:
    'Medicology المنصة الطبية الذكية لطلاب كليات الطب البشري في مصر. 16 مادة شاملة وأكثر من 4,800 حالة إكلينيكية مع شرح تفصيلي وتتبع مستمر للأداء.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Medicology',
  },
  icons: {
    icon: '/icons/icon-192.svg',
    apple: '/icons/icon-192.svg',
  },
  keywords: ['Medicology', 'ميديكولوجي', 'طب', 'أسئلة طبية', 'بنك أسئلة الطب', 'امتحانات طب مصر', 'MCQ', 'USMLE', 'EMLE', 'أسئلة تدريبية طبية'],
  authors: [{ name: 'Medicology' }],
  openGraph: {
    title: 'Medicology | المنصة الطبية الذكية',
    description: '+4,800 حالة إكلينيكية • 16 مادة طبية • شروحات تفاعلية وتدريب لامتحانات USMLE & EMLE في مصر.',
    url: 'https://med-question-bank.vercel.app',
    type: 'website',
    locale: 'ar_EG',
    siteName: 'Medicology',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medicology | المنصة الطبية الذكية',
    description: '+4,800 حالة إكلينيكية • 16 مادة طبية • شروحات تفاعلية وتدريب لامتحانات USMLE & EMLE في مصر.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = headers().get('x-nonce') || undefined;

  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Medicology - المنصة الطبية الذكية',
    description: 'Medicology: بنك أسئلة وحالات إكلينيكية تدريبية لطلاب كليات الطب في مصر.',
    url: 'https://med-question-bank.vercel.app',
    logo: 'https://med-question-bank.vercel.app/icons/icon-512.svg',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'EG',
    },
  };

  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${tajawal.variable} font-sans`} suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0d9488" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Medicology" />
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="apple-touch-icon" href="/icons/icon-192.svg" />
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
                  var storedLang = localStorage.getItem('med-lang');
                  if (storedLang === 'en') {
                    document.documentElement.setAttribute('lang', 'en');
                    document.documentElement.setAttribute('dir', 'ltr');
                    document.title = 'Medicology — Smart Medical Platform & Clinical QBank';
                  }
                  // Purge old cache storage from browser immediately
                  if ('caches' in window) {
                    caches.keys().then(function(names) {
                      names.forEach(function(n) {
                        if (!n.includes('v5')) {
                          caches.delete(n);
                        }
                      });
                    }).catch(function() {});
                  }
                  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost')) {
                    window.addEventListener('load', function() {
                      navigator.serviceWorker.register('/sw.js').then(function(reg) {
                        if (reg) {
                          reg.update();
                        }
                      }).catch(function() {});
                    });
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
        <LanguageProvider>
          <ThemeProvider>
            <AuthProvider>
              <SubscriptionProvider>
                <ContentProvider>
                  <QuizProvider>
                    <MedicalIntroSplash />
                    <div className="flex flex-col min-h-screen bg-medical-matrix">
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
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
