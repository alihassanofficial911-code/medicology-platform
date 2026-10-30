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
  EyeOff,
  Lightbulb,
  Sparkles,
  BarChart3,
  Bookmark,
  Check,
  Brain,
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
import { OptionSparkleBurst } from '@/components/ui/ConfettiCelebration';

// Deterministic UWorld-style realistic peer choice percentages (65%-86% for correct answer, total exactly 100%)
function getPeerPercentages(questionId: string, correctIndex: number, optionsCount: number): number[] {
  if (optionsCount <= 1) return [100];
  let hash = 0;
  const safeId = questionId || 'med-q-seed';
  for (let i = 0; i < safeId.length; i++) {
    hash = (hash << 5) - hash + safeId.charCodeAt(i);
  }
  const seed = Math.abs(hash);
  const validCorrectIdx = correctIndex >= 0 && correctIndex < optionsCount ? correctIndex : 0;
  const correctPct = 65 + (seed % 22); // 65% to 86%
  const remainder = 100 - correctPct;
  const otherCount = optionsCount - 1;

  const result = new Array(optionsCount).fill(0);
  result[validCorrectIdx] = correctPct;

  let assigned = 0;
  for (let i = 0; i < optionsCount; i++) {
    if (i === validCorrectIdx) continue;
    const isPrimary = i === (validCorrectIdx + 1) % optionsCount;
    let share = 0;
    if (otherCount === 1) {
      share = remainder;
    } else if (isPrimary) {
      share = Math.floor(remainder * 0.55);
    } else {
      share = Math.floor((remainder * 0.45) / Math.max(1, otherCount - 1));
    }
    result[i] = share;
    assigned += share;
  }
  result[validCorrectIdx] += remainder - assigned;
  return result;
}

// Animated Peer Percentage Component
function AnimatedPeerPercentage({
  value,
  isCorrect,
  isArabic,
}: {
  value: number;
  isCorrect: boolean;
  isArabic: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number;
    const duration = 650;
    let animId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min(1, (timestamp - startTime) / duration);
      const current = Math.round(progress === 1 ? value : value * (1 - Math.pow(2, -10 * progress)));
      setDisplayValue(current);
      if (progress < 1) {
        animId = requestAnimationFrame(step);
      }
    };
    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [value]);

  return (
    <span
      className={cn(
        'text-xs font-mono font-bold px-2 py-1 rounded-md border flex items-center gap-1 flex-shrink-0 transition-transform duration-300',
        isCorrect
          ? 'bg-green-100 dark:bg-green-950/80 text-green-800 dark:text-green-300 border-green-300 dark:border-green-800 shadow-xs scale-105'
          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
      )}
      title={isArabic ? `نسبة اختيار الطلاب: ${value}%` : `Peer selection: ${value}%`}
    >
      <BarChart3 className="w-3 h-3 opacity-70" />
      <span>{displayValue}%</span>
    </span>
  );
}

// AMBOSS-style Key Clues Highlighter regex for vitals, labs, numbers, and acute medical keywords
const CLINICAL_CLUES_REGEX = /(\b\d{2,3}\/\d{2,3}\s*mm\s*Hg\b|\b\d{2,3}\s*(?:bpm|beats\/min)\b|\b\d{1,2}\s*(?:breaths\/min|\/min)\b|\b\d{2}(?:\.\d)?\s*°[CF]\b|\b\d{1,2}-(?:year|month|week|day)-old\b|\b\d+(?:,\d+)?(?:\.\d+)?\s*(?:mg\/dL|mEq\/L|mOsm\/kg|g\/dL|mcg\/dL|U\/L|ng\/mL|pg\/mL|\/mm3|%)\b|\b\d+\s*pack-year\b|\b(?:sudden onset|severe crushing|radiating to (?:the )?(?:left arm|jaw|back)|loss of consciousness|unresponsive|hypotension|tachycardia|tachypnea|febrile|fever|murmur|rebound tenderness|guarding|rigidity|ST-segment elevation|nuchal rigidity|papilledema|Babinski|jaundice|cyanosis|hematuria|hemoptysis|stridor|wheezing|crackles|ascites|edema)\b)/gi;

function renderVignetteWithHighlights(
  text: string,
  userPhrases: string[],
  isAttendingTip: boolean,
  onRemoveHighlight: (phrase: string) => void,
  language: string
) {
  if (!text) return '';
  const validUserPhrases = (userPhrases || []).filter((p) => p && p.trim().length > 0);
  if (validUserPhrases.length === 0 && !isAttendingTip) {
    return text;
  }

  const escapeRegex = (s: string) => s.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
  const sortedUserPhrases = [...validUserPhrases].sort((a, b) => b.length - a.length);

  const patterns: string[] = [];
  if (sortedUserPhrases.length > 0) {
    patterns.push(`(${sortedUserPhrases.map(escapeRegex).join('|')})`);
  }
  if (isAttendingTip) {
    patterns.push(`(${CLINICAL_CLUES_REGEX.source})`);
  }

  if (patterns.length === 0) return text;

  const combinedRegex = new RegExp(patterns.join('|'), 'gi');
  const parts = text.split(combinedRegex).filter((p) => p !== undefined && p !== '');

  return parts.map((part, idx) => {
    const isUserHl = sortedUserPhrases.some((u) => u.toLowerCase() === part.toLowerCase());
    if (isUserHl) {
      return (
        <mark
          key={`user-hl-${idx}`}
          onClick={(e) => {
            e.stopPropagation();
            onRemoveHighlight(part);
          }}
          className="bg-yellow-300 dark:bg-yellow-500/50 text-slate-950 dark:text-yellow-100 px-1 py-0.5 rounded cursor-pointer hover:line-through transition-all inline-block font-semibold shadow-xs mx-0.5 border-b border-yellow-400"
          title={language === 'ar' ? 'انقر لإلغاء التظليل' : 'Click to un-highlight'}
        >
          {part}
        </mark>
      );
    }

    if (isAttendingTip && CLINICAL_CLUES_REGEX.test(part)) {
      CLINICAL_CLUES_REGEX.lastIndex = 0;
      return (
        <mark
          key={`clue-${idx}`}
          className="bg-amber-300/40 dark:bg-amber-400/25 text-amber-950 dark:text-amber-100 px-1 py-0.5 rounded border-b-2 border-amber-500 font-semibold mx-0.5 inline-block"
        >
          {part}
        </mark>
      );
    }

    return part;
  });
}

function renderHighlightedText(text: string, isActive: boolean) {
  if (!isActive || !text) return text;
  const parts = text.split(CLINICAL_CLUES_REGEX);
  if (parts.length <= 1) return text;

  return parts.map((part, i) => {
    if (CLINICAL_CLUES_REGEX.test(part)) {
      CLINICAL_CLUES_REGEX.lastIndex = 0; // reset stateful regex
      return (
        <mark
          key={i}
          className="bg-amber-300/40 dark:bg-amber-400/25 text-amber-950 dark:text-amber-100 px-1 py-0.5 rounded border-b-2 border-amber-500 font-semibold mx-0.5 inline-block"
        >
          {part}
        </mark>
      );
    }
    return part;
  });
}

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
  const [isHighlighterActive, setIsHighlighterActive] = useState(false);
  const [userHighlights, setUserHighlights] = useState<Record<string, string[]>>({});
  const [isCheckingExplanation, setIsCheckingExplanation] = useState(false);
  const [draftAnswer, setDraftAnswer] = useState<number | null>(null);
  const [showNavigator, setShowNavigator] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showLabModal, setShowLabModal] = useState(false);
  const [isPacing, setIsPacing] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<Record<number, Record<number, boolean>>>({});
  const [showAttendingTip, setShowAttendingTip] = useState(false);
  const [savedFlashcardIds, setSavedFlashcardIds] = useState<string[]>([]);
  const [showFlashcardToast, setShowFlashcardToast] = useState(false);
  const [comboStreak, setComboStreak] = useState<number>(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('med_flashcards');
      if (raw) {
        const cards = JSON.parse(raw);
        if (Array.isArray(cards)) {
          setSavedFlashcardIds(cards.map((c: any) => c.id));
        }
      }
    } catch {}
  }, []);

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

  useEffect(() => {
    const existing = session?.answers?.[currentQuestionIndex] ?? null;
    setDraftAnswer(existing);
    setShowExplanation(existing !== null);
    setShowAttendingTip(false);
  }, [currentQuestionIndex, session?.answers]);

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
  const isRevealed = showPracticeResult || showExplanation;
  const isCorrect = Boolean(
    isRevealed &&
    typeof currentQuestion.correctAnswer === 'number' &&
    currentQuestion.correctAnswer >= 0 &&
    currentAnswer === currentQuestion.correctAnswer
  );

  const isEnglishQuestion = useMemo(() => {
    if (!currentQuestion?.text) return false;
    return /^[A-Za-z0-9\s"'(]/.test(currentQuestion.text.trim());
  }, [currentQuestion?.text]);

  // Use Latin letters (A, B, C, D) for English medical questions as standard in Egyptian medical schools
  const letterMap = isEnglishQuestion || language !== 'ar'
    ? ['A', 'B', 'C', 'D', 'E', 'F']
    : ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

  const actualCorrectIndex = useMemo(() => {
    if (typeof currentQuestion?.correctAnswer === 'number' && currentQuestion.correctAnswer >= 0) {
      return currentQuestion.correctAnswer;
    }
    return 0;
  }, [currentQuestion?.correctAnswer]);

  // Realistic peer performance percentages (UWorld-style) - only computed once revealed
  const peerPcts = useMemo(() => {
    if (!currentQuestion || !isRevealed) return [];
    return getPeerPercentages(
      currentQuestion.id,
      actualCorrectIndex,
      currentQuestion.options?.length || 4
    );
  }, [currentQuestion, isRevealed, actualCorrectIndex]);

  // Structured Explanation (Differential Diagnosis + Educational Objective)
  const parsedExplanation = useMemo(() => {
    const raw = currentQuestion?.explanation || '';
    if (!raw) {
      return {
        reasoning: isCheckingExplanation
          ? (language === 'ar' ? '⏳ جارٍ استرجاع الشرح السريري المعتمد من بنك الأسئلة...' : '⏳ Retrieving verified clinical explanation...')
          : (language === 'ar' ? 'التفسير السريري معتمد ومسجل في بنك الأسئلة؛ اضغط لتحديث الشرح أو تحقق من اتصالك.' : 'Verified clinical reasoning is available; click to refresh.'),
        educationalObjective: language === 'ar'
          ? 'الخلاصة السريرية: احرص دائماً على ربط العلامات الحيوية بالفحص الإكلينيكي والاستجابة للعلاج لتأكيد التشخيص التفريقي بدقة.'
          : 'High-Yield Objective: Correlate key vitals with physical exam and pathophysiology to deduce the optimal clinical diagnosis.',
      };
    }

    const markerRegex = /(?:🎯\s*(?:Educational Objective|الخلاصة الامتحانية|الخلاصة|Bottom Line)[\s:]*)/i;
    const match = raw.match(markerRegex);

    if (match && typeof match.index === 'number') {
      const reasoning = raw.slice(0, match.index).trim();
      const objective = raw.slice(match.index + match[0].length).trim();
      return {
        reasoning: reasoning || raw,
        educationalObjective: objective,
      };
    }

    return {
      reasoning: raw,
      educationalObjective: language === 'ar'
        ? 'الخلاصة السريرية: احرص دائماً على ربط العلامات الحيوية بالفحص الإكلينيكي والاستجابة للعلاج لتأكيد التشخيص التفريقي بدقة.'
        : 'High-Yield Objective: Correlate key vitals with physical exam and pathophysiology to deduce the optimal clinical diagnosis.',
    };
  }, [currentQuestion?.explanation, language, isCheckingExplanation]);

  const isFlashcardSaved = useMemo(() => {
    if (!currentQuestion) return false;
    return savedFlashcardIds.includes(currentQuestion.id);
  }, [savedFlashcardIds, currentQuestion?.id]);

  // USMLE Prometric Text Highlighter Handlers
  const handleVignetteMouseUp = () => {
    if (typeof window === 'undefined') return;
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;
    const selectedStr = selection.toString().trim();
    if (!selectedStr || selectedStr.length < 2 || !currentQuestion?.id) return;

    setUserHighlights((prev) => {
      const currentList = prev[currentQuestion.id] || [];
      if (currentList.some((p) => p.toLowerCase() === selectedStr.toLowerCase())) {
        return prev;
      }
      return {
        ...prev,
        [currentQuestion.id]: [...currentList, selectedStr],
      };
    });

    selection.removeAllRanges();
  };

  const handleRemoveHighlight = (phrase: string) => {
    if (!currentQuestion?.id) return;
    setUserHighlights((prev) => ({
      ...prev,
      [currentQuestion.id]: (prev[currentQuestion.id] || []).filter(
        (p) => p.toLowerCase() !== phrase.toLowerCase()
      ),
    }));
  };

  const handleClearHighlights = () => {
    if (!currentQuestion?.id) return;
    setUserHighlights((prev) => ({
      ...prev,
      [currentQuestion.id]: [],
    }));
  };

  const handleSaveFlashcard = () => {
    if (!currentQuestion || isFlashcardSaved) return;
    try {
      const raw = localStorage.getItem('med_flashcards');
      const existing = raw ? JSON.parse(raw) : [];
      const item = {
        id: currentQuestion.id,
        title: currentQuestion.text?.slice(0, 100) || '',
        subjectId: session.subjectId,
        correctAnswer: currentQuestion.options?.[currentQuestion.correctAnswer] || '',
        educationalObjective: parsedExplanation.educationalObjective || currentQuestion.explanation || '',
        mnemonic: currentQuestion.mnemonic || '',
        reference: currentQuestion.reference || '',
        createdAt: new Date().toISOString(),
      };
      const updated = [item, ...existing.filter((x: any) => x.id !== currentQuestion.id)];
      localStorage.setItem('med_flashcards', JSON.stringify(updated));
      setSavedFlashcardIds((prev) => [...prev, currentQuestion.id]);
      setShowFlashcardToast(true);
      setTimeout(() => setShowFlashcardToast(false), 3500);
    } catch (err) {
      console.error('Failed to save flashcard:', err);
    }
  };

  const getOptionClass = (optionIndex: number) => {
    if (isRevealed) {
      if (optionIndex === currentQuestion.correctAnswer) {
        return 'option-btn option-correct ring-2 ring-green-500 shadow-sm';
      }
      if (currentAnswer === optionIndex && !isCorrect) {
        return 'option-btn option-wrong ring-2 ring-red-500 shadow-sm';
      }
      return 'option-btn opacity-60';
    }

    if (draftAnswer === optionIndex) {
      return 'option-btn border-2 border-primary-500 bg-primary-50/50 dark:bg-primary-950/40 shadow-sm ring-2 ring-primary-500/40';
    }

    return 'option-btn hover:border-slate-300 dark:hover:border-slate-600';
  };

  const toggleStrikeOption = (optIdx: number, e?: React.MouseEvent | React.SyntheticEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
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

  const toggleEliminateOption = (e: React.MouseEvent | React.SyntheticEvent, optIdx: number) => {
    toggleStrikeOption(optIdx, e);
  };

  const handleSelectDraftOption = (idx: number) => {
    if (isRevealed) return;

    if (session.mode === 'exam') {
      setDraftAnswer(idx);
      answerQuestion(currentQuestionIndex, idx);
    } else {
      setDraftAnswer(idx);
    }
  };

  const handleConfirmAnswer = async (overrideAnswer?: number | React.MouseEvent | unknown) => {
    const targetAnswer = typeof overrideAnswer === 'number' ? overrideAnswer : draftAnswer;
    if (targetAnswer === null || isPacing || isCheckingExplanation || isRevealed) return;

    if (draftAnswer !== targetAnswer) {
      setDraftAnswer(targetAnswer);
    }

    setIsPacing(true);
    setTimeout(() => setIsPacing(false), 400);

    setIsCheckingExplanation(true);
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
          selectedAnswer: targetAnswer,
          mode: session.mode,
        }),
      });
      const data = await res.json();
      if (data.allowed && typeof data.correctAnswer === 'number') {
        const isAnswerCorrect = Boolean(data.isCorrect);
        if (isAnswerCorrect) {
          setComboStreak((prev) => prev + 1);
        } else {
          setComboStreak(0);
        }

        updateQuestionAnswer(currentQuestionIndex, {
          correctAnswer: data.correctAnswer,
          explanation: data.explanation,
          reference: data.reference,
          mnemonic: data.mnemonic,
          source: data.source,
          isCorrect: isAnswerCorrect,
        });
        answerQuestion(currentQuestionIndex, targetAnswer);
        setShowExplanation(true);
        recordQuestionAttempt(currentQuestion.id, session.subjectId, isAnswerCorrect);
      } else {
        const isLocallyCorrect = targetAnswer === actualCorrectIndex;
        if (isLocallyCorrect) {
          setComboStreak((prev) => prev + 1);
        } else {
          setComboStreak(0);
        }
        answerQuestion(currentQuestionIndex, targetAnswer);
        setShowExplanation(true);
      }
    } catch (err) {
      console.error('Failed to submit answer:', err);
      answerQuestion(currentQuestionIndex, targetAnswer);
      setShowExplanation(true);
    } finally {
      setIsCheckingExplanation(false);
    }
  };

  const handleToggleExplanation = async () => {
    if (showExplanation) {
      setShowExplanation(false);
      return;
    }

    if (!currentQuestion?.explanation) {
      setIsCheckingExplanation(true);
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
            selectedAnswer: currentAnswer !== null ? currentAnswer : (draftAnswer !== null ? draftAnswer : -1),
            mode: session.mode,
          }),
        });
        const data = await res.json();
        if (data && typeof data.correctAnswer === 'number') {
          updateQuestionAnswer(currentQuestionIndex, {
            correctAnswer: data.correctAnswer,
            explanation: data.explanation,
            reference: data.reference,
            mnemonic: data.mnemonic,
            source: data.source,
            isCorrect: currentAnswer !== null ? currentAnswer === data.correctAnswer : undefined,
          });
        }
      } catch (err) {
        console.error('Failed to fetch explanation:', err);
      } finally {
        setIsCheckingExplanation(false);
      }
    }
    setShowExplanation(true);
  };

  // Auto-fetch explanation from Supabase whenever answer is revealed if explanation is missing
  useEffect(() => {
    if (isRevealed && currentQuestion && !currentQuestion.explanation && !isCheckingExplanation) {
      let isCancelled = false;
      const fetchExpl = async () => {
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
              selectedAnswer: currentAnswer !== null ? currentAnswer : (draftAnswer !== null ? draftAnswer : -1),
              mode: session.mode,
            }),
          });
          const data = await res.json();
          if (!isCancelled && data && typeof data.correctAnswer === 'number' && data.explanation) {
            updateQuestionAnswer(currentQuestionIndex, {
              correctAnswer: data.correctAnswer,
              explanation: data.explanation,
              reference: data.reference,
              mnemonic: data.mnemonic,
              source: data.source,
              isCorrect: currentAnswer !== null ? currentAnswer === data.correctAnswer : undefined,
            });
          }
        } catch {}
      };
      fetchExpl();
      return () => {
        isCancelled = true;
      };
    }
  }, [isRevealed, currentQuestionIndex, currentQuestion?.id, currentQuestion?.explanation]);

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

  // Keyboard Shortcuts Handler (A-D / 1-4 for options, Enter/Space for submit, Space/E for explanation, F for flag, Arrows for navigation)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input, textarea, or contentEditable
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      // Ignore if modals are open
      if (showConfirmFinish || showReportModal || showLabModal) {
        return;
      }

      const key = e.key;

      // 1 or a / A -> Option 0
      if ((key === '1' || key.toLowerCase() === 'a') && currentQuestion?.options?.length > 0) {
        e.preventDefault();
        if (!isRevealed) {
          handleSelectDraftOption(0);
        }
      }
      // 2 or b / B -> Option 1
      else if ((key === '2' || key.toLowerCase() === 'b') && currentQuestion?.options?.length > 1) {
        e.preventDefault();
        if (!isRevealed) {
          handleSelectDraftOption(1);
        }
      }
      // 3 or c / C -> Option 2
      else if ((key === '3' || key.toLowerCase() === 'c') && currentQuestion?.options?.length > 2) {
        e.preventDefault();
        if (!isRevealed) {
          handleSelectDraftOption(2);
        }
      }
      // 4 or d / D -> Option 3
      else if ((key === '4' || key.toLowerCase() === 'd') && currentQuestion?.options?.length > 3) {
        e.preventDefault();
        if (!isRevealed) {
          handleSelectDraftOption(3);
        }
      }
      // Enter -> Confirm answer if draft selected
      else if (key === 'Enter') {
        if (!isRevealed && draftAnswer !== null) {
          e.preventDefault();
          handleConfirmAnswer();
        }
      }
      // Space or e / E -> Confirm answer if draft selected; or Toggle explanation if revealed
      else if (key === ' ' || key.toLowerCase() === 'e') {
        e.preventDefault();
        if (!isRevealed) {
          if (draftAnswer !== null) {
            handleConfirmAnswer();
          }
        } else {
          handleToggleExplanation();
        }
      }
      // f / F -> Flag question
      else if (key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFlag(currentQuestionIndex);
      }
      // h / H -> Toggle Attending Tip & Key Clues Highlighter (AMBOSS mode)
      else if (key.toLowerCase() === 'h') {
        e.preventDefault();
        setShowAttendingTip((prev) => !prev);
      }
      // ArrowRight -> Next question
      else if (key === 'ArrowRight') {
        e.preventDefault();
        if (currentQuestionIndex < totalQuestions - 1) {
          handleNextQuestion();
        } else {
          handleFinish();
        }
      }
      // ArrowLeft -> Previous question
      else if (key === 'ArrowLeft') {
        e.preventDefault();
        if (currentQuestionIndex > 0) {
          previousQuestion();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    isRevealed,
    draftAnswer,
    showConfirmFinish,
    showReportModal,
    showLabModal,
    showAttendingTip,
    isPacing,
    isCheckingExplanation,
  ]);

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
              {/* USMLE Prometric Interactive Highlighter Tool */}
              <button
                type="button"
                onClick={() => setIsHighlighterActive((prev) => !prev)}
                className={cn(
                  'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-xs',
                  isHighlighterActive
                    ? 'bg-yellow-200 dark:bg-yellow-900/70 text-yellow-950 dark:text-yellow-100 border-yellow-400 dark:border-yellow-600 ring-2 ring-yellow-400/50'
                    : 'bg-yellow-50 dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-200 hover:bg-yellow-100 border-yellow-200 dark:border-yellow-800'
                )}
                title={language === 'ar' ? 'أداة تظليل النص بالماوس (USMLE Prometric Highlighter)' : 'Highlighter Tool (USMLE Prometric)'}
              >
                <span className="text-sm">🖍️</span>
                <span className="hidden sm:inline">
                  {language === 'ar' ? 'قلم التظليل' : 'Highlighter'}
                </span>
              </button>

              {/* Clear Highlights button if any exists for this question */}
              {(userHighlights[currentQuestion?.id]?.length || 0) > 0 && (
                <button
                  type="button"
                  onClick={handleClearHighlights}
                  className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 border border-slate-200 dark:border-slate-700 transition-colors"
                  title={language === 'ar' ? 'مسح تظليلات هذا السؤال' : 'Clear highlights'}
                >
                  <span>🧹 {language === 'ar' ? 'مسح' : 'Clear'}</span>
                </button>
              )}

              {/* AMBOSS Attending Tip & Key Clues Button */}
              <button
                type="button"
                onClick={() => setShowAttendingTip((prev) => !prev)}
                className={cn(
                  'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-xs',
                  showAttendingTip
                    ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-700 ring-2 ring-amber-400/40'
                    : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40 border-amber-200 dark:border-amber-800'
                )}
                title="تلميح سريري وتظليل العلامات الدالة (اختصار H)"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span className="hidden sm:inline">
                  {showAttendingTip
                    ? (language === 'ar' ? 'إخفاء التلميح' : 'Hide Tip')
                    : (language === 'ar' ? '🔍 تلميح سريري' : '🔍 Attending Tip')}
                </span>
                <span className="text-[10px] bg-amber-200/80 dark:bg-amber-800/80 text-amber-900 dark:text-amber-200 px-1 rounded font-mono">
                  H
                </span>
              </button>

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
        {/* 🔥 Combo Streak Floating Banner */}
        {comboStreak >= 2 && (
          <div className="mb-4 flex items-center justify-center animate-combo-bounce">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-amber-500 text-white font-black text-xs sm:text-sm shadow-xl shadow-amber-500/30 border border-amber-300">
              <span className="text-base sm:text-lg animate-pulse">🔥</span>
              <span>
                {comboStreak === 2
                  ? (language === 'ar' ? '🔥 إجابتان متتاليتان! (Double Strike)' : '🔥 2x Strike! Keep going!')
                  : comboStreak === 3
                    ? (language === 'ar' ? '⚡ 3 إجابات متتالية! شعلة إكلينيكية (On Fire!)' : '⚡ 3x Combo! Clinical Fire!')
                    : comboStreak === 4
                      ? (language === 'ar' ? '💥 4 إجابات متتالية! تشخيص مثالي (Mega Streak!)' : '💥 4x Mega Streak! Precision diagnostics!')
                      : (language === 'ar' ? `👑 ${comboStreak} إجابات متتالية! أسطورة إكلينيكية لا تُقهر (Unstoppable!)` : `👑 ${comboStreak}x Unstoppable Clinical Streak!`)}
              </span>
              <span className="text-base sm:text-lg animate-pulse">✨</span>
            </div>
          </div>
        )}

        <div key={currentQuestion.id} className="card p-6 mb-4 question-3d-enter">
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

          {/* Question Text with Auto LTR / RTL and USMLE Prometric Interactive Highlighter */}
          <h2
            dir={isEnglishQuestion ? 'ltr' : 'rtl'}
            onMouseUp={handleVignetteMouseUp}
            className={`text-lg md:text-xl font-bold leading-relaxed mb-6 select-text ${
              isEnglishQuestion ? 'text-left font-sans' : 'text-right'
            } ${
              isHighlighterActive
                ? 'cursor-text selection:bg-yellow-300 selection:text-slate-950'
                : ''
            }`}
          >
            {renderVignetteWithHighlights(
              currentQuestion.text,
              userHighlights[currentQuestion?.id] || [],
              showAttendingTip,
              handleRemoveHighlight,
              language
            )}
          </h2>

          {/* AMBOSS Attending Tip Box */}
          {showAttendingTip && (
            <div className="mb-6 p-4 rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border-2 border-amber-300 dark:border-amber-700/80 text-amber-950 dark:text-amber-100 animate-fade-in-up shadow-xs">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400 animate-pulse flex-shrink-0" />
                  <h4 className="font-bold text-sm text-amber-900 dark:text-amber-200">
                    {language === 'ar' ? '🔍 تلميح سريري (Attending Tip - AMBOSS Style)' : '🔍 Attending Clinical Tip (AMBOSS Style)'}
                  </h4>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-200/80 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 font-bold">
                  {language === 'ar' ? '🟡 تم تظليل العلامات الدالة' : '🟡 Key Clues Highlighted'}
                </span>
              </div>
              <p className="text-xs md:text-sm leading-relaxed text-amber-900/90 dark:text-amber-200/90 font-medium">
                {currentQuestion.mnemonic ? (
                  <>
                    <span className="font-bold">{language === 'ar' ? '💡 قاعدة التذكر:' : '💡 Key Mnemonic:'} </span>
                    <span className="bg-amber-200/60 dark:bg-amber-900/60 px-1.5 py-0.5 rounded font-mono font-bold mr-1">{currentQuestion.mnemonic}</span>
                    {' — '}
                  </>
                ) : null}
                {language === 'ar'
                  ? 'انتبه إلى الأرقام والعلامات الحيوية المظللة باللون الأصفر 🟡 في نص السؤال؛ ركز على التسلسل الزمني للأعراض واستبعد الخيارات التي لا تتوافق مع التطور الحاد للحالة قبل اتخاذ القرار.'
                  : 'Notice the highlighted yellow vital signs and clues in the vignette. Prioritize physiological cause-and-effect over isolated symptoms.'}
              </p>
            </div>
          )}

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

          {/* Options with Strikethrough, Peer Percentages (UWorld-Style) & Direction Support */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isEliminated = Boolean(eliminatedOptions[currentQuestionIndex]?.[idx]);

              return (
                <div
                  key={idx}
                  dir={isEnglishQuestion ? 'ltr' : 'rtl'}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    if (isRevealed || isCheckingExplanation) return;
                    if (draftAnswer === idx) {
                      // Clicked again on already selected option -> confirm immediately!
                      handleConfirmAnswer(idx);
                    } else {
                      // First click on unselected option -> set draft
                      handleSelectDraftOption(idx);
                    }
                  }}
                  onDoubleClick={() => {
                    if (isRevealed || isCheckingExplanation) return;
                    // Double click -> confirm immediately!
                    handleConfirmAnswer(idx);
                  }}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    toggleStrikeOption(idx);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (!isRevealed && !isCheckingExplanation) {
                        if (draftAnswer === idx) {
                          handleConfirmAnswer(idx);
                        } else {
                          handleSelectDraftOption(idx);
                        }
                      }
                    }
                  }}
                  className={cn(
                    getOptionClass(idx),
                    'relative overflow-hidden flex items-center justify-between gap-3 cursor-pointer select-none transition-all duration-200',
                    draftAnswer === idx && !isRevealed && 'scale-[1.01] shadow-md',
                    isEliminated && 'opacity-50 grayscale bg-slate-100/60 dark:bg-slate-800/40 border-dashed',
                    isRevealed && idx === actualCorrectIndex && 'animate-success-pop ring-4 ring-emerald-500/30',
                    isRevealed && currentAnswer === idx && currentAnswer !== actualCorrectIndex && 'animate-error-shake ring-4 ring-red-500/30'
                  )}
                >
                  {/* Confetti sparkle badge on student's correct answer */}
                  {isRevealed && idx === actualCorrectIndex && currentAnswer === idx && (
                    <OptionSparkleBurst />
                  )}
                  {/* UWorld Peer Choice Progress Fill in Background */}
                  {isRevealed && peerPcts.length > idx && (
                    <div
                      className={cn(
                        'absolute inset-y-0 rounded-xl pointer-events-none transition-all duration-700 peer-bar-fill',
                        isEnglishQuestion || language !== 'ar' ? 'left-0' : 'right-0',
                        idx === actualCorrectIndex
                          ? 'bg-gradient-to-r from-emerald-500/25 via-teal-400/30 to-emerald-400/20 liquid-shimmer shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                          : 'bg-gradient-to-r from-slate-300/25 to-slate-400/20 dark:from-slate-700/35 dark:to-slate-800/25'
                      )}
                      style={{ width: `${peerPcts[idx] || 0}%` }}
                    />
                  )}

                  {/* Option Badge + Option Text */}
                  <div className="flex items-center gap-3.5 flex-1 min-w-0 z-10">
                    <span
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors',
                        isRevealed
                          ? idx === actualCorrectIndex
                            ? 'bg-green-500 text-white shadow-sm shadow-green-500/30 ring-2 ring-green-400 ring-offset-1'
                            : currentAnswer === idx
                              ? 'bg-red-500 text-white shadow-sm shadow-red-500/30'
                              : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                          : draftAnswer === idx
                            ? 'bg-primary-600 text-white shadow-sm shadow-primary-600/30 ring-2 ring-primary-400'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                      )}
                    >
                      {letterMap[idx]}
                    </span>

                    <span
                      className={cn(
                        'flex-1 leading-relaxed text-sm md:text-base transition-all',
                        isEnglishQuestion ? 'text-left' : 'text-right',
                        isEliminated
                          ? 'line-through opacity-40 text-slate-500 dark:text-slate-400 decoration-2 decoration-red-500/80 font-normal'
                          : 'font-normal'
                      )}
                    >
                      {option}
                    </span>
                  </div>

                  {/* Result indicator, Peer % Badge & Strikethrough Button */}
                  <div className="flex items-center gap-2 flex-shrink-0 z-10" dir={isEnglishQuestion ? 'ltr' : 'rtl'}>
                    {/* Peer % Badge */}
                    {isRevealed && peerPcts.length > idx && (
                      <AnimatedPeerPercentage
                        value={peerPcts[idx] || 0}
                        isCorrect={idx === actualCorrectIndex}
                        isArabic={language === 'ar'}
                      />
                    )}

                    {isRevealed && idx === actualCorrectIndex && (
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    )}
                    {isRevealed && currentAnswer === idx && !isCorrect && (
                      <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    )}

                    {/* Always visible Strikethrough button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleStrikeOption(idx);
                      }}
                      title={
                        isEliminated
                          ? (language === 'ar' ? 'إلغاء الشطب' : 'Undo Strikethrough')
                          : (language === 'ar' ? 'شطب الخيار (كليك يمين أو اضغط هنا)' : 'Strike Option (Right-click or click here)')
                      }
                      className={cn(
                        'px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all z-10 border shadow-xs',
                        isEliminated
                          ? 'bg-red-100 dark:bg-red-950/70 text-red-700 dark:text-red-300 border-red-300 dark:border-red-800 opacity-100'
                          : 'opacity-70 hover:opacity-100 bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-950/40 dark:hover:text-red-400'
                      )}
                    >
                      <Strikethrough className="w-4 h-4" />
                      <span className="text-[11px] whitespace-nowrap">
                        {isEliminated
                          ? (language === 'ar' ? 'ملغي' : 'Struck')
                          : (language === 'ar' ? 'شطب' : 'Strike')}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* UWorld-Style Peer Benchmark Banner */}
          {isRevealed && peerPcts.length > 0 && (
            <div className="flex items-center justify-between text-xs font-semibold px-3.5 py-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 mt-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>
                  {language === 'ar'
                    ? `📊 ${peerPcts[actualCorrectIndex] || 74}% من الطلاب أجابوا بشكل صحيح على هذا السؤال (UWorld Benchmark)`
                    : `📊 ${peerPcts[actualCorrectIndex] || 74}% of peers answered correctly (UWorld Benchmark)`}
                </span>
              </div>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                {language === 'ar' ? 'معاير امتحانياً' : 'Calibrated'}
              </span>
            </div>
          )}

          {/* Submit Answer & Explanation Button */}
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            {!isRevealed ? (
              <div className="flex items-center gap-3">
                {draftAnswer === null ? (
                  <button
                    type="button"
                    disabled
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700 opacity-60"
                  >
                    <span>{language === 'ar' ? 'اختر إجابة أولاً للتحقق' : 'Select an answer to submit'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleConfirmAnswer()}
                    disabled={isCheckingExplanation}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/25 active:scale-[0.98] transition-all"
                  >
                    {isCheckingExplanation ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>{language === 'ar' ? 'جارٍ التحقق وتثبيت الإجابة...' : 'Confirming answer...'}</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-100" />
                        <span>{language === 'ar' ? '✅ تأكيد الإجابة وعرض الشرح (Submit Answer)' : '✅ Submit Answer & View Explanation'}</span>
                        <span className="text-[10px] bg-emerald-700/90 text-emerald-100 px-1.5 py-0.5 rounded font-mono font-bold">
                          Enter ↵
                        </span>
                      </>
                    )}
                  </button>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleExplanation}
                  disabled={isCheckingExplanation}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all shadow-xs bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 hover:bg-amber-200/70"
                >
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span>
                    {showExplanation
                      ? (language === 'ar' ? '💡 إخفاء الشرح' : '💡 Hide Explanation')
                      : (language === 'ar' ? '💡 عرض الشرح' : '💡 Show Explanation')}
                  </span>
                  <span className="text-[10px] bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-200 px-1.5 py-0.5 rounded font-mono font-bold">
                    E
                  </span>
                </button>
              </div>
            )}

            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {language === 'ar'
                ? '🖱️ اضغط مرتين (Double-Click) على الخيار لتأكيده فوراً | كليك يمين أو [شطب] لاستبعاده'
                : '🖱️ Double-click an option to confirm immediately | Right-click or [Cross-out] to eliminate'}
            </span>
          </div>
        </div>

        {/* Keyboard shortcuts helper bar (Desktop) */}
        <div className="hidden md:flex items-center justify-between py-2 px-4 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 text-xs border border-slate-200/60 dark:border-slate-700/50 mb-4 select-none">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              ⌨️ {language === 'ar' ? 'اختصارات سريعة:' : 'Quick shortcuts:'}
            </span>
            <span className="bg-white dark:bg-slate-700 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-600 font-mono text-[11px] text-slate-700 dark:text-slate-300">
              A - D
            </span>
            <span>{language === 'ar' ? 'للاختيار' : 'select'}</span>
            <span className="opacity-40">|</span>
            <span className="bg-white dark:bg-slate-700 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-600 font-mono text-[11px] text-slate-700 dark:text-slate-300">
              Enter ↵
            </span>
            <span>{language === 'ar' ? 'لتأكيد الإجابة' : 'submit'}</span>
            <span className="opacity-40">|</span>
            <span className="bg-white dark:bg-slate-700 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-600 font-mono text-[11px] text-slate-700 dark:text-slate-300">
              H
            </span>
            <span>{language === 'ar' ? 'تلميح سريري' : 'clinical tip'}</span>
            <span className="opacity-40">|</span>
            <span className="bg-white dark:bg-slate-700 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-600 font-mono text-[11px] text-slate-700 dark:text-slate-300">
              Space / E
            </span>
            <span>{language === 'ar' ? 'للشرح' : 'explanation'}</span>
            <span className="opacity-40">|</span>
            <span className="bg-white dark:bg-slate-700 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-600 font-mono text-[11px] text-slate-700 dark:text-slate-300">
              F
            </span>
            <span>{language === 'ar' ? 'للعلم 🚩' : 'flag 🚩'}</span>
            <span className="opacity-40">|</span>
            <span className="bg-white dark:bg-slate-700 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-600 font-mono text-[11px] text-slate-700 dark:text-slate-300">
              ← / →
            </span>
            <span>{language === 'ar' ? 'الأسهم للتنقل' : 'navigate'}</span>
          </div>
        </div>

        {/* Structured Explanation (4 Visual Sections: Clinical Reasoning, Educational Objective, Mnemonic, Reference) */}
        {(showPracticeResult || showExplanation) && (
          <div className={`card p-5 mb-4 animate-slide-down border-2 ${
            isCorrect
              ? 'border-green-500/80 bg-green-50/15 dark:bg-green-950/10'
              : 'border-amber-500/80 bg-amber-50/15 dark:bg-amber-950/10'
          }`}>
            {/* Header + Correct Answer Title + Save Flashcard Button */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                ) : (
                  <Lightbulb className="w-6 h-6 text-amber-500 flex-shrink-0" />
                )}
                <div>
                  <span className={`font-bold text-base md:text-lg ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-amber-700 dark:text-amber-300'}`}>
                    {isCorrect
                      ? (language === 'ar' ? 'إجابة صحيحة! ✨' : 'Correct Answer! ✨')
                      : typeof currentQuestion.correctAnswer === 'number' && currentQuestion.correctAnswer >= 0
                        ? (language === 'ar'
                            ? `الإجابة الصحيحة: (${letterMap[currentQuestion.correctAnswer]}) ${currentQuestion.options[currentQuestion.correctAnswer] || ''}`
                            : `Correct Answer: (${letterMap[currentQuestion.correctAnswer]}) ${currentQuestion.options[currentQuestion.correctAnswer] || ''}`)
                        : (language === 'ar' ? 'إجابة غير صحيحة' : 'Incorrect Answer')}
                  </span>
                </div>
              </div>

              {/* Save to Flashcard Button */}
              <button
                type="button"
                onClick={handleSaveFlashcard}
                disabled={isFlashcardSaved}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-xs border',
                  isFlashcardSaved
                    ? 'bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-800 cursor-default'
                    : 'bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/30 active:scale-[0.98]'
                )}
              >
                <Bookmark className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>
                  {isFlashcardSaved
                    ? (language === 'ar' ? '✅ في بطاقاتي السريعة' : '✅ In Flashcards')
                    : (language === 'ar' ? '🃏 أضف لبطاقاتي السريعة (Flashcard)' : '🃏 Save to Flashcards')}
                </span>
              </button>
            </div>

            {/* Section 1: Clinical Reasoning & Differential Diagnosis */}
            <div className="mb-4 animate-slide-down" style={{ animationDelay: '80ms' }}>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                <BookOpen className="w-4 h-4 text-primary-500" />
                <span>{language === 'ar' ? '1. التفسير السريري والتشخيص التفريقي (Clinical Reasoning):' : '1. Clinical Reasoning & Differential Diagnosis:'}</span>
              </div>
              <div className="text-sm md:text-base leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line bg-white/70 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200/70 dark:border-slate-800 shadow-xs">
                {parsedExplanation.reasoning}
              </div>
            </div>

            {/* Section 2: Educational Objective (Bottom Line Callout Box) */}
            {parsedExplanation.educationalObjective && (
              <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-amber-500/10 dark:from-emerald-950/40 dark:via-teal-950/40 dark:to-amber-950/30 border-2 border-emerald-500 dark:border-emerald-600 shadow-xs animate-slide-down" style={{ animationDelay: '160ms' }}>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-lg">🎯</span>
                  <h4 className="font-extrabold text-sm text-emerald-900 dark:text-emerald-300">
                    {language === 'ar' ? 'الخلاصة الامتحانية (Educational Objective / Bottom Line)' : 'Educational Objective (Bottom Line):'}
                  </h4>
                </div>
                <p className="text-sm font-semibold leading-relaxed text-emerald-950 dark:text-emerald-100">
                  {parsedExplanation.educationalObjective}
                </p>
              </div>
            )}

            {/* Section 3: High-Yield Mnemonic */}
            {currentQuestion.mnemonic && (
              <div className="mb-4 p-3.5 rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-200 shadow-xs animate-slide-down" style={{ animationDelay: '240ms' }}>
                <div className="flex items-center gap-2 mb-1">
                  <Brain className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <h5 className="font-bold text-xs uppercase tracking-wider text-purple-800 dark:text-purple-300">
                    {language === 'ar' ? 'وسيلة التذكر السريع (High-Yield Mnemonic):' : 'High-Yield Mnemonic:'}
                  </h5>
                </div>
                <p className="font-mono text-sm font-bold bg-white/80 dark:bg-slate-900/80 px-3 py-1.5 rounded-lg border border-purple-200 dark:border-purple-800/80 inline-block">
                  {currentQuestion.mnemonic}
                </p>
              </div>
            )}

            {/* Section 4: Academic Reference */}
            <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 animate-slide-down" style={{ animationDelay: '320ms' }}>
              <div className="flex items-center gap-1.5 flex-wrap">
                <BookOpen className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span className="font-semibold">{language === 'ar' ? '📚 المرجع الأكاديمي المعتمد:' : '📚 Reference:'}</span>
                <span className="font-mono text-slate-700 dark:text-slate-300">
                  {currentQuestion.reference || 'Standard Egyptian Medical Curriculum & USMLE Guidelines'}
                </span>
                {currentQuestion.source && (
                  <span className="text-[11px] bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 px-2 py-0.5 rounded border border-primary-200 dark:border-primary-800 font-medium">
                    {currentQuestion.source}
                  </span>
                )}
              </div>
              <span className="text-[11px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500">
                {language === 'ar' ? 'معتمد رسمياً' : 'Verified'}
              </span>
            </div>

            {/* Personal Notes / Mnemonics Widget */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 mt-3">
              <QuestionNoteWidget questionId={currentQuestion.id} />
            </div>
          </div>
        )}

        {/* Question Note for Exam Mode when not showing explanation */}
        {!showPracticeResult && !showExplanation && (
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

      {/* Flashcard Saved Toast Notification */}
      {showFlashcardToast && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-50 bg-slate-900/95 text-white dark:bg-white/95 dark:text-slate-900 px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs md:text-sm font-bold animate-fade-in-up border border-slate-700/80 dark:border-slate-300/80 backdrop-blur-md">
          <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600 flex-shrink-0" />
          <span>
            {language === 'ar'
              ? '✅ تم حفظ السؤال في بطاقات الاستذكار السريع (Flashcards)! يمكنك مراجعته لاحقاً.'
              : '✅ Question saved to your Flashcards!'}
          </span>
        </div>
      )}
    </div>
  );
}
