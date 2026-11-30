'use client';

import React from 'react';
import Link from 'next/link';
import { Play, RotateCcw, Clock } from 'lucide-react';
import { useQuiz } from '@/context/QuizContext';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';

interface ResumeQuizBannerProps {
  className?: string;
}

export default function ResumeQuizBanner({ className = '' }: ResumeQuizBannerProps) {
  const { activeSessionSummary, clearActiveSession } = useQuiz();
  const { language } = useLanguage();
  const { getSubjectById } = useContent();
  const isAr = language === 'ar';

  if (!activeSessionSummary) {
    return null;
  }

  const { subjectId, subjectNameAr, totalQuestions, currentIndex, answeredCount, mode } = activeSessionSummary;
  const subject = getSubjectById(subjectId);
  const subjectDisplayName = isAr
    ? (subject?.nameAr || subjectNameAr)
    : (subject?.nameEn || (subjectId === 'emle-clinical-mock' ? 'EMLE Clinical Mock' : subjectId === 'usmle-step1-mock' ? 'USMLE Step 1 Mock' : subjectNameAr));

  return (
    <div
      className={`w-full mt-3 sm:mt-4 bg-gradient-to-r from-teal-500/15 via-emerald-500/10 to-amber-500/10 dark:from-teal-950/40 dark:via-emerald-950/30 dark:to-amber-950/20 border-2 border-teal-500/30 dark:border-teal-700/50 rounded-2xl p-4 sm:p-5 shadow-sm animate-fade-in flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${className}`}
    >
      <div className="flex items-start sm:items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-teal-600/20">
          <Clock className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
              {isAr
                ? `لديك جلسة اختبار قيد التقدم في ${subjectDisplayName}`
                : `Test session in progress in ${subjectDisplayName}`}
            </h4>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
              {isAr
                ? `السؤال ${currentIndex} من ${totalQuestions}`
                : `Question ${currentIndex} of ${totalQuestions}`}
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              ({mode === 'exam' ? (isAr ? 'امتحان بعداد وقت' : 'Timed Exam') : (isAr ? 'وضع التدريب' : 'Practice Mode')})
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400">
            {isAr
              ? `أجبت على ${answeredCount} من ${totalQuestions} سؤالاً. يمكنك العودة وإكمال الاختبار من حيث توقفت مباشرة.`
              : `You have answered ${answeredCount} of ${totalQuestions} questions. Resume where you left off or start a fresh session.`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 flex-shrink-0 self-end sm:self-center">
        <button
          onClick={clearActiveSession}
          className="px-3 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
          title={isAr ? 'إلغاء الجلسة السابقة والبدء من جديد' : 'Clear session and start fresh'}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{isAr ? 'بدء جلسة جديدة' : 'Start Fresh'}</span>
        </button>

        <Link
          href="/quiz/session"
          className="px-4 py-2 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-sm flex items-center gap-1.5 transition-all active:scale-95"
        >
          <Play className="w-3.5 h-3.5 fill-white" />
          <span>{isAr ? 'استئناف الاختبار الآن ←' : 'Resume Quiz Now →'}</span>
        </Link>
      </div>
    </div>
  );
}
