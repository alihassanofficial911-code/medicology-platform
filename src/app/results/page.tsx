'use client';

import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  Flag,
  Clock,
  Trophy,
  Share2,
  RotateCcw,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Bookmark,
  ArrowRight,
  Printer,
  Camera,
  Sparkles,
} from 'lucide-react';
import { useQuiz } from '@/context/QuizContext';
import { useLanguage } from '@/context/LanguageContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { getQuestionById } from '@/lib/sample-data';
import { subjects } from '@/lib/data/subjects';

const ConfettiBurst = dynamic(() => import('@/components/ui/ConfettiBurst'), { ssr: false });
const StoryShareModal = dynamic(() => import('@/components/quiz/StoryShareModal'), { ssr: false });
import {
  formatTime,
  getScoreColor,
  getScoreLabel,
  getDifficultyLabel,
  getDifficultyColor,
  getFromStorage,
  saveToStorage,
  cleanQuestionText,
} from '@/lib/utils';

export default function ResultsPage() {
  const router = useRouter();
  const { session, getResults, getQuestions, resetQuiz, startQuiz } = useQuiz();
  const { language, t } = useLanguage();
  const { user } = useAuth();
  const toast = useToast();
  const { hasAccessToSubject } = useSubscription();
  const [showQuestions, setShowQuestions] = useState(true);
  const [filter, setFilter] = useState<'all' | 'correct' | 'wrong' | 'unanswered' | 'flagged'>('all');
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);
  const [copiedChallenge, setCopiedChallenge] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [showStoryModal, setShowStoryModal] = useState(false);

  const handleChallengeFriend = () => {
    if (!results || !results.questionResults.length || !session) return;
    const qIds = results.questionResults.map((qr) => qr.questionId).join(',');
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://med-question-bank.vercel.app';
    const challengeUrl = `${origin}/quiz?challenge=${encodeURIComponent(qIds)}&challengerScore=${results.score}&subject=${encodeURIComponent(session.subjectId || '')}&title=${encodeURIComponent(subjectDisplayName)}`;

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(challengeUrl).then(() => {
        setCopiedChallenge(true);
        toast.success(
          language === 'ar' ? 'تم نسخ رابط التحدي!' : 'Challenge link copied!',
          language === 'ar' ? 'أرسله لصديقك الآن على واتساب أو تيليجرام' : 'Share it with your friend to compete'
        );
        setTimeout(() => setCopiedChallenge(false), 3500);
      }).catch(() => {
        prompt(language === 'ar' ? 'انسخ رابط التحدي التالي وأرسله لصديقك:' : 'Copy this challenge link:', challengeUrl);
      });
    } else {
      prompt(language === 'ar' ? 'انسخ رابط التحدي التالي وأرسله لصديقك:' : 'Copy this challenge link:', challengeUrl);
    }
  };

  const results = useMemo(() => getResults(), [getResults]);
  const questions = useMemo(() => getQuestions(), [getQuestions]);

  useEffect(() => {
    if (!results || !session) {
      router.push('/quiz');
      return;
    }

    // Smooth count-up physics animation from 0% to results.score% over 1200ms
    const target = results.score;
    const duration = 1200;
    const startTime = performance.now();

    const updateScore = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(eased * target));

      if (progress < 1) {
        requestAnimationFrame(updateScore);
      }
    };

    const frameId = requestAnimationFrame(updateScore);
    return () => cancelAnimationFrame(frameId);
  }, [results, session, router]);

  if (!results || !session) return null;

  const filteredResults = results.questionResults.filter((qr) => {
    switch (filter) {
      case 'correct': return qr.isCorrect;
      case 'wrong': return !qr.isCorrect && qr.userAnswer !== null;
      case 'unanswered': return qr.userAnswer === null;
      case 'flagged': return qr.isFlagged;
      default: return true;
    }
  });

  const scoreColor = getScoreColor(results.score);
  const letterMap = language === 'ar' ? ['أ', 'ب', 'ج', 'د', 'هـ', 'و'] : ['A', 'B', 'C', 'D', 'E', 'F'];

  const addToFavorites = (questionId: string) => {
    const favorites = getFromStorage<string[]>('favorites', []);
    if (!favorites.includes(questionId)) {
      favorites.push(questionId);
      saveToStorage('favorites', favorites);
      toast.success(
        language === 'ar' ? 'تمت إضافة السؤال إلى المفضلة ⭐' : 'Saved to Favorites ⭐'
      );
    } else {
      toast.info(
        language === 'ar' ? 'السؤال موجود بالفعل في المفضلة' : 'Already in Favorites'
      );
    }
  };

  const handleRetryWrong = () => {
    const wrongQuestionResults = results.questionResults.filter(
      (qr) => !qr.isCorrect && qr.userAnswer !== null
    );
    if (wrongQuestionResults.length === 0) return;

    // Filter actual question objects that were answered incorrectly in this session
    const wrongQuestions = questions.filter((q) =>
      wrongQuestionResults.some((w) => w.questionId === q.id)
    );

    if (wrongQuestions.length === 0) return;

    // Save to mistakes storage as well
    const mistakes = getFromStorage<string[]>('mistakes', []);
    const newMistakeIds = wrongQuestions.map((q) => q.id);
    const updatedMistakes = Array.from(new Set([...newMistakeIds, ...mistakes]));
    saveToStorage('mistakes', updatedMistakes);

    // Start a new practice session with the wrong questions immediately
    resetQuiz();
    const started = startQuiz(
      {
        mode: 'practice',
        subjectId: session.subjectId,
        subjectNameAr: session.subjectNameAr,
        questionCount: wrongQuestions.length,
      },
      wrongQuestions
    );

    if (started) {
      router.push('/quiz/session');
    }
  };

  const subjectObj = subjects.find((s) => s.id === session?.subjectId);
  const subjectDisplayName =
    language === 'ar'
      ? subjectObj?.nameAr || session?.subjectNameAr || ''
      : subjectObj?.nameEn || session?.subjectNameAr || '';

  const handleShare = () => {
    const text =
      language === 'ar'
        ? `📊 نتيجتي على منصة Medicology\n${subjectDisplayName}\nالنتيجة: ${results.score}% (${results.correctAnswers}/${results.totalQuestions})\n${getScoreLabel(results.score, 'ar')}`
        : `📊 My Result on Medicology\n${subjectDisplayName}\nScore: ${results.score}% (${results.correctAnswers}/${results.totalQuestions})\n${getScoreLabel(results.score, 'en')}`;

    navigator.clipboard?.writeText(text).then(() => {
      alert(language === 'ar' ? 'تم نسخ النتيجة! يمكنك لصقها ومشاركتها' : 'Score copied to clipboard! You can paste and share it.');
    }).catch(() => {
      alert(text);
    });
  };

  const isHighScore = results.score >= 70;
  const isMidScore = results.score >= 50 && results.score < 70;

  // Prepare Printable Review Questions for Print-to-PDF
  const printableMistakes = useMemo(() => {
    if (!results || !questions) return [];
    const wrongList = results.questionResults.filter((qr) => !qr.isCorrect && qr.userAnswer !== null);
    const targetQRs = wrongList.length > 0 ? wrongList : results.questionResults;
    return targetQRs
      .map((qr) => {
        const q = questions.find((item) => item.id === qr.questionId);
        return { qr, q };
      })
      .filter((item): item is { qr: typeof item.qr; q: NonNullable<typeof item.q> } => Boolean(item.q));
  }, [results, questions]);

  return (
    <>
      {/* ============================================================== */}
      {/* PRINTABLE MISTAKES REVISION SHEET (Hidden on screen, visible in Print) */}
      {/* ============================================================== */}
      <div id="printable-results-revision-sheet" className="hidden print:block text-slate-900 bg-white p-8 font-sans leading-relaxed">
        {/* Academic Print Header */}
        <div className="border-b-2 border-teal-600 pb-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-2xl shadow-sm">
                🩺
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-teal-800">
                  {language === 'ar'
                    ? `مذكرة مراجعة أخطاء الاختبار — ${subjectDisplayName}`
                    : `Mistakes Revision Sheet — ${subjectDisplayName}`}
                </h1>
                <p className="text-xs text-slate-600 mt-0.5 font-medium">
                  {language === 'ar'
                    ? 'منصة Medicology الطبية الذكية — بنك الأسئلة الإكلينيكية'
                    : 'Medicology Smart Medical Platform — Clinical Examination Sheet'}
                </p>
              </div>
            </div>
            <div className="text-left text-xs text-slate-600 font-mono">
              <div className="font-bold text-slate-900">{user?.name || (language === 'ar' ? 'طالب منصة Medicology' : 'Medicology Student')}</div>
              <div className="text-slate-500">{new Date().toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
              <div className="text-teal-700 font-bold">
                {results.wrongAnswers > 0
                  ? (language === 'ar' ? `${results.wrongAnswers} أسئلة بحاجة لمراجعة من أصل ${results.totalQuestions}` : `${results.wrongAnswers} Missed Questions of ${results.totalQuestions}`)
                  : (language === 'ar' ? `الدرجة الكاملة: ${results.score}%` : `Full Score: ${results.score}%`)}
              </div>
            </div>
          </div>
        </div>

        {/* List of Questions */}
        <div className="space-y-6">
          {printableMistakes.map(({ qr, q }, idx) => {
            const correctOpt = q.options[q.correctAnswer] || '';
            const userOpt = qr.userAnswer !== null ? q.options[qr.userAnswer] : null;
            return (
              <div key={q.id} className="p-4 rounded-xl border border-slate-300 bg-white break-inside-avoid space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-teal-800 border-b border-slate-200 pb-1.5">
                  <span>#{idx + 1} • {subjectDisplayName}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {qr.isCorrect ? (language === 'ar' ? 'إجابة صحيحة' : 'Correct') : (language === 'ar' ? 'إجابة خاطئة' : 'Incorrect')}
                  </span>
                </div>

                <div className="text-xs text-slate-900 font-bold leading-normal">
                  {cleanQuestionText(q.text)}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 font-bold">
                    <span className="text-emerald-700 font-black">✓ {language === 'ar' ? 'الإجابة الصحيحة:' : 'Correct Answer:'}</span>{' '}
                    <span className="underline">{correctOpt}</span>
                  </div>
                  {userOpt && !qr.isCorrect && (
                    <div className="p-2 rounded-lg bg-red-50 border border-red-200 text-red-900 font-medium">
                      <span className="text-red-600 font-bold">✗ {language === 'ar' ? 'إجابتك السابقة:' : 'Your Answer:'}</span>{' '}
                      <span className="line-through">{userOpt}</span>
                    </div>
                  )}
                </div>

                {(q.educationalObjective || q.educationalObjectiveAr || q.educationalObjectiveEn) && (
                  <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-[11px] text-blue-900 leading-relaxed">
                    <strong className="text-blue-800">
                      {language === 'ar' ? '🎯 الخلاصة الامتحانية (Educational Objective):' : '🎯 Educational Objective:'}
                    </strong>{' '}
                    {language === 'ar' ? (q.educationalObjective || q.educationalObjectiveAr || q.educationalObjectiveEn) : (q.educationalObjectiveEn || q.educationalObjective || q.educationalObjectiveAr)}
                  </div>
                )}

                <div className="text-[11px] text-slate-700 leading-relaxed">
                  <strong>{language === 'ar' ? '💡 الشرح الطبي المعتمد:' : '💡 Explanation:'}</strong> {q.explanation}
                </div>

                {q.mnemonic && (
                  <div className="text-[10px] font-mono text-purple-900 bg-purple-50 p-1.5 rounded border border-purple-200">
                    <strong>🧠 وسيلة الحفظ (Mnemonic):</strong> {q.mnemonic}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Print Footer */}
        <div className="border-t border-slate-300 pt-3 mt-8 text-center text-[10px] text-slate-500">
          {language === 'ar'
            ? 'تم إنشاء هذا المستند تلقائياً من منصة Medicology — https://medicology-eg.vercel.app'
            : 'Generated automatically from Medicology — https://medicology-eg.vercel.app'}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 relative print:hidden">
      {/* Celebration Confetti on High Score */}
      {isHighScore && <ConfettiBurst durationMs={2600} />}

      {/* Score Header */}
      <div className="card p-8 text-center mb-6 relative overflow-hidden">
        {/* 3D Animated Score Ring with Gradient and Depth Glow */}
        <div className="relative w-36 h-36 mx-auto mb-4 perspective-600">
          <svg className="w-full h-full -rotate-90 drop-shadow-md" viewBox="0 0 120 120">
            <defs>
              <linearGradient id="scoreRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={isHighScore ? '#34d399' : isMidScore ? '#fbbf24' : '#f87171'} />
                <stop offset="100%" stopColor={isHighScore ? '#0d9488' : isMidScore ? '#ea580c' : '#dc2626'} />
              </linearGradient>
              <filter id="ringGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            {/* Background Ring Track */}
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="currentColor"
              strokeWidth="9"
              className="text-slate-100 dark:text-slate-800"
            />
            {/* Animated Gradient Progress Ring */}
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="url(#scoreRingGrad)"
              strokeWidth="9"
              strokeLinecap="round"
              filter="url(#ringGlow)"
              strokeDasharray={`${(animatedScore / 100) * 314.16} 314.16`}
              style={{ transition: 'stroke-dasharray 0.05s linear' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center animate-3d-pop">
            <span className={`text-3xl sm:text-4xl font-black tracking-tight ${scoreColor} drop-shadow-xs`}>
              {animatedScore}%
            </span>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-0.5">
              {language === 'ar' ? 'الدرجة' : 'Score'}
            </span>
          </div>
        </div>

        <h1 className={`text-2xl font-bold mb-1 ${scoreColor}`}>
          {getScoreLabel(results.score, language)}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-2">{subjectDisplayName}</p>

        <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {formatTime(results.timeTaken)}
          </span>
          <span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full text-xs">
            {session.mode === 'practice' ? (language === 'ar' ? 'تدريب' : 'Practice') : (language === 'ar' ? 'امتحان' : 'Exam')}
          </span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        <div className="card p-3 text-center">
          <CheckCircle2 className="w-6 h-6 text-green-500 mx-auto mb-1" />
          <div className="text-xl font-bold text-green-600">{results.correctAnswers}</div>
          <div className="text-xs text-slate-500">{language === 'ar' ? 'صحيح' : 'Correct'}</div>
        </div>
        <div className="card p-3 text-center">
          <XCircle className="w-6 h-6 text-red-500 mx-auto mb-1" />
          <div className="text-xl font-bold text-red-600">{results.wrongAnswers}</div>
          <div className="text-xs text-slate-500">{language === 'ar' ? 'خطأ' : 'Wrong'}</div>
        </div>
        <div className="card p-3 text-center">
          <MinusCircle className="w-6 h-6 text-slate-400 mx-auto mb-1" />
          <div className="text-xl font-bold text-slate-600 dark:text-slate-400">{results.unanswered}</div>
          <div className="text-xs text-slate-500">{language === 'ar' ? 'بدون إجابة' : 'Unanswered'}</div>
        </div>
        <div className="card p-3 text-center">
          <Flag className="w-6 h-6 text-yellow-500 mx-auto mb-1" />
          <div className="text-xl font-bold text-yellow-600">
            {results.questionResults.filter((q) => q.isFlagged).length}
          </div>
          <div className="text-xs text-slate-500">{language === 'ar' ? 'معلّم' : 'Flagged'}</div>
        </div>
      </div>

      {/* Free Trial Complete Upgrade Callout */}
      {!hasAccessToSubject(session.subjectId) && (
        <div className="card p-6 mb-8 border-2 border-primary-500 bg-gradient-to-br from-primary-50/80 via-white to-amber-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-primary-950/30 shadow-lg animate-fade-in">
          <div className="flex items-start gap-3 mb-4">
            <span className="text-3xl">⭐</span>
            <div className="flex-1">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {language === 'ar'
                  ? `أحسنت! لقد أكملت أسئلة التجربة المجانية لمادة ${subjectDisplayName}`
                  : `Great job! You finished the free trial questions for ${subjectDisplayName}`}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {language === 'ar'
                  ? 'اشترك الآن لفتح بنك الأسئلة بالكامل: أكثر من 300+ سؤال وحالة إكلينيكية مصنفة بالأبواب مع الشروحات السريرية، وسجل الأخطاء، وامتحانات الفاينال.'
                  : 'Upgrade now to unlock over 300+ clinical questions with rationales, spaced repetition mistakes log, and full timed mock exams.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <Link
              href={`/pricing?plan=single_subject&subject=${session.subjectId}`}
              className="btn-primary py-2.5 text-center text-xs font-bold"
            >
              {language === 'ar' ? `اشترك في كورس ${subjectDisplayName} بـ 59 ج.م` : `Get ${subjectDisplayName} Pass (59 EGP)`}
            </Link>
            <Link
              href="/pricing?plan=monthly_all"
              className="btn-secondary py-2.5 text-center text-xs font-bold !border-primary-500 !text-primary-600"
            >
              {language === 'ar' ? 'اشترك في الباقة الشاملة (149 ج.م / شهر)' : 'Get All-Access Pass (149 EGP)'}
            </Link>
          </div>
        </div>
      )}

      {/* Prominent Retry Wrong Questions CTA if there are mistakes */}
      {results.wrongAnswers > 0 && (
        <div className="mb-6">
          <button
            onClick={handleRetryWrong}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-700 hover:to-rose-700 text-white font-bold text-base shadow-lg shadow-red-600/25 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.01] active:scale-[0.99]"
          >
            <RotateCcw className="w-5 h-5" />
            <span>
              {language === 'ar'
                ? `🔁 إعادة اختبار الأسئلة الخاطئة فقط (${results.wrongAnswers} سؤال)`
                : `🔁 Retake Missed Questions Only (${results.wrongAnswers} Qs)`}
            </span>
          </button>
        </div>
      )}

      {/* Challenge a Friend Banner / Button */}
      <div className="card p-5 mb-6 border-2 border-indigo-500/40 bg-gradient-to-r from-indigo-50/70 via-purple-50/50 to-teal-50/50 dark:from-indigo-950/40 dark:via-purple-950/30 dark:to-teal-950/30 shadow-md">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-start">
            <span className="text-3xl">⚔️</span>
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {language === 'ar' ? 'تحدَّ صديقك في نفس هذا الاختبار!' : 'Challenge a Friend with This Exact Quiz!'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {language === 'ar'
                  ? `أرسل له رابط التحدي بنفس الأسئلة (${results.totalQuestions} سؤال) لترى إن كان يستطيع تجاوز سكورك (${results.score}%)!`
                  : `Send them a challenge link with these exact ${results.totalQuestions} questions to see if they can beat your ${results.score}% score!`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleChallengeFriend}
            className={`w-full sm:w-auto px-5 py-3 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 ${
              copiedChallenge
                ? 'bg-emerald-600 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/25'
            }`}
          >
            <span>
              {copiedChallenge
                ? (language === 'ar' ? '✅ تم نسخ الرابط! أرسله لصديقك 🚀' : '✅ Challenge Link Copied! 🚀')
                : (language === 'ar' ? '⚔️ تحدَّ صديقك في نفس هذه الأسئلة (نسخ رابط التحدي)' : '⚔️ Challenge a Friend (Copy Link)')}
            </span>
          </button>
        </div>
      </div>

      {/* High-Impact Engagement Buttons (Story Card & Printable Mistakes PDF) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <button
          type="button"
          onClick={() => setShowStoryModal(true)}
          className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-700 hover:from-teal-500 hover:to-emerald-500 text-white font-bold text-sm shadow-md shadow-teal-600/25 flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
        >
          <Camera className="w-4 h-4 text-teal-200" />
          <span>{language === 'ar' ? '📸 مشاركة كبطاقة إنجاز' : '📸 Share Achievement Card'}</span>
          <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-normal hidden sm:inline">
            Story / Status
          </span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="w-full py-3.5 px-4 rounded-2xl border-2 border-teal-600/40 bg-teal-50/70 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-900/50 text-teal-800 dark:text-teal-200 font-bold text-sm shadow-xs flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
        >
          <Printer className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>
            {language === 'ar'
              ? '🖨️ تصدير أخطائي كمذكرة مراجعة (PDF)'
              : '🖨️ Export Mistakes Revision Sheet (PDF)'}
          </span>
        </button>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <Link
          href="/quiz"
          onClick={() => resetQuiz()}
          className="btn-primary text-center py-3 text-sm flex items-center justify-center gap-1 font-bold"
        >
          <RotateCcw className="w-4 h-4" />
          {language === 'ar' ? 'امتحان جديد' : 'New Quiz'}
        </Link>
        <button onClick={handleShare} className="btn-secondary py-3 text-sm flex items-center justify-center gap-1 font-bold">
          <Share2 className="w-4 h-4" />
          {language === 'ar' ? 'مشاركة النتيجة' : 'Share Result'}
        </button>
        <Link
          href={`/subjects/${session.subjectId}`}
          onClick={() => resetQuiz()}
          className="btn-ghost col-span-2 py-3 text-sm flex items-center justify-center gap-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
        >
          <ArrowRight className="w-4 h-4" />
          {language === 'ar' ? 'العودة للمادة' : 'Back to Subject'}
        </Link>
      </div>

      {/* Detailed Review */}
      <div className="mb-4">
        <button
          onClick={() => setShowQuestions(!showQuestions)}
          className="flex items-center gap-2 font-bold text-lg"
        >
          {showQuestions ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          {language === 'ar' ? '📋 مراجعة الأسئلة' : '📋 Review Questions'}
        </button>
      </div>

      {showQuestions && (
        <>
          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
            {[
              { key: 'all', label: language === 'ar' ? 'الكل' : 'All', count: results.totalQuestions },
              { key: 'correct', label: language === 'ar' ? 'صحيح' : 'Correct', count: results.correctAnswers },
              { key: 'wrong', label: language === 'ar' ? 'خطأ' : 'Wrong', count: results.wrongAnswers },
              { key: 'unanswered', label: language === 'ar' ? 'بدون إجابة' : 'Unanswered', count: results.unanswered },
              { key: 'flagged', label: language === 'ar' ? 'معلّم' : 'Flagged', count: results.questionResults.filter((q) => q.isFlagged).length },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key as any)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  filter === f.key
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {f.label} ({f.count})
              </button>
            ))}
          </div>

          {/* Question List */}
          <div className="space-y-3">
            {filteredResults.map((qr, idx) => {
              const question = questions.find((q) => q.id === qr.questionId);
              if (!question) return null;
              const isExpanded = expandedQuestion === idx;

              const qText = cleanQuestionText(
                (language === 'en' ? (question.question_en || question.textEn) : (question.question_ar || question.textAr)) || question.text
              );
              const qOptions = (language === 'en' ? (question.options_en || question.optionsEn) : (question.options_ar || question.optionsAr)) || question.options;
              const qExplanation = (language === 'en' ? (question.explanation_en || question.explanationEn) : (question.explanation_ar || question.explanationAr)) || question.explanation;
              const isEn = language === 'en' || /^[A-Za-z0-9]/.test(qText.trim());
              const itemLetterMap = isEn || language !== 'ar' ? ['A', 'B', 'C', 'D', 'E', 'F'] : ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

              return (
                <div key={qr.questionId} dir={isEn ? 'ltr' : 'rtl'} className={`card p-4 border-r-4 ${
                  qr.isCorrect ? 'border-r-green-500' : qr.userAnswer === null ? 'border-r-slate-300' : 'border-r-red-500'
                }`}>
                  <button
                    onClick={() => setExpandedQuestion(isExpanded ? null : idx)}
                    className="w-full text-start"
                  >
                    <div className="flex items-start gap-3">
                      {qr.isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      ) : qr.userAnswer === null ? (
                        <MinusCircle className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className={`text-sm font-semibold leading-relaxed line-clamp-2 ${isEn ? 'text-left' : 'text-right'}`}>
                          {qText}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${getDifficultyColor(question.difficulty)}`}>
                            {getDifficultyLabel(question.difficulty, language)}
                          </span>
                          {qr.isFlagged && <span className="text-xs">🚩</span>}
                        </div>
                      </div>
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 animate-fade-in-up">
                      <div className="space-y-2 mb-4">
                        {qOptions.map((opt, optIdx) => (
                          <div
                            key={optIdx}
                            className={`p-3 rounded-lg text-sm flex items-center gap-2 ${
                              optIdx === question.correctAnswer
                                ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-800'
                                : qr.userAnswer === optIdx
                                  ? 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800'
                                  : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            <span className="font-bold text-xs">{itemLetterMap[optIdx]}</span>
                            <span className={`flex-1 ${isEn ? 'text-left' : 'text-right'}`}>{opt}</span>
                            {optIdx === question.correctAnswer && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                            {qr.userAnswer === optIdx && optIdx !== question.correctAnswer && <XCircle className="w-4 h-4 text-red-500" />}
                          </div>
                        ))}
                      </div>

                      {qExplanation && (
                        <div className={`bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 text-sm text-blue-800 dark:text-blue-200 ${isEn ? 'text-left' : 'text-right'}`}>
                          <strong>{language === 'ar' ? 'الشرح:' : 'Explanation:'}</strong> {qExplanation}
                        </div>
                      )}

                      {question.reference && (
                        <p className={`text-xs text-slate-400 mt-2 ${isEn ? 'text-left' : 'text-right'}`}>
                          {language === 'ar' ? '📚 المرجع: ' : '📚 Reference: '}
                          {question.reference}
                        </p>
                      )}

                      <button
                        onClick={() => addToFavorites(question.id)}
                        className="mt-3 text-xs text-primary-600 hover:underline flex items-center gap-1"
                      >
                        <Bookmark className="w-3 h-3" />
                        {language === 'ar' ? 'أضف للمفضلة' : 'Save to Favorites'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Lazy-Loaded Story Share Modal (only fetched & mounted when opened) */}
      {showStoryModal && (
        <StoryShareModal
          isOpen={showStoryModal}
          onClose={() => setShowStoryModal(false)}
          score={results.score}
          totalQuestions={results.totalQuestions}
          correctAnswers={results.correctAnswers}
          wrongAnswers={results.wrongAnswers}
          timeTaken={results.timeTaken}
          subjectName={subjectDisplayName}
        />
      )}
    </div>
    </>
  );
}
