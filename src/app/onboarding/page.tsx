'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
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
  Calendar,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  UNIVERSITY_CURRICULA,
  resolveUniversityCurriculum,
  getSubjectShortLabel,
  subjects as allSubjects,
} from '@/lib/sample-data';
import { YearLevel } from '@/lib/types';

const YEAR_ICONS: Record<YearLevel, string> = {
  1: '🧬',
  2: '🔬',
  3: '📚',
  4: '👶',
  5: '🩺',
  6: '👨‍⚕️',
};

const STUDY_GOALS = [
  {
    id: 'college_exams',
    titleAr: 'التفوق في امتحانات الكلية والموديولات',
    titleEn: 'Top Faculty & Module Exams',
    descAr: 'تحصيل أعلى التقديرات في امتحانات الموديولات والراوندات والفصلين الدراسيين',
    descEn: 'Achieve high honors in modular, rotation, and semester exams',
    icon: '🏆',
  },
  {
    id: 'emle',
    titleAr: 'الامتحان القومي الموحد EMLE (5+2)',
    titleEn: 'EMLE National Licensing Exam',
    descAr: 'اجتياز امتحان مزاولة مهنة الطب البشري بالمجلس الصحي المصري بدرجة امتياز',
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
  const { user, updateProfile } = useAuth();
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [university, setUniversity] = useState(UNIVERSITY_CURRICULA[0].nameAr);
  const [yearLevel, setYearLevel] = useState<YearLevel>(1);
  const [phone, setPhone] = useState('');
  const [studyGoal, setStudyGoal] = useState<string>('college_exams');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.university && user.university !== 'كلية الطب البشري') {
      const matched = resolveUniversityCurriculum(user.university);
      setUniversity(matched.id !== 'other' ? matched.nameAr : user.university);
    }
    if (user?.yearLevel && user.yearLevel >= 1 && user.yearLevel <= 6) {
      setYearLevel(user.yearLevel);
    }
    if (user?.phone) {
      setPhone(user.phone);
    }
    if (user?.studyGoal) {
      setStudyGoal(user.studyGoal);
    }
  }, [user]);

  const selectedCurriculum = useMemo(() => resolveUniversityCurriculum(university), [university]);

  const subjectLookup = useMemo(() => {
    const map = new Map<string, (typeof allSubjects)[number]>();
    allSubjects.forEach((s) => map.set(s.id, s));
    return map;
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!university) {
      setError(isAr ? 'يرجى اختيار كليتك / جامعتك الطبية' : 'Please select your medical university');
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
          isAr
            ? (data.error || 'فشل حفظ البيانات')
            : (data.errorEn || data.error || 'Failed to save profile')
        );
        setSubmitting(false);
        return;
      }

      updateProfile({
        university,
        yearLevel,
        phone: phone.trim() || undefined,
        studyGoal,
        onboardingCompleted: true,
      });

      const targetUrl = data.redirectTo || `/subjects?year=${yearLevel}`;
      router.push(targetUrl);
    } catch {
      setError(isAr ? 'حدث خطأ غير متوقع أثناء حفظ البيانات' : 'An unexpected error occurred');
      setSubmitting(false);
    }
  };

  const displayName = user?.name || (isAr ? 'دكتور' : 'Doctor');
  const displayEmail = user?.email || '';

  return (
    <div className="min-h-[calc(100vh-4rem)] py-10 px-4 sm:px-6 relative overflow-hidden">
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
            {isAr ? 'تخصيص منهج كليتك بنظام 5+2' : 'Personalize Your 5+2 Medical Curriculum'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {isAr ? `أهلاً بك يا د. ${displayName}! 🩺` : `Welcome Dr. ${displayName}! 🩺`}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-lg mx-auto">
            {isAr
              ? 'اختر جامعتك أولاً ليتم ضبط ترتيب المواد والموديولات ومواعيد الامتحانات تلقائياً وفق لائحة كليتك.'
              : 'Choose your medical faculty first to automatically align your courses, rotations, and exam countdown.'}
          </p>
          {displayEmail && (
            <p className="text-xs font-mono text-teal-600 dark:text-teal-400 mt-1">{displayEmail}</p>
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
            {/* 1. University Selection (FIRST STEP) */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-50/80 via-emerald-50/30 to-transparent dark:from-teal-950/40 dark:via-slate-900/40 border border-teal-200 dark:border-teal-800/70 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>{isAr ? '1. الجامعة / كلية الطب البشري' : '1. Medical Faculty / University'}</span>
                </label>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-600 text-white text-xs font-bold shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isAr ? selectedCurriculum.badgeAr : selectedCurriculum.badgeEn}</span>
                </span>
              </div>

              <div className="relative">
                <select
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full py-3.5 px-4 rounded-xl border border-teal-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all cursor-pointer"
                >
                  {UNIVERSITY_CURRICULA.map((u) => (
                    <option key={u.id} value={u.nameAr}>
                      {isAr ? u.nameAr : u.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-teal-900 dark:text-teal-200 pt-1">
                <span className="font-semibold">
                  📋 {isAr ? selectedCurriculum.bylawNameAr : selectedCurriculum.bylawNameEn}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-teal-600" />
                  <span>
                    {isAr
                      ? `${selectedCurriculum.schedule.semester1Final.windowAr} • ${selectedCurriculum.schedule.semester2Final.windowAr}`
                      : `${selectedCurriculum.schedule.semester1Final.windowEn} • ${selectedCurriculum.schedule.semester2Final.windowEn}`}
                  </span>
                </span>
              </div>
            </div>

            {/* 2. Dynamic Academic Year Grid (5 Years + Internship/EMLE) */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>
                  {isAr
                    ? `2. اختر سنتك الدراسية في ${selectedCurriculum.shortNameAr} (نظام 5+2)`
                    : `2. Select Academic Year at ${selectedCurriculum.shortNameEn} (5+2)`}
                </span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {([1, 2, 3, 4, 5, 6] as const).map((lvl) => {
                  const isSelected = yearLevel === lvl;
                  const yrCurr = selectedCurriculum.years[lvl];
                  const yrSubjects = yrCurr.subjects
                    .map((id) => subjectLookup.get(id))
                    .filter((s): s is NonNullable<typeof s> => Boolean(s));

                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setYearLevel(lvl)}
                      className={`relative p-4 rounded-2xl border text-start transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-teal-500 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40 ring-2 ring-teal-500/20 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/60'
                      }`}
                    >
                      <div className="w-full mb-2.5">
                        <div className="flex items-center justify-between w-full mb-1">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{YEAR_ICONS[lvl]}</span>
                            <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                              {isAr ? yrCurr.titleAr : yrCurr.titleEn}
                            </span>
                          </div>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                          )}
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          {isAr ? yrCurr.modulesSummaryAr : yrCurr.modulesSummaryEn}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                        {yrSubjects.map((sub) => (
                          <span
                            key={sub.id}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-200"
                          >
                            <span>{sub.icon}</span>
                            <span>{getSubjectShortLabel(sub, language)}</span>
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Primary Study Goal */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <Target className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                {isAr ? '3. الهدف الدراسي الرئيسي' : '3. Primary Study Goal'}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {STUDY_GOALS.map((g) => {
                  const isSelected = studyGoal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setStudyGoal(g.id)}
                      className={`p-3.5 rounded-2xl border text-start transition-all flex flex-col justify-between ${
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
                          {isAr ? g.titleAr : g.titleEn}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                          {isAr ? g.descAr : g.descEn}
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
                  {isAr ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp Number'}
                </span>
                <span className="text-xs font-normal text-slate-400">
                  ({isAr ? 'اختياري' : 'Optional'})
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
                      {isAr
                        ? `حفظ وبدء مذاكرة منهج ${selectedCurriculum.shortNameAr}`
                        : `Save & Open ${selectedCurriculum.shortNameEn} Curriculum`}
                    </span>
                    {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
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
