'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Flame, Clock, Calendar, Sparkles, RotateCcw, Info } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { getFromStorage, saveToStorage } from '@/lib/utils';
import {
  getSmartExamSuggestions,
  OFFICIAL_SCHEDULE_DISCLAIMER_AR,
  OFFICIAL_SCHEDULE_DISCLAIMER_EN,
} from '@/lib/data/universityCurricula';

interface StreakAndCountdownWidgetProps {
  mode?: 'full' | 'compact' | 'countdown_only';
  variant?: 'full' | 'compact' | 'countdown_only';
  className?: string;
}

const LEGACY_HARDCODED_DATES = new Set(['2026-12-15', '2025-05-15', '2025-06-01', '2024-12-15']);
const LEGACY_HARDCODED_NAMES = new Set(['امتحان الفاينال الشامل / البورد']);

export default function StreakAndCountdownWidget({
  mode = 'full',
  variant,
  className = '',
}: StreakAndCountdownWidgetProps) {
  const effectiveMode = variant || mode;
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const { user, isLoggedIn } = useAuth();

  const smartData = useMemo(
    () => getSmartExamSuggestions(user?.university, user?.yearLevel),
    [user?.university, user?.yearLevel]
  );

  // Streak state (bound to real user activity or quiz sessions)
  const [streakDays, setStreakDays] = useState<number>(() => {
    if (user?.streak) return user.streak;
    const history = getFromStorage<any[]>('quiz-history', []);
    if (!history || history.length === 0) return 0;
    return getFromStorage<number>('med_study_streak', Math.min(history.length, 5));
  });

  const [examDate, setExamDate] = useState<string>(smartData.recommended.date);
  const [examName, setExamName] = useState<string>(
    isAr ? smartData.recommended.nameAr : smartData.recommended.nameEn
  );
  const [isCustomSaved, setIsCustomSaved] = useState<boolean>(false);
  const [isEditingExam, setIsEditingExam] = useState(false);

  // Sync streak when user updates
  useEffect(() => {
    if (typeof user?.streak === 'number' && user.streak > 0) {
      setStreakDays(user.streak);
    }
  }, [user?.streak]);

  // Load saved custom date (or auto-apply smart university/year suggestion when unset or expired)
  useEffect(() => {
    const todayIso = new Date().toISOString().slice(0, 10);
    const customFlag = getFromStorage<boolean>('med_exam_custom_set', false);
    const storedDate = getFromStorage<string>('med_exam_countdown_date', '');
    const storedName = getFromStorage<string>('med_exam_name', '');

    const isStoredValidFuture =
      Boolean(storedDate) &&
      storedDate >= todayIso &&
      (customFlag || !LEGACY_HARDCODED_DATES.has(storedDate));

    if (isStoredValidFuture && customFlag) {
      setExamDate(storedDate);
      setExamName(
        storedName && !LEGACY_HARDCODED_NAMES.has(storedName)
          ? storedName
          : isAr
            ? smartData.recommended.nameAr
            : smartData.recommended.nameEn
      );
      setIsCustomSaved(true);
    } else {
      // Auto-suggest based on student's university & 5+2 year level
      setExamDate(smartData.recommended.date);
      setExamName(isAr ? smartData.recommended.nameAr : smartData.recommended.nameEn);
      setIsCustomSaved(false);
    }
  }, [smartData, isAr]);

  // Also hydrate from server profile if logged-in student saved targetExamDate on another device
  useEffect(() => {
    if (!isLoggedIn) return;
    let cancelled = false;
    fetch('/api/stats/progress')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.user?.targetExamDate) return;
        const serverDate = String(data.user.targetExamDate).slice(0, 10);
        const todayIso = new Date().toISOString().slice(0, 10);
        const localCustom = getFromStorage<boolean>('med_exam_custom_set', false);
        if (!localCustom && serverDate >= todayIso && !LEGACY_HARDCODED_DATES.has(serverDate)) {
          setExamDate(serverDate);
          if (data.user.targetExamName) {
            setExamName(data.user.targetExamName);
          }
          setIsCustomSaved(true);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isLoggedIn]);

  // Keep multiple widgets in sync across tabs/components
  useEffect(() => {
    const onSync = () => {
      const d = getFromStorage<string>('med_exam_countdown_date', '');
      const n = getFromStorage<string>('med_exam_name', '');
      if (d) setExamDate(d);
      if (n) setExamName(n);
      setIsCustomSaved(getFromStorage<boolean>('med_exam_custom_set', false));
    };
    window.addEventListener('medicology_exam_countdown_updated', onSync);
    return () => window.removeEventListener('medicology_exam_countdown_updated', onSync);
  }, []);

  const daysRemaining = useMemo(() => {
    const targetMs = new Date(`${examDate}T00:00:00`).getTime();
    if (Number.isNaN(targetMs)) return 0;
    const nowMidnight = new Date();
    nowMidnight.setHours(0, 0, 0, 0);
    return Math.max(0, Math.ceil((targetMs - nowMidnight.getTime()) / (1000 * 60 * 60 * 24)));
  }, [examDate]);

  const persistExamTarget = async (nextDate: string, nextName: string, markCustom: boolean) => {
    saveToStorage('med_exam_countdown_date', nextDate);
    saveToStorage('med_exam_name', nextName);
    saveToStorage('med_exam_custom_set', markCustom);
    setExamDate(nextDate);
    setExamName(nextName);
    setIsCustomSaved(markCustom);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('medicology_exam_countdown_updated'));
    }

    if (isLoggedIn) {
      try {
        await fetch('/api/stats/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            targetExamDate: nextDate,
            targetExamName: nextName,
          }),
        });
      } catch {}
    }
  };

  const handleSaveExam = async (e: React.FormEvent) => {
    e.preventDefault();
    await persistExamTarget(examDate, examName.trim() || smartData.recommended.nameAr, true);
    setIsEditingExam(false);
  };

  const handleApplySmartDefault = async () => {
    const recName = isAr ? smartData.recommended.nameAr : smartData.recommended.nameEn;
    await persistExamTarget(smartData.recommended.date, recName, false);
    setIsEditingExam(false);
  };

  const suggestedDailyMcqs = daysRemaining > 0 && daysRemaining <= 30 ? 45 : daysRemaining <= 60 ? 35 : 25;

  // Compact mode for /quiz page
  if (effectiveMode === 'compact' || effectiveMode === 'countdown_only') {
    return (
      <div
        className={`card p-4 sm:p-5 bg-gradient-to-br from-teal-500/10 via-primary-500/5 to-transparent border border-teal-200 dark:border-teal-900/60 rounded-2xl ${className}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-primary-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-bold text-teal-700 dark:text-teal-400">
                  {isAr ? 'عداد الامتحان القادم' : 'Next Exam Countdown'}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 font-bold">
                  {isCustomSaved
                    ? isAr
                      ? 'موعد مخصص'
                      : 'Custom Date'
                    : isAr
                      ? smartData.curriculum.badgeAr
                      : smartData.curriculum.badgeEn}
                </span>
              </div>
              <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                {examName}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3 ms-auto">
            <div className="text-end">
              <div className="text-lg sm:text-xl font-black text-teal-600 dark:text-teal-400 leading-none">
                {daysRemaining}{' '}
                <span className="text-[11px] font-bold text-slate-500">
                  {isAr ? 'يوم' : 'days'}
                </span>
              </div>
              <div className="text-[10px] text-slate-500 font-mono">
                {new Date(`${examDate}T00:00:00`).toLocaleDateString(isAr ? 'ar-EG' : 'en-US')}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsEditingExam((v) => !v)}
              className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-teal-200 dark:border-teal-800 text-[11px] font-bold text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-slate-700 cursor-pointer"
            >
              {isEditingExam ? (isAr ? 'إغلاق' : 'Close') : (isAr ? 'تعديل الموعد ⚙️' : 'Edit Date ⚙️')}
            </button>
          </div>
        </div>

        {isEditingExam && (
          <form onSubmit={handleSaveExam} className="mt-4 pt-3 border-t border-teal-200/60 dark:border-teal-900/50 space-y-3 text-xs">
            <div>
              <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                {isAr ? 'اقتراحات ذكية لعام 2026/2027 (اختر بضغطة واحدة):' : 'Smart 2026/2027 Presets (1-Tap):'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {smartData.presets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setExamDate(preset.date);
                      setExamName(isAr ? preset.nameAr : preset.nameEn);
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                      examDate === preset.date
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                    }`}
                  >
                    {isAr ? preset.badgeAr : preset.badgeEn} ({preset.date})
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'اسم الامتحان:' : 'Exam Title:'}
                </label>
                <input
                  type="text"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'تاريخ الامتحان المخصص:' : 'Target Exam Date:'}
                </label>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleApplySmartDefault}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{isAr ? 'استعادة الاقتراح التلقائي لجامعتي' : 'Reset to Faculty Suggestion'}</span>
              </button>
              <button type="submit" className="btn-primary py-1.5 px-4 text-xs font-bold cursor-pointer">
                {isAr ? 'حفظ الموعد' : 'Save Target Date'}
              </button>
            </div>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 ${className}`}>
      {/* 1. Daily Streak Card */}
      <div className="card p-6 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent border border-amber-200 dark:border-amber-900/60 rounded-3xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/20 animate-pulse">
              <Flame className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                {isAr ? 'الاستمرارية اليومية' : 'Daily Study Streak'}
              </span>
              {streakDays > 0 ? (
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {streakDays} {isAr ? 'أيام متتالية 🔥' : 'Days in a Row 🔥'}
                </h3>
              ) : (
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  {isAr ? '0 أيام — ابدأ أول اختبار اليوم لتشعل حماسك! 🔥' : '0 Days — Start your first test today! 🔥'}
                </h3>
              )}
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 font-bold whitespace-nowrap">
            {streakDays > 0
              ? (isAr ? 'مستوى: منضبط 🌟' : 'Rank: Dedicated 🌟')
              : (isAr ? 'مستوى: في البداية 🚀' : 'Rank: Getting Started 🚀')}
          </span>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
          {isAr
            ? 'المذاكرة اليومية المستمرة تضاعف تثبيت المعلومات الطبية في الذاكرة طويلة المدى بنسبة 70%.'
            : 'Daily consistency improves clinical memory retention by up to 70% compared to last-minute cramming.'}
        </p>

        {/* 7-Day Visual Progress */}
        <div className="flex items-center justify-between gap-1 pt-3 border-t border-amber-100 dark:border-amber-900/40 text-[11px]">
          {['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map((day, idx) => {
            const isCompleted = streakDays > 0 && idx < Math.min(streakDays, 7);
            const isCurrent = streakDays > 0 && idx === Math.min(streakDays, 7) - 1;

            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-[10px] ${
                    isCompleted
                      ? 'bg-amber-500 text-white shadow-sm'
                      : isCurrent
                        ? 'bg-amber-200 dark:bg-amber-900/40 text-amber-900 dark:text-amber-300 ring-2 ring-amber-500'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}
                >
                  {isCompleted ? '✓' : idx + 1}
                </div>
                <span className="text-[10px] text-slate-400">{day.slice(0, 3)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Smart Exam Countdown Card (2026/2027 Academic Schedule & EMLE) */}
      <div className="card p-6 bg-gradient-to-br from-teal-500/10 via-primary-500/5 to-transparent border border-teal-200 dark:border-teal-900/60 rounded-3xl relative flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-600 to-primary-600 text-white flex items-center justify-center shadow-lg shadow-teal-500/20 shrink-0">
                <Clock className="w-7 h-7" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                  <span className="text-[11px] font-bold text-teal-700 dark:text-teal-400">
                    {isAr ? 'العد التنازلي للامتحان القادم (2026/2027)' : 'Target Exam Countdown (2026/2027)'}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 text-[10px] font-bold">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>
                      {isCustomSaved
                        ? isAr
                          ? 'مخصص يدوياً'
                          : 'Custom'
                        : isAr
                          ? smartData.curriculum.badgeAr
                          : smartData.curriculum.badgeEn}
                    </span>
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug">
                  {examName}
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsEditingExam(!isEditingExam)}
              className="text-xs text-teal-600 dark:text-teal-400 hover:underline font-bold shrink-0 cursor-pointer"
            >
              {isEditingExam ? (isAr ? 'إغلاق' : 'Close') : (isAr ? 'تخصيص ⚙️' : 'Customize ⚙️')}
            </button>
          </div>

          {isEditingExam ? (
            <form onSubmit={handleSaveExam} className="space-y-3 mb-2 animate-fade-in text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isAr ? 'اقتراحات سريعة حسب كليتك وأدوار EMLE:' : 'Quick Faculty & EMLE Presets:'}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {smartData.presets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setExamDate(preset.date);
                        setExamName(isAr ? preset.nameAr : preset.nameEn);
                      }}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                        examDate === preset.date
                          ? 'bg-teal-600 text-white border-teal-600'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                      }`}
                    >
                      {isAr ? preset.badgeAr : preset.badgeEn} • {preset.date}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'اسم الامتحان:' : 'Exam Name:'}
                </label>
                <input
                  type="text"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'تاريخ الامتحان:' : 'Exam Date:'}
                </label>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleApplySmartDefault}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{isAr ? 'اقتراح تلقائي ذكي' : 'Smart Auto-Suggest'}</span>
                </button>
                <button type="submit" className="btn-primary py-1.5 px-4 text-xs font-bold cursor-pointer">
                  {isAr ? 'حفظ التاريخ' : 'Save Date'}
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="flex items-baseline gap-2 mb-1.5">
                <span className="text-4xl font-black text-teal-600 dark:text-teal-400">
                  {daysRemaining}
                </span>
                <span className="text-sm font-bold text-slate-500">
                  {isAr ? 'يوماً متبقية على الموعد ⏳' : 'Days remaining ⏳'}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>
                  {isAr
                    ? `التاريخ المستهدف: ${new Date(`${examDate}T00:00:00`).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}`
                    : `Target Date: ${new Date(`${examDate}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`}
                </span>
              </p>

              <div className="p-3 bg-teal-50 dark:bg-teal-950/40 rounded-xl border border-teal-200 dark:border-teal-800 text-[11px] text-teal-900 dark:text-teal-200 flex items-center justify-between mb-2">
                <span>{isAr ? 'الهدف اليومي المقترح حسب الوقت المتبقي:' : 'Suggested daily pace:'}</span>
                <span className="font-bold">
                  {isAr ? `${suggestedDailyMcqs} سؤال MCQ يومياً` : `${suggestedDailyMcqs} MCQs / day`}
                </span>
              </div>
            </>
          )}
        </div>

        <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed pt-2 border-t border-teal-100/70 dark:border-teal-900/40 flex items-start gap-1">
          <Info className="w-3 h-3 shrink-0 mt-0.5 text-teal-500" />
          <span>{isAr ? OFFICIAL_SCHEDULE_DISCLAIMER_AR : OFFICIAL_SCHEDULE_DISCLAIMER_EN}</span>
        </p>
      </div>
    </div>
  );
}
