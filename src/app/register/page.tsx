'use client';

import { useState, Suspense, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, User, GraduationCap, Building2, UserPlus, Chrome, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { universities } from '@/lib/sample-data';
import { YearLevel } from '@/lib/types';

function RegisterForm() {
  const router = useRouter();
  const { login, loginAsGuest } = useAuth();
  const { language } = useLanguage();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [university, setUniversity] = useState(universities[0]?.nameAr || 'طب قصر العيني - جامعة القاهرة');
  const [yearLevel, setYearLevel] = useState<YearLevel>(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !password) {
      setError(language === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill in all required fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(language === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      setError(language === 'ar' ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const regRes = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
          university,
          yearLevel,
        }),
      });

      const regData = await regRes.json();

      if (!regRes.ok || !regData.success) {
        setError(
          language === 'ar'
            ? (regData.error || 'فشل إنشاء الحساب')
            : (regData.errorEn || regData.error || 'Registration failed')
        );
        return;
      }

      // Automatically sign in the newly registered student
      const loginRes = await login(email, password, false);
      if (loginRes.success) {
        router.push('/');
      } else {
        router.push('/login?registered=true');
      }
    } catch {
      setError(language === 'ar' ? 'حدث خطأ غير متوقع أثناء إنشاء الحساب' : 'An unexpected error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-primary-200/30 dark:bg-primary-800/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal-200/20 dark:bg-teal-800/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-lg animate-fade-in-up">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-50 dark:bg-primary-900/30 mb-3">
              <span className="text-3xl">🩺</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
              {language === 'ar' ? 'إنشاء حساب طالب جديد' : 'Create Student Account'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar'
                ? 'انضم إلى منصة Medicology الطبية الذكية وابدأ التدريب الإكلينيكي فوراً'
                : 'Join Medicology and start practicing high-yield clinical vignettes'}
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-xs text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                {language === 'ar' ? 'الاسم بالكامل' : 'Full Name'}
              </label>
              <div className="relative">
                <div className={`absolute inset-y-0 ${language === 'ar' ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                  <User className="w-4 h-4 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={language === 'ar' ? 'د. محمد أحمد' : 'Dr. Mohamed Ahmed'}
                  required
                  className={`w-full ${language === 'ar' ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-primary-500`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
              </label>
              <div className="relative">
                <div className={`absolute inset-y-0 ${language === 'ar' ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                  <Mail className="w-4 h-4 text-slate-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="doctor@example.com"
                  dir="ltr"
                  required
                  className={`w-full ${language === 'ar' ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-primary-500`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                {language === 'ar' ? 'كلمة المرور' : 'Password'}
              </label>
              <div className="relative">
                <div className={`absolute inset-y-0 ${language === 'ar' ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                  <Lock className="w-4 h-4 text-slate-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  dir="ltr"
                  required
                  className={`w-full ${language === 'ar' ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-primary-500`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'ar' ? 'الكلية / الجامعة' : 'Faculty / University'}
                </label>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${language === 'ar' ? 'right-0 pr-2.5' : 'left-0 pl-2.5'} flex items-center pointer-events-none`}>
                    <Building2 className="w-4 h-4 text-slate-400" />
                  </div>
                  <select
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    className={`w-full ${language === 'ar' ? 'pr-8 pl-2' : 'pl-8 pr-2'} py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-primary-500`}
                  >
                    {universities.map((u) => (
                      <option key={u.id} value={u.nameAr}>
                        {language === 'ar' ? u.nameAr : u.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'ar' ? 'السنة الدراسية' : 'Academic Year'}
                </label>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${language === 'ar' ? 'right-0 pr-2.5' : 'left-0 pl-2.5'} flex items-center pointer-events-none`}>
                    <GraduationCap className="w-4 h-4 text-slate-400" />
                  </div>
                  <select
                    value={yearLevel}
                    onChange={(e) => setYearLevel(Number(e.target.value) as YearLevel)}
                    className={`w-full ${language === 'ar' ? 'pr-8 pl-2' : 'pl-8 pr-2'} py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-primary-500`}
                  >
                    <option value={1}>{language === 'ar' ? 'الفرقة الأولى' : 'Year 1'}</option>
                    <option value={2}>{language === 'ar' ? 'الفرقة الثانية' : 'Year 2'}</option>
                    <option value={3}>{language === 'ar' ? 'الفرقة الثالثة' : 'Year 3'}</option>
                    <option value={4}>{language === 'ar' ? 'الفرقة الرابعة' : 'Year 4'}</option>
                    <option value={5}>{language === 'ar' ? 'الفرقة الخامسة' : 'Year 5'}</option>
                    <option value={6}>{language === 'ar' ? 'الفرقة السادسة (الامتياز)' : 'Year 6 (Internship)'}</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-sm font-semibold flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  {language === 'ar' ? 'إنشاء الحساب' : 'Create Account'}
                </>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            <span className="text-xs text-slate-400">{language === 'ar' ? 'أو' : 'OR'}</span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
          </div>

          <div className="space-y-2.5">
            <a
              href="/api/auth/google"
              className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all shadow-sm"
            >
              <Chrome className="w-4 h-4 text-blue-500" />
              {language === 'ar' ? 'التسجيل السريع بحساب Google' : 'Sign up with Google'}
            </a>

            <button
              onClick={() => {
                loginAsGuest();
                router.push('/');
              }}
              className="btn-secondary w-full py-2.5 text-xs font-semibold flex items-center justify-center gap-2"
            >
              {language === 'ar' ? 'المتابعة كزائر (بدون تسجيل)' : 'Continue as Guest'}
            </button>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'لديك حساب بالفعل؟' : 'Already have an account?'}{' '}
              <Link href="/login" className="text-primary-600 font-bold hover:underline">
                {language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>}>
      <RegisterForm />
    </Suspense>
  );
}
