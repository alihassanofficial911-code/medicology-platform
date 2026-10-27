'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChevronRight,
  ChevronLeft,
  Flag,
  Clock,
  X,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  BookOpen,
  AlertCircle,
  FlaskConical,
  Strikethrough,
} from 'lucide-react';
import { useQuiz } from '@/context/QuizContext';
import { useLanguage } from '@/context/LanguageContext';
import { formatTime, getDifficultyLabel, getDifficultyColor, getQuestionTypeLabel, cn } from '@/lib/utils';
import ProgressBar from '@/components/ui/ProgressBar';
import ImageLightbox from '@/components/ui/ImageLightbox';
import ReportQuestionModal from '@/components/quiz/ReportQuestionModal';
import QuestionNoteWidget from '@/components/quiz/QuestionNoteWidget';
import LabValuesModal from '@/components/quiz/LabValuesModal';
import { recordQuestionAttempt } from '@/lib/spaced-repetition';

export default function QuizSessionPage() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const {
    session,
    currentQuestionIndex,
    timeRemaining,
    isFinished,
    answerQuestion,
    updateQuestionAnswer,
    toggleFlag,
    goToQuestion,
    nextQuestion,
    previousQuestion,
    finishQuiz,
    getQuestions,
  } = useQuiz();

  const [showConfirmFinish, setShowConfirmFinish] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showNavigator, setShowNavigator] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showLabModal, setShowLabModal] = useState(false);
  const [isPacing, setIsPacing] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<Record<number, Record<number, boolean>>>({});

  useEffect(() => {
    if (!session) {
      router.push('/quiz');
    }
  }, [session, router]);

  useEffect(() => {
    if (isFinished) {
      router.push('/results');
    }
  }, [isFinished, router]);

  if (!session) return null;

  const questions = getQuestions();
  const currentQuestion = questions[currentQuestionIndex];
  if (!currentQuestion) return null;

  const totalQuestions = questions.length;
  const currentAnswer = session.answers[currentQuestionIndex];
  const isFlagged = session.flagged[currentQuestionIndex];
  const isAnswered = currentAnswer !== null;
  const isPracticeMode = session.mode === 'practice';
  const answeredCount = session.answers.filter((a) => a !== null).length;
  const unansweredCount = totalQuestions - answeredCount;

  const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const showPracticeResult = isPracticeMode && isAnswered;
  const isCorrect = isAnswered && currentAnswer === currentQuestion.correctAnswer;

  const letterMap = language === 'ar' ? ['أ', 'ب', 'ج', 'د', 'هـ', 'و'] : ['A', 'B', 'C', 'D', 'E', 'F'];

  const getOptionClass = (optionIndex: number) => {
    if (!isAnswered) return 'option-btn';
    if (!isPracticeMode) {
      return currentAnswer === optionIndex ? 'option-btn option-selected' : 'option-btn';
    }
    // Practice mode - show correct/wrong
    if (optionIndex === currentQuestion.correctAnswer) {
      return 'option-btn option-correct';
    }
    if (currentAnswer === optionIndex && !isCorrect) {
      return 'option-btn option-wrong';
    }
    return 'option-btn opacity-60';
  };

  const isEnglishQuestion = useMemo(() => {
    if (!currentQuestion?.text) return false;
    return /^[A-Za-z0-9\s"'(]/.test(currentQuestion.text.trim());
  }, [currentQuestion?.text]);

  const toggleEliminateOption = (e: React.MouseEvent, optIdx: number) => {
    e.stopPropagation();
    setEliminatedOptions((prev) => {
      const qOpts = prev[currentQuestionIndex] || {};
      return {
        ...prev,
        [currentQuestionIndex]: {
          ...qOpts,
          [optIdx]: !qOpts[optIdx],
        },
      };
    });
  };

  const handleSelectOption = async (idx: number) => {
    if (isPacing) return;
    setIsPacing(true);
    setTimeout(() => setIsPacing(false), 400); // Natural human pacing delay (400ms) to prevent bot scraping

    answerQuestion(currentQuestionIndex, idx);
    let isAnsCorrect = currentQuestion.correctAnswer >= 0 ? idx === currentQuestion.correctAnswer : false;

    // Sync attempt and Leitner box to server
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('med_token') : null;
      const res = await fetch('/api/quiz/check-answer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify({
          questionId: currentQuestion.id,
          selectedAnswer: idx,
          mode: session.mode,
        }),
      });
      const data = await res.json();
      if (data.allowed && typeof data.correctAnswer === 'number') {
        updateQuestionAnswer(currentQuestionIndex, {
          correctAnswer: data.correctAnswer,
          explanation: data.explanation,
          reference: data.reference,
          isCorrect: data.isCorrect,
        });
        isAnsCorrect = Boolean(data.isCorrect);
      }
    } catch {}

    recordQuestionAttempt(currentQuestion.id, session.subjectId, isAnsCorrect);
  };

  const handleNextQuestion = () => {
    if (isPacing) return;
    setIsPacing(true);
    setTimeout(() => setIsPacing(false), 300);
    nextQuestion();
  };

  const handleFinish = () => {
    if (unansweredCount > 0 && session.mode === 'exam') {
      setShowConfirmFinish(true);
    } else {
      finishQuiz();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-32">
      {/* Top Bar */}
      <div className="sticky top-0 z-30 glass border-b border-slate-200 dark:border-slate-700 safe-top">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold">
                {language === 'ar'
                  ? `السؤال ${currentQuestionIndex + 1} من ${totalQuestions}`
                  : `Question ${currentQuestionIndex + 1} of ${totalQuestions}`}
              </span>
              {isPracticeMode && (
                <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full">
                  {language === 'ar' ? 'تدريب' : 'Practice'}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {/* Lab Values Reference Modal Trigger */}
              <button
                onClick={() => setShowLabModal(true)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/40 text-xs font-bold transition-all border border-teal-200 dark:border-teal-800"
                title="القيم المعملية المرجعية (Lab Values)"
              >
                <FlaskConical className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span className="hidden sm:inline">القيم المعملية</span>
              </button>

              {session.mode === 'exam' && (
                <div className={`flex items-center gap-1 text-sm font-mono font-bold ${
                  timeRemaining < 60 ? 'text-red-500 animate-pulse' : timeRemaining < 300 ? 'text-orange-500' : 'text-slate-600 dark:text-slate-400'
                }`}>
                  <Clock className="w-4 h-4" />
                  {formatTime(timeRemaining)}
                </div>
              )}
              <button
                onClick={() => toggleFlag(currentQuestionIndex)}
                className={`p-2 rounded-lg transition-all ${
                  isFlagged
                    ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600'
                    : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title={language === 'ar' ? 'علّم السؤال' : 'Flag Question'}
              >
                <Flag className="w-5 h-5" fill={isFlagged ? 'currentColor' : 'none'} />
              </button>
              <button
                onClick={() => setShowReportModal(true)}
                className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all"
                title={language === 'ar' ? 'أبلغ عن خطأ في السؤال' : 'Report Question Error'}
              >
                <AlertCircle className="w-5 h-5" />
              </button>
              <button
                onClick={handleFinish}
                className="text-sm px-3 py-1.5 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 transition-colors"
              >
                {language === 'ar' ? 'إنهاء' : 'Finish'}
              </button>
            </div>
          </div>
          <ProgressBar value={progressPercent} size="sm" />
        </div>
      </div>

      {/* Question Area */}
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="card p-6 mb-4 question-enter">
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-4 items-center">
            {currentQuestion.reviewStatus === 'approved' ? (
              <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                {language === 'ar' ? '✅ معتمد طبياً' : '✅ Medically Approved'}
              </span>
            ) : (
              <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                {language === 'ar' ? '⏳ قيد المراجعة الطبية' : '⏳ In Medical Review'}
              </span>
            )}
            <span
              title="صعوبة تقديرية أولية، تتم معايرتها تدريجياً عبر نسب إجابات الطلاب الحقيقية"
              className={`text-xs px-2.5 py-1 rounded-full font-medium ${getDifficultyColor(currentQuestion.difficulty)}`}
            >
              {getDifficultyLabel(currentQuestion.difficulty, language, currentQuestion.difficultySource || 'heuristic')}
            </span>
            <span className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400">
              {getQuestionTypeLabel(currentQuestion.type, language)}
            </span>
            {currentQuestion.university && (
              <span className="text-xs px-2 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
                {language === 'ar'
                  ? `جامعة ${currentQuestion.university === 'cairo' ? 'القاهرة' : currentQuestion.university === 'ain-shams' ? 'عين شمس' : currentQuestion.university === 'alexandria' ? 'الإسكندرية' : currentQuestion.university === 'mansoura' ? 'المنصورة' : currentQuestion.university}`
                  : `${currentQuestion.university === 'cairo' ? 'Cairo Univ.' : currentQuestion.university === 'ain-shams' ? 'Ain Shams Univ.' : currentQuestion.university === 'alexandria' ? 'Alexandria Univ.' : currentQuestion.university === 'mansoura' ? 'Mansoura Univ.' : currentQuestion.university}`}
              </span>
            )}
          </div>

          {/* Question Text with Auto LTR / RTL */}
          <h2
            dir={isEnglishQuestion ? 'ltr' : 'rtl'}
            className={`text-lg md:text-xl font-bold leading-relaxed mb-6 ${
              isEnglishQuestion ? 'text-left font-sans' : 'text-right'
            }`}
          >
            {currentQuestion.text}
          </h2>

          {/* Medical Image with Lightbox Zoom */}
          {currentQuestion.imageUrl && (
            <div className="mb-6">
              <ImageLightbox
                src={currentQuestion.imageUrl}
                alt={language === 'ar' ? 'صورة الفحص الطبي / الشريحة' : 'Clinical Media / Histology'}
                caption={language === 'ar' ? 'اضغط لتكبير الصورة وفحص التفاصيل المجهرية والأشعة' : 'Click to inspect microscopy/radiology detail'}
              />
            </div>
          )}

          {/* Options with Strikethrough & Direction Support */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isEliminated = Boolean(eliminatedOptions[currentQuestionIndex]?.[idx]);
              const isEnglishOption = /^[A-Za-z0-9]/.test(option.trim());

              return (
                <div key={idx} className="relative group">
                  <button
                    onClick={() => handleSelectOption(idx)}
                    disabled={showPracticeResult}
                    className={cn(
                      getOptionClass(idx),
                      isEliminated && 'opacity-40 grayscale line-through'
                    )}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                        currentAnswer === idx
                          ? showPracticeResult
                            ? isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                            : 'bg-primary-500 text-white'
                          : showPracticeResult && idx === currentQuestion.correctAnswer
                            ? 'bg-green-500 text-white'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}>
                        {letterMap[idx]}
                      </span>
                      <span
                        dir={isEnglishOption ? 'ltr' : undefined}
                        className={cn(
                          'flex-1 text-start leading-relaxed',
                          isEliminated && 'line-through'
                        )}
                      >
                        {option}
                      </span>
                      {showPracticeResult && idx === currentQuestion.correctAnswer && (
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      )}
                      {showPracticeResult && currentAnswer === idx && !isCorrect && (
                        <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                      )}
                    </div>
                  </button>

                  {/* Strikethrough Elimination Toggle Button */}
                  {!showPracticeResult && (
                    <button
                      type="button"
                      onClick={(e) => toggleEliminateOption(e, idx)}
                      title={isEliminated ? 'إلغاء الشطب' : 'شطب الإجابة (استبعاد)'}
                      className={cn(
                        'absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-xs transition-all z-10',
                        isEliminated
                          ? 'bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400'
                          : 'opacity-0 group-hover:opacity-100 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800'
                      )}
                    >
                      <Strikethrough className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Explanation (Practice Mode) */}
        {showPracticeResult && (
          <div className={`card p-5 mb-4 animate-fade-in-up border-r-4 ${
            isCorrect ? 'border-r-green-500' : 'border-r-red-500'
          }`}>
            <div className="flex items-center gap-2 mb-3">
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
              <span className={`font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                {isCorrect
                  ? (language === 'ar' ? 'إجابة صحيحة! ✨' : 'Correct Answer! ✨')
                  : (language === 'ar' ? 'إجابة خاطئة' : 'Incorrect Answer')}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {currentQuestion.explanation}
            </p>
            {currentQuestion.reference && (
              <p className="text-xs text-slate-400 mt-3">
                {language === 'ar' ? '📚 المرجع: ' : '📚 Reference: '}
                {currentQuestion.reference}
              </p>
            )}

            {/* Personal Notes / Mnemonics */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 mt-3">
              <QuestionNoteWidget questionId={currentQuestion.id} />
            </div>
          </div>
        )}

        {/* Question Note for Exam Mode when not showing explanation */}
        {!showPracticeResult && (
          <div className="mb-4">
            <QuestionNoteWidget questionId={currentQuestion.id} />
          </div>
        )}

        {/* Report Question Error Modal */}
        <ReportQuestionModal
          questionId={currentQuestion.id}
          subjectId={session.subjectId}
          isOpen={showReportModal}
          onClose={() => setShowReportModal(false)}
        />

        {/* Question Navigator */}
        <div className="mb-4">
          <button
            onClick={() => setShowNavigator(!showNavigator)}
            className="text-sm text-primary-600 dark:text-primary-400 hover:underline mb-2"
          >
            {showNavigator ? (language === 'ar' ? 'إخفاء' : 'Hide') : (language === 'ar' ? 'عرض' : 'Show')}{' '}
            {language === 'ar' ? 'لوحة الأسئلة' : 'Question Navigator'}
          </button>
          {showNavigator && (
            <div className="card p-4 animate-fade-in-up">
              <div className="flex flex-wrap gap-2">
                {session.questionIds.map((_, idx) => {
                  const isActive = idx === currentQuestionIndex;
                  const isAns = session.answers[idx] !== null;
                  const isFlag = session.flagged[idx];
                  return (
                    <button
                      key={idx}
                      onClick={() => goToQuestion(idx)}
                      className={cn(
                        'w-9 h-9 rounded-lg text-sm font-semibold transition-all relative',
                        isActive && 'ring-2 ring-primary-500 ring-offset-2 dark:ring-offset-slate-800',
                        isAns ? 'bg-primary-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400',
                        !isActive && 'hover:scale-110'
                      )}
                    >
                      {idx + 1}
                      {isFlag && (
                        <span className="absolute -top-1 -left-1 text-xs">🚩</span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-4 mt-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-primary-500" />
                  {language === 'ar' ? 'تم الحل' : 'Answered'}
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-slate-200 dark:bg-slate-700" />
                  {language === 'ar' ? 'لم يُحل' : 'Unanswered'}
                </span>
                <span>{language === 'ar' ? '🚩 معلّم' : '🚩 Flagged'}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 inset-x-0 glass border-t border-slate-200 dark:border-slate-700 safe-bottom z-30">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <button
            onClick={previousQuestion}
            disabled={currentQuestionIndex === 0}
            className="btn-ghost flex items-center gap-1 disabled:opacity-30"
          >
            <ChevronRight className="w-5 h-5" />
            {language === 'ar' ? 'السابق' : 'Previous'}
          </button>

          <div className="text-sm text-slate-500 hidden sm:block">
            {answeredCount}/{totalQuestions} {language === 'ar' ? 'تم الحل' : 'Answered'}
          </div>

          {isPracticeMode && showPracticeResult ? (
            currentQuestionIndex < totalQuestions - 1 ? (
              <button
                onClick={handleNextQuestion}
                disabled={isPacing}
                className="btn-primary flex items-center gap-1 py-2.5 px-5 disabled:opacity-50"
              >
                {language === 'ar' ? 'السؤال التالي' : 'Next Question'}
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : (
              <button onClick={handleFinish} className="btn-primary py-2.5 px-5 bg-green-600 hover:bg-green-700">
                {language === 'ar' ? 'عرض النتيجة' : 'View Results'}
              </button>
            )
          ) : (
            <button
              onClick={currentQuestionIndex < totalQuestions - 1 ? handleNextQuestion : handleFinish}
              disabled={isPacing}
              className="btn-primary flex items-center gap-1 py-2.5 px-5 disabled:opacity-50"
            >
              {currentQuestionIndex < totalQuestions - 1 ? (
                <>
                  {language === 'ar' ? 'التالي' : 'Next'}
                  <ChevronLeft className="w-5 h-5" />
                </>
              ) : (
                language === 'ar' ? 'إنهاء الامتحان' : 'Submit Exam'
              )}
            </button>
          )}
        </div>
      </div>

      {/* Confirm Finish Modal */}
      {showConfirmFinish && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card p-6 max-w-sm w-full animate-fade-in-up">
            <div className="text-center">
              <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
              <h3 className="text-lg font-bold mb-2">
                {language === 'ar' ? 'هل أنت متأكد؟' : 'Are you sure?'}
              </h3>
              <p className="text-sm text-slate-500 mb-4">
                {language === 'ar' ? (
                  <>لديك <strong className="text-red-500">{unansweredCount}</strong> سؤال بدون إجابة</>
                ) : (
                  <>You have <strong className="text-red-500">{unansweredCount}</strong> unanswered questions</>
                )}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmFinish(false)}
                  className="btn-secondary flex-1 py-3"
                >
                  {language === 'ar' ? 'ارجع' : 'Cancel'}
                </button>
                <button
                  onClick={() => {
                    setShowConfirmFinish(false);
                    finishQuiz();
                  }}
                  className="btn-primary flex-1 py-3 bg-red-600 hover:bg-red-700 shadow-red-500/20"
                >
                  {language === 'ar' ? 'إنهاء' : 'Finish'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reference Lab Values Modal */}
      <LabValuesModal
        isOpen={showLabModal}
        onClose={() => setShowLabModal(false)}
      />
    </div>
  );
}
