'use client';

import React, { useState, useEffect } from 'react';
import { Flame, Clock, Calendar, CheckCircle2, Award, Sparkles, BookOpen } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { getFromStorage, saveToStorage } from '@/lib/utils';

export default function StreakAndCountdownWidget() {
  const { language } = useLanguage();
  const { user } = useAuth();

  // Streak state (bound to real user activity or quiz sessions)
  const [streakDays, setStreakDays] = useState<number>(() => {
    if (user?.streak) return user.streak;
    const history = getFromStorage<any[]>('quiz-history', []);
    if (!history || history.length === 0) return 0;
    return getFromStorage<number>('med_study_streak', Math.min(history.length, 5));
  });

  // Exam Countdown Date
  const [examDate, setExamDate] = useState<string>(() => {
    return getFromStorage<string>('med_exam_countdown_date', '2026-12-15');
  });
  const [examName, setExamName] = useState<string>(() => {
    return getFromStorage<string>('med_exam_name', 'امتحان الفاينال الشامل / البورد');
  });
  const [isEditingExam, setIsEditingExam] = useState(false);

  const daysRemaining = Math.max(
    0,
    Math.ceil((new Date(examDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  );

  const handleSaveExam = (e: React.FormEvent) => {
    e.preventDefault();
    saveToStorage('med_exam_countdown_date', examDate);
    saveToStorage('med_exam_name', examName);
    setIsEditingExam(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      {/* 1. Daily Streak Card */}
      <div className="card p-6 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent border border-amber-200 dark:border-amber-900/60 rounded-3xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/20 animate-pulse">
              <Flame className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                {language === 'ar' ? 'الاستمرارية اليومية' : 'Daily Study Streak'}
              </span>
              {streakDays > 0 ? (
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {streakDays} {language === 'ar' ? 'أيام متتالية 🔥' : 'Days in a Row 🔥'}
                </h3>
              ) : (
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  {language === 'ar' ? '0 أيام — ابدأ أول اختبار اليوم لتشعل حماسك! 🔥' : '0 Days — Start your first test today! 🔥'}
                </h3>
              )}
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 font-bold whitespace-nowrap">
            {streakDays > 0
              ? (language === 'ar' ? 'مستوى: منضبط 🌟' : 'Rank: Dedicated 🌟')
              : (language === 'ar' ? 'مستوى: في البداية 🚀' : 'Rank: Getting Started 🚀')}
          </span>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
          {language === 'ar'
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

      {/* 2. Exam Countdown Card */}
      <div className="card p-6 bg-gradient-to-br from-teal-500/10 via-primary-500/5 to-transparent border border-teal-200 dark:border-teal-900/60 rounded-3xl relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-600 to-primary-600 text-white flex items-center justify-center shadow-lg shadow-teal-500/20">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-teal-700 dark:text-teal-400">
                {language === 'ar' ? 'العد التنازلي للامتحان القادم' : 'Target Exam Countdown'}
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-snug">
                {examName}
              </h3>
            </div>
          </div>
          <button
            onClick={() => setIsEditingExam(!isEditingExam)}
            className="text-xs text-teal-600 dark:text-teal-400 hover:underline font-bold"
          >
            {isEditingExam ? (language === 'ar' ? 'إغلاق' : 'Close') : (language === 'ar' ? 'تعديل ⚙️' : 'Edit ⚙️')}
          </button>
        </div>

        {isEditingExam ? (
          <form onSubmit={handleSaveExam} className="space-y-3 mb-2 animate-fade-in text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">اسم الامتحان:</label>
              <input
                type="text"
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">تاريخ الامتحان:</label>
              <input
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
            </div>
            <button type="submit" className="btn-primary py-1.5 px-3 text-xs w-full font-bold">
              حفظ التاريخ
            </button>
          </form>
        ) : (
          <>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-black text-teal-600 dark:text-teal-400">
                {daysRemaining}
              </span>
              <span className="text-sm font-bold text-slate-500">
                {language === 'ar' ? 'يوماً متبقية على الموعد ⏳' : 'Days remaining ⏳'}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              {language === 'ar'
                ? `التاريخ المحدد: ${new Date(examDate).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}`
                : `Target Date: ${new Date(examDate).toLocaleDateString()}`}
            </p>

            <div className="p-3 bg-teal-50 dark:bg-teal-950/40 rounded-xl border border-teal-200 dark:border-teal-800 text-[11px] text-teal-900 dark:text-teal-200 flex items-center justify-between">
              <span>{language === 'ar' ? 'الهدف اليومي المقترح:' : 'Suggested daily pace:'}</span>
              <span className="font-bold">{language === 'ar' ? '30 سؤال MCQ يومياً' : '30 MCQs per day'}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
