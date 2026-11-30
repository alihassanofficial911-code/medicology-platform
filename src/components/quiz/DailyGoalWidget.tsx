'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Target, Shield, ShieldCheck, Flame, Sparkles, Check, ChevronRight, Award } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';

export interface DailyGoalData {
  date: string;
  target: number;
  completed: number;
  shieldActive: boolean;
}

const STORAGE_KEY = 'medicology_daily_goal';
export const TARGET_PRESETS = [10, 20, 30, 50];

export function getDailyGoalData(): DailyGoalData {
  if (typeof window === 'undefined') {
    return { date: '', target: 20, completed: 0, shieldActive: false };
  }
  try {
    const today = new Date().toISOString().slice(0, 10);
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.date === today) {
          return {
            date: today,
            target: Number(parsed.target || 20),
            completed: Number(parsed.completed || 0),
            shieldActive: Boolean(parsed.completed >= (parsed.target || 20)),
          };
        }
        // New day: retain target, reset completed
        return {
          date: today,
          target: Number(parsed.target || 20),
          completed: 0,
          shieldActive: false,
        };
      }
    }
    return { date: today, target: 20, completed: 0, shieldActive: false };
  } catch {
    return { date: new Date().toISOString().slice(0, 10), target: 20, completed: 0, shieldActive: false };
  }
}

export function recordQuestionForDailyGoal(): DailyGoalData {
  if (typeof window === 'undefined') {
    return { date: '', target: 20, completed: 1, shieldActive: false };
  }
  try {
    const current = getDailyGoalData();
    const today = new Date().toISOString().slice(0, 10);
    const newCompleted = current.completed + 1;
    const newShieldActive = newCompleted >= current.target;
    const updated: DailyGoalData = {
      date: today,
      target: current.target,
      completed: newCompleted,
      shieldActive: newShieldActive,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('medicology_daily_goal_updated'));
    return updated;
  } catch {
    return { date: '', target: 20, completed: 1, shieldActive: false };
  }
}

interface DailyGoalWidgetProps {
  mode?: 'full' | 'compact' | 'pill';
  className?: string;
}

export default function DailyGoalWidget({
  mode = 'full',
  className = '',
}: DailyGoalWidgetProps) {
  const { language } = useLanguage();
  const isArabic = language === 'ar';

  const [goal, setGoal] = useState<DailyGoalData>({
    date: '',
    target: 20,
    completed: 0,
    shieldActive: false,
  });

  const [showTargetPicker, setShowTargetPicker] = useState(false);

  // Sync state from storage
  const syncGoal = useCallback(() => {
    setGoal(getDailyGoalData());
  }, []);

  useEffect(() => {
    syncGoal();
    const handleUpdate = () => syncGoal();
    window.addEventListener('medicology_daily_goal_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('medicology_daily_goal_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, [syncGoal]);

  const handleSetTarget = (target: number) => {
    try {
      const updated: DailyGoalData = {
        ...goal,
        target,
        shieldActive: goal.completed >= target,
      };
      setGoal(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event('medicology_daily_goal_updated'));
      setShowTargetPicker(false);
    } catch {}
  };

  const percentage = Math.min(100, Math.round((goal.completed / Math.max(1, goal.target)) * 100));
  const isComplete = percentage >= 100;
  const remaining = Math.max(0, goal.target - goal.completed);

  // SVG circular ring geometry
  const radius = mode === 'pill' ? 12 : 28;
  const stroke = mode === 'pill' ? 2.5 : 5;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // --- Compact Pill Mode (For Navbar / Session Header) ---
  if (mode === 'pill') {
    return (
      <div className={cn('relative inline-flex items-center', className)}>
        <button
          type="button"
          onClick={() => setShowTargetPicker(!showTargetPicker)}
          className={cn(
            'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all border shadow-xs',
            isComplete
              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-400/40 ring-1 ring-emerald-400/30'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-500/30'
          )}
          title={
            isComplete
              ? isArabic
                ? 'درع حماية السلسلة اليومية مفعل! 🛡️'
                : 'Daily Streak Shield Active! 🛡️'
              : isArabic
              ? `الهدف اليومي: ${goal.completed}/${goal.target} سؤالاً`
              : `Daily Goal: ${goal.completed}/${goal.target} Qs`
          }
        >
          {/* Mini Ring */}
          <div className="relative w-5 h-5 flex items-center justify-center">
            <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
              <circle
                stroke="currentColor"
                fill="transparent"
                strokeWidth={stroke}
                className="text-slate-200 dark:text-slate-700"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              <circle
                stroke={isComplete ? '#10b981' : '#0d9488'}
                fill="transparent"
                strokeWidth={stroke}
                strokeDasharray={`${circumference} ${circumference}`}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
            </svg>
            {isComplete && (
              <ShieldCheck className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400 absolute" />
            )}
          </div>

          <span className="font-mono text-[11px] font-bold">
            {goal.completed}/{goal.target}
          </span>

          {isComplete ? (
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Target className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
          )}
        </button>

        {/* Dropdown for Target Picker */}
        {showTargetPicker && (
          <div
            className="absolute top-full mt-2 end-0 z-50 w-52 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl animate-scale-up"
            dir={isArabic ? 'rtl' : 'ltr'}
          >
            <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center justify-between">
              <span>{isArabic ? 'تخصيص هدف اليوم' : 'Set Daily Goal'}</span>
              <span className="text-[10px] text-slate-400 font-mono">{percentage}%</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 mb-2">
              {TARGET_PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handleSetTarget(p)}
                  className={cn(
                    'py-1 rounded-lg text-xs font-bold transition-all border',
                    goal.target === p
                      ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-slate-500 leading-tight">
              {isArabic
                ? 'إكمال الهدف اليومي يفعّل درع حماية الـ Streak تلقائياً!'
                : 'Completing your goal activates the Streak Protection Shield!'}
            </p>
          </div>
        )}
      </div>
    );
  }

  // --- Full Widget Mode (Homepage, Quiz Setup) ---
  return (
    <div
      className={cn(
        'card p-5 sm:p-6 rounded-3xl border transition-all relative overflow-hidden',
        isComplete
          ? 'bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border-emerald-300/80 dark:border-emerald-800/80 shadow-md ring-1 ring-emerald-500/20'
          : 'bg-gradient-to-br from-teal-500/10 via-slate-500/5 to-transparent border-teal-200/80 dark:border-slate-800 shadow-xs',
        className
      )}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left Side: Circular Ring + Text */}
        <div className="flex items-center gap-4">
          {/* Progress Ring */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center">
            <svg height={radius * 2} width={radius * 2} className="transform -rotate-90 w-full h-full">
              <circle
                stroke="currentColor"
                fill="transparent"
                strokeWidth={stroke}
                className="text-slate-100 dark:text-slate-800"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              <circle
                stroke={isComplete ? '#10b981' : '#0d9488'}
                fill="transparent"
                strokeWidth={stroke}
                strokeDasharray={`${circumference} ${circumference}`}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                className="transition-all duration-700 ease-out"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              {isComplete ? (
                <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-500 animate-bounce" />
              ) : (
                <>
                  <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-white font-mono">
                    {percentage}%
                  </span>
                  <span className="text-[9px] text-slate-400 uppercase font-semibold">
                    {isArabic ? 'إنجاز' : 'Done'}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Goal Information & Status */}
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                <Target className="w-3 h-3 text-teal-600" />
                <span>{isArabic ? 'الهدف السريري اليومي' : 'Daily Clinical Goal'}</span>
              </span>

              {isComplete && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700 animate-pulse">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  <span>{isArabic ? 'درع الـ Streak مفعل!' : 'Streak Shield Active!'}</span>
                </span>
              )}
            </div>

            <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <span>
                {isArabic
                  ? `هدف اليوم: ${goal.completed} / ${goal.target} سؤالاً`
                  : `Daily Goal: ${goal.completed} / ${goal.target} Questions`}
              </span>
            </h3>

            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
              {isComplete
                ? isArabic
                  ? '🎉 أحسنت صنعاً يا دكتور! تم حماية سلسلتك اليومية بدرع الأمان بنجاح.'
                  : '🎉 Outstanding work! Your daily study streak is now fully shielded from breaks.'
                : remaining === 1
                ? isArabic
                  ? 'سؤال واحد فقط يفصلك عن تفعيل درع حماية سلسلتك لليوم! ⚡'
                  : 'Only 1 question remaining to unlock today’s Streak Shield! ⚡'
                : isArabic
                ? `تبقّى ${remaining} سؤالاً لتحقيق هدفك وتفعيل درع حماية الـ Streak.`
                : `${remaining} questions left to hit your goal and activate the Streak Shield.`}
            </p>
          </div>
        </div>

        {/* Right Side: Target Customization Pills */}
        <div className="flex flex-col items-start sm:items-end justify-center gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {isArabic ? 'تعديل هدف اليوم:' : 'Adjust Target:'}
          </div>
          <div className="flex items-center gap-1.5">
            {TARGET_PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handleSetTarget(p)}
                className={cn(
                  'px-3 py-1 rounded-xl text-xs font-bold transition-all border cursor-pointer',
                  goal.target === p
                    ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                )}
              >
                {p} {isArabic ? 'سؤال' : 'Q'}
              </button>
            ))}
          </div>

          <Link
            href="/quiz"
            className="mt-1 text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1"
          >
            <span>{isArabic ? 'ابدأ جلسة لحل الأسئلة' : 'Practice Questions'}</span>
            <ChevronRight className={cn('w-3.5 h-3.5', isArabic && 'rotate-180')} />
          </Link>
        </div>
      </div>
    </div>
  );
}
