'use client';

import { useState, useMemo, Suspense, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Mail,
  Lock,
  User,
  GraduationCap,
  Building2,
  UserPlus,
  Chrome,
  CheckCircle2,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  subjects,
  UNIVERSITY_CURRICULA,
  resolveUniversityCurriculum,
  formatYearLevelLabel,
} from '@/lib/sample-data';
import { YearLevel } from '@/lib/types';

const YEAR_ICONS: Record<YearLevel, string> = {
  1: '🧬',
  2: '🔬',
  3: '⚖️',
  4: '👶',
  5: '🩺',
  6: '👨‍⚕️',
};

function RegisterForm() {
  const router = useRouter();
  const { login, loginAsGuest } = useAuth();
  const { language } = useLanguage();
  const isAr = language === 'ar';

  // Step 1: University first (drives dynamic 5+2 curriculum below)
  const [university, setUniversity] = useState(UNIVERSITY_CURRICULA[0].nameAr);
  const [yearLevel, setYearLevel] = useState<YearLevel>(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedCurriculum = useMemo(
    () => resolveUniversityCurriculum(university),
    [university]
  );

  const getSubjectObjects = (ids: string[]) =>
    ids
      .map((id) => subjects.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !password) {
      setError(isAr ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill in all required fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(isAr ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      setError(isAr ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : 'Password must be at least 6 characters');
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
          isAr
            ? (regData.error || 'فشل إنشاء الحساب')
            : (regData.errorEn || regData.error || 'Registration failed')
        );
        return;
      }

      // Automatically sign in the newly registered student and open their personalized curriculum
      const loginRes = await login(email, password, false);
      if (loginRes.success) {
        router.push(`/subjects?year=${yearLevel}`);
      } else {
        router.push('/login?registered=true');
      }
    } catch {
      setError(isAr ? 'حدث خطأ غير متوقع أثناء إنشاء الحساب' : 'An unexpected error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-primary-200/30 dark:bg-primary-800/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal-200/20 dark:bg-teal-800/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-2xl animate-fade-in-up">
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 p-6 sm:p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-50 dark:bg-primary-900/30 mb-3">
              <span className="text-3xl">🩺</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-[11px] font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? 'مخصص تلقائياً حسب لائحة كليتك بنظام 5+2 المعتمد'
                  : 'Tailored to Your Egyptian 5+2 Faculty Curriculum'}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
              {isAr ? 'إنشاء حساب طالب جديد' : 'Create Student Account'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr
                ? 'اختر جامعتك أولاً ليتم ضبط المواد والموديولات ومواعيد الامتحانات وفق كليتك'
                : 'Select your medical faculty first to load your exact 5+2 courses and exam schedule'}
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-xs text-center font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* STEP 1: University Selection */}
            <div className="p-4 rounded-2xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200/70 dark:border-teal-800/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>{isAr ? '1. اختر جامعتك / كلية الطب:' : '1. Select Your Faculty of Medicine:'}</span>
                </label>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-600 text-white shadow-xs">
                  {isAr ? selectedCurriculum.badgeAr : selectedCurriculum.badgeEn}
                </span>
              </div>

              <select
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full py-3 px-3.5 rounded-xl border border-teal-300 dark:border-teal-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs sm:text-sm font-bold focus:ring-2 focus:ring-teal-500 outline-none cursor-pointer"
              >
                {UNIVERSITY_CURRICULA.map((u) => (
                  <option key={u.id} value={u.nameAr}>
                    {isAr ? u.nameAr : u.nameEn}
                  </option>
                ))}
              </select>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                <span>
                  {isAr ? selectedCurriculum.bylawNameAr : selectedCurriculum.bylawNameEn}
                </span>
                <span className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-300 font-semibold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {isAr
                      ? `امتحانات: ${selectedCurriculum.schedule.semester1Final.windowAr} • ${selectedCurriculum.schedule.semester2Final.windowAr}`
                      : `Finals: ${selectedCurriculum.schedule.semester1Final.windowEn} • ${selectedCurriculum.schedule.semester2Final.windowEn}`}
                  </span>
                </span>
              </div>
            </div>

            {/* STEP 2: Dynamic 5+2 Year Selection */}
            <div>
              <label className="block text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span>
                  {isAr
                    ? `2. اختر سنتك الدراسية بنظام 5+2 (${selectedCurriculum.shortNameAr}):`
                    : `2. Select Academic Year in ${selectedCurriculum.shortNameEn} (5+2):`}
                </span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {([1, 2, 3, 4, 5, 6] as YearLevel[]).map((lvl) => {
                  const yrCurr = selectedCurriculum.years[lvl];
                  const yrSubjects = getSubjectObjects(yrCurr.subjects);
                  const isSelected = yearLevel === lvl;

                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setYearLevel(lvl)}
                      className={`p-3 rounded-2xl border text-start transition-all flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? 'border-teal-500 dark:border-teal-400 bg-teal-50/80 dark:bg-teal-950/40 ring-2 ring-teal-500/20 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-lg">{YEAR_ICONS[lvl]}</span>
                            <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                              {formatYearLevelLabel(lvl, language)}
                            </span>
                          </div>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                          )}
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 leading-snug mb-2 line-clamp-2">
                          {isAr ? yrCurr.modulesSummaryAr : yrCurr.modulesSummaryEn}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1 pt-1.5 border-t border-slate-200/60 dark:border-slate-700/60">
                        {yrSubjects.slice(0, 4).map((sub) => (
                          <span
                            key={sub.id}
                            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-semibold text-slate-700 dark:text-slate-200"
                          >
                            <span>{sub.icon}</span>
                            <span>{isAr ? sub.nameAr.split(' ')[0] === 'طب' ? sub.nameAr.split(' ').slice(0, 2).join(' ') : sub.nameAr.split(' ')[0] : sub.nameEn.split(' ')[0]}</span>
                          </span>
                        ))}
                        {yrSubjects.length > 4 && (
                          <span className="px-1.5 py-0.5 rounded-md bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-200 text-[10px] font-bold">
                            +{yrSubjects.length - 4} {isAr ? 'تخصصات' : 'more'}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: Student Account Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'الاسم بالكامل' : 'Full Name'}
                </label>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                    <User className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isAr ? 'د. محمد أحمد' : 'Dr. Mohamed Ahmed'}
                    required
                    className={`w-full ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-primary-500`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                    <Mail className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="doctor@example.com"
                    dir="ltr"
                    required
                    className={`w-full ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-primary-500`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'كلمة المرور' : 'Password'}
                </label>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                    <Lock className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    dir="ltr"
                    required
                    className={`w-full ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white text-xs sm:text-sm focus:ring-2 focus:ring-primary-500`}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>
                    {isAr
                      ? `إنشاء الحساب وفتح منهج ${selectedCurriculum.shortNameAr}`
                      : `Create Account & Open ${selectedCurriculum.shortNameEn} Courses`}
                  </span>
                </>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            <span className="text-xs text-slate-400">{isAr ? 'أو' : 'OR'}</span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
          </div>

          <div className="space-y-2.5">
            <a
              href="/api/auth/google"
              className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all shadow-sm"
            >
              <Chrome className="w-4 h-4 text-blue-500" />
              {isAr ? 'التسجيل السريع بحساب Google' : 'Sign up with Google'}
            </a>

            <button
              onClick={() => {
                loginAsGuest();
                router.push('/');
              }}
              className="btn-secondary w-full py-2.5 text-xs font-semibold flex items-center justify-center gap-2"
            >
              {isAr ? 'المتابعة كزائر (بدون تسجيل)' : 'Continue as Guest'}
            </button>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr ? 'لديك حساب بالفعل؟' : 'Already have an account?'}{' '}
              <Link href="/login" className="text-primary-600 font-bold hover:underline">
                {isAr ? 'تسجيل الدخول' : 'Sign In'}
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
