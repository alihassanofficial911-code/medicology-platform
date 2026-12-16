'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Target,
  Sparkles,
  Play,
  AlertTriangle,
  BookOpen,
  LogIn,
  Lock,
  TrendingDown,
  Zap,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useQuiz } from '@/context/QuizContext';
import { useToast } from '@/context/ToastContext';
import { WeakAreasCardSkeleton } from '@/components/ui/SkeletonLoaders';

interface WeakAreaItem {
  subjectId: string;
  subjectNameAr: string;
  subjectNameEn: string;
  chapterId?: string;
  chapterNameAr?: string;
  chapterNameEn?: string;
  attempts: number;
  correct: number;
  wrong: number;
  accuracy: number;
}

interface WeakAreasPreviewData {
  emptyReason: 'no_track_questions' | 'insufficient_history' | null;
  weakChapters: WeakAreaItem[];
  weakSubjects: WeakAreaItem[];
  mistakeCount: number;
  totalAttempts: number;
  recommendedCount?: number;
}

interface WeakAreasCardProps {
  compact?: boolean;
  className?: string;
}

export default function WeakAreasCard({ compact = false, className = '' }: WeakAreasCardProps) {
  const router = useRouter();
  const { user, isLoggedIn } = useAuth();
  const { language } = useLanguage();
  const { startQuiz } = useQuiz();
  const toast = useToast();
  const isAr = language === 'ar';

  const [loading, setLoading] = useState(false);
  const [starting, setStarting] = useState(false);
  const [preview, setPreview] = useState<WeakAreasPreviewData | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const isLotusStudent = user?.facultyType === 'applied_health_lotus';
  const isUnverifiedLotus =
    isLotusStudent && user?.role !== 'admin' && user?.verificationStatus !== 'verified';

  const loadPreview = useCallback(async () => {
    if (!isLoggedIn || isUnverifiedLotus) {
      setPreview(null);
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/quiz/weak-areas?preview=1', { cache: 'no-store' });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          setPreview(null);
          return;
        }
        throw new Error('Failed to load weak areas');
      }
      const data = await res.json();
      if (data.success) {
        setPreview({
          emptyReason: data.emptyReason ?? null,
          weakChapters: Array.isArray(data.weakChapters) ? data.weakChapters : [],
          weakSubjects: Array.isArray(data.weakSubjects) ? data.weakSubjects : [],
          mistakeCount: Number(data.mistakeCount || 0),
          totalAttempts: Number(data.totalAttempts || 0),
          recommendedCount: Number(data.recommendedCount || 15),
        });
      }
    } catch {
      setErrorMsg(
        isAr
          ? 'تعذر تحميل تحليل نقاط الضعف حالياً.'
          : 'Could not load weak-areas analysis right now.'
      );
    } finally {
      setLoading(false);
    }
  }, [isLoggedIn, isUnverifiedLotus, isAr]);

  useEffect(() => {
    loadPreview();
  }, [loadPreview]);

  const handleStartWeakQuiz = async () => {
    if (starting) return;
    setStarting(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/quiz/weak-areas?count=15', { cache: 'no-store' });
      const data = await res.json();

      if (!res.ok) {
        const msg =
          data?.error ||
          (isAr ? 'تعذر بدء اختبار نقاط الضعف حالياً' : 'Unable to start weak-areas quiz');
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }

      if (!data.questions || data.questions.length === 0) {
        const emptyMsg =
          data.emptyReason === 'no_track_questions'
            ? isAr
              ? 'يجري تحديث محتوى هذا المسار وإضافة الأسئلة تباعاً.'
              : 'Questions for your current track are being updated progressively.'
            : isAr
            ? 'لا توجد محاولات كافية بعد لتحليل نقاط ضعفك — ابدأ اختباراً تدريبياً أولاً!'
            : 'Not enough attempt history yet — complete a quick practice quiz first!';
        toast.info(emptyMsg);
        setPreview((prev) =>
          prev
            ? { ...prev, emptyReason: data.emptyReason || 'insufficient_history' }
            : {
                emptyReason: data.emptyReason || 'insufficient_history',
                weakChapters: [],
                weakSubjects: [],
                mistakeCount: 0,
                totalAttempts: 0,
              }
        );
        return;
      }

      const firstSubId = data.questions[0]?.subjectId || 'weak-areas-adaptive';
      const started = startQuiz(
        {
          mode: 'practice',
          subjectId: firstSubId,
          subjectNameAr: isAr
            ? 'تدريب نقاط الضعف الذكي (15 سؤالاً)'
            : 'Smart Weak-Areas Adaptive Quiz',
          questionCount: data.questions.length,
        },
        data.questions
      );

      if (started) {
        if (data.isFreeTrial && data.freeTrialLimit) {
          toast.info(
            isAr
              ? `تم تجهيز ${data.questions.length} أسئلة (الحد التجريبي المجاني)`
              : `Prepared ${data.questions.length} targeted questions (free trial limit)`
          );
        } else {
          toast.success(
            isAr
              ? `تم تجهيز جلسة ذكية من ${data.questions.length} سؤالاً لنقاط ضعفك!`
              : `Adaptive ${data.questions.length}-question weak-areas quiz ready!`
          );
        }
        router.push('/quiz/session');
      } else {
        toast.error(isAr ? 'تعذر بدء الجلسة، حاول مرة أخرى' : 'Failed to start quiz session');
      }
    } catch {
      toast.error(isAr ? 'حدث خطأ في الاتصال بالخادم' : 'Network error starting adaptive quiz');
    } finally {
      setStarting(false);
    }
  };

  if (loading) {
    return <WeakAreasCardSkeleton />;
  }

  // Guest State
  if (!isLoggedIn) {
    return (
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        className={`card p-5 sm:p-6 rounded-2xl border border-rose-200/80 dark:border-rose-900/50 bg-gradient-to-br from-rose-50/80 via-white to-amber-50/50 dark:from-rose-950/30 dark:via-slate-900 dark:to-amber-950/20 ${className}`}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 mb-1">
                <Sparkles className="w-3 h-3" />
                {isAr ? 'تدريب تكيفي ذكي' : 'Adaptive Engine'}
              </span>
              <h3 className="font-black text-base sm:text-lg text-slate-900 dark:text-white">
                {isAr
                  ? 'تدريب نقاط الضعف الذكي (15 سؤالاً)'
                  : 'Smart Weak-Areas Quiz (15 Questions)'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                {isAr
                  ? 'سجّل دخولك ليقوم المحرك الذكي بتحليل أخطائك وأقل الشباتر دقة وتوليد اختبار مركز يرفع مستواك.'
                  : 'Sign in so our adaptive engine analyzes your mistakes and weakest chapters to generate a targeted 15-question drill.'}
              </p>
            </div>
          </div>
          <Link
            href="/login?redirect=/quiz?tab=weak_areas"
            className="shrink-0 w-full sm:w-auto px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>{isAr ? 'تسجيل الدخول' : 'Sign In'}</span>
          </Link>
        </div>
      </div>
    );
  }

  // Unverified Lotus Gate
  if (isUnverifiedLotus) {
    return (
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        className={`card p-5 sm:p-6 rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 ${className}`}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
              {isAr ? 'توثيق الهوية الجامعية مطلوب' : 'University ID Verification Required'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              {isAr
                ? 'بعد اعتماد توثيق الهوية الجامعية، سيتيح المحرك الذكي تتبع أدائك وتوليد اختبارات نقاط الضعف المخصصة لقسمك.'
                : 'Once your University ID is verified, adaptive weak-areas quizzes will unlock for your department.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Empty States (No Lotus questions yet OR Insufficient Attempt History)
  if (!preview || preview.emptyReason) {
    const isNoTrackQuestions = preview?.emptyReason === 'no_track_questions';
    return (
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        className={`card p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 ${className}`}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-teal-500/15 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
              {isNoTrackQuestions ? <BookOpen className="w-5 h-5" /> : <Target className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-black text-base text-slate-900 dark:text-white">
                {isNoTrackQuestions
                  ? isAr
                    ? 'يجري تحديث محتوى المقررات تباعاً'
                    : 'Course Question Bank Updating Progressively'
                  : isAr
                  ? 'ابدأ أول اختبار لتفعيل تحليل نقاط الضعف'
                  : 'Complete a Practice Quiz to Unlock Weak-Areas'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {isNoTrackQuestions
                  ? isAr
                    ? 'يجري تحديث محتوى مقررات قسم تكنولوجيا الأشعة بجامعة اللوتس وإضافة الأسئلة المعتمدة تباعاً. يمكنك استعراض المقررات المتاحة الآن.'
                    : 'Questions for Lotus Radiology Technology courses are being updated progressively. You can browse available course pages in the meantime.'
                  : isAr
                  ? 'بمجرد إنهاء أول جلسة تدريب، نحدد الشباتر الأقل دقة والأسئلة التي أخطأت فيها لبناء جلسة ذكية من 15 سؤالاً.'
                  : 'As soon as you finish your first practice session, we rank your lowest-accuracy chapters and missed questions into a targeted 15-question drill.'}
              </p>
              {errorMsg && (
                <p className="text-xs text-rose-600 dark:text-rose-400 mt-2 font-semibold">{errorMsg}</p>
              )}
            </div>
          </div>
          <Link
            href={isNoTrackQuestions ? '/subjects?faculty=applied_health_lotus' : '/subjects'}
            className="shrink-0 w-full sm:w-auto px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span>{isAr ? 'تصفح المواد المتاحة' : 'Browse Courses'}</span>
          </Link>
        </div>
      </div>
    );
  }

  const displayAreas =
    preview.weakChapters.length > 0
      ? preview.weakChapters.slice(0, compact ? 2 : 3)
      : preview.weakSubjects.slice(0, compact ? 2 : 3);

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`card p-5 sm:p-6 rounded-2xl border-2 border-rose-200/90 dark:border-rose-900/60 bg-gradient-to-br from-rose-50/80 via-white to-orange-50/40 dark:from-rose-950/30 dark:via-slate-900 dark:to-orange-950/20 shadow-md ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-500 text-white flex items-center justify-center shadow-md shadow-rose-500/25 shrink-0">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-1.5 mb-1">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                <Zap className="w-3 h-3" />
                {isAr ? 'خوارزمية تكيفية ذكية' : 'Smart Adaptive'}
              </span>
              {preview.mistakeCount > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="w-3 h-3" />
                  {isAr
                    ? `${preview.mistakeCount} أخطاء سابقة ذات أولوية`
                    : `${preview.mistakeCount} priority mistakes`}
                </span>
              )}
            </div>
            <h3 className="font-black text-base sm:text-lg text-slate-900 dark:text-white leading-tight">
              {isAr
                ? 'تدريب نقاط الضعف الذكي (15 سؤالاً)'
                : 'Smart Weak-Areas Quiz (15 Questions)'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {isAr
                ? 'أسئلة منتقاة تلقائياً من أخطائك السابقة ثم الشباتر الأقل دقة ضمن مسارك الحالي.'
                : 'Auto-curated from your previous mistakes and lowest-accuracy chapters in your track.'}
            </p>
          </div>
        </div>
      </div>

      {/* Weakest Chapters / Subjects Chips */}
      {displayAreas.length > 0 && (
        <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-2.5 mb-4`}>
          {displayAreas.map((area, idx) => (
            <div
              key={`${area.subjectId}-${area.chapterId || idx}`}
              className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {area.chapterId
                    ? isAr
                      ? area.chapterNameAr
                      : area.chapterNameEn
                    : isAr
                    ? area.subjectNameAr
                    : area.subjectNameEn}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {area.chapterId
                    ? isAr
                      ? area.subjectNameAr
                      : area.subjectNameEn
                    : isAr
                    ? `${area.attempts} محاولة`
                    : `${area.attempts} attempts`}
                </div>
              </div>
              <span
                dir="ltr"
                className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg text-xs font-black shrink-0 ${
                  area.accuracy < 50
                    ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300'
                    : area.accuracy < 75
                    ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300'
                    : 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                <TrendingDown className="w-3 h-3" />
                {area.accuracy}%
              </span>
            </div>
          ))}
        </div>
      )}

      {errorMsg && (
        <p className="text-xs text-rose-600 dark:text-rose-400 mb-3 font-semibold">{errorMsg}</p>
      )}

      <button
        type="button"
        onClick={handleStartWeakQuiz}
        disabled={starting}
        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-700 hover:to-orange-700 text-white font-black text-xs sm:text-sm shadow-md shadow-rose-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
      >
        <Play className="w-4 h-4 fill-current" />
        <span>
          {starting
            ? isAr
              ? 'جارٍ تجهيز أسئلة نقاط ضعفك...'
              : 'Building your adaptive drill...'
            : isAr
            ? 'ابدأ تدريب نقاط الضعف الآن (حتى 15 سؤالاً)'
            : 'Start Smart Weak-Areas Quiz (Up to 15 Qs)'}
        </span>
      </button>
    </div>
  );
}
