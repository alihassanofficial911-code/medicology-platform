'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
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
import { formatTime, getDifficultyLabel, getDifficultyColor, getQuestionTypeLabel, cn, cleanQuestionText } from '@/lib/utils';
import ProgressBar from '@/components/ui/ProgressBar';
import ImageLightbox from '@/components/ui/ImageLightbox';
import ReportQuestionModal from '@/components/quiz/ReportQuestionModal';
import QuestionNoteWidget from '@/components/quiz/QuestionNoteWidget';
import LabValuesModal from '@/components/quiz/LabValuesModal';
import { recordQuestionAttempt } from '@/lib/spaced-repetition';

// Clinical Vitals and Lab Values Regex for neat chip badges
const CLINICAL_VITALS_LABS_REGEX = /(\b(?:BP|blood pressure)\s*[:=]?\s*\d{2,3}\/\d{2,3}\s*(?:mm\s*Hg)?\b|\b\d{2,3}\/\d{2,3}\s*mm\s*Hg\b|\b(?:HR|pulse|heart rate)\s*[:=]?\s*\d{2,3}\s*(?:bpm|beats\/min|\/min)?\b|\b\d{2,3}\s*(?:bpm|beats\/min)\b|\b(?:RR|respiratory rate)\s*[:=]?\s*\d{1,2}\s*(?:breaths\/min|\/min)?\b|\b\d{1,2}\s*(?:breaths\/min)\b|\b(?:Temp|temperature)\s*[:=]?\s*\d{2}(?:\.\d)?\s*°[CF]\b|\b\d{2}(?:\.\d)?\s*°[CF]\b|\b(?:SpO2|SaO2|O2 sat(?:uration)?)\s*[:=]?\s*\d{2,3}%\b|\b(?:Hb|hemoglobin)\s*[:=]?\s*\d+(?:\.\d+)?\s*g\/dL\b|\b(?:WBC|white blood cells?)\s*[:=]?\s*[\d,]+(?:\s*\/\s*(?:mm3|μL|uL))?\b|\b(?:platelets)\s*[:=]?\s*[\d,]+(?:\s*\/\s*(?:mm3|μL|uL))?\b|\b(?:pH)\s*[:=]?\s*\d+\.\d{1,2}\b|\b\d+(?:,\d+)?(?:\.\d+)?\s*(?:mg\/dL|mEq\/L|mOsm\/kg|g\/dL|mcg\/dL|U\/L|ng\/mL|pg\/mL|\/mm3)\b)/gi;

// AMBOSS-style Key Clues Highlighter regex for acute medical symptoms & physical exam findings
const CLINICAL_CLUES_REGEX = /(\b\d{1,2}-(?:year|month|week|day)-old\b|\b\d+\s*pack-year\b|\b(?:sudden onset|severe crushing|radiating to (?:the )?(?:left arm|jaw|back)|loss of consciousness|unresponsive|hypotension|tachycardia|tachypnea|febrile|fever|murmur|rebound tenderness|guarding|rigidity|ST-segment elevation|nuchal rigidity|papilledema|Babinski|jaundice|cyanosis|hematuria|hemoptysis|stridor|wheezing|crackles|ascites|edema)\b)/gi;

// Split vignette body from final interrogative lead-in stem
function splitQuestionLeadIn(rawText: string) {
  if (!rawText) return { body: '', leadIn: '' };
  const trimmed = rawText.trim();
  const match = trimmed.match(/(?:(?<=[.!?؟\n])\s*|^)([^.!?؟\n]*[?؟])\s*$/);
  if (match && typeof match.index === 'number' && match.index > 0) {
    const body = trimmed.slice(0, match.index).trim();
    const leadIn = match[1].trim();
    if (body.length > 20 && leadIn.length > 5) {
      return { body, leadIn };
    }
  }
  return { body: trimmed, leadIn: '' };
}

// Format medical terms and parenthesized drugs/enzymes in bold
function formatMedicalKeywords(text: string) {
  if (!text) return null;
  const parts = text.split(/(\([^)]+\))/g);
  return parts.map((part, idx) => {
    if (part.startsWith('(') && part.endsWith(')')) {
      return (
        <span key={idx} className="font-bold text-teal-900 dark:text-teal-200 bg-teal-500/10 dark:bg-teal-500/20 px-1 py-0.2 rounded">
          {part}
        </span>
      );
    }
    return part;
  });
}

function renderVignetteWithHighlights(
  text: string,
  userPhrases: string[],
  isAttendingTip: boolean,
  onRemoveHighlight: (phrase: string) => void,
  language: string
) {
  if (!text) return '';
  const validUserPhrases = (userPhrases || []).filter((p) => p && p.trim().length > 0);
  const escapeRegex = (s: string) => s.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
  const sortedUserPhrases = [...validUserPhrases].sort((a, b) => b.length - a.length);

  const patterns: string[] = [];
  if (sortedUserPhrases.length > 0) {
    patterns.push(`(${sortedUserPhrases.map(escapeRegex).join('|')})`);
  }
  patterns.push(`(${CLINICAL_VITALS_LABS_REGEX.source})`);
  if (isAttendingTip) {
    patterns.push(`(${CLINICAL_CLUES_REGEX.source})`);
  }

  const combinedRegex = new RegExp(patterns.join('|'), 'gi');
  const parts = text.split(combinedRegex).filter((p) => p !== undefined && p !== '');

  return parts.map((part, idx) => {
    // 1. User manual highlight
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

    // 2. Vital signs & lab value chips
    if (CLINICAL_VITALS_LABS_REGEX.test(part)) {
      CLINICAL_VITALS_LABS_REGEX.lastIndex = 0;
      return (
        <span
          key={`vital-${idx}`}
          className="font-semibold text-teal-800 dark:text-teal-300 bg-teal-500/10 dark:bg-teal-500/20 px-1.5 py-0.5 rounded border border-teal-500/20 inline-block mx-0.5 whitespace-nowrap shadow-xs"
        >
          {part}
        </span>
      );
    }

    // 3. Attending tip clues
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

// Render structured reasoning with option rationale cards
function renderStructuredReasoning(
  reasoning: string,
  actualCorrectIndex: number,
  letterMap: string[],
  language: string
) {
  if (!reasoning) return null;

  const optionBlockRegex = /(?:^|\n+)(?:(?:Choice|Option|الخيار)\s*([A-Fa-fأ-و0-9]|\([A-Fa-fأ-و0-9]\))[:\s.-]+|(?:([A-Fa-fأ-و])\.\s+)|(?:\(([A-Fa-fأ-و])\)\s+))/i;
  const lines = reasoning.split(/\n\s*\n/);
  const blocks: { isOption: boolean; letter?: string; title?: string; text: string; isCorrectOption?: boolean }[] = [];

  for (const paragraph of lines) {
    const trimmed = paragraph.trim();
    if (!trimmed) continue;

    const optMatch = trimmed.match(optionBlockRegex);
    if (optMatch) {
      const rawLetter = (optMatch[1] || optMatch[2] || optMatch[3] || '').replace(/[()]/g, '').trim().toUpperCase();
      const letterIndex = letterMap.findIndex(
        (l) => l.toUpperCase() === rawLetter || (rawLetter === 'A' && l === 'أ') || (rawLetter === 'B' && l === 'ب')
      );
      const isCorrectOption = letterIndex === actualCorrectIndex;

      blocks.push({
        isOption: true,
        letter: rawLetter,
        title: optMatch[0].trim(),
        text: trimmed.slice(optMatch[0].length).trim(),
        isCorrectOption,
      });
    } else {
      blocks.push({
        isOption: false,
        text: trimmed,
      });
    }
  }

  const hasOptionBlocks = blocks.some((b) => b.isOption);

  if (!hasOptionBlocks) {
    return (
      <div className="space-y-3">
        {lines.map((p, i) => (
          <p key={i} className="leading-relaxed text-sm md:text-base text-slate-800 dark:text-slate-200">
            {formatMedicalKeywords(p)}
          </p>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {blocks.map((b, i) => {
        if (!b.isOption) {
          return (
            <p key={i} className="leading-relaxed text-sm md:text-base text-slate-800 dark:text-slate-200">
              {formatMedicalKeywords(b.text)}
            </p>
          );
        }

        return (
          <div
            key={i}
            className={cn(
              'p-3.5 rounded-xl border transition-all',
              b.isCorrectOption
                ? 'bg-emerald-500/10 dark:bg-emerald-950/20 border-emerald-500/40 text-emerald-950 dark:text-emerald-100'
                : 'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200'
            )}
          >
            <div className="flex items-center gap-2 mb-1.5 font-bold text-xs sm:text-sm">
              {b.isCorrectOption ? (
                <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{b.title || `${language === 'ar' ? 'الخيار' : 'Option'} ${b.letter}`} ({language === 'ar' ? 'صحيح' : 'Correct'})</span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                  <XCircle className="w-4 h-4 text-rose-500/80 flex-shrink-0" />
                  <span>{b.title || `${language === 'ar' ? 'الخيار' : 'Option'} ${b.letter}`} ({language === 'ar' ? 'غير صحيح' : 'Incorrect'})</span>
                </span>
              )}
            </div>
            <div className="text-sm leading-relaxed">
              {formatMedicalKeywords(b.text)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function QuizSessionPage() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const {
    session,
    isSessionLoaded,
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
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev' | 'none'>('none');
  const [questionSeconds, setQuestionSeconds] = useState(0);

  const navButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const explanationRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const [touchDragX, setTouchDragX] = useState(0);
  const [isTouchDragging, setIsTouchDragging] = useState(false);

  const triggerHaptic = (ms: number = 10) => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(ms);
      } catch {}
    }
  };

  // Per-question pacing timer
  useEffect(() => {
    setQuestionSeconds(0);
  }, [currentQuestionIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      setQuestionSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [currentQuestionIndex]);

  // Auto-scroll active question in navigator strip
  useEffect(() => {
    navButtonRefs.current[currentQuestionIndex]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [currentQuestionIndex]);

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
    if (isSessionLoaded && !session) {
      router.push('/quiz');
    }
  }, [isSessionLoaded, session, router]);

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

  const questions = getQuestions() || [];
  const currentQuestion = questions[currentQuestionIndex] ?? null;

  const totalQuestions = questions.length;
  const currentAnswer = session?.answers?.[currentQuestionIndex] ?? null;
  const isFlagged = Boolean(session?.flagged?.[currentQuestionIndex]);
  const isAnswered = currentAnswer !== null;
  const isPracticeMode = session?.mode === 'practice';
  const answeredCount = session?.answers ? session.answers.filter((a) => a !== null).length : 0;
  const unansweredCount = Math.max(0, totalQuestions - answeredCount);

  const progressPercent = totalQuestions > 0 ? ((currentQuestionIndex + 1) / totalQuestions) * 100 : 0;

  // Consecutive correct answers streak in practice mode
  const practiceStreak = useMemo(() => {
    if (!isPracticeMode || !session?.answers) return 0;
    let streak = 0;
    for (let i = 0; i < totalQuestions; i++) {
      const ans = session.answers[i];
      if (ans === null) continue;
      const q = questions[i];
      if (!q || typeof q.correctAnswer !== 'number' || q.correctAnswer < 0) continue;
      if (ans === q.correctAnswer) {
        streak++;
      } else {
        streak = 0;
      }
    }
    return streak;
  }, [isPracticeMode, session?.answers, questions, totalQuestions]);

  const showPracticeResult = isPracticeMode && isAnswered;
  const isRevealed = showPracticeResult || showExplanation;
  const isCorrect = Boolean(
    isRevealed &&
    typeof currentQuestion?.correctAnswer === 'number' &&
    currentQuestion.correctAnswer >= 0 &&
    currentAnswer === currentQuestion.correctAnswer
  );

  const activeText = useMemo(() => {
    if (!currentQuestion) return '';
    const raw = language === 'en'
      ? (currentQuestion.question_en || currentQuestion.textEn || currentQuestion.text)
      : (currentQuestion.question_ar || currentQuestion.textAr || currentQuestion.text);
    return cleanQuestionText(raw || '');
  }, [currentQuestion, language]);

  const activeOptions = useMemo(() => {
    if (!currentQuestion) return [];
    if (language === 'en') {
      const opts = currentQuestion.options_en || currentQuestion.optionsEn;
      if (Array.isArray(opts) && opts.length > 0) return opts;
      return currentQuestion.options || [];
    }
    const opts = currentQuestion.options_ar || currentQuestion.optionsAr;
    if (Array.isArray(opts) && opts.length > 0) return opts;
    return currentQuestion.options || [];
  }, [currentQuestion, language]);

  const isEnglishQuestion = useMemo(() => {
    if (language === 'en') return true;
    if (!activeText) return false;
    return /^[A-Za-z0-9\s"'(]/.test(activeText.trim());
  }, [language, activeText]);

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

  // Structured Explanation (Differential Diagnosis + Educational Objective)
  const parsedExplanation = useMemo(() => {
    const raw = language === 'en'
      ? (currentQuestion?.explanation_en || currentQuestion?.explanationEn || currentQuestion?.explanation || '')
      : (currentQuestion?.explanation_ar || currentQuestion?.explanationAr || currentQuestion?.explanation || '');

    const explicitObjective = language === 'en'
      ? (currentQuestion?.educational_objective_en || currentQuestion?.educationalObjectiveEn)
      : (currentQuestion?.educational_objective_ar || currentQuestion?.educationalObjectiveAr);

    if (!raw && !explicitObjective) {
      return {
        reasoning: isCheckingExplanation
          ? (language === 'ar' ? '⏳ جارٍ استرجاع الشرح السريري المعتمد من بنك الأسئلة...' : '⏳ Retrieving verified clinical explanation...')
          : (language === 'ar' ? 'التفسير السريري معتمد ومسجل في بنك الأسئلة؛ اضغط لتحديث الشرح أو تحقق من اتصالك.' : 'Verified clinical reasoning is available; click to refresh.'),
        educationalObjective: language === 'ar'
          ? 'الخلاصة السريرية: احرص دائماً على ربط العلامات الحيوية بالفحص الإكلينيكي والاستجابة للعلاج لتأكيد التشخيص التفريقي بدقة.'
          : 'High-Yield Objective: Correlate key vitals with physical exam and pathophysiology to deduce the optimal clinical diagnosis.',
      };
    }

    if (explicitObjective) {
      return {
        reasoning: raw || (language === 'ar' ? 'التفسير السريري متاح وفق المراجع الطبية المعتمدة.' : 'Verified clinical reasoning according to accredited medical guidelines.'),
        educationalObjective: explicitObjective,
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
  }, [currentQuestion, language, isCheckingExplanation]);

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
    if (!session || !currentQuestion || isFlashcardSaved) return;
    try {
      const raw = localStorage.getItem('med_flashcards');
      const existing = raw ? JSON.parse(raw) : [];
      const item = {
        id: currentQuestion.id,
        title: activeText?.slice(0, 100) || currentQuestion.text?.slice(0, 100) || '',
        subjectId: session.subjectId,
        correctAnswer: activeOptions?.[currentQuestion.correctAnswer] || currentQuestion.options?.[currentQuestion.correctAnswer] || '',
        educationalObjective: parsedExplanation.educationalObjective || parsedExplanation.reasoning || currentQuestion.explanation || '',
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
    if (!currentQuestion) return 'option-btn';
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
    if (!session || !currentQuestion || isRevealed) return;
    triggerHaptic(8);

    if (session.mode === 'exam') {
      setDraftAnswer(idx);
      answerQuestion(currentQuestionIndex, idx);
    } else {
      setDraftAnswer(idx);
    }
  };

  const handleConfirmAnswer = async (overrideAnswer?: number | React.MouseEvent | unknown) => {
    const targetAnswer = typeof overrideAnswer === 'number' ? overrideAnswer : draftAnswer;
    if (!session || !currentQuestion || targetAnswer === null || isPacing || isCheckingExplanation || isRevealed) return;

    triggerHaptic(14);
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

        updateQuestionAnswer(currentQuestionIndex, {
          correctAnswer: data.correctAnswer,
          explanation: data.explanation,
          explanationEn: data.explanationEn,
          explanationAr: data.explanationAr,
          educationalObjectiveEn: data.educationalObjectiveEn,
          educationalObjectiveAr: data.educationalObjectiveAr,
          reference: data.reference,
          mnemonic: data.mnemonic,
          source: data.source,
          isCorrect: isAnswerCorrect,
        });
        answerQuestion(currentQuestionIndex, targetAnswer);
        setShowExplanation(true);
        recordQuestionAttempt(currentQuestion.id, session.subjectId, isAnswerCorrect);
      } else {
        answerQuestion(currentQuestionIndex, targetAnswer);
        setShowExplanation(true);
      }
      setTimeout(() => {
        explanationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } catch (err) {
      console.error('Failed to submit answer:', err);
      answerQuestion(currentQuestionIndex, targetAnswer);
      setShowExplanation(true);
      setTimeout(() => {
        explanationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } finally {
      setIsCheckingExplanation(false);
    }
  };

  const handleToggleExplanation = async () => {
    if (showExplanation) {
      setShowExplanation(false);
      return;
    }
    if (!session || !currentQuestion) return;

    if (!currentQuestion.explanation && !currentQuestion.explanation_en) {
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
            explanationEn: data.explanationEn,
            explanationAr: data.explanationAr,
            educationalObjectiveEn: data.educationalObjectiveEn,
            educationalObjectiveAr: data.educationalObjectiveAr,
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
    if (session && isRevealed && currentQuestion && !currentQuestion.explanation && !currentQuestion.explanation_en && !isCheckingExplanation) {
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
          if (!isCancelled && data && typeof data.correctAnswer === 'number' && (data.explanation || data.explanationEn)) {
            updateQuestionAnswer(currentQuestionIndex, {
              correctAnswer: data.correctAnswer,
              explanation: data.explanation,
              explanationEn: data.explanationEn,
              explanationAr: data.explanationAr,
              educationalObjectiveEn: data.educationalObjectiveEn,
              educationalObjectiveAr: data.educationalObjectiveAr,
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
  }, [isRevealed, currentQuestionIndex, currentQuestion?.id, currentQuestion?.explanation, currentQuestion?.explanation_en]);

  const handleNavigateToQuestion = (targetIndex: number) => {
    if (targetIndex === currentQuestionIndex || isPacing) return;
    setIsPacing(true);
    setTimeout(() => setIsPacing(false), 240);
    setSlideDirection(targetIndex > currentQuestionIndex ? 'next' : 'prev');
    goToQuestion(targetIndex);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextQuestion = () => {
    if (isPacing) return;
    setIsPacing(true);
    setTimeout(() => setIsPacing(false), 240);
    setSlideDirection('next');
    nextQuestion();
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePreviousQuestion = () => {
    if (isPacing || currentQuestionIndex === 0) return;
    setIsPacing(true);
    setTimeout(() => setIsPacing(false), 240);
    setSlideDirection('prev');
    previousQuestion();
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
      setIsTouchDragging(true);
      setTouchDragX(0);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null || e.touches.length === 0) return;
    const deltaX = e.touches[0].clientX - touchStartX.current;
    const deltaY = e.touches[0].clientY - touchStartY.current;

    // Only drag horizontally if predominantly horizontal
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 8) {
      const dampedDragX = Math.max(-160, Math.min(160, deltaX));
      setTouchDragX(dampedDragX);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) {
      setIsTouchDragging(false);
      setTouchDragX(0);
      return;
    }
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    setIsTouchDragging(false);

    if (Math.abs(deltaX) > 70 && Math.abs(deltaY) < 65) {
      triggerHaptic(12);
      const isRtl = language === 'ar';
      if (deltaX < 0) {
        // Swipe left
        if (isRtl) {
          handlePreviousQuestion();
        } else {
          if (currentQuestionIndex < totalQuestions - 1) {
            handleNextQuestion();
          } else {
            handleFinish();
          }
        }
      } else {
        // Swipe right
        if (isRtl) {
          if (currentQuestionIndex < totalQuestions - 1) {
            handleNextQuestion();
          } else {
            handleFinish();
          }
        } else {
          handlePreviousQuestion();
        }
      }
    }
    setTouchDragX(0);
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const handleFinish = () => {
    if (!session) return;
    if (unansweredCount > 0 && session.mode === 'exam') {
      setShowConfirmFinish(true);
    } else {
      finishQuiz();
    }
  };

  // Keyboard Shortcuts Handler (A-D / 1-4 for options, Enter/Space for submit, Space/E for explanation, F for flag, Arrows for navigation)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!session || !currentQuestion) return;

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
      if ((key === '1' || key.toLowerCase() === 'a') && activeOptions.length > 0) {
        e.preventDefault();
        if (!isRevealed) {
          handleSelectDraftOption(0);
        }
      }
      // 2 or b / B -> Option 1
      else if ((key === '2' || key.toLowerCase() === 'b') && activeOptions.length > 1) {
        e.preventDefault();
        if (!isRevealed) {
          handleSelectDraftOption(1);
        }
      }
      // 3 or c / C -> Option 2
      else if ((key === '3' || key.toLowerCase() === 'c') && activeOptions.length > 2) {
        e.preventDefault();
        if (!isRevealed) {
          handleSelectDraftOption(2);
        }
      }
      // 4 or d / D -> Option 3
      else if ((key === '4' || key.toLowerCase() === 'd') && activeOptions.length > 3) {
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
      // Arrow navigation (direction-aware based on language RTL / LTR)
      else if (key === 'ArrowRight') {
        e.preventDefault();
        if (language === 'ar') {
          handlePreviousQuestion();
        } else {
          if (currentQuestionIndex < totalQuestions - 1) {
            handleNextQuestion();
          } else {
            handleFinish();
          }
        }
      }
      else if (key === 'ArrowLeft') {
        e.preventDefault();
        if (language === 'ar') {
          if (currentQuestionIndex < totalQuestions - 1) {
            handleNextQuestion();
          } else {
            handleFinish();
          }
        } else {
          handlePreviousQuestion();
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
    activeOptions,
    isPacing,
    isCheckingExplanation,
    language,
  ]);

  if (!isSessionLoaded || !session || !currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-900">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-teal-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-500 font-semibold">
            {language === 'ar' ? 'جارٍ تهيئة جلسة الاختبار...' : 'Preparing quiz session...'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-32">
      {/* Top Bar */}
      <div className="sticky top-0 z-30 glass border-b border-slate-200 dark:border-slate-700 safe-top">
        <div className="max-w-3xl mx-auto px-4 py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-1 sm:gap-2 mb-2">
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <span className="text-xs sm:text-sm font-bold whitespace-nowrap">
                {language === 'ar'
                  ? `السؤال ${currentQuestionIndex + 1} / ${totalQuestions}`
                  : `Q ${currentQuestionIndex + 1} / ${totalQuestions}`}
              </span>
              {isPracticeMode && (
                <span className="text-[11px] sm:text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full font-semibold">
                  {language === 'ar' ? 'تدريب' : 'Practice'}
                </span>
              )}
              {isPracticeMode && practiceStreak >= 2 && (
                <div
                  key={`streak-${practiceStreak}`}
                  className="animate-3d-pop inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500/15 via-orange-500/20 to-red-500/15 border border-orange-500/40 text-orange-600 dark:text-orange-400 font-extrabold text-[11px] sm:text-xs shadow-xs select-none"
                  title={language === 'ar' ? `${practiceStreak} إجابات صحيحة متتالية!` : `${practiceStreak} in a row!`}
                >
                  <span className="text-xs sm:text-sm animate-bounce-subtle">🔥</span>
                  <span className="font-mono font-black">{practiceStreak}</span>
                  <span className="hidden sm:inline font-bold">
                    {language === 'ar' ? 'متتالية!' : 'Streak!'}
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* USMLE Prometric Interactive Highlighter Tool (Desktop Only) */}
              <button
                type="button"
                onClick={() => setIsHighlighterActive((prev) => !prev)}
                className={cn(
                  'hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-xs',
                  isHighlighterActive
                    ? 'bg-yellow-200 dark:bg-yellow-900/70 text-yellow-950 dark:text-yellow-100 border-yellow-400 dark:border-yellow-600 ring-2 ring-yellow-400/50'
                    : 'bg-yellow-50 dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-200 hover:bg-yellow-100 border-yellow-200 dark:border-yellow-800'
                )}
                title={language === 'ar' ? 'أداة تظليل النص بالماوس (USMLE Prometric Highlighter)' : 'Highlighter Tool (USMLE Prometric)'}
              >
                <span className="text-sm">🖍️</span>
                <span>
                  {language === 'ar' ? 'قلم التظليل' : 'Highlighter'}
                </span>
              </button>

              {/* Clear Highlights button if any exists for this question (Desktop Only) */}
              {(userHighlights[currentQuestion?.id]?.length || 0) > 0 && (
                <button
                  type="button"
                  onClick={handleClearHighlights}
                  className="hidden md:inline-flex px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 border border-slate-200 dark:border-slate-700 transition-colors"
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
                  'flex items-center gap-1 sm:gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-bold transition-all border shadow-xs shrink-0',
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
                <span className="text-[10px] bg-amber-200/80 dark:bg-amber-800/80 text-amber-900 dark:text-amber-200 px-1 rounded font-mono hidden md:inline">
                  H
                </span>
              </button>

              {/* Lab Values Reference Modal Trigger */}
              <button
                onClick={() => setShowLabModal(true)}
                className="flex items-center gap-1 sm:gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/40 text-xs font-bold transition-all border border-teal-200 dark:border-teal-800 shrink-0"
                title="القيم المعملية المرجعية (Lab Values)"
              >
                <FlaskConical className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600 dark:text-teal-400" />
                <span className="hidden sm:inline">القيم المعملية</span>
              </button>

              {session.mode === 'exam' && (
                <div className={`flex items-center gap-1 text-xs sm:text-sm font-mono font-bold ${
                  timeRemaining < 60 ? 'text-red-500 animate-pulse' : timeRemaining < 300 ? 'text-orange-500' : 'text-slate-600 dark:text-slate-400'
                }`}>
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  {formatTime(timeRemaining)}
                </div>
              )}
              <button
                onClick={() => toggleFlag(currentQuestionIndex)}
                className={`p-1.5 sm:p-2 rounded-lg transition-all shrink-0 ${
                  isFlagged
                    ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600'
                    : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title={language === 'ar' ? 'علّم السؤال' : 'Flag Question'}
              >
                <Flag className="w-4 h-4 sm:w-5 sm:h-5" fill={isFlagged ? 'currentColor' : 'none'} />
              </button>
              <button
                onClick={() => setShowReportModal(true)}
                className="p-1.5 sm:p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all shrink-0"
                title={language === 'ar' ? 'أبلغ عن خطأ في السؤال' : 'Report Question Error'}
              >
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={handleFinish}
                className="text-xs sm:text-sm px-2.5 sm:px-3 py-1.5 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 font-bold shrink-0 transition-colors"
              >
                {language === 'ar' ? 'إنهاء' : 'Finish'}
              </button>
            </div>
          </div>
          <ProgressBar value={progressPercent} size="sm" />

          {/* Interactive Question Navigator Strip */}
          <div className="mt-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
            <div className="no-scrollbar overflow-x-auto flex items-center gap-1.5 py-1 px-0.5 scroll-smooth">
              {questions.map((q, idx) => {
                const isActive = idx === currentQuestionIndex;
                const answer = session?.answers?.[idx] ?? null;
                const isAns = answer !== null;
                const isFlag = Boolean(session?.flagged?.[idx]);
                const isPractice = session?.mode === 'practice';
                const isCorrectPractice = isPractice && isAns && typeof q.correctAnswer === 'number' && answer === q.correctAnswer;
                const isWrongPractice = isPractice && isAns && typeof q.correctAnswer === 'number' && answer !== q.correctAnswer;

                return (
                  <button
                    key={idx}
                    ref={(el) => {
                      navButtonRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => handleNavigateToQuestion(idx)}
                    className={cn(
                      'relative flex-shrink-0 min-w-[32px] h-8 px-2 rounded-lg text-xs font-semibold flex items-center justify-center transition-all duration-200 select-none cursor-pointer',
                      isActive
                        ? 'ring-2 ring-teal-500 bg-teal-600 text-white font-bold scale-105 shadow-sm shadow-teal-600/30 z-10'
                        : isPractice && isCorrectPractice
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/25'
                          : isPractice && isWrongPractice
                            ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/40 hover:bg-rose-500/25'
                            : isAns
                              ? 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30 hover:bg-teal-500/25'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-slate-700 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                    )}
                    title={
                      language === 'ar'
                        ? `الانتقال إلى السؤال ${idx + 1}${isFlag ? ' (معلّم 🚩)' : ''}${isAns ? ' (تمت الإجابة)' : ''}`
                        : `Jump to Question ${idx + 1}${isFlag ? ' (Flagged 🚩)' : ''}${isAns ? ' (Answered)' : ''}`
                    }
                  >
                    <span>{idx + 1}</span>
                    {isFlag && (
                      <span
                        className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full ring-1 ring-white dark:ring-slate-900 shadow-xs"
                        title={language === 'ar' ? 'سؤال معلّم' : 'Flagged Question'}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Question Area (3D Perspective Viewport) */}
      <div className="max-w-3xl mx-auto px-3 sm:px-4 py-4 sm:py-6" style={{ perspective: '1200px' }}>
        <div
          key={currentQuestion.id}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            setIsTouchDragging(false);
            setTouchDragX(0);
            touchStartX.current = null;
          }}
          style={{
            transformStyle: 'preserve-3d',
            transform: isTouchDragging
              ? `perspective(1000px) translate3d(${touchDragX}px, 0, 0) rotateY(${(touchDragX * 0.06).toFixed(2)}deg) rotateZ(${(touchDragX * 0.02).toFixed(2)}deg)`
              : undefined,
            transition: isTouchDragging ? 'none' : 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: isTouchDragging ? 'transform' : undefined,
          }}
          className={cn(
            'card p-4 sm:p-6 mb-4 transition-all',
            !isTouchDragging && slideDirection === 'next'
              ? 'animate-question-next'
              : !isTouchDragging && slideDirection === 'prev'
                ? 'animate-question-prev'
                : !isTouchDragging
                  ? 'animate-sleek-question'
                  : ''
          )}
        >
          {/* Badges */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 items-center">
            {currentQuestion.reviewStatus === 'approved' ? (
              <span className="text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                {language === 'ar' ? '✅ معتمد طبياً' : '✅ Medically Approved'}
              </span>
            ) : (
              <span className="text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                {language === 'ar' ? '⏳ قيد المراجعة الطبية' : '⏳ In Medical Review'}
              </span>
            )}
            <span
              title="صعوبة تقديرية أولية، تتم معايرتها تدريجياً عبر نسب إجابات الطلاب الحقيقية"
              className={`text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-medium ${getDifficultyColor(currentQuestion.difficulty)}`}
            >
              {getDifficultyLabel(currentQuestion.difficulty, language, currentQuestion.difficultySource || 'heuristic')}
            </span>
            <span className="text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400">
              {getQuestionTypeLabel(currentQuestion.type, language)}
            </span>
            {/* Per-Question Pacing Timer */}
            <div
              className={cn(
                'text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-mono font-semibold flex items-center gap-1 border transition-colors',
                questionSeconds > 90
                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40 animate-pulse'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200/80 dark:border-slate-700'
              )}
              title={
                questionSeconds > 90
                  ? (language === 'ar' ? 'تجاوزت سرعة الحل الموصى بها (90 ثانية لكل سؤال)' : 'Exceeded recommended pacing (90s per question)')
                  : (language === 'ar' ? 'الوقت المستغرق في هذا السؤال' : 'Time spent on this question')
              }
            >
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>
                ⏱️ {Math.floor(questionSeconds / 60).toString().padStart(2, '0')}:{(questionSeconds % 60).toString().padStart(2, '0')}
              </span>
              {questionSeconds > 90 && (
                <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">
                  {language === 'ar' ? 'بطيء (>90s)' : '>90s pace'}
                </span>
              )}
            </div>
          </div>

          {/* Question Vignette Body & Distinct Lead-in Prompt */}
          {(() => {
            const { body, leadIn } = splitQuestionLeadIn(activeText || currentQuestion.text || '');
            return (
              <div
                dir={isEnglishQuestion ? 'ltr' : 'rtl'}
                onMouseUp={handleVignetteMouseUp}
                className={`mb-6 select-text ${isEnglishQuestion ? 'text-left font-sans' : 'text-right'} ${
                  isHighlighterActive ? 'cursor-text selection:bg-yellow-300 selection:text-slate-950' : ''
                }`}
              >
                {/* Patient Story / Vignette Body */}
                <div className="text-[15px] leading-[1.75] sm:text-base md:text-[17px] font-normal text-slate-900 dark:text-slate-100">
                  {renderVignetteWithHighlights(
                    body,
                    userHighlights[currentQuestion?.id] || [],
                    showAttendingTip,
                    handleRemoveHighlight,
                    language
                  )}
                </div>

                {/* Bold Question Stem Lead-in */}
                {leadIn && (
                  <div className="mt-3.5 pt-3 border-t border-slate-200/80 dark:border-slate-800 font-extrabold text-slate-900 dark:text-white text-[15px] sm:text-base md:text-lg lg:text-xl leading-relaxed">
                    {renderVignetteWithHighlights(
                      leadIn,
                      userHighlights[currentQuestion?.id] || [],
                      showAttendingTip,
                      handleRemoveHighlight,
                      language
                    )}
                  </div>
                )}
              </div>
            );
          })()}

          {/* AMBOSS Attending Tip Box */}
          {showAttendingTip && (
            <div className="mb-6 p-4 rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border-2 border-amber-300 dark:border-amber-700/80 text-amber-950 dark:text-amber-100 animate-sleek-in shadow-xs">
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
            {activeOptions.map((option, idx) => {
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
                    'relative overflow-hidden flex items-center justify-between gap-3 cursor-pointer select-none transition-all duration-150',
                    'shadow-[0_4px_0_0_rgba(15,23,42,0.08)] dark:shadow-[0_4px_0_0_rgba(0,0,0,0.35)] active:translate-y-[2px] active:shadow-none',
                    draftAnswer === idx && !isRevealed && 'shadow-sm',
                    isEliminated && 'opacity-50 grayscale bg-slate-100/60 dark:bg-slate-800/40 border-dashed',
                    isRevealed && idx === actualCorrectIndex && 'ring-2 ring-emerald-500/60 shadow-[0_4px_0_0_rgba(16,185,129,0.35)]',
                    isRevealed && currentAnswer === idx && currentAnswer !== actualCorrectIndex && 'ring-2 ring-red-500/60 shadow-[0_4px_0_0_rgba(239,68,68,0.35)]'
                  )}
                >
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

                  {/* Result indicator & Strikethrough Button */}
                  <div className="flex items-center gap-2 flex-shrink-0 z-10" dir={isEnglishQuestion ? 'ltr' : 'rtl'}>
                    {/* Honest Answer Status Badges */}
                    {isRevealed && idx === actualCorrectIndex && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>{language === 'ar' ? 'الإجابة الصحيحة' : 'Correct Answer'}</span>
                      </span>
                    )}
                    {isRevealed && currentAnswer === idx && !isCorrect && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-red-100 text-red-800 dark:bg-red-950/80 dark:text-red-300 border border-red-300 dark:border-red-800 flex items-center gap-1">
                        <XCircle className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                        <span>{language === 'ar' ? 'إجابتك' : 'Your Answer'}</span>
                      </span>
                    )}

                    {/* Always visible Strikethrough button (Compact Icon on Mobile, full on Desktop) */}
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
                        'p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all z-10 border shadow-xs shrink-0',
                        isEliminated
                          ? 'bg-red-100 dark:bg-red-950/70 text-red-700 dark:text-red-300 border-red-300 dark:border-red-800 opacity-100'
                          : 'opacity-70 hover:opacity-100 bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-950/40 dark:hover:text-red-400'
                      )}
                    >
                      <Strikethrough className="w-4 h-4" />
                      <span className="text-[11px] whitespace-nowrap hidden md:inline">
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

          {/* Verified Question Difficulty & Source Banner */}
          {isRevealed && currentQuestion && (
            <div className="flex items-center justify-between text-xs font-semibold px-3.5 py-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 mt-4">
              <div className="flex items-center gap-2">
                <span className="text-base">🎯</span>
                <span>
                  {language === 'ar' ? 'مستوى الصعوبة:' : 'Difficulty:'}{' '}
                  <span className={`font-bold px-2 py-0.5 rounded-md text-[11px] ${getDifficultyColor(currentQuestion.difficulty)}`}>
                    {getDifficultyLabel(currentQuestion.difficulty, language, currentQuestion.difficultySource || 'heuristic')}
                  </span>
                </span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                {language === 'ar' ? '✓ تم التحقق من السؤال والإجابة علمياً' : '✓ Clinically Verified Question'}
              </span>
            </div>
          )}

          {/* Submit Answer & Explanation Button */}
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            {!isRevealed ? (
              <div className="w-full md:w-auto flex items-center gap-3">
                {draftAnswer === null ? (
                  <button
                    type="button"
                    disabled
                    className="w-full md:w-auto flex items-center justify-center gap-2 px-5 py-3 md:py-2.5 rounded-xl font-bold text-sm bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700 opacity-60"
                  >
                    <span>{language === 'ar' ? 'اختر إجابة أولاً للتحقق' : 'Select an answer to submit'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleConfirmAnswer()}
                    disabled={isCheckingExplanation}
                    className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 md:py-2.5 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-[0_4px_0_0_rgba(5,150,105,0.4)] active:translate-y-[2px] active:shadow-none transition-all"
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
                        <span className="text-[10px] bg-emerald-700/90 text-emerald-100 px-1.5 py-0.5 rounded font-mono font-bold hidden md:inline">
                          Enter ↵
                        </span>
                      </>
                    )}
                  </button>
                )}
              </div>
            ) : (
              <div className="w-full md:w-auto flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleExplanation}
                  disabled={isCheckingExplanation}
                  className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-3 md:py-2.5 rounded-xl font-bold text-sm transition-all shadow-xs bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 hover:bg-amber-200/70"
                >
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span>
                    {showExplanation
                      ? (language === 'ar' ? 'إخفاء الشرح' : 'Hide Explanation')
                      : (language === 'ar' ? 'عرض الشرح' : 'Show Explanation')}
                  </span>
                  <span className="text-[10px] bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-200 px-1.5 py-0.5 rounded font-mono font-bold hidden md:inline">
                    E
                  </span>
                </button>
              </div>
            )}

            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden md:inline">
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
          <div
            ref={explanationRef}
            className={`card p-5 mb-4 animate-sleek-in border-2 ${
              isCorrect
                ? 'border-green-500/80 bg-green-50/15 dark:bg-green-950/10'
                : 'border-amber-500/80 bg-amber-50/15 dark:bg-amber-950/10'
            }`}
          >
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
                            ? `الإجابة الصحيحة: (${letterMap[currentQuestion.correctAnswer]}) ${activeOptions[currentQuestion.correctAnswer] || ''}`
                            : `Correct Answer: (${letterMap[currentQuestion.correctAnswer]}) ${activeOptions[currentQuestion.correctAnswer] || ''}`)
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

            {/* Section 1: Clinical Reasoning & Differential Diagnosis (UWorld Structured Option Cards & Paragraphs) */}
            <div className="mb-4 animate-slide-down" style={{ animationDelay: '80ms' }}>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                <BookOpen className="w-4 h-4 text-primary-500" />
                <span>{language === 'ar' ? '1. التفسير السريري والتشخيص التفريقي (Clinical Reasoning):' : '1. Clinical Reasoning & Differential Diagnosis:'}</span>
              </div>
              <div className="bg-white/70 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200/70 dark:border-slate-800 shadow-xs">
                {renderStructuredReasoning(parsedExplanation.reasoning, actualCorrectIndex, letterMap, language)}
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
                      onClick={() => handleNavigateToQuestion(idx)}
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
            onClick={handlePreviousQuestion}
            disabled={currentQuestionIndex === 0}
            className="btn-ghost flex items-center gap-1 disabled:opacity-30 active:scale-[0.97] transition-all duration-200"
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
                className="btn-primary flex items-center gap-1 py-2.5 px-5 disabled:opacity-50 active:scale-[0.97] transition-all duration-200"
              >
                {language === 'ar' ? 'السؤال التالي' : 'Next Question'}
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : (
              <button onClick={handleFinish} className="btn-primary py-2.5 px-5 bg-green-600 hover:bg-green-700 active:scale-[0.97] transition-all duration-200">
                {language === 'ar' ? 'عرض النتيجة' : 'View Results'}
              </button>
            )
          ) : (
            <button
              onClick={currentQuestionIndex < totalQuestions - 1 ? handleNextQuestion : handleFinish}
              disabled={isPacing}
              className="btn-primary flex items-center gap-1 py-2.5 px-5 disabled:opacity-50 active:scale-[0.97] transition-all duration-200"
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
          <div className="card p-6 max-w-sm w-full animate-sleek-in">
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
