'use client';

import { useState, useMemo, Suspense, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Mail,
  Lock,
  User,
  UserPlus,
  Chrome,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  UNIVERSITY_CURRICULA,
  resolveUniversityCurriculum,
  LOTUS_UNIVERSITY_NAME_AR,
  DEFAULT_LOTUS_DEPARTMENT_ID,
} from '@/lib/sample-data';
import { FacultyType, LotusDepartmentId, YearLevel } from '@/lib/types';
import FacultyTrackSelector from '@/components/auth/FacultyTrackSelector';

function RegisterForm() {
  const router = useRouter();
  const { login, loginAsGuest } = useAuth();
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [facultyType, setFacultyType] = useState<FacultyType>('medicine');
  const [university, setUniversity] = useState(UNIVERSITY_CURRICULA[0].nameAr);
  const [yearLevel, setYearLevel] = useState<YearLevel>(1);
  const [departmentId, setDepartmentId] = useState<LotusDepartmentId>(DEFAULT_LOTUS_DEPARTMENT_ID);
  const [studentIdNumber, setStudentIdNumber] = useState('');
  const [idCardFile, setIdCardFile] = useState<File | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedCurriculum = useMemo(
    () => resolveUniversityCurriculum(university),
    [university]
  );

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

    if (facultyType === 'applied_health_lotus') {
      if (!studentIdNumber.trim()) {
        setError(
          isAr
            ? 'يرجى إدخال الرقم الجامعي الخاص بك بجامعة اللوتس'
            : 'Please enter your Lotus University Student ID number'
        );
        return;
      }
      if (!idCardFile) {
        setError(
          isAr
            ? 'التسجيل لطلاب جامعة اللوتس بالمنيا يتطلب رفع صورة الكارنيه الجامعي'
            : 'Uploading your Lotus University student ID card image is mandatory'
        );
        return;
      }
    }

    setLoading(true);
    try {
      let regRes: Response;
      if (facultyType === 'applied_health_lotus') {
        const formData = new FormData();
        formData.append('facultyType', 'applied_health_lotus');
        formData.append('university', LOTUS_UNIVERSITY_NAME_AR);
        formData.append('departmentId', departmentId);
        formData.append('yearLevel', String(yearLevel > 4 || yearLevel < 1 ? 1 : yearLevel));
        formData.append('studentIdNumber', studentIdNumber.trim());
        if (idCardFile) {
          formData.append('studentIdCard', idCardFile);
        }
        formData.append('name', name.trim());
        formData.append('email', email.trim());
        formData.append('password', password);

        regRes = await fetch('/api/auth/register', {
          method: 'POST',
          body: formData,
        });
      } else {
        regRes = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            facultyType: 'medicine',
            name: name.trim(),
            email: email.trim(),
            password,
            university,
            yearLevel,
          }),
        });
      }

      const regData = await regRes.json();

      if (!regRes.ok || !regData.success) {
        setError(
          isAr
            ? (regData.error || 'فشل إنشاء الحساب')
            : (regData.errorEn || regData.error || 'Registration failed')
        );
        return;
      }

      const loginRes = await login(email, password, false);
      if (loginRes.success) {
        if (facultyType === 'applied_health_lotus') {
          router.push('/verification-pending');
        } else {
          router.push(`/subjects?year=${yearLevel}`);
        }
      } else {
        router.push('/login?registered=true');
      }
    } catch {
      setError(
        isAr
          ? 'حدث خطأ غير متوقع أثناء إنشاء الحساب'
          : 'An unexpected error occurred during registration'
      );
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
              <span className="text-3xl">{facultyType === 'applied_health_lotus' ? '🔬' : '🩺'}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-[11px] font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {facultyType === 'applied_health_lotus'
                  ? isAr
                    ? 'حصري لطلاب جامعة اللوتس بالمنيا — العلوم الصحية التطبيقية'
                    : 'Exclusive to Lotus University (LUM) Applied Health Sciences'
                  : isAr
                  ? 'مخصص تلقائياً حسب لائحة كليتك بنظام 5+2 المعتمد'
                  : 'Tailored to Your Egyptian 5+2 Faculty Curriculum'}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
              {isAr ? 'إنشاء حساب طالب جديد' : 'Create Student Account'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr
                ? 'اختر الكلية والجامعة أولاً لضبط مسارك الدراسي والمقررات والمذكرات تلقائياً'
                : 'Select your faculty first to configure your exact courses, schedule, and verification'}
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-xs text-center font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <FacultyTrackSelector
              language={language}
              facultyType={facultyType}
              onFacultyTypeChange={setFacultyType}
              university={university}
              onUniversityChange={setUniversity}
              yearLevel={yearLevel}
              onYearLevelChange={setYearLevel}
              departmentId={departmentId}
              onDepartmentIdChange={setDepartmentId}
              studentIdNumber={studentIdNumber}
              onStudentIdNumberChange={setStudentIdNumber}
              idCardFile={idCardFile}
              onIdCardFileChange={setIdCardFile}
            />

            {/* Student Account Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-slate-100 dark:border-slate-700">
              <div className="sm:col-span-2 pt-3">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'الاسم بالكامل (مطابق للكارنيه)' : 'Full Name'}
                </label>
                <div className="relative">
                  <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                    <User className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={
                      facultyType === 'applied_health_lotus'
                        ? isAr
                          ? 'أحمد محمد علي'
                          : 'Ahmed Mohamed Ali'
                        : isAr
                        ? 'د. محمد أحمد'
                        : 'Dr. Mohamed Ahmed'
                    }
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
                    placeholder="student@example.com"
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
              className={`w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2 mt-2 rounded-2xl text-white shadow-lg transition-all cursor-pointer disabled:opacity-60 ${
                facultyType === 'applied_health_lotus'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 shadow-indigo-500/25'
                  : 'btn-primary'
              }`}
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>
                    {facultyType === 'applied_health_lotus'
                      ? isAr
                        ? 'إرسال الكارنيه وإنشاء حساب جامعة اللوتس'
                        : 'Submit ID & Create Lotus Account'
                      : isAr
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

            {facultyType === 'medicine' && (
              <button
                type="button"
                onClick={() => {
                  loginAsGuest();
                  router.push('/');
                }}
                className="btn-secondary w-full py-2.5 text-xs font-semibold flex items-center justify-center gap-2"
              >
                {isAr ? 'المتابعة كزائر (طب بشري فقط)' : 'Continue as Guest (Medicine)'}
              </button>
            )}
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
