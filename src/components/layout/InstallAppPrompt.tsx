'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Smartphone,
  Download,
  Share2,
  PlusSquare,
  CheckCircle2,
  X,
  Zap,
  Maximize2,
  Database,
  WifiOff,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const PWA_INSTALLED_KEY = 'medicology_pwa_installed';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface RelatedApplication {
  platform: string;
  url?: string;
  id?: string;
  version?: string;
}

type NavigatorWithPWA = Navigator & {
  standalone?: boolean;
  getInstalledRelatedApps?: () => Promise<RelatedApplication[]>;
};

export default function InstallAppPrompt({
  variant = 'navbar',
  className = '',
}: {
  variant?: 'navbar' | 'drawer' | 'card' | 'banner' | 'menu-item';
  className?: string;
}) {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let cancelled = false;
    const nav = window.navigator as NavigatorWithPWA;

    const markAsInstalled = () => {
      if (!cancelled) {
        setIsInstalled(true);
      }
      try {
        localStorage.setItem(PWA_INSTALLED_KEY, 'true');
      } catch {}
    };

    // 1. Detect standalone display mode (PWA / WebAPK / iOS Home Screen), ?source=pwa, or stored install flag
    const checkInstalledStatus = () => {
      const isStandalonePWA =
        window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: minimal-ui)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        nav.standalone === true ||
        document.referrer.includes('android-app://');

      let launchedFromPwa = false;
      try {
        launchedFromPwa = new URLSearchParams(window.location.search).get('source') === 'pwa';
      } catch {}

      let storedInstalled = false;
      try {
        storedInstalled = localStorage.getItem(PWA_INSTALLED_KEY) === 'true';
      } catch {}

      if (isStandalonePWA || launchedFromPwa) {
        markAsInstalled();
        return true;
      }

      if (storedInstalled) {
        if (!cancelled) {
          setIsInstalled(true);
        }
        return true;
      }

      return false;
    };

    const alreadyDetected = checkInstalledStatus();

    // 2. Detect pre-installed PWA on Android via navigator.getInstalledRelatedApps()
    if (!alreadyDetected && typeof nav.getInstalledRelatedApps === 'function') {
      nav
        .getInstalledRelatedApps()
        .then((relatedApps) => {
          if (!cancelled && Array.isArray(relatedApps) && relatedApps.length > 0) {
            markAsInstalled();
          }
        })
        .catch(() => {});
    }

    // Listen for dynamic transition into standalone mode
    const standaloneMediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleDisplayModeChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        markAsInstalled();
      }
    };
    if (typeof standaloneMediaQuery.addEventListener === 'function') {
      standaloneMediaQuery.addEventListener('change', handleDisplayModeChange);
    }

    // Detect OS
    const ua = navigator.userAgent.toLowerCase();
    const isAppleDevice = /ipad|iphone|ipod/.test(ua) && !(window as unknown as { MSStream?: unknown }).MSStream;
    const isAndroidDevice = /android/.test(ua);

    setIsIOS(isAppleDevice);
    setIsAndroid(isAndroidDevice);
    setMounted(true);

    // Listen for beforeinstallprompt event (Android Chrome / Edge / Desktop)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    // Listen for appinstalled event & persist flag to localStorage
    const handleAppInstalled = () => {
      markAsInstalled();
      setDeferredPrompt(null);
      setIsModalOpen(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      cancelled = true;
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      if (typeof standaloneMediaQuery.removeEventListener === 'function') {
        standaloneMediaQuery.removeEventListener('change', handleDisplayModeChange);
      }
    };
  }, []);

  // Avoid SSR flash & hide all install prompts when already installed or running as standalone PWA
  if (!mounted || isInstalled) {
    return null;
  }

  const handleTriggerInstall = async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          try {
            localStorage.setItem(PWA_INSTALLED_KEY, 'true');
          } catch {}
          setIsInstalled(true);
          setDeferredPrompt(null);
          setIsModalOpen(false);
        }
      } catch (err) {
        setIsModalOpen(true);
      }
    } else {
      setIsModalOpen(true);
    }
  };

  return (
    <>
      {/* ── 1. Navbar Button Variant ── */}
      {variant === 'navbar' && (
        <button
          type="button"
          onClick={handleTriggerInstall}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-sm shadow-teal-600/20 active:scale-95 transition-all ${className}`}
          title={isAr ? 'تثبيت التطبيق على هاتفك (Android & iOS)' : 'Install App on your device'}
        >
          <Smartphone className="w-3.5 h-3.5 animate-pulse" />
          <span className="hidden sm:inline">{isAr ? 'تثبيت التطبيق' : 'Install App'}</span>
          <span className="sm:hidden">{isAr ? 'تثبيت' : 'Install'}</span>
        </button>
      )}

      {/* ── 1b. Menu Item Variant (For Dropdowns) ── */}
      {variant === 'menu-item' && (
        <button
          type="button"
          onClick={handleTriggerInstall}
          className={`flex items-center gap-2.5 w-full px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-right cursor-pointer ${className}`}
        >
          <Smartphone className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
          <span className="flex-1 truncate">{isAr ? 'تثبيت التطبيق على جهازك' : 'Install Medicology App'}</span>
        </button>
      )}

      {/* ── 2. Drawer / Mobile Menu Variant ── */}
      {variant === 'drawer' && (
        <button
          type="button"
          onClick={handleTriggerInstall}
          className={`flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-900/40 transition-colors shadow-2xs ${className}`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center">
              <Smartphone className="w-4 h-4" />
            </div>
            <div className="text-right">
              <div className="font-extrabold">{isAr ? 'تثبيت التطبيق على هاتفك' : 'Install Mobile App'}</div>
              <div className="text-[10px] text-teal-600 dark:text-teal-400 font-normal">
                {isAr ? 'تطبيق كامل بدون متصفح لـ Android و iOS' : 'Standalone app for Android & iOS'}
              </div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-teal-600 text-white text-[10px] font-bold">
            {isAr ? 'تثبيت' : 'Get'}
          </span>
        </button>
      )}

      {/* ── 3. Embedded Card Variant (For Mobile Only) ── */}
      {variant === 'card' && (
        <div
          className={`p-6 rounded-3xl bg-gradient-to-br from-teal-50 via-white to-emerald-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/20 border-2 border-teal-500/40 shadow-lg relative overflow-hidden md:hidden ${className}`}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-600 to-emerald-500 text-white flex items-center justify-center shadow-md shadow-teal-600/30 flex-shrink-0">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                    Android & iOS PWA
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">
                    <Sparkles className="w-3 h-3" /> {isAr ? 'مجاني بالكامل' : '100% Free'}
                  </span>
                </div>
                <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
                  {isAr ? 'حمّل التطبيق على هاتفك واستمتع بتجربة دراسة متكاملة' : 'Install App on Your Phone for Seamless Study'}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
                  {isAr
                    ? 'ثبّت التطبيق بضغطة واحدة ليظهر على شاشة هاتفك الرئيسية، بملء الشاشة وبدون شريط المتصفح، مع سرعة تصفح فائقة وحفظ جلسات الاختبار والبطاقات الذكية.'
                    : 'Install directly to your home screen for full-screen focus, instant launch, and offline study session retention.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleTriggerInstall}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-teal-600/25 active:scale-95 transition-all flex items-center justify-center gap-2 flex-shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>{isAr ? 'تثبيت التطبيق الآن' : 'Install App Now'}</span>
            </button>
          </div>

          {/* Quick Features Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-teal-100 dark:border-slate-800 text-xs">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <Maximize2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
              <span>{isAr ? 'ملء الشاشة 100%' : '100% Fullscreen'}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <Zap className="w-4 h-4 text-teal-600 flex-shrink-0" />
              <span>{isAr ? 'سرعة استجابة فائقة' : 'Ultra Fast'}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <Database className="w-4 h-4 text-teal-600 flex-shrink-0" />
              <span>{isAr ? 'حفظ جلسات الاختبار' : 'Session Storage'}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <WifiOff className="w-4 h-4 text-teal-600 flex-shrink-0" />
              <span>{isAr ? 'دعم العمل بدون إنترنت' : 'Offline Fallback'}</span>
            </div>
          </div>
        </div>
      )}

      {/* ── 4. Elegant Instructional Modal (Android & iOS) rendered into document.body ── */}
      {isModalOpen && mounted && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
              onClick={() => setIsModalOpen(false)}
            >
              <div
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-sm w-full max-h-[85dvh] overflow-y-auto p-5 relative animate-spring-reveal"
                onClick={(e) => e.stopPropagation()}
                dir={isAr ? 'rtl' : 'ltr'}
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-4 left-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                >
                  <X className="w-5 h-5" />
                </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-md shadow-teal-600/30">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase text-teal-600 dark:text-teal-400">
                  {isIOS ? 'iPhone & iPad (iOS Safari)' : isAndroid ? 'Android (Chrome & Edge)' : 'Web App'}
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {isAr ? 'تثبيت تطبيق Medicology' : 'Install Medicology App'}
                </h3>
              </div>
            </div>

            {/* Direct 1-Click Install Button if Native Prompt Event Available */}
            {deferredPrompt && (
              <div className="mb-5 p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-center">
                <p className="text-xs font-semibold text-teal-900 dark:text-teal-200 mb-3">
                  {isAr
                    ? 'متصفحك يدعم التثبيت الفوري بضغطة زر واحدة:'
                    : 'Your browser supports instant 1-click installation:'}
                </p>
                <button
                  type="button"
                  onClick={handleTriggerInstall}
                  className="w-full py-3 px-4 rounded-xl font-extrabold text-sm bg-teal-600 hover:bg-teal-700 text-white shadow-md shadow-teal-600/25 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>{isAr ? '⚡ تثبيت التطبيق الآن بضغطة واحدة' : '⚡ Install App Instantly'}</span>
                </button>
              </div>
            )}

            {/* iOS Safari Step-by-Step Visual Guide */}
            {isIOS && (
              <div className="space-y-3 mb-6 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                  <span>🍎</span>
                  <span>{isAr ? 'خطوات التثبيت على أجهزة iPhone و iPad:' : 'Installation on iPhone / iPad:'}</span>
                </div>

                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center text-xs font-black flex-shrink-0">
                    1
                  </span>
                  <div className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                    {isAr ? (
                      <>
                        اضغط على أيقونة المشاركة (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-bold text-teal-600 mx-0.5">
                          <Share2 className="w-3.5 h-3.5 inline" /> مشاركة Share
                        </span>
                        ) في شريط متصفح Safari السفلي.
                      </>
                    ) : (
                      <>
                        Tap the Share button (
                        <Share2 className="w-3.5 h-3.5 inline text-teal-600" /> Share) in Safari bottom bar.
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center text-xs font-black flex-shrink-0">
                    2
                  </span>
                  <div className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                    {isAr ? (
                      <>
                        مرر القائمة لأسفل واختر (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-bold text-teal-600 mx-0.5">
                          <PlusSquare className="w-3.5 h-3.5 inline" /> إضافة إلى الشاشة الرئيسية
                        </span>
                        ) (Add to Home Screen).
                      </>
                    ) : (
                      <>
                        Scroll down and select (
                        <PlusSquare className="w-3.5 h-3.5 inline text-teal-600" /> Add to Home Screen).
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center text-xs font-black flex-shrink-0">
                    3
                  </span>
                  <div className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                    {isAr ? (
                      <>
                        اضغط على كلمة <strong>"إضافة (Add)"</strong> في الزاوية العلوية ليظهر التطبيق فوراً على شاشتك
                        الرئيسية بملء الشاشة!
                      </>
                    ) : (
                      <>Tap "Add" in the top corner to place the app on your home screen in fullscreen mode!</>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Android / Chrome Manual Guide if prompt was dismissed or not supported */}
            {!isIOS && !deferredPrompt && (
              <div className="space-y-3 mb-6 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                  <span>🤖</span>
                  <span>{isAr ? 'خطوات التثبيت من المتصفح:' : 'Browser Installation Steps:'}</span>
                </div>

                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center text-xs font-black flex-shrink-0">
                    1
                  </span>
                  <div className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                    {isAr
                      ? 'اضغط على زر القائمة (⋮) أو خيارات الصفحة في شريط المتصفح العلوي.'
                      : 'Tap browser options menu (⋮) in the top bar.'}
                  </div>
                </div>

                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center text-xs font-black flex-shrink-0">
                    2
                  </span>
                  <div className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                    {isAr
                      ? 'اختر "تثبيت التطبيق" (Install App) أو "إضافة إلى الشاشة الرئيسية" (Add to Home screen).'
                      : 'Select "Install App" or "Add to Home Screen".'}
                  </div>
                </div>
              </div>
            )}

            {/* Why Install? Benefits Card */}
            <div className="p-3.5 rounded-2xl bg-teal-50/50 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/70">
              <div className="text-[11px] font-bold text-teal-800 dark:text-teal-300 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                <span>{isAr ? 'مميزات تطبيق الهاتف:' : 'App Features:'}</span>
              </div>
              <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                  <span>{isAr ? 'شاشة كاملة بدون شريط المتصفح للتركيز التام' : '100% Fullscreen without URL bar'}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                  <span>{isAr ? 'استرجاع فوري لآخر جلسة اختبار غير مكتملة' : 'Instant resume for active quizzes'}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                  <span>{isAr ? 'حفظ تلقائي للبطاقات الذكية وسجل الأخطاء' : 'Local caching of flashcards & mistakes'}</span>
                </li>
              </ul>
            </div>

            {/* Bottom Actions */}
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-full py-2.5 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
              >
                {isAr ? 'حسناً، فهمت ذلك 👍' : 'Got it 👍'}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )
    : null}
    </>
  );
}
