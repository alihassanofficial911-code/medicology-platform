'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ClipboardCheck,
  BarChart3,
  Brain,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Strikethrough,
  GraduationCap,
  Stethoscope,
  Target,
  Award,
  Lightbulb,
} from 'lucide-react';
import { subjects as defaultSubjects, years } from '@/lib/data/subjects';
import {
  resolveUniversityCurriculum,
  formatYearLevelLabel,
  getSubjectYearForUniversity,
} from '@/lib/data/universityCurricula';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { useAuth } from '@/context/AuthContext';
import ScrollReveal from '@/components/ui/ScrollReveal';
import TiltCard from '@/components/ui/TiltCard';
import SubjectIcon from '@/components/ui/SubjectIcon';
import { DAILY_CLINICAL_QUESTIONS } from '@/lib/data/dailyQuestions';
import dynamic from 'next/dynamic';

const WeakAreasCard = dynamic(() => import('@/components/quiz/WeakAreasCard'), {
  ssr: false,
});
const TestimonialsSection = dynamic(() => import('@/components/home/TestimonialsSection'), {
  ssr: false,
});
const AcademicTrustSection = dynamic(() => import('@/components/home/AcademicTrustSection'), {
  ssr: false,
});
const ResumeQuizBanner = dynamic(() => import('@/components/quiz/ResumeQuizBanner'), {
  ssr: false,
});
const InstallAppPrompt = dynamic(() => import('@/components/layout/InstallAppPrompt'), {
  ssr: false,
});


export default function HomePage() {
  const { language, t } = useLanguage();
  const { subjects: contextSubjects } = useContent();
  const { plans, getSubjectPrice } = useSubscription();
  const { user } = useAuth();
  const monthlyPlan = plans.find((p) => p.type === 'monthly_all');
  const yearlyPlan = plans.find((p) => p.type === 'yearly_year');
  const singleSubjectPrice = getSubjectPrice('anatomy') || 59;
  const [selectedYear, setSelectedYear] = useState<number>(1);

  useEffect(() => {
    if (user?.yearLevel && user.yearLevel >= 1 && user.yearLevel <= 6) {
      setSelectedYear(user.yearLevel);
    }
  }, [user?.yearLevel]);

  // ── CountUp hook for animated stats ──
  const useCountUp = (target: number, duration = 900) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const start = performance.now();
            const step = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              // ease-out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              setCount(Math.round(eased * target));
              if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [target, duration]);

    return { count, ref };
  };

  const stat1 = useCountUp(4800, 1000);
  const stat2 = useCountUp(16, 800);
  const stat3 = useCountUp(94, 900);

  // ── Daily Question Interactive State & Auto-Rotation ──
  const [questionIndex, setQuestionIndex] = useState(0);
  const [dailyDraft, setDailyDraft] = useState<number | null>(null);
  const [dailyRevealed, setDailyRevealed] = useState(false);
  const [dailyStrikes, setDailyStrikes] = useState<Record<number, boolean>>({});

  // Auto-rotate Question on every page load / refresh
  useEffect(() => {
    try {
      const total = DAILY_CLINICAL_QUESTIONS.length;
      if (total === 0) return;
      const storedLast = localStorage.getItem('med_last_qod_idx');
      let nextIdx = 0;
      if (storedLast !== null) {
        const parsed = parseInt(storedLast, 10);
        if (!isNaN(parsed) && parsed >= 0) {
          nextIdx = (parsed + 1) % total;
        } else {
          nextIdx = Math.floor(Math.random() * total);
        }
      } else {
        nextIdx = Math.floor(Math.random() * total);
      }
      setQuestionIndex(nextIdx);
      localStorage.setItem('med_last_qod_idx', String(nextIdx));
    } catch {
      setQuestionIndex(0);
    }
  }, []);

  const handleNextQuestion = () => {
    if (DAILY_CLINICAL_QUESTIONS.length === 0) return;
    const nextIdx = (questionIndex + 1) % DAILY_CLINICAL_QUESTIONS.length;
    setQuestionIndex(nextIdx);
    try {
      localStorage.setItem('med_last_qod_idx', String(nextIdx));
    } catch {}
    handleDailyReset();
  };

  const handleDailyReset = () => {
    setDailyDraft(null);
    setDailyRevealed(false);
    setDailyStrikes({});
  };

  const dailyQuestion = DAILY_CLINICAL_QUESTIONS[questionIndex] || DAILY_CLINICAL_QUESTIONS[0];

  const handleDailyOptionClick = (idx: number) => {
    if (dailyRevealed) return;
    if (dailyDraft === idx) {
      setDailyRevealed(true);
    } else {
      setDailyDraft(idx);
    }
  };

  const handleDailyOptionDoubleClick = (idx: number) => {
    if (dailyRevealed) return;
    setDailyDraft(idx);
    setDailyRevealed(true);
  };

  const handleDailyStrike = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setDailyStrikes((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const subjectsList = contextSubjects && contextSubjects.length > 0 ? contextSubjects : defaultSubjects;
  const activeCurriculum = user?.university ? resolveUniversityCurriculum(user.university) : null;
  const currentYearSubjectIds =
    activeCurriculum?.years[(selectedYear as 1 | 2 | 3 | 4 | 5 | 6) || 1]?.subjects ||
    years.find((y) => y.level === selectedYear)?.subjects ||
    [];
  const currentYearSubjects = currentYearSubjectIds
    .map((id) => subjectsList.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className="min-h-screen">
      {/* Resume Active Quiz Banner if student has an incomplete session */}
      <div className="max-w-5xl mx-auto px-4">
        <ResumeQuizBanner className="mb-3 sm:mb-4" />
        {user && <WeakAreasCard compact className="mb-3 sm:mb-4" />}
      </div>
      {/* ======================================================== */}
      {/* 1. Calm, Modern Hero Section (AMBOSS & Linear Inspired)   */}
      {/* ======================================================== */}
      <section className="relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/40 text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-slate-800">
        {/* 3D Ambient Glowing Mesh Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-teal-500/15 via-emerald-400/10 to-indigo-500/15 rounded-full blur-3xl opacity-80 dark:opacity-50 animate-float-slow" />
          <div className="absolute top-1/4 -right-24 w-[360px] h-[360px] bg-teal-400/10 dark:bg-teal-500/15 rounded-full blur-3xl animate-float-slow-reverse" />
          <div className="absolute bottom-4 -left-20 w-[340px] h-[340px] bg-indigo-400/10 dark:bg-indigo-600/15 rounded-full blur-3xl animate-float-slow" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 pt-28 sm:pt-32 md:pt-36 pb-10 md:pb-16 text-center">
          {/* Subtle Top Badge (Staggered 0ms) */}
          <div className="animate-sleek-in inline-flex items-center gap-1.5 md:gap-2 px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200/70 dark:border-teal-800/70 text-teal-800 dark:text-teal-300 text-[11px] md:text-xs font-bold mb-3 md:mb-6 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>
              {language === 'ar'
                ? 'Medicology — المنصة الطبية الذكية الأولى لطلاب الطب البشري في مصر'
                : 'Medicology — The #1 Smart Medical Platform for Egyptian Medical Students'}
            </span>
          </div>

          {/* Main H1 Title (Staggered 70ms) */}
          <h1
            className="animate-sleek-in text-xl sm:text-2xl md:text-5xl lg:text-6xl font-black mb-2 md:mb-5 text-slate-900 dark:text-white tracking-tight leading-snug md:leading-[1.2]"
            style={{ animationDelay: '70ms' }}
          >
            {language === 'ar'
              ? 'ذاكر بذكاء بطريقة الحالات الإكلينيكية، واضمن التفوق في امتحاناتك'
              : 'Master Clinical Vignettes & Excel in Egyptian Medical Exams'}
          </h1>

          {/* Concise Subtitle (Staggered 140ms) */}
          <p
            className="animate-sleek-in text-[11px] sm:text-xs md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-3 md:mb-8 font-normal leading-relaxed line-clamp-2 md:line-clamp-none"
            style={{ animationDelay: '140ms' }}
          >
            {language === 'ar'
              ? 'أكثر من 4,800 حالة إكلينيكية تدريبية وفقاً لمعايير USMLE و EMLE مع شروحات سريرية متقدمة وتظليل العلامات المفتاحية (Key Clues) لضمان الامتياز.'
              : 'Over 4,800+ USMLE & EMLE-style clinical case vignettes with differential rationales, key clue highlights, and high-yield mnemonics.'}
          </p>

          {/* Clean Action Buttons (Staggered 210ms with Tactile Scale) */}
          <div
            className="animate-sleek-in flex flex-col sm:flex-row gap-2 md:gap-3 justify-center items-center"
            style={{ animationDelay: '210ms' }}
          >
            <Link
              href="/subjects"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm md:text-base py-2 px-3.5 md:py-3.5 md:px-8 rounded-xl shadow-xs transition-all active:scale-[0.97] duration-200"
            >
              <span>{language === 'ar' ? 'ابدأ التدريب الآن' : 'Start Practicing Now'}</span>
              {language === 'ar' ? (
                <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
              ) : (
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              )}
            </Link>
            <Link
              href="/subjects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm md:text-base py-2 px-3.5 md:py-3.5 md:px-8 rounded-xl transition-all active:scale-[0.97] duration-200 shadow-xs"
            >
              <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>{language === 'ar' ? 'استعرض المواد الدراسية' : 'Explore Subjects'}</span>
            </Link>
          </div>

          {/* Horizontal Stats Bar (AMBOSS Style) — Staggered 280ms with 3D Float & Shimmer */}
          <div
            className="animate-sleek-in max-w-2xl mx-auto mt-5 md:mt-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md p-2.5 md:p-6 grid grid-cols-3 divide-x divide-x-reverse divide-slate-200 dark:divide-slate-800 animate-float-3d shimmer-sheen-beam"
            style={{ animationDelay: '280ms' }}
          >
            <div className="text-center px-1 sm:px-2" ref={stat1.ref}>
              <div className="text-lg sm:text-xl md:text-3xl font-black text-teal-600 dark:text-teal-400 tracking-tight">+{stat1.count.toLocaleString()}</div>
              <div className="text-[10px] sm:text-xs md:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-0.5 md:mt-1 leading-snug">
                {language === 'ar' ? 'حالة وسؤال إكلينيكي' : 'Clinical Questions'}
              </div>
            </div>
            <div className="text-center px-1 sm:px-2" ref={stat2.ref}>
              <div className="text-lg sm:text-xl md:text-3xl font-black text-teal-600 dark:text-teal-400 tracking-tight">{stat2.count}</div>
              <div className="text-[10px] sm:text-xs md:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-0.5 md:mt-1 leading-snug">
                {language === 'ar' ? 'مادة طبية شاملة' : 'Medical Subjects'}
              </div>
            </div>
            <div className="text-center px-1 sm:px-2" ref={stat3.ref}>
              <div className="text-lg sm:text-xl md:text-3xl font-black text-teal-600 dark:text-teal-400 tracking-tight">{stat3.count}</div>
              <div className="text-[10px] sm:text-xs md:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-0.5 md:mt-1 leading-snug">
                {language === 'ar' ? 'فصلاً وباباً دراسياً' : 'Curriculum Chapters'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 1.5 Interactive Question of the Day (Live Preview - All Devices)           */}
      {/* ========================================================================= */}
      {dailyQuestion && (
      <section className="block max-w-4xl mx-auto px-4 -mt-6 sm:-mt-8 mb-8 md:mb-12 relative z-20">
        <ScrollReveal>
          <div className="card p-3 sm:p-6 md:p-8 border-2 border-teal-500/50 bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl shadow-xl shadow-teal-500/15 dark:shadow-teal-950/40 ring-1 ring-teal-500/30 hover:shadow-teal-500/25 transition-all duration-300">
            {/* Header Badge */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 md:mb-4 pb-2 md:pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 md:w-8 md:h-8 rounded-lg md:rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-xs md:text-base shadow-sm">
                  🩺
                </span>
                <div>
                  <span className="text-[9px] md:text-[11px] font-extrabold uppercase tracking-wider text-teal-600 dark:text-teal-400 block">
                    {language === 'ar' ? 'جرّب بنفسك الآن (Live Preview)' : 'Interactive Live Preview'}
                  </span>
                  <h3 className="text-xs sm:text-base md:text-lg font-black text-slate-900 dark:text-white">
                    {language === 'ar' ? dailyQuestion.titleAr : dailyQuestion.titleEn}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] md:text-[11px] font-bold px-2 md:px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  {language === 'ar' ? dailyQuestion.subjectAr : dailyQuestion.subjectEn}
                </span>

                {/* Next Case Button */}
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-1 px-2 md:px-3 py-1 rounded-lg md:rounded-xl text-[10px] md:text-xs font-bold bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/60 dark:hover:bg-teal-900/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 transition-all hover:scale-105 active:scale-95 shadow-xs cursor-pointer"
                  title={language === 'ar' ? 'عرض حالة سريرية أخرى' : 'Next Clinical Case'}
                >
                  <RotateCcw className="w-3 h-3 md:w-3.5 md:h-3.5" />
                  <span>{language === 'ar' ? 'سؤال آخر' : 'Next Case'}</span>
                </button>

                {dailyRevealed && (
                  <button
                    type="button"
                    onClick={handleDailyReset}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    title={language === 'ar' ? 'إعادة تجربة السؤال' : 'Try Again'}
                  >
                    <RotateCcw className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Vignette Text */}
            <p className="text-xs md:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-semibold mb-3 md:mb-6 bg-slate-50 dark:bg-slate-800/50 p-2.5 md:p-4 rounded-xl md:rounded-2xl border border-slate-100 dark:border-slate-800">
              {language === 'ar' ? dailyQuestion.vignetteAr : dailyQuestion.vignetteEn}
            </p>

            {/* Options */}
            <div className="space-y-1.5 md:space-y-3 mb-3 md:mb-6">
              {(language === 'ar' ? dailyQuestion.optionsAr : dailyQuestion.optionsEn).map((opt, idx) => {
                const letter = language === 'ar' ? ['أ', 'ب', 'ج', 'د'][idx] : ['A', 'B', 'C', 'D'][idx];
                const isSelected = dailyDraft === idx;
                const isCorrect = idx === dailyQuestion.correctIndex;
                const isStruck = Boolean(dailyStrikes[idx]);

                let borderClass = 'border-slate-200 dark:border-slate-700 hover:border-teal-500/60';
                let bgClass = 'bg-white dark:bg-slate-800/80';
                let animClass = '';
                if (dailyRevealed) {
                  if (isCorrect) {
                    borderClass = 'border-green-500 bg-green-50/20 dark:bg-green-950/20 ring-2 ring-green-500/30';
                    animClass = 'animate-success-pop';
                  } else if (isSelected) {
                    borderClass = 'border-red-500 bg-red-50/20 dark:bg-red-950/20 ring-2 ring-red-500/30';
                    animClass = 'animate-error-shake';
                  } else {
                    borderClass = 'border-slate-200 dark:border-slate-700 opacity-60';
                  }
                } else if (isSelected) {
                  borderClass = 'border-teal-600 bg-teal-50/30 dark:bg-teal-950/30 ring-2 ring-teal-500/30';
                }

                return (
                  <div
                    key={idx}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleDailyOptionClick(idx)}
                    onDoubleClick={() => handleDailyOptionDoubleClick(idx)}
                    className={`relative overflow-hidden p-2 md:p-3.5 rounded-xl md:rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-2 md:gap-3 ${borderClass} ${bgClass} ${animClass} ${
                      isStruck ? 'opacity-40 line-through' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1 z-10">
                      <span
                        className={`w-5 h-5 md:w-7 md:h-7 rounded-md md:rounded-xl flex items-center justify-center text-[11px] md:text-xs font-bold flex-shrink-0 ${
                          dailyRevealed
                            ? isCorrect
                              ? 'bg-green-500 text-white'
                              : isSelected
                                ? 'bg-red-500 text-white'
                                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                            : isSelected
                              ? 'bg-teal-600 text-white shadow-sm'
                              : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="text-xs md:text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200">
                        {opt}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 md:gap-2 flex-shrink-0 z-10">
                      {dailyRevealed && isCorrect && (
                        <span className="text-[9px] md:text-[11px] font-bold px-1.5 md:px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 flex items-center gap-1">
                          <CheckCircle2 className="w-3 md:w-3.5 h-3 md:h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>{language === 'ar' ? 'الإجابة الصحيحة' : 'Correct'}</span>
                        </span>
                      )}
                      {dailyRevealed && isSelected && !isCorrect && (
                        <span className="text-[9px] md:text-[11px] font-bold px-1.5 md:px-2 py-0.5 rounded-md bg-red-100 text-red-800 dark:bg-red-950/80 dark:text-red-300 border border-red-300 dark:border-red-800 flex items-center gap-1">
                          <XCircle className="w-3 md:w-3.5 h-3 md:h-3.5 text-red-600 dark:text-red-400" />
                          <span>{language === 'ar' ? 'إجابتك' : 'Yours'}</span>
                        </span>
                      )}
                      {!dailyRevealed && (
                        <button
                          type="button"
                          onClick={(e) => handleDailyStrike(idx, e)}
                          title={language === 'ar' ? 'شطب الخيار' : 'Strike option'}
                          className="p-1 text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors"
                        >
                          <Strikethrough className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Row / Explanation */}
            {!dailyRevealed ? (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    if (dailyDraft !== null) setDailyRevealed(true);
                  }}
                  disabled={dailyDraft === null}
                  className={`w-full sm:w-auto px-4 py-2 md:px-6 md:py-2.5 rounded-xl font-bold text-xs md:text-sm transition-all shadow-sm inline-flex items-center justify-center gap-2 ${
                    dailyDraft !== null
                      ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/20 active:scale-95'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'ar' ? 'تأكيد الإجابة وعرض الشرح' : 'Submit & Reveal Explanation'}</span>
                </button>

                <span className="text-xs text-slate-500 dark:text-slate-400 hidden md:inline-flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>
                    {language === 'ar'
                      ? 'انقر مرتين (Double-Click) على الخيار لتأكيده فوراً'
                      : 'Double-click any option to submit immediately'}
                  </span>
                </span>
              </div>
            ) : (
              <div className="space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800 animate-slide-down">
                {/* Educational Objective Box */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-amber-500/10 dark:from-emerald-950/40 dark:via-teal-950/30 dark:to-amber-950/20 border-2 border-emerald-500 dark:border-emerald-600">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Target className="w-4 h-4 text-emerald-600 shrink-0" />
                    <h4 className="font-extrabold text-xs sm:text-sm text-emerald-900 dark:text-emerald-300">
                      {language === 'ar'
                        ? 'الخلاصة الامتحانية (Educational Objective / Bottom Line)'
                        : 'Educational Objective (Bottom Line):'}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold leading-relaxed text-emerald-950 dark:text-emerald-100">
                    {language === 'ar' ? dailyQuestion.objectiveAr : dailyQuestion.objectiveEn}
                  </p>
                </div>

                {/* Mnemonic Callout */}
                <div className="p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4 text-purple-600" />
                    <span className="text-xs font-bold text-purple-900 dark:text-purple-200">
                      {language === 'ar' ? 'وسيلة التذكر (High-Yield Mnemonic):' : 'High-Yield Mnemonic:'}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold bg-white dark:bg-slate-900 px-2.5 py-1 rounded-lg border border-purple-200 text-purple-900 dark:text-purple-300">
                    {language === 'ar' ? dailyQuestion.mnemonicAr : dailyQuestion.mnemonicEn}
                  </span>
                </div>

                {/* Call to Action: Explore Full Question Bank */}
                <div className="text-center pt-2">
                  <Link
                    href="/subjects"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 hover:underline"
                  >
                    <span>
                      {language === 'ar'
                        ? '🚀 تدرّب الآن على أكثر من +4,800 حالة وسؤال سريري في بنك الأسئلة ←'
                        : '🚀 Practice 4,800+ Clinical Cases in the Full Question Bank →'}
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>
      </section>
      )}

      {/* ======================================================== */}
      {/* 2. Merged Academic Years & Subjects Section (Interactive) */}
      {/* ======================================================== */}
      <section className="max-w-6xl mx-auto px-4 py-8 md:py-16">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-6 md:mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold mb-3">
              <GraduationCap className="w-3.5 h-3.5 text-teal-600" />
              <span>
                {activeCurriculum
                  ? language === 'ar'
                    ? activeCurriculum.badgeAr
                    : activeCurriculum.badgeEn
                  : language === 'ar'
                    ? 'كلية الطب البشري • السنوات 1–5 والامتياز'
                    : 'Human Medicine • Years 1–5 & Internship'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {language === 'ar' ? 'السنوات الدراسية (1–5) والامتياز' : 'Select Academic Year or Internship'}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-2">
              {activeCurriculum
                ? language === 'ar'
                  ? activeCurriculum.years[(selectedYear as 1 | 2 | 3 | 4 | 5 | 6) || 1]?.modulesSummaryAr
                  : activeCurriculum.years[(selectedYear as 1 | 2 | 3 | 4 | 5 | 6) || 1]?.modulesSummaryEn
                : language === 'ar'
                  ? 'مناهج الجامعات المصرية • السنوات 1–5 والامتياز واختبارات المعادلة (EMLE / USMLE)'
                  : 'Years 1–5 & Internship • Egyptian Medical Curricula & EMLE / USMLE'}
            </p>
          </div>

          {/* Horizontal Year Pills / Tabs */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 mb-6 md:mb-8 no-scrollbar">
            {years.map((year) => {
              const isSelected = selectedYear === year.level;
              return (
                <button
                  key={year.level}
                  onClick={() => setSelectedYear(year.level)}
                  className={`px-3 py-1.5 md:px-5 md:py-2.5 rounded-lg md:rounded-xl text-xs md:text-sm font-bold whitespace-nowrap transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                    isSelected
                      ? 'bg-teal-600 text-white shadow-xs shadow-teal-600/30'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {language === 'ar' ? year.nameAr : (year.shortNameEn || `Year ${year.level}`)}
                </button>
              );
            })}
          </div>

          {/* Selected Year Course Cards with Staggered Fluid Cascade (55ms) */}
          <div
            key={selectedYear}
            className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4"
          >
            {currentYearSubjects.map((subject, idx) => (
              <TiltCard
                key={subject.id}
                maxTilt={5}
                scale={1.02}
                className="rounded-xl md:rounded-2xl h-full"
              >
                <Link
                  href={`/subjects/${subject.id}`}
                  style={{ animationDelay: `${idx * 55}ms` }}
                  className="animate-sleek-in card-sleek bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl md:rounded-2xl p-3 md:p-5 flex flex-col justify-between h-full group cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2 md:mb-3">
                      <SubjectIcon subjectId={subject.id} size="sm" className="tilt-icon md:hidden" />
                      <SubjectIcon subjectId={subject.id} size="md" className="tilt-icon hidden md:inline-flex" />
                      <span className="text-[9px] md:text-[11px] font-semibold px-1.5 md:px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200/50 dark:border-teal-800/50">
                        {selectedYear === 6
                          ? language === 'ar'
                            ? 'امتياز / EMLE'
                            : 'Intern / EMLE'
                          : formatYearLevelLabel(
                              activeCurriculum
                                ? getSubjectYearForUniversity(subject.id, user?.university, subject.yearLevel)
                                : subject.yearLevel,
                              language,
                              true
                            )}
                      </span>
                    </div>
                    <h3 className="font-bold text-xs sm:text-sm md:text-base text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors line-clamp-1">
                      {language === 'ar' ? subject.nameAr : subject.nameEn}
                    </h3>
                    <p className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 mb-1 md:mb-2 font-medium line-clamp-1">
                      {language === 'ar' ? subject.nameEn : 'Curriculum Course'}
                    </p>
                    <p className="hidden md:line-clamp-2 text-[11px] md:text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3 md:mb-4">
                      {language === 'ar' ? subject.description : (subject.descriptionEn || subject.description)}
                    </p>
                  </div>

                  {/* Card Footer with Smooth Hover Arrow */}
                  <div className="pt-2 md:pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] md:text-xs">
                    <span className="font-bold text-[10px] md:text-xs text-teal-600 dark:text-teal-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 md:w-3.5 h-3 md:h-3.5" />
                      <span>{language === 'ar' ? '+300 سؤال' : '+300 Cases'}</span>
                    </span>
                    <span className="text-slate-400 font-medium text-[10px] md:text-xs flex items-center gap-1 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      <span>{subject.chapters.length} {language === 'ar' ? 'أبواب' : 'Chap.'}</span>
                      {language === 'ar' ? (
                        <ArrowLeft className="w-3 h-3 transition-transform duration-300 group-hover:-translate-x-1" />
                      ) : (
                        <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                      )}
                    </span>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>

          {/* View All Subjects Button */}
          <div className="mt-8 md:mt-10 text-center">
            <Link
              href="/subjects"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700 hover:underline"
            >
              <span>
                {language === 'ar'
                  ? 'عرض جميع المواد الـ 16 بالتفصيل'
                  : 'View All 16 Medical Subjects in Detail'}
              </span>
              {language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* ======================================================== */}
      {/* 3. Minimalist Features Section                           */}
      {/* ======================================================== */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-8 md:py-16 border-y border-slate-200/70 dark:border-slate-800">
        <ScrollReveal>
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                {language === 'ar' ? 'مميزات المنصة' : 'Platform Features'}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-2">
                {language === 'ar'
                  ? 'أدوات دراسية متكاملة مصممة خصيصاً لمساعدتك على ترسيخ المعرفة وتحقيق الامتياز'
                  : 'Integrated study tools engineered to reinforce clinical judgment and exam readiness'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-4">
              {[
                {
                  icon: BookOpen,
                  title: language === 'ar' ? 'وضع التدريب الفوري' : 'Instant Practice Mode',
                  desc: language === 'ar'
                    ? 'اعرف الإجابة وتفسير كل اختيار فوراً مع تظليل العلامات المفتاحية (Key Clues).'
                    : 'Get immediate differential rationales and key clues highlighted per option.',
                  iconBg: 'bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400',
                },
                {
                  icon: ClipboardCheck,
                  title: language === 'ar' ? 'محاكاة الامتحانات الواقعية' : 'Timed Exam Simulation',
                  desc: language === 'ar'
                    ? 'اختبر نفسك بوضع مطابق للامتحان الحقيقي بمؤقت زمني وتوزيع درجات ونتيجة نهائية.'
                    : 'Simulate high-stakes faculty exams with timed conditions and score breakdowns.',
                  iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400',
                },
                {
                  icon: BarChart3,
                  title: language === 'ar' ? 'تحليلات الأداء الدقيقة' : 'Performance Analytics',
                  desc: language === 'ar'
                    ? 'رصد مستمر لمستواك في كل مادة وتحديد نقاط القوة والموضوعات التي تحتاج تركيزاً.'
                    : 'Track mastery across disciplines and pinpoint topics requiring active review.',
                  iconBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400',
                },
                {
                  icon: Brain,
                  title: language === 'ar' ? 'سجل الأخطاء والمراجعة المتباعدة' : 'Spaced Repetition Mistakes',
                  desc: language === 'ar'
                    ? 'إعادة جدولة الأسئلة التي أخطأت فيها تلقائياً لتثبيتها في الذاكرة طويلة الأمد.'
                    : 'Automatically queue incorrect vignettes into Leitner spaced repetition boxes.',
                  iconBg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400',
                },
              ].map((f, idx) => {
                const Icon = f.icon;
                return (
                  <TiltCard key={idx} maxTilt={6} scale={1.02} className="h-full rounded-xl md:rounded-2xl">
                    <div className="card card-interactive p-3 md:p-6 border border-slate-200/80 dark:border-slate-800 hover:shadow-xl hover:shadow-slate-200/40 dark:hover:shadow-slate-950/40 transition-all duration-300 animate-stagger h-full flex flex-col justify-between" style={{ animationDelay: `${idx * 80}ms` }}>
                      <div>
                        <div className={`w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center mb-2.5 md:mb-4 ${f.iconBg} tilt-icon shadow-xs`}>
                          <Icon className="w-4 h-4 md:w-6 md:h-6" />
                        </div>
                        <h3 className="font-bold text-xs sm:text-sm md:text-base text-slate-900 dark:text-white mb-1 md:mb-2 line-clamp-1 md:line-clamp-none">
                          {f.title}
                        </h3>
                        <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 md:line-clamp-none">
                          {f.desc}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ======================================================== */}
      {/* 4. Streamlined Pricing Showcase                           */}
      {/* ======================================================== */}
      <section className="max-w-6xl mx-auto px-4 py-8 md:py-16">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3 border border-teal-200/60 dark:border-teal-800/60">
              <Award className="w-3.5 h-3.5 text-teal-600" />
              <span>{language === 'ar' ? 'باقات واشتراكات تناسبك' : 'Flexible Study Plans'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {language === 'ar' ? 'اختر خطة دراستك المناسبة' : 'Choose Your Medical Study Plan'}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-2">
              {language === 'ar'
                ? 'اشتراك ميسر يلبي احتياجات فترات دراستك ومراجعاتك بدون أي تكاليف خفية'
                : 'Transparent access for your academic semester without hidden commitments'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-6 max-w-5xl mx-auto mb-6 md:mb-8 pt-2 md:pt-6">
            {/* Plan 1: Single Subject */}
            <TiltCard maxTilt={5} scale={1.02} className="rounded-xl md:rounded-2xl h-full">
              <div className="card-sleek bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl md:rounded-2xl p-3.5 md:p-6 flex flex-col justify-between shadow-xs relative h-full">
                <div>
                  <div className="flex items-center justify-between mb-1.5 md:mb-2">
                    <span className="text-[10px] md:text-xs font-bold text-slate-500">
                      {language === 'ar' ? 'مادة واحدة' : 'Single Course'}
                    </span>
                    <span className="text-[10px] md:text-xs text-slate-400 font-medium">
                      {language === 'ar' ? 'صلاحية 90 يوم' : '90-Day Pass'}
                    </span>
                  </div>
                  <h3 className="text-sm md:text-lg font-bold mb-1.5 md:mb-2 text-slate-900 dark:text-white">
                    {language === 'ar' ? 'اشتراك المادة الواحدة' : 'Single Subject Pass'}
                  </h3>
                  <div className="flex items-baseline gap-1.5 md:gap-2 my-2 md:my-3">
                    <span className="text-xl md:text-3xl font-black text-slate-900 dark:text-white">
                      {singleSubjectPrice}
                    </span>
                    <span className="text-[11px] md:text-sm font-bold text-slate-500">
                      {language === 'ar' ? 'ج.م / 90 يوم' : 'EGP / 90 days'}
                    </span>
                    <span className="text-[10px] md:text-xs line-through text-slate-400">
                      100 {language === 'ar' ? 'ج.م' : 'EGP'}
                    </span>
                  </div>
                  <ul className="space-y-1.5 md:space-y-2.5 text-[11px] md:text-xs text-slate-600 dark:text-slate-400 mb-3 md:mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 md:w-4 h-3.5 md:h-4 text-teal-600 flex-shrink-0" />
                      <span>{language === 'ar' ? 'وصول كامل لمادة واحدة بجميع فصولها' : 'Full access to 1 chosen course'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 md:w-4 h-3.5 md:h-4 text-teal-600 flex-shrink-0" />
                      <span>{language === 'ar' ? '+300 سؤال إكلينيكي وشروحات تفصيلية' : '+300 vignettes with rationales'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 md:w-4 h-3.5 md:h-4 text-teal-600 flex-shrink-0" />
                      <span>{language === 'ar' ? 'صلاحية تدريب وتتبع لمدة 90 يوماً' : 'Full access for 90 days'}</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/pricing?plan=single_subject"
                  className="w-full text-center py-2 md:py-2.5 px-3 md:px-4 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-all active:scale-[0.97] duration-200"
                >
                  {language === 'ar' ? 'اختر مادتك واشترك' : 'Select Subject'}
                </Link>
              </div>
            </TiltCard>

            {/* Plan 2: All-Access Monthly (Featured) */}
            <TiltCard maxTilt={5} scale={1.03} className="rounded-xl md:rounded-2xl h-full">
              <div className="card-sleek bg-white dark:bg-slate-900 border-2 border-teal-500 rounded-xl md:rounded-2xl p-3.5 md:p-6 relative shadow-xl shadow-teal-500/20 ring-1 ring-teal-400/30 flex flex-col justify-between h-full">
                {/* Top Badge centered without clipping */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-600 text-white font-bold text-[10px] md:text-xs px-2.5 md:px-3.5 py-0.5 md:py-1 rounded-full shadow-sm flex items-center gap-1.5 whitespace-nowrap z-20">
                  <Sparkles className="w-3 md:w-3.5 h-3 md:h-3.5" />
                  <span>{language === 'ar' ? 'الأكثر طلباً بين الطلاب' : 'Most Popular Choice'}</span>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5 md:mb-2 mt-1">
                    <span className="text-[10px] md:text-xs font-bold text-teal-600">
                      {language === 'ar' ? 'جميع المواد الـ 16' : 'All 16 Subjects'}
                    </span>
                    <span className="text-[10px] md:text-xs text-teal-600 font-bold">
                      {language === 'ar' ? 'تجديد شهري مرن' : 'Monthly Pass'}
                    </span>
                  </div>
                  <h3 className="text-sm md:text-lg font-bold mb-1.5 md:mb-2 text-slate-900 dark:text-white">
                    {language === 'ar' ? 'الباقة الشهرية الشاملة' : 'All-Access Monthly Pass'}
                  </h3>
                  <div className="flex items-baseline gap-1.5 md:gap-2 my-2 md:my-3">
                    <span className="text-xl md:text-3xl font-black text-teal-600 dark:text-teal-400">
                      {monthlyPlan?.price || 149}
                    </span>
                    <span className="text-[11px] md:text-sm font-bold text-slate-500">
                      {language === 'ar' ? 'ج.م / شهر' : 'EGP / month'}
                    </span>
                    {monthlyPlan?.originalPrice && (
                      <span className="text-[10px] md:text-xs line-through text-slate-400">
                        {monthlyPlan.originalPrice} {language === 'ar' ? 'ج.م' : 'EGP'}
                      </span>
                    )}
                  </div>
                  <ul className="space-y-1.5 md:space-y-2.5 text-[11px] md:text-xs text-slate-600 dark:text-slate-400 mb-3 md:mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 md:w-4 h-3.5 md:h-4 text-teal-600 flex-shrink-0" />
                      <span>{language === 'ar' ? 'وصول غير محدود لجميع المواد الـ 16' : 'Unlimited access to all 16 subjects'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 md:w-4 h-3.5 md:h-4 text-teal-600 flex-shrink-0" />
                      <span>{language === 'ar' ? 'بنك الأسئلة بالكامل (+4,800 حالة)' : 'Full question bank (+4,800 cases)'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 md:w-4 h-3.5 md:h-4 text-teal-600 flex-shrink-0" />
                      <span>{language === 'ar' ? 'محاكاة لا محدودة للامتحانات وتتبع الأداء' : 'Unlimited timed mock exams'}</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/pricing?plan=monthly_all"
                  className="w-full text-center py-2 md:py-2.5 px-3 md:px-4 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-xs transition-all active:scale-[0.97] duration-200"
                >
                  {language === 'ar' ? 'اشترك في الباقة الشاملة' : 'Get All-Access Pass'}
                </Link>
              </div>
            </TiltCard>

            {/* Plan 3: Full Academic Year */}
            <TiltCard maxTilt={5} scale={1.02} className="rounded-xl md:rounded-2xl h-full">
              <div className="card-sleek bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl md:rounded-2xl p-3.5 md:p-6 flex flex-col justify-between shadow-xs relative h-full">
                <div>
                  <div className="flex items-center justify-between mb-1.5 md:mb-2">
                    <span className="text-[10px] md:text-xs font-bold text-teal-700 dark:text-teal-300">
                      {language === 'ar' ? 'أعلى توفير (365 يوم)' : 'Best Value (365 Days)'}
                    </span>
                    <span className="text-[10px] md:text-xs text-slate-400 font-medium">
                      {language === 'ar' ? 'سنة كاملة' : 'Full Year'}
                    </span>
                  </div>
                  <h3 className="text-sm md:text-lg font-bold mb-1.5 md:mb-2 text-slate-900 dark:text-white">
                    {language === 'ar' ? 'باقة العام الدراسي' : 'Academic Year Pass'}
                  </h3>
                  <div className="flex items-baseline gap-1.5 md:gap-2 my-2 md:my-3">
                    <span className="text-xl md:text-3xl font-black text-slate-900 dark:text-white">
                      {yearlyPlan?.price || 499}
                    </span>
                    <span className="text-[11px] md:text-sm font-bold text-slate-500">
                      {language === 'ar' ? 'ج.م / سنة' : 'EGP / year'}
                    </span>
                    {yearlyPlan?.originalPrice && (
                      <span className="text-[10px] md:text-xs line-through text-slate-400">
                        {yearlyPlan.originalPrice} {language === 'ar' ? 'ج.م' : 'EGP'}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] md:text-[11px] font-bold text-teal-600 dark:text-teal-400 mb-2">
                    {language === 'ar' ? 'توفير أكثر من 60% مقارنة بالاشتراك الشهري!' : 'Save over 60% compared to monthly plan!'}
                  </p>
                  <ul className="space-y-1.5 md:space-y-2.5 text-[11px] md:text-xs text-slate-600 dark:text-slate-400 mb-3 md:mb-6">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 md:w-4 h-3.5 md:h-4 text-teal-600 flex-shrink-0" />
                      <span>{language === 'ar' ? 'جميع مواد فرقتك الدراسية لمدة 365 يوماً' : 'All your year subjects for 365 days'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 md:w-4 h-3.5 md:h-4 text-teal-600 flex-shrink-0" />
                      <span>{language === 'ar' ? 'مراجعات الميدتيرم والفاينال والزمالة' : 'Midterm, final, and board reviews'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 md:w-4 h-3.5 md:h-4 text-teal-600 flex-shrink-0" />
                      <span>{language === 'ar' ? 'تحديثات مجانية مستمرة للأسئلة' : 'Continuous question updates'}</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/pricing?plan=yearly_year"
                  className="w-full text-center py-2.5 px-4 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-all active:scale-[0.97] duration-200"
                >
                  {language === 'ar' ? 'اشترك في باقة السنة' : 'Get Full Year Pass'}
                </Link>
              </div>
            </TiltCard>
          </div>

          <div className="text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-teal-600 dark:text-teal-400 font-bold text-xs sm:text-sm hover:underline"
            >
              <span>
                {language === 'ar'
                  ? 'استعرض كافة التفاصيل وطرق الدفع وأكواد التفعيل ←'
                  : 'View all pricing details, payment methods & promo codes →'}
              </span>
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Academic Sources & Peer Review */}
      <AcademicTrustSection />

      {/* Install Mobile App Dedicated Section (Mobile Only, auto-hides when installed) */}
      <div className="max-w-5xl mx-auto px-4 md:hidden">
        <ScrollReveal>
          <InstallAppPrompt variant="card" className="my-8" />
        </ScrollReveal>
      </div>

      {/* Student Testimonials */}
      <TestimonialsSection />
    </div>
  );
}
