'use client';

import { useState, useEffect, Suspense, FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, LogIn, UserCircle, Chrome, Smartphone, ShieldCheck, Clock, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { DeviceSession } from '@/lib/types';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/';
  const urlError = searchParams.get('error');

  const { isLoggedIn, user, login, loginWithSession, loginAsGuest, rateLimitState } = useAuth();
  const { language } = useLanguage();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [requiresTotp, setRequiresTotp] = useState(false);
  const [error, setError] = useState(urlError ? decodeURIComponent(urlError) : '');
  const [loading, setLoading] = useState(false);

  // Single Device Replacement Modal State (Phase C2)
  const [showReplacementModal, setShowReplacementModal] = useState(false);
  const [currentActiveDevice, setCurrentActiveDevice] = useState<DeviceSession | null>(null);
  
  // Interactive Google Sign-In Dialog State
  const [showGoogleDialog, setShowGoogleDialog] = useState(false);
  const [googleName, setGoogleName] = useState('');
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleError, setGoogleError] = useState('');

  const isJustRegistered = searchParams.get('registered') === 'true';

  useEffect(() => {
    if (searchParams.get('google_dialog') === 'true') {
      setShowGoogleDialog(true);
    }
  }, [searchParams]);

  useEffect(() => {
    if (isLoggedIn) {
      if (user?.role === 'admin' && (!redirectPath || redirectPath === '/')) {
        router.push('/admin');
      } else {
        router.push(redirectPath || '/');
      }
    }
  }, [isLoggedIn, user?.role, router, redirectPath]);

  const handleSubmit = async (e?: FormEvent, overrideDevice = false) => {
    if (e) e.preventDefault();
    setError('');

    if (rateLimitState.isBlocked) {
      setError(
        language === 'ar'
          ? `تم حظر محاولات الدخول مؤقتاً لكثرة المحاولات الخاطئة. يرجى الانتظار ${Math.ceil(
              rateLimitState.remainingSeconds / 60
            )} دقيقة.`
          : `Too many failed login attempts. Please wait ${Math.ceil(
              rateLimitState.remainingSeconds / 60
            )} minutes.`
      );
      return;
    }

    if (!email.trim()) {
      setError(language === 'ar' ? 'يرجى إدخال البريد الإلكتروني' : 'Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(language === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      setError(
        language === 'ar'
          ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'
          : 'Password must be at least 6 characters'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await login(email, password, overrideDevice, totpCode);
      if (res.success) {
        setShowReplacementModal(false);
        if (res.role === 'admin' && (!redirectPath || redirectPath === '/')) {
          router.push('/admin');
        } else {
          router.push(redirectPath || '/');
        }
      } else if (res.requiresTotp) {
        setRequiresTotp(true);
        setError(res.error || res.message || 'يرجى إدخال رمز التحقق الثنائي (TOTP)');
      } else if (res.requiresReplacement) {
        // Active session on another device detected (Phase C2)
        setCurrentActiveDevice(res.currentActiveDevice || null);
        setShowReplacementModal(true);
      } else if (res.switchLimitExceeded) {
        // Exceeded 3 switches / 30 days (Phase C3)
        setShowReplacementModal(false);
        setError(
          language === 'ar'
            ? 'تجاوزت الحد المسموح لتبديل الأجهزة هذا الشهر (3 مرات خلال 30 يوماً). يرجى التواصل مع الدعم الفني لإعادة التعيين.'
            : 'You have reached the maximum allowed device switches for this month. Contact support to reset.'
        );
      } else if (res.error?.startsWith('rate_limited:')) {
        const sec = parseInt(res.error.split(':')[1]) || 900;
        setError(
          language === 'ar'
            ? `تم حظر محاولات الدخول مؤقتاً لكثرة المحاولات الخاطئة. يرجى الانتظار ${Math.ceil(sec / 60)} دقيقة.`
            : `Too many failed attempts. Account locked for ${Math.ceil(sec / 60)} minutes.`
        );
      } else {
        const errorMsg =
          language === 'ar'
            ? (res.error || 'البريد الإلكتروني أو كلمة المرور غير صحيحة. يجب إنشاء حساب أولاً.')
            : (res.errorEn || res.error || 'Invalid email or password. Please register an account first.');
        setError(errorMsg);
      }
    } catch {
      setError(
        language === 'ar' ? 'حدث خطأ غير متوقع' : 'An unexpected error occurred. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    loginAsGuest();
    router.push('/');
  };

  const handleGoogleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setGoogleError('');

    const cleanEmail = googleEmail.trim();
    if (!cleanEmail) {
      setGoogleError(
        language === 'ar'
          ? 'يرجى إدخال عنوان بريدك على Google (Gmail)'
          : 'Please enter your Google email address'
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setGoogleError(
        language === 'ar'
          ? 'يرجى إدخال عنوان بريد إلكتروني صحيح'
          : 'Please enter a valid email address'
      );
      return;
    }

    setGoogleLoading(true);
    try {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: googleName.trim(),
          email: cleanEmail,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setGoogleError(
          language === 'ar'
            ? (data.error || 'فشل تسجيل الدخول بحساب Google')
            : (data.errorEn || data.error || 'Failed to sign in with Google')
        );
        setGoogleLoading(false);
        return;
      }

      // Establish real session immediately
      loginWithSession(data.token, data.user);
      setShowGoogleDialog(false);

      // Navigate to onboarding if new student, or subjects/target
      const dest =
        data.redirectTo ||
        (data.user?.onboardingCompleted
          ? redirectPath || '/subjects'
          : '/onboarding');
      router.push(dest);
    } catch {
      setGoogleError(
        language === 'ar'
          ? 'حدث خطأ في الاتصال بالخادم. يرجى المحاولة ثانية.'
          : 'Connection error. Please try again.'
      );
      setGoogleLoading(false);
    }
  };

  if (isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary-200/30 dark:bg-primary-800/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-200/20 dark:bg-teal-800/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-100/20 dark:bg-primary-900/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md animate-fade-in-up">
        {/* Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-900/30 mb-4">
              <span className="text-3xl">🩺</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {language === 'ar'
                ? 'سجّل دخولك للوصول إلى منصة Medicology وحسابك الدراسي'
                : 'Sign in to access your Medicology dashboard and active passes'}
            </p>
          </div>

          {/* Rate Limit Alert */}
          {rateLimitState.isBlocked && (
            <div className="mb-6 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-sm flex items-center gap-3">
              <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 animate-pulse" />
              <div>
                <p className="font-bold">
                  {language === 'ar' ? 'تم قفل المحاولات مؤقتاً' : 'Temporarily Locked'}
                </p>
                <p className="text-xs mt-0.5">
                  {language === 'ar'
                    ? `يرجى الانتظار ${rateLimitState.remainingSeconds} ثانية قبل إعادة المحاولة.`
                    : `Please wait ${rateLimitState.remainingSeconds}s before trying again.`}
                </p>
              </div>
            </div>
          )}

          {/* Success Banner if Just Registered */}
          {isJustRegistered && !error && (
            <div className="mb-6 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs sm:text-sm text-center font-medium">
              {language === 'ar'
                ? '✅ تم إنشاء حسابك بنجاح! يمكنك الآن تسجيل الدخول.'
                : '✅ Account created successfully! You can now log in.'}
            </div>
          )}

          {/* Error Message */}
          {error && !rateLimitState.isBlocked && (
            <div className="mb-6 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
              </label>
              <div className="relative">
                <div
                  className={`absolute inset-y-0 ${
                    language === 'ar' ? 'right-0 pr-3' : 'left-0 pl-3'
                  } flex items-center pointer-events-none`}
                >
                  <Mail className="w-5 h-5 text-slate-400" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="name@example.com"
                  disabled={rateLimitState.isBlocked}
                  className={`w-full ${
                    language === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'
                  } py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-sm disabled:opacity-50`}
                  dir="ltr"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  {language === 'ar' ? 'كلمة المرور' : 'Password'}
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-primary-600 hover:text-primary-700 hover:underline"
                >
                  {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
                </Link>
              </div>
              <div className="relative">
                <div
                  className={`absolute inset-y-0 ${
                    language === 'ar' ? 'right-0 pr-3' : 'left-0 pl-3'
                  } flex items-center pointer-events-none`}
                >
                  <Lock className="w-5 h-5 text-slate-400" />
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="••••••••"
                  disabled={rateLimitState.isBlocked}
                  className={`w-full ${
                    language === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'
                  } py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-sm disabled:opacity-50`}
                  dir="ltr"
                  autoComplete="current-password"
                />
              </div>
            </div>

            {/* TOTP 2FA Verification Field (Rendered when required for Admin) */}
            {requiresTotp && (
              <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 animate-fadeIn">
                <label
                  htmlFor="totpCode"
                  className="block text-sm font-bold text-amber-900 dark:text-amber-200 mb-1.5"
                >
                  {language === 'ar' ? 'رمز التحقق الثنائي (TOTP)' : 'Two-Factor Auth Code'}
                </label>
                <p className="text-xs text-amber-700 dark:text-amber-300 mb-2">
                  {language === 'ar'
                    ? 'أدخل الرمز المكون من 6 أرقام من تطبيق Authenticator (مثل Google Authenticator)'
                    : 'Enter the 6-digit code from your authenticator app'}
                </p>
                <div className="relative">
                  <div
                    className={`absolute inset-y-0 ${
                      language === 'ar' ? 'right-0 pr-3' : 'left-0 pl-3'
                    } flex items-center pointer-events-none`}
                  >
                    <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <input
                    id="totpCode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={totpCode}
                    onChange={(e) => {
                      setTotpCode(e.target.value.replace(/\D/g, ''));
                      setError('');
                    }}
                    placeholder="123456"
                    className={`w-full ${
                      language === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'
                    } py-3 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-center text-lg font-mono font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-amber-500`}
                    dir="ltr"
                    autoFocus
                  />
                </div>
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading || rateLimitState.isBlocked}
              className="btn-primary w-full py-3 text-base font-semibold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  {language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            <span className="text-xs text-slate-400 dark:text-slate-500">
              {language === 'ar' ? 'أو' : 'OR'}
            </span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
          </div>

          {/* Alternative login buttons */}
          <div className="space-y-3">
            {/* Google Login (Interactive Dialog) */}
            <button
              type="button"
              onClick={() => setShowGoogleDialog(true)}
              className="w-full py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700/60 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold flex items-center justify-center gap-2.5 transition-all shadow-sm active:scale-[0.99] cursor-pointer"
            >
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>{language === 'ar' ? 'المتابعة بحساب Google' : 'Continue with Google'}</span>
            </button>

            {/* Guest Login */}
            <button
              onClick={handleGuestLogin}
              className="btn-secondary w-full py-2.5 text-xs font-semibold flex items-center justify-center gap-2"
            >
              <UserCircle className="w-4 h-4" />
              {language === 'ar' ? 'الدخول كزائر (تجربة مجانية)' : 'Continue as Guest (Free Trial)'}
            </button>
          </div>

          {/* Link to Register */}
          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'ليس لديك حساب بعد؟' : "Don't have an account yet?"}{' '}
              <Link href="/register" className="text-primary-600 font-bold hover:underline">
                {language === 'ar' ? 'إنشاء حساب جديد' : 'Sign Up'}
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom text */}
        <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-6">
          {language === 'ar'
            ? 'بتسجيل الدخول، أنت توافق على شروط الاستخدام وسياسة الخصوصية'
            : 'By signing in, you agree to the Terms of Service and Privacy Policy'}
        </p>
      </div>

      {/* Single Device Replacement Confirmation Modal (Phase C2) */}
      {showReplacementModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="text-center mb-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 flex items-center justify-center mx-auto mb-3">
                <Smartphone className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'ar' ? 'جلسة نشطة على جهاز آخر' : 'Active Session on Another Device'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {language === 'ar'
                  ? `لديك جلسة نشطة حالياً على ${
                      currentActiveDevice?.deviceName || 'جهاز آخر'
                    }. هل تريد تسجيل الخروج منه والمتابعة من هذا الجهاز؟`
                  : `You have an active session on ${
                      currentActiveDevice?.deviceName || 'another device'
                    }. Do you want to sign out from it and continue on this device?`}
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => handleSubmit(undefined, true)}
                className="btn-primary w-full py-3 text-xs font-bold flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                {language === 'ar'
                  ? 'نعم، سجّل الخروج منه وتابع من هذا الجهاز'
                  : 'Yes, Sign Out & Continue Here'}
              </button>
              <button
                type="button"
                onClick={() => setShowReplacementModal(false)}
                className="btn-ghost w-full py-2.5 text-xs text-slate-500"
              >
                {language === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Google Sign-In Dialog */}
      {showGoogleDialog && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-2xl animate-fade-in-up">
            <div className="text-center mb-5">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center mx-auto mb-3 border border-slate-200 dark:border-slate-700 shadow-sm">
                <svg className="w-8 h-8" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                {language === 'ar' ? 'تسجيل الدخول بحساب Google' : 'Sign in with Google'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar'
                  ? 'أدخل بيانات حسابك للمتابعة الفورية إلى منصة Medicology'
                  : 'Enter your Google credentials to proceed to Medicology'}
              </p>
            </div>

            {googleError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-xs text-center font-medium">
                {googleError}
              </div>
            )}

            <form onSubmit={handleGoogleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'ar' ? 'الاسم بالكامل' : 'Full Name'}
                </label>
                <input
                  type="text"
                  value={googleName}
                  onChange={(e) => setGoogleName(e.target.value)}
                  placeholder={language === 'ar' ? 'مثال: د. محمد أحمد' : 'e.g. Dr. Mohamed Ahmed'}
                  className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'ar' ? 'بريد Google (Gmail)' : 'Google Email (Gmail)'}
                </label>
                <input
                  type="email"
                  required
                  value={googleEmail}
                  onChange={(e) => setGoogleEmail(e.target.value)}
                  placeholder="doctor@gmail.com"
                  dir="ltr"
                  className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="submit"
                  disabled={googleLoading}
                  className="btn-primary w-full py-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-primary-500/20"
                >
                  {googleLoading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>🚀</span>
                      <span>
                        {language === 'ar'
                          ? 'متابعة الدخول بحساب Google'
                          : 'Continue with Google Account'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowGoogleDialog(false)}
                  className="btn-ghost w-full py-2 text-xs text-slate-500 cursor-pointer"
                >
                  {language === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
