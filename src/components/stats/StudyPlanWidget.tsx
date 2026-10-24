'use client';

import React from 'react';
import Link from 'next/link';
import { Target, AlertTriangle, CheckCircle, ArrowRight, BookOpen, Brain, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { subjects } from '@/lib/sample-data';

interface StudyPlanWidgetProps {
  subjectMap: Record<string, { total: number; correct: number; sessions: number }>;
}

export default function StudyPlanWidget({ subjectMap }: StudyPlanWidgetProps) {
  const { language } = useLanguage();

  const performanceList = Object.entries(subjectMap).map(([id, data]) => {
    const sub = subjects.find((s) => s.id === id);
    const accuracy = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
    return {
      id,
      nameAr: sub?.nameAr || id,
      nameEn: sub?.nameEn || id,
      icon: sub?.icon || '📖',
      accuracy,
      total: data.total,
    };
  });

  const weakSubjects = performanceList.filter((s) => s.accuracy < 65 && s.total >= 5);
  const strongSubjects = performanceList.filter((s) => s.accuracy >= 80 && s.total >= 5);

  return (
    <div className="card p-6 mb-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-2xl bg-primary-100 dark:bg-primary-950/60 text-primary-600 flex items-center justify-center">
          <Brain className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {language === 'ar' ? '🧠 الخطة المقترحة وتحليل نقاط القوة والضعف' : '🧠 Smart Study Plan & Clinical Strengths'}
          </h3>
          <p className="text-xs text-slate-500">
            {language === 'ar'
              ? 'توجيهات ذكية مبنية على دقة إجاباتك السابقة لرفع مجموعك التراكمي'
              : 'Targeted actions based on your accuracy metrics to maximize your final score'}
          </p>
        </div>
      </div>

      {/* Strengths & Weaknesses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Weaknesses (Need Focus) */}
        <div className="p-4 rounded-2xl bg-red-50/60 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <span className="font-bold text-xs text-red-700 dark:text-red-400">
              {language === 'ar' ? '⚠️ مواد تحتاج لمراجعة مكثفة (أقل من 65%):' : '⚠️ Priority Review (< 65%):'}
            </span>
          </div>

          {weakSubjects.length > 0 ? (
            <div className="space-y-2">
              {weakSubjects.map((s) => (
                <div key={s.id} className="flex items-center justify-between text-xs p-2 rounded-xl bg-white dark:bg-slate-900 shadow-2xl">
                  <div className="flex items-center gap-2 font-bold">
                    <span>{s.icon}</span>
                    <span>{language === 'ar' ? s.nameAr : s.nameEn}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-red-600 font-black">{s.accuracy}%</span>
                    <Link
                      href={`/quiz?subject=${s.id}&mode=practice`}
                      className="px-2 py-0.5 rounded-lg bg-red-100 text-red-700 text-[10px] font-bold hover:bg-red-200"
                    >
                      {language === 'ar' ? 'تدريب مكثف' : 'Focus'}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 italic">
              {language === 'ar' ? 'ممتاز! لا توجد مواد تقل دقتها عن 65% حالياً.' : 'Great job! No subjects below 65% threshold.'}
            </p>
          )}
        </div>

        {/* Strengths (Mastered) */}
        <div className="p-4 rounded-2xl bg-green-50/60 dark:bg-green-950/20 border border-green-200 dark:border-green-900/40">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="font-bold text-xs text-green-700 dark:text-green-400">
              {language === 'ar' ? '🌟 نقاط القوة (أعلى من 80%):' : '🌟 Clinical Strengths (> 80%):'}
            </span>
          </div>

          {strongSubjects.length > 0 ? (
            <div className="space-y-2">
              {strongSubjects.map((s) => (
                <div key={s.id} className="flex items-center justify-between text-xs p-2 rounded-xl bg-white dark:bg-slate-900">
                  <div className="flex items-center gap-2 font-bold">
                    <span>{s.icon}</span>
                    <span>{language === 'ar' ? s.nameAr : s.nameEn}</span>
                  </div>
                  <span className="text-green-600 font-black">{s.accuracy}%</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 italic">
              {language === 'ar' ? 'حل المزيد من الأسئلة للوصول إلى مرحلة الإتقان التام.' : 'Continue practicing to achieve >80% mastery badges.'}
            </p>
          )}
        </div>
      </div>

      {/* Suggested Daily Schedule */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>{language === 'ar' ? 'جدول المذاكرة المقترح لليوم:' : 'Today\'s Recommended Action Plan:'}</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <span className="font-bold text-primary-600 block mb-1">
                {language === 'ar' ? '1. مراجعة متباعدة' : '1. Spaced Repetition'}
              </span>
              <p className="text-slate-500 text-[11px]">
                {language === 'ar' ? 'حل أسئلة الصندوق الأول في سجل الأخطاء.' : 'Clear Box 1 missed items.'}
              </p>
            </div>
            <Link href="/mistakes" className="text-primary-600 font-bold hover:underline mt-2 inline-block">
              {language === 'ar' ? 'فتح سجل الأخطاء ←' : 'Open Mistakes Log →'}
            </Link>
          </div>

          <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <span className="font-bold text-teal-600 block mb-1">
                {language === 'ar' ? '2. تدريب مادة جديدة' : '2. Module Practice'}
              </span>
              <p className="text-slate-500 text-[11px]">
                {language === 'ar' ? 'حل 30 سؤالاً في وضع التدريب الفوري.' : 'Solve 30 MCQs in Practice Mode.'}
              </p>
            </div>
            <Link href="/quiz" className="text-teal-600 font-bold hover:underline mt-2 inline-block">
              {language === 'ar' ? 'تخصيص اختبار ←' : 'Custom Quiz →'}
            </Link>
          </div>

          <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <span className="font-bold text-purple-600 block mb-1">
                {language === 'ar' ? '3. محاكاة امتحان' : '3. Exam Simulation'}
              </span>
              <p className="text-slate-500 text-[11px]">
                {language === 'ar' ? 'امتحان بوقت محدد 25 دقيقة لاختبار السرعة.' : 'Timed 25-min mock test.'}
              </p>
            </div>
            <Link href="/quiz?mode=exam" className="text-purple-600 font-bold hover:underline mt-2 inline-block">
              {language === 'ar' ? 'بدء الامتحان ←' : 'Start Exam →'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
