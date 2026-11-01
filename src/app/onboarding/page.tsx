'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import {
  GraduationCap,
  Building2,
  Phone,
  Target,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Stethoscope,
  BookOpen,
  Award,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';

const EGYPTIAN_UNIVERSITIES = [
  { id: 'minia', nameAr: 'جامعة المنيا', nameEn: 'Minia University' },
  { id: 'cairo', nameAr: 'جامعة القاهرة - قصر العيني', nameEn: 'Cairo University - Kasr Al-Ainy' },
  { id: 'ain_shams', nameAr: 'جامعة عين شمس', nameEn: 'Ain Shams University' },
  { id: 'alexandria', nameAr: 'جامعة الإسكندرية', nameEn: 'Alexandria University' },
  { id: 'mansoura', nameAr: 'جامعة المنصورة', nameEn: 'Mansoura University' },
  { id: 'assiut', nameAr: 'جامعة أسيوط', nameEn: 'Assiut University' },
  { id: 'azhar', nameAr: 'جامعة الأزهر', nameEn: 'Al-Azhar University' },
  { id: 'tanta', nameAr: 'جامعة طنطا', nameEn: 'Tanta University' },
  { id: 'zagazig', nameAr: 'جامعة الزقازيق', nameEn: 'Zagazig University' },
  { id: 'beni_suef', nameAr: 'جامعة بني سويف', nameEn: 'Beni Suef University' },
  { id: 'fayoum', nameAr: 'جامعة الفيوم', nameEn: 'Fayoum University' },
  { id: 'sohag', nameAr: 'جامعة سوهاج', nameEn: 'Sohag University' },
  { id: 'private_national', nameAr: 'الجامعات الأهلية والخاصة', nameEn: 'National & Private Universities' },
  { id: 'other', nameAr: 'أخرى', nameEn: 'Other Medical School' },
];

const ACADEMIC_YEARS = [
  { level: 1, nameAr: 'الفرقة الأولى', nameEn: 'Year 1', descAr: 'علوم ما قبل الإكلينيكي 1', descEn: 'Pre-clinical I', icon: '🧬' },
  { level: 2, nameAr: 'الفرقة الثانية', nameEn: 'Year 2', descAr: 'علوم ما قبل الإكلينيكي 2', descEn: 'Pre-clinical II', icon: '🔬' },
  { level: 3, nameAr: 'الفرقة الثالثة', nameEn: 'Year 3', descAr: 'العلوم الطبية الأكاديمية والصحة العامة', descEn: 'Academic & Public Health', icon: '📚' },
  { level: 4, nameAr: 'الفرقة الرابعة', nameEn: 'Year 4', descAr: 'المقررات الإكلينيكية التخصصية', descEn: 'Specialized Clinical', icon: '👁️' },
  { level: 5, nameAr: 'الفرقة الخامسة', nameEn: 'Year 5', descAr: 'النساء والأطفال والعلوم الجراحية', descEn: 'Major Clinical Rotations', icon: '🩺' },
  { level: 6, nameAr: 'الفرقة السادسة / الامتياز', nameEn: 'Year 6 / Internship', descAr: 'التدريب الإكلينيكي وسنة الامتياز', descEn: 'Clinical Internship', icon: '👨‍⚕️' },
];

const STUDY_GOALS = [
  {
    id: 'college_exams',
    titleAr: 'التفوق في امتحانات الكلية',
    titleEn: 'Top Medical School Exams',
    descAr: 'تحصيل أعلى التقديرات والترتيب في امتحانات الكلية الدورية والفصلية',
    descEn: 'Achieve high honors and top ranking in university exams',
    icon: '🏆',
  },
  {
    id: 'emle',
    titleAr: 'الامتحان القومي الموحد EMLE',
    titleEn: 'EMLE Licensing Exam',
    descAr: 'اجتياز اختبار مزاولة مهنة الطب البشري في مصر بدرجة امتياز',
    descEn: 'Pass the Egyptian Medical Licensing Examination with top percentile',
    icon: '🇪🇬',
  },
  {
    id: 'usmle',
    titleAr: 'المعادلة الأمريكية USMLE',
    titleEn: 'USMLE (Step 1 & Step 2 CK)',
    descAr: 'التحضير المتين لأسئلة الحالات الإكلينيكية المتوافقة مع بنوك الأسئلة الدولية',
    descEn: 'Master high-yield clinical vignettes aligned with USMLE standards',
    icon: '🇺🇸',
  },
];

function OnboardingContent() {
  const router = useRouter();
  const { user, updateProfile, isLoading } = useAuth();
  const { language } = useLanguage();

  const [university, setUniversity] = useState(EGYPTIAN_UNIVERSITIES[0].nameAr);
  const [yearLevel, setYearLevel] = useState<number>(1);
  const [phone, setPhone] = useState('');
  const [studyGoal, setStudyGoal] = useState<string>('college_exams');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.university && user.university !== 'كلية الطب البشري') {
      setUniversity(user.university);
    }
    if (user?.yearLevel) {
      setYearLevel(user.yearLevel);
    }
    if (user?.phone) {
      setPhone(user.phone);
    }
    if (user?.studyGoal) {
      setStudyGoal(user.studyGoal);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!university) {
      setError(language === 'ar' ? 'يرجى اختيار كليتك / جامعتك الطبية' : 'Please select your medical university');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          university,
          yearLevel,
          phone: phone.trim(),
          studyGoal,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(
          language === 'ar'
            ? (data.error || 'فشل حفظ البيانات')
            : (data.errorEn || data.error || 'Failed to save profile')
        );
        setSubmitting(false);
        return;
      }

      // Update AuthContext state
      updateProfile({
        university,
        yearLevel: yearLevel as any,
        phone: phone.trim() || undefined,
        studyGoal,
        onboardingCompleted: true,
      });

      // Redirect student to subjects filtered to their selected academic year!
      const targetUrl = data.redirectTo || `/subjects?year=${yearLevel}`;
      router.push(targetUrl);
    } catch {
      setError(language === 'ar' ? 'حدث خطأ غير متوقع أثناء حفظ البيانات' : 'An unexpected error occurred');
      setSubmitting(false);
    }
  };

  const displayName = user?.name || (language === 'ar' ? 'دكتور' : 'Doctor');
  const displayEmail = user?.email || '';

  return (
    <div className="min-h-[calc(100vh-4rem)] py-10 px-4 sm:px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-10 right-1/4 w-80 h-80 bg-teal-200/30 dark:bg-teal-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-primary-200/20 dark:bg-primary-900/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto animate-fade-in-up">
        {/* Top Welcome Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-600 to-teal-500 text-white shadow-lg shadow-teal-500/25 mb-4">
            <Stethoscope className="w-8 h-8" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {language === 'ar' ? 'الخطوة الأخيرة لبدء التدريب' : 'Final Step: Personalize Your Platform'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {language === 'ar'
              ? `أهلاً بك يا د. ${displayName}! 🩺`
              : `Welcome Dr. ${displayName}! 🩺`}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-lg mx-auto">
            {language === 'ar'
              ? 'خطوة واحدة بسيطة لتخصيص بنك الأسئلة والمواد الطبية وفقاً لجامعتك وسنتك الدراسية.'
              : 'Complete your medical profile to tailor high-yield questions to your curriculum and academic year.'}
          </p>
          {displayEmail && (
            <p className="text-xs font-mono text-teal-600 dark:text-teal-400 mt-1">
              {displayEmail}
            </p>
          )}
        </div>

        {/* Card Form */}
        <div className="bg-white dark:bg-slate-800/95 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700/80 p-6 sm:p-9 backdrop-blur-sm">
          {error && (
            <div className="mb-6 p-3.5 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-xs text-center font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">
            {/* 1. Academic Year Grid */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                {language === 'ar' ? 'الفرقة / السنة الدراسية' : 'Academic Year'}
                <span className="text-xs font-normal text-slate-400">
                  ({language === 'ar' ? 'مطلوب لتحديد بنك الأسئلة' : 'Required'})
                </span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {ACADEMIC_YEARS.map((y) => {
                  const isSelected = yearLevel === y.level;
                  return (
                    <button
                      key={y.level}
                      type="button"
                      onClick={() => setYearLevel(y.level)}
                      className={`relative p-3.5 rounded-2xl border text-right transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-teal-500 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40 ring-2 ring-teal-500/20 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/60'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2">
                        <span className="text-2xl">{y.icon}</span>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                        )}
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {language === 'ar' ? y.nameAr : y.nameEn}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                          {language === 'ar' ? y.descAr : y.descEn}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. University Selection */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                {language === 'ar' ? 'الجامعة / كلية الطب' : 'University / Medical Faculty'}
              </label>
              <div className="relative">
                <select
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full py-3.5 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/60 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all appearance-none cursor-pointer"
                >
                  {EGYPTIAN_UNIVERSITIES.map((u) => (
                    <option key={u.id} value={language === 'ar' ? u.nameAr : u.nameEn}>
                      {language === 'ar' ? u.nameAr : u.nameEn}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 left-0 rtl:left-auto rtl:right-auto ltr:right-3 rtl:left-3 flex items-center pointer-events-none text-slate-400">
                  <ArrowRight className="w-4 h-4 rotate-90 rtl:-rotate-90" />
                </div>
              </div>
            </div>

            {/* 3. Primary Study Goal */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <Target className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                {language === 'ar' ? 'الهدف الدراسي الرئيسي' : 'Primary Study Goal'}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {STUDY_GOALS.map((g) => {
                  const isSelected = studyGoal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setStudyGoal(g.id)}
                      className={`p-3.5 rounded-2xl border text-right transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-teal-500 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40 ring-2 ring-teal-500/20 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/60'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2">
                        <span className="text-xl">{g.icon}</span>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                        )}
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {language === 'ar' ? g.titleAr : g.titleEn}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                          {language === 'ar' ? g.descAr : g.descEn}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Phone / WhatsApp (Optional) */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  {language === 'ar' ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp Number'}
                </span>
                <span className="text-xs font-normal text-slate-400">
                  ({language === 'ar' ? 'اختياري' : 'Optional'})
                </span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01xxxxxxxxx"
                dir="ltr"
                className="w-full py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/60 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                {language === 'ar'
                  ? 'لتلقي تنبيهات الاشتراكات وحصريات المراجعات الإكلينيكية والدعم السريع.'
                  : 'For subscription updates and instant academic support.'}
              </p>
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg shadow-teal-500/25 transition-all transform active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>🚀</span>
                    <span>
                      {language === 'ar'
                        ? 'حفظ وبدء المذاكرة الآن'
                        : 'Save & Start Studying'}
                    </span>
                    {language === 'ar' ? (
                      <ArrowLeft className="w-5 h-5" />
                    ) : (
                      <ArrowRight className="w-5 h-5" />
                    )}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <OnboardingContent />
    </Suspense>
  );
}
