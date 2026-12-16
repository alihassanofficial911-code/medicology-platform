'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import dynamic from 'next/dynamic';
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
  Highlighter,
  Eraser,
  Target,
  Sparkles,
  BarChart3,
  Bookmark,
  Check,
  Brain,
  Volume2,
  Square,
  Calculator,
  SlidersHorizontal,
  Keyboard,
  Wifi,
  WifiOff,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { useQuiz } from '@/context/QuizContext';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import { formatTime, getDifficultyLabel, getDifficultyColor, getQuestionTypeLabel, cn, cleanQuestionText } from '@/lib/utils';
import ProgressBar from '@/components/ui/ProgressBar';
import QuestionNoteWidget from '@/components/quiz/QuestionNoteWidget';
import ClinicalMediaViewer from '@/components/quiz/ClinicalMediaViewer';
import { recordQuestionForDailyGoal } from '@/components/quiz/DailyGoalWidget';
import { recordQuestionAttempt } from '@/lib/spaced-repetition';

const ReportQuestionModal = dynamic(() => import('@/components/quiz/ReportQuestionModal'), { ssr: false });
const LabValuesModal = dynamic(() => import('@/components/quiz/LabValuesModal'), { ssr: false });
const ClinicalCalculatorsModal = dynamic(() => import('@/components/quiz/ClinicalCalculatorsModal'), { ssr: false });
const KeyboardShortcutsModal = dynamic(() => import('@/components/quiz/KeyboardShortcutsModal'), { ssr: false });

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
  language: string,
  textSizeClass: string = 'text-sm md:text-base'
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
          <p key={i} className={cn('leading-relaxed text-slate-800 dark:text-slate-200', textSizeClass)}>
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
            <p key={i} className={cn('leading-relaxed text-slate-800 dark:text-slate-200', textSizeClass)}>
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
            <div className={cn('leading-relaxed', textSizeClass)}>
              {formatMedicalKeywords(b.text)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface MedicalTtsSettings {
  rate: number;
  accent: 'us' | 'uk';
}

const DEFAULT_TTS_SETTINGS: MedicalTtsSettings = {
  rate: 0.9,
  accent: 'us',
};

// Expand medical abbreviations, vitals and units to natural physician reading phrasing
function expandMedicalTextForSpeech(raw: string): string {
  if (!raw) return '';
  let text = raw.replace(/<[^>]*>/g, ' ');

  // 1. Blood Pressure: BP 120/80 mm Hg -> Blood pressure 120 over 80 millimeters of mercury
  text = text.replace(
    /\b(?:BP|blood pressure)\s*[:=]?\s*(\d{2,3})\/(\d{2,3})\s*(?:mm\s*Hg)?\b/gi,
    (_, s, d) => `Blood pressure ${s} over ${d} millimeters of mercury`
  );
  text = text.replace(
    /\b(\d{2,3})\/(\d{2,3})\s*mm\s*Hg\b/gi,
    (_, s, d) => `${s} over ${d} millimeters of mercury`
  );
  text = text.replace(/\bBP\b/g, 'Blood pressure');

  // 2. Pulse / Heart Rate: HR 110 bpm -> Heart rate 110 beats per minute
  text = text.replace(
    /\b(?:HR|pulse|heart rate)\s*[:=]?\s*(\d{2,3})\s*(?:bpm|beats\/min|\/min)?\b/gi,
    (_, h) => `Heart rate ${h} beats per minute`
  );
  text = text.replace(/\b(\d{2,3})\s*bpm\b/gi, (_, h) => `${h} beats per minute`);
  text = text.replace(/\bHR\b/g, 'Heart rate');

  // 3. Respiratory Rate: RR 22 /min -> Respiratory rate 22 breaths per minute
  text = text.replace(
    /\b(?:RR|respiratory rate)\s*[:=]?\s*(\d{1,2})\s*(?:breaths\/min|\/min)?\b/gi,
    (_, r) => `Respiratory rate ${r} breaths per minute`
  );
  text = text.replace(/\bRR\b/g, 'Respiratory rate');

  // 4. Temperature: Temp 38.5 °C -> Temperature 38.5 degrees Celsius
  text = text.replace(
    /\b(?:Temp|temperature)\s*[:=]?\s*(\d{2}(?:\.\d)?)\s*°?\s*C\b/gi,
    (_, t) => `Temperature ${t} degrees Celsius`
  );
  text = text.replace(
    /\b(?:Temp|temperature)\s*[:=]?\s*(\d{2,3}(?:\.\d)?)\s*°?\s*F\b/gi,
    (_, t) => `Temperature ${t} degrees Fahrenheit`
  );
  text = text.replace(/\bTemp\b/g, 'Temperature');

  // 5. Oxygen Saturation: SpO2 96% -> Oxygen saturation 96 percent
  text = text.replace(
    /\b(?:SpO2|SaO2|O2 sat(?:uration)?)\s*[:=]?\s*(\d{2,3})\s*%?\b/gi,
    (_, o) => `Oxygen saturation ${o} percent`
  );

  // 6. Age: 45 y/o, 45 yo, 45-year-old -> 45 year old
  text = text.replace(/\b(\d{1,2})\s*(?:y\/o|yo)\b/gi, (_, a) => `${a} year old`);
  text = text.replace(/\b(\d{1,2})-year-old\b/gi, (_, a) => `${a} year old`);

  // 7. Clinical Units
  text = text.replace(/\bmg\/dL\b/gi, 'milligrams per deciliter');
  text = text.replace(/\bmEq\/L\b/gi, 'milliequivalents per liter');
  text = text.replace(/\bg\/dL\b/gi, 'grams per deciliter');
  text = text.replace(/\bmm\s*Hg\b/gi, 'millimeters of mercury');
  text = text.replace(/\bcm\b/gi, 'centimeters');
  text = text.replace(/\bmm\b/gi, 'millimeters');

  // 8. Medical Abbreviations
  text = text.replace(/\bWBC\b/g, 'White blood cell count');
  text = text.replace(/\bIV\b/g, 'intravenous');
  text = text.replace(/\bPO\b/g, 'oral');
  text = text.replace(/\bPRN\b/g, 'as needed');
  text = text.replace(/\bBID\b/g, 'twice daily');
  text = text.replace(/\bTID\b/g, 'three times daily');
  text = text.replace(/\bQID\b/g, 'four times daily');

  return text.replace(/\s+/g, ' ').trim();
}

// Select highest quality neural/natural medical voice available in user browser
function getBestMedicalVoice(
  voices: SpeechSynthesisVoice[],
  accent: 'us' | 'uk' = 'us'
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const targetPrefix = accent === 'uk' ? 'en-gb' : 'en-us';
  const fallbackPrefix = accent === 'uk' ? 'en-us' : 'en-gb';

  // High-priority neural / natural voices on modern OS (Windows, Android, iOS, macOS)
  const preferredUs = [
    'Microsoft Jenny Online (Natural)',
    'Microsoft Aria Online (Natural)',
    'Microsoft Guy Online (Natural)',
    'Google US English',
    'Samantha (Enhanced)',
    'Ava (Premium)',
    'Allison (Enhanced)',
    'Microsoft Zira',
    'Microsoft David',
    'Microsoft Mark',
  ];

  const preferredUk = [
    'Microsoft Libby Online (Natural)',
    'Microsoft Sonia Online (Natural)',
    'Microsoft Ryan Online (Natural)',
    'Google UK English Female',
    'Google UK English Male',
    'Google UK English',
    'Daniel (Enhanced)',
    'Serena (Enhanced)',
    'Microsoft Hazel',
    'Microsoft Susan',
    'Microsoft George',
  ];

  const preferred = accent === 'uk' ? preferredUk : preferredUs;

  // 1. Check priority names with matching target dialect
  for (const name of preferred) {
    const match = voices.find(
      (v) =>
        v.name.toLowerCase().includes(name.toLowerCase()) &&
        v.lang.replace('_', '-').toLowerCase().startsWith(targetPrefix)
    );
    if (match) return match;
  }

  // 2. Check for any voice in target dialect containing "Natural", "Neural", "Enhanced", "Online" or "Premium"
  const neuralMatch = voices.find((v) => {
    const l = v.lang.replace('_', '-').toLowerCase();
    const n = v.name.toLowerCase();
    return (
      l.startsWith(targetPrefix) &&
      (n.includes('natural') || n.includes('neural') || n.includes('enhanced') || n.includes('premium') || n.includes('online'))
    );
  });
  if (neuralMatch) return neuralMatch;

  // 3. Any standard voice in target dialect
  const standardMatch = voices.find((v) =>
    v.lang.replace('_', '-').toLowerCase().startsWith(targetPrefix)
  );
  if (standardMatch) return standardMatch;

  // 4. Any English neural voice regardless of dialect
  const anyNeuralEnglish = voices.find((v) => {
    const l = v.lang.replace('_', '-').toLowerCase();
    const n = v.name.toLowerCase();
    return (
      l.startsWith('en') &&
      (n.includes('natural') || n.includes('neural') || n.includes('enhanced') || n.includes('premium') || n.includes('online'))
    );
  });
  if (anyNeuralEnglish) return anyNeuralEnglish;

  // 5. Fallback dialect (e.g. US if UK requested or vice-versa)
  const fallbackMatch = voices.find((v) =>
    v.lang.replace('_', '-').toLowerCase().startsWith(fallbackPrefix)
  );
  if (fallbackMatch) return fallbackMatch;

  // 6. Any English voice
  const anyEnglish = voices.find((v) => v.lang.replace('_', '-').toLowerCase().startsWith('en'));
  if (anyEnglish) return anyEnglish;

  // 7. System default
  return voices.find((v) => v.default) || voices[0] || null;
}

interface OfflineQueueItem {
  questionId: string;
  selectedAnswer: number;
  mode: string;
  timestamp: number;
}

function addToOfflineQueue(item: OfflineQueueItem) {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem('medicology_offline_sync_queue');
    const queue: OfflineQueueItem[] = raw ? JSON.parse(raw) : [];
    queue.push(item);
    localStorage.setItem('medicology_offline_sync_queue', JSON.stringify(queue));
  } catch {}
}

async function flushOfflineSyncQueue(): Promise<number> {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = localStorage.getItem('medicology_offline_sync_queue');
    if (!raw) return 0;
    const queue: OfflineQueueItem[] = JSON.parse(raw);
    if (!Array.isArray(queue) || queue.length === 0) return 0;

    const token = localStorage.getItem('med_token');
    let syncedCount = 0;
    const remaining: OfflineQueueItem[] = [];

    for (const item of queue) {
      try {
        const res = await fetch('/api/quiz/check-answer', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: token ? `Bearer ${token}` : '',
          },
          body: JSON.stringify(item),
        });
        if (res.ok) {
          syncedCount++;
        } else {
          remaining.push(item);
        }
      } catch {
        remaining.push(item);
      }
    }

    if (remaining.length > 0) {
      localStorage.setItem('medicology_offline_sync_queue', JSON.stringify(remaining));
    } else {
      localStorage.removeItem('medicology_offline_sync_queue');
    }

    return syncedCount;
  } catch {
    return 0;
  }
}

export default function QuizSessionPage() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const toast = useToast();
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
  const [showCalcModal, setShowCalcModal] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [ttsSettings, setTtsSettings] = useState<MedicalTtsSettings>(DEFAULT_TTS_SETTINGS);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const voiceSettingsRef = useRef<HTMLDivElement | null>(null);
  const [isPacing, setIsPacing] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<Record<number, Record<number, boolean>>>({});
  const [showAttendingTip, setShowAttendingTip] = useState(false);
  const [savedFlashcardIds, setSavedFlashcardIds] = useState<string[]>([]);
  const [showFlashcardToast, setShowFlashcardToast] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev' | 'none'>('none');
  const [questionSeconds, setQuestionSeconds] = useState(0);

  const [showShortcutsModal, setShowShortcutsModal] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [vignetteFontSize, setVignetteFontSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [isOffline, setIsOffline] = useState<boolean>(() => {
    return typeof navigator !== 'undefined' ? !navigator.onLine : false;
  });
  const [showSyncSuccess, setShowSyncSuccess] = useState<boolean>(false);

  // Hydrate font size preference from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('med_quiz_font_size');
      if (saved === 'sm' || saved === 'md' || saved === 'lg') {
        setVignetteFontSize(saved);
      }
    } catch {}
  }, []);

  const handleChangeFontSize = (nextSize: 'sm' | 'md' | 'lg') => {
    setVignetteFontSize(nextSize);
    try {
      localStorage.setItem('med_quiz_font_size', nextSize);
    } catch {}
  };

  // Sync Focus Mode state with root dataset to hide global Navbar / Footer / Support button
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (focusMode) {
      document.documentElement.dataset.quizFocus = 'true';
    } else {
      delete document.documentElement.dataset.quizFocus;
    }
    return () => {
      delete document.documentElement.dataset.quizFocus;
    };
  }, [focusMode]);

  const handleToggleFocusMode = () => {
    setFocusMode((prev) => {
      const next = !prev;
      toast.info(
        next
          ? language === 'ar'
            ? 'تم تفعيل وضع التركيز (اضغط F أو Esc للخروج)'
            : 'Focus Mode enabled (press F or Esc to exit)'
          : language === 'ar'
          ? 'تم الخروج من وضع التركيز'
          : 'Exited Focus Mode'
      );
      return next;
    });
  };

  const fontSizeClasses = useMemo(() => {
    if (vignetteFontSize === 'sm') {
      return {
        vignette: 'text-xs sm:text-sm md:text-base leading-[1.7]',
        leadIn: 'text-xs sm:text-sm md:text-base leading-relaxed',
        option: 'text-xs md:text-sm',
        explanation: 'text-xs sm:text-sm',
      };
    }
    if (vignetteFontSize === 'lg') {
      return {
        vignette: 'text-base sm:text-lg md:text-xl leading-[1.85]',
        leadIn: 'text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed',
        option: 'text-sm sm:text-base md:text-lg',
        explanation: 'text-base md:text-lg',
      };
    }
    return {
      vignette: 'text-sm leading-[1.75] md:text-lg',
      leadIn: 'text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed',
      option: 'text-xs sm:text-sm md:text-base',
      explanation: 'text-sm md:text-base',
    };
  }, [vignetteFontSize]);

  const navButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const explanationRef = useRef<HTMLDivElement | null>(null);
  const currentCardRef = useRef<HTMLDivElement | null>(null);
  const nextCardRef = useRef<HTMLDivElement | null>(null);
  const prevCardRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontalSwipe = useRef<boolean | null>(null);
  const isAnimatingRef = useRef<boolean>(false);
  const hasDragged = useRef<boolean>(false);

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

  // Load and listen to voices from SpeechSynthesis API
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list && list.length > 0) {
        setAvailableVoices(list);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  // Load saved TTS settings from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('medicology_tts_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.rate === 'number' && (parsed.accent === 'us' || parsed.accent === 'uk')) {
          setTtsSettings(parsed);
        }
      }
    } catch {}
  }, []);

  // Close Voice Settings popover on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (voiceSettingsRef.current && !voiceSettingsRef.current.contains(e.target as Node)) {
        setShowVoiceSettings(false);
      }
    };
    if (showVoiceSettings) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showVoiceSettings]);

  // Online / Offline listener & Auto-sync queue
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleOnline = async () => {
      setIsOffline(false);
      const count = await flushOfflineSyncQueue();
      if (count > 0) {
        setShowSyncSuccess(true);
        setTimeout(() => setShowSyncSuccess(false), 4000);
      }
    };

    const handleOffline = () => {
      setIsOffline(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initial check on mount
    if (navigator.onLine) {
      flushOfflineSyncQueue().then((count) => {
        if (count > 0) {
          setShowSyncSuccess(true);
          setTimeout(() => setShowSyncSuccess(false), 4000);
        }
      });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Dynamically resolve best neural / natural medical voice
  const bestVoice = useMemo(() => {
    return getBestMedicalVoice(availableVoices, ttsSettings.accent);
  }, [availableVoices, ttsSettings.accent]);

  // Cancel audio reader when switching questions or unmounting
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [currentQuestionIndex]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleAudio = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert(language === 'ar' ? 'المتصفح لا يدعم القراءة الصوتية' : 'Speech synthesis not supported in this browser');
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const rawText = currentQuestion?.question_en || currentQuestion?.textEn || activeText || currentQuestion?.text || '';
    const textToSpeak = expandMedicalTextForSpeech(rawText);
    if (!textToSpeak) return;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = ttsSettings.rate;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    utterance.lang = ttsSettings.accent === 'uk' ? 'en-GB' : 'en-US';

    const voiceToUse = bestVoice || getBestMedicalVoice(window.speechSynthesis.getVoices(), ttsSettings.accent);
    if (voiceToUse) {
      utterance.voice = voiceToUse;
    }

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const updateTtsSettings = (newSettings: Partial<MedicalTtsSettings>) => {
    setTtsSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      try {
        localStorage.setItem('medicology_tts_settings', JSON.stringify(updated));
      } catch {}

      // If audio is actively playing, smoothly restart with updated voice / pacing
      if (isSpeaking && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const rawText = currentQuestion?.question_en || currentQuestion?.textEn || activeText || currentQuestion?.text || '';
        const textToSpeak = expandMedicalTextForSpeech(rawText);
        if (textToSpeak) {
          const utterance = new SpeechSynthesisUtterance(textToSpeak);
          utterance.rate = updated.rate;
          utterance.pitch = 1.0;
          utterance.volume = 1.0;
          utterance.lang = updated.accent === 'uk' ? 'en-GB' : 'en-US';
          const voiceToUse = getBestMedicalVoice(availableVoices, updated.accent);
          if (voiceToUse) utterance.voice = voiceToUse;
          utterance.onend = () => setIsSpeaking(false);
          utterance.onerror = () => setIsSpeaking(false);
          window.speechSynthesis.speak(utterance);
        }
      }

      return updated;
    });
  };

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

  const nextQuestionItem = useMemo(() => {
    if (!questions || questions.length === 0) return null;
    if (currentQuestionIndex < totalQuestions - 1) {
      return questions[currentQuestionIndex + 1];
    }
    return null;
  }, [questions, currentQuestionIndex, totalQuestions]);

  const prevQuestionItem = useMemo(() => {
    if (!questions || questions.length === 0) return null;
    if (currentQuestionIndex > 0) {
      return questions[currentQuestionIndex - 1];
    }
    return null;
  }, [questions, currentQuestionIndex]);

  // Isomorphic layout effect to synchronously clean up DOM transforms before the browser paints (Zero Snap Flicker)
  const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect;

  useIsomorphicLayoutEffect(() => {
    if (currentCardRef.current) {
      currentCardRef.current.style.transition = 'none';
      currentCardRef.current.style.transform = 'translate3d(0, 0, 0) rotateZ(0deg)';
      currentCardRef.current.style.opacity = '1';
    }
    if (nextCardRef.current) {
      nextCardRef.current.style.transition = 'none';
      nextCardRef.current.style.transform = 'translate3d(28%, 12px, 0) scale(0.94)';
      nextCardRef.current.style.opacity = '0';
      nextCardRef.current.style.display = 'none';
    }
    if (prevCardRef.current) {
      prevCardRef.current.style.transition = 'none';
      prevCardRef.current.style.transform = 'translate3d(-28%, 12px, 0) scale(0.94)';
      prevCardRef.current.style.opacity = '0';
      prevCardRef.current.style.display = 'none';
    }
    isAnimatingRef.current = false;
    hasDragged.current = false;
    setSlideDirection('none');
  }, [currentQuestionIndex, questions]);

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

    // Auto-increment Daily Study Goal & Streak Shield
    try {
      recordQuestionForDailyGoal();
    } catch {}

    // Check if offline
    const isCurrentlyOffline = typeof navigator !== 'undefined' && !navigator.onLine;

    if (isCurrentlyOffline) {
      // Local fallback checking
      addToOfflineQueue({
        questionId: currentQuestion.id,
        selectedAnswer: targetAnswer,
        mode: session.mode,
        timestamp: Date.now(),
      });

      const localCorrect = typeof currentQuestion.correctAnswer === 'number' ? currentQuestion.correctAnswer : 0;
      const isAnswerCorrect = targetAnswer === localCorrect;

      updateQuestionAnswer(currentQuestionIndex, {
        correctAnswer: localCorrect,
        isCorrect: isAnswerCorrect,
      });
      answerQuestion(currentQuestionIndex, targetAnswer);
      setShowExplanation(true);
      recordQuestionAttempt(currentQuestion.id, session.subjectId, isAnswerCorrect);

      setTimeout(() => {
        explanationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }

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
      console.warn('Network issue submitting answer, queued offline:', err);
      // Offline fallback queue
      addToOfflineQueue({
        questionId: currentQuestion.id,
        selectedAnswer: targetAnswer,
        mode: session.mode,
        timestamp: Date.now(),
      });

      const localCorrect = typeof currentQuestion.correctAnswer === 'number' ? currentQuestion.correctAnswer : 0;
      const isAnswerCorrect = targetAnswer === localCorrect;

      updateQuestionAnswer(currentQuestionIndex, {
        correctAnswer: localCorrect,
        isCorrect: isAnswerCorrect,
      });
      answerQuestion(currentQuestionIndex, targetAnswer);
      setShowExplanation(true);
      recordQuestionAttempt(currentQuestion.id, session.subjectId, isAnswerCorrect);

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

  const executeQuestionTransition = (direction: 'next' | 'prev', targetIndex?: number) => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsPacing(true);

    const isNext = direction === 'next';
    const targetRef = isNext ? nextCardRef.current : prevCardRef.current;
    const exitX = isNext ? -108 : 108;
    const exitRotate = isNext ? -4 : 4;

    if (currentCardRef.current) {
      currentCardRef.current.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      currentCardRef.current.style.transform = `translate3d(${exitX}%, 0, 0) rotateZ(${exitRotate}deg)`;
      currentCardRef.current.style.opacity = '1';
    }

    if (targetRef) {
      targetRef.style.display = 'block';
      targetRef.style.opacity = '1';
      targetRef.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      targetRef.style.transform = 'translate3d(0, 0, 0) scale(1)';
    }

    setTimeout(() => {
      if (typeof targetIndex === 'number') {
        goToQuestion(targetIndex);
      } else if (isNext) {
        nextQuestion();
      } else {
        previousQuestion();
      }
      setIsPacing(false);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 240);
  };

  const snapBackQuestion = () => {
    if (currentCardRef.current) {
      currentCardRef.current.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      currentCardRef.current.style.transform = 'translate3d(0, 0, 0) rotateZ(0deg)';
      currentCardRef.current.style.opacity = '1';
    }
    if (nextCardRef.current) {
      nextCardRef.current.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      nextCardRef.current.style.transform = 'translate3d(28%, 12px, 0) scale(0.94)';
    }
    if (prevCardRef.current) {
      prevCardRef.current.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      prevCardRef.current.style.transform = 'translate3d(-28%, 12px, 0) scale(0.94)';
    }
    setTimeout(() => {
      if (nextCardRef.current) {
        nextCardRef.current.style.display = 'none';
        nextCardRef.current.style.opacity = '0';
      }
      if (prevCardRef.current) {
        prevCardRef.current.style.display = 'none';
        prevCardRef.current.style.opacity = '0';
      }
      isAnimatingRef.current = false;
      hasDragged.current = false;
    }, 240);
  };

  const handleNavigateToQuestion = (targetIndex: number) => {
    if (isAnimatingRef.current || isPacing || targetIndex === currentQuestionIndex) return;
    if (targetIndex > currentQuestionIndex) {
      executeQuestionTransition('next', targetIndex);
    } else {
      executeQuestionTransition('prev', targetIndex);
    }
  };

  const handleNextQuestion = () => {
    if (isAnimatingRef.current || isPacing) return;
    if (currentQuestionIndex < totalQuestions - 1) {
      executeQuestionTransition('next');
    } else {
      handleFinish();
    }
  };

  const handlePreviousQuestion = () => {
    if (isAnimatingRef.current || isPacing || currentQuestionIndex === 0) return;
    executeQuestionTransition('prev');
  };

  // Native Direction-Locked Touch Handlers (Passive: false cancels vertical scroll during horizontal card swipe)
  useEffect(() => {
    const el = currentCardRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (isAnimatingRef.current || e.touches.length === 0) return;
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
      isHorizontalSwipe.current = null;
      hasDragged.current = false;

      if (currentCardRef.current) currentCardRef.current.style.transition = 'none';
      if (nextCardRef.current) nextCardRef.current.style.transition = 'none';
      if (prevCardRef.current) prevCardRef.current.style.transition = 'none';
    };

    const onTouchMove = (e: TouchEvent) => {
      if (isAnimatingRef.current || touchStartX.current === null || touchStartY.current === null || e.touches.length === 0) return;
      const clientX = e.touches[0].clientX;
      const clientY = e.touches[0].clientY;
      const dx = clientX - touchStartX.current;
      const dy = clientY - touchStartY.current;

      // Detect gesture orientation on first movement beyond threshold
      if (isHorizontalSwipe.current === null) {
        const absDx = Math.abs(dx);
        const absDy = Math.abs(dy);
        if (absDx > 6 || absDy > 6) {
          if (absDx > absDy) {
            isHorizontalSwipe.current = true;
          } else {
            isHorizontalSwipe.current = false;
          }
        }
      }

      // DIRECTION LOCK: If horizontal swipe is detected, cancel native vertical scroll completely
      if (isHorizontalSwipe.current === true) {
        if (e.cancelable) {
          e.preventDefault();
        }
        hasDragged.current = true;

        const cardWidth = currentCardRef.current?.offsetWidth || 360;
        const progress = Math.min(Math.max(Math.abs(dx) / cardWidth, 0), 1);

        // 1:1 real-time finger tracking on the current card (100% solid background, opacity 1 prevents text bleed)
        if (currentCardRef.current) {
          currentCardRef.current.style.transform = `translate3d(${dx}px, 0, 0) rotateZ(${dx * 0.025}deg)`;
          currentCardRef.current.style.opacity = '1';
        }

        // Incoming card real-time progress tracking
        if (dx < 0) {
          // Dragging left -> Next card steps forward from right
          if (nextCardRef.current) {
            nextCardRef.current.style.display = 'block';
            nextCardRef.current.style.opacity = '1';
            nextCardRef.current.style.transform = `translate3d(${28 * (1 - progress)}%, ${12 * (1 - progress)}px, 0) scale(${0.94 + 0.06 * progress})`;
          }
          if (prevCardRef.current) {
            prevCardRef.current.style.display = 'none';
            prevCardRef.current.style.opacity = '0';
          }
        } else if (dx > 0) {
          // Dragging right -> Prev card steps forward from left
          if (prevCardRef.current) {
            prevCardRef.current.style.display = 'block';
            prevCardRef.current.style.opacity = '1';
            prevCardRef.current.style.transform = `translate3d(${-28 * (1 - progress)}%, ${12 * (1 - progress)}px, 0) scale(${0.94 + 0.06 * progress})`;
          }
          if (nextCardRef.current) {
            nextCardRef.current.style.display = 'none';
            nextCardRef.current.style.opacity = '0';
          }
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (isAnimatingRef.current || touchStartX.current === null) return;
      const startX = touchStartX.current;
      touchStartX.current = null;
      touchStartY.current = null;

      if (!isHorizontalSwipe.current) {
        isHorizontalSwipe.current = null;
        return;
      }
      isHorizontalSwipe.current = null;

      const endX = e.changedTouches[0]?.clientX ?? startX;
      const dx = endX - startX;

      if (Math.abs(dx) > 55) {
        triggerHaptic(12);
        if (dx < -55) {
          // Dragged left -> Next question
          if (currentQuestionIndex < totalQuestions - 1) {
            executeQuestionTransition('next');
          } else {
            handleFinish();
          }
        } else {
          // Dragged right -> Prev question
          if (currentQuestionIndex > 0) {
            executeQuestionTransition('prev');
          } else {
            snapBackQuestion();
          }
        }
      } else {
        snapBackQuestion();
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [currentQuestionIndex, totalQuestions, currentQuestion?.id]);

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

      const key = e.key;

      // Escape -> Close any active modal
      if (key === 'Escape') {
        if (showShortcutsModal) {
          e.preventDefault();
          setShowShortcutsModal(false);
          return;
        }
        if (showLabModal) {
          e.preventDefault();
          setShowLabModal(false);
          return;
        }
        if (showCalcModal) {
          e.preventDefault();
          setShowCalcModal(false);
          return;
        }
        if (showReportModal) {
          e.preventDefault();
          setShowReportModal(false);
          return;
        }
        if (showVoiceSettings) {
          e.preventDefault();
          setShowVoiceSettings(false);
          return;
        }
        if (focusMode) {
          e.preventDefault();
          setFocusMode(false);
          return;
        }
      }

      // ? or / -> Toggle Keyboard Shortcuts Cheat-Sheet Modal
      if (key === '?' || key === '/') {
        e.preventDefault();
        setShowShortcutsModal((prev) => !prev);
        return;
      }

      // Ignore other shortcuts if modals are open
      if (showConfirmFinish || showReportModal || showLabModal || showCalcModal || showShortcutsModal) {
        return;
      }

      // 1 or a / A -> Option 0 (double-tap to confirm)
      if ((key === '1' || key.toLowerCase() === 'a') && activeOptions.length > 0) {
        e.preventDefault();
        if (!isRevealed) {
          if (draftAnswer === 0) {
            handleConfirmAnswer(0);
          } else {
            handleSelectDraftOption(0);
          }
        }
      }
      // 2 or b / B -> Option 1 (double-tap to confirm)
      else if ((key === '2' || key.toLowerCase() === 'b') && activeOptions.length > 1) {
        e.preventDefault();
        if (!isRevealed) {
          if (draftAnswer === 1) {
            handleConfirmAnswer(1);
          } else {
            handleSelectDraftOption(1);
          }
        }
      }
      // 3 -> Option 2 (double-tap to confirm)
      else if (key === '3' && activeOptions.length > 2) {
        e.preventDefault();
        if (!isRevealed) {
          if (draftAnswer === 2) {
            handleConfirmAnswer(2);
          } else {
            handleSelectDraftOption(2);
          }
        }
      }
      // 4 or d / D -> Option 3 (double-tap to confirm)
      else if ((key === '4' || key.toLowerCase() === 'd') && activeOptions.length > 3) {
        e.preventDefault();
        if (!isRevealed) {
          if (draftAnswer === 3) {
            handleConfirmAnswer(3);
          } else {
            handleSelectDraftOption(3);
          }
        }
      }
      // c / C -> Option 2 (double-tap to confirm) OR toggle Clinical Calculators (if revealed or Shift+C)
      else if (key.toLowerCase() === 'c') {
        e.preventDefault();
        if (isRevealed || e.shiftKey || e.altKey || activeOptions.length <= 2) {
          setShowCalcModal((prev) => !prev);
        } else {
          if (draftAnswer === 2) {
            handleConfirmAnswer(2);
          } else {
            handleSelectDraftOption(2);
          }
        }
      }
      // Enter -> Confirm answer if draft selected
      else if (key === 'Enter') {
        if (!isRevealed && draftAnswer !== null) {
          e.preventDefault();
          handleConfirmAnswer();
        }
      }
      // Space -> Confirm answer if draft selected; advance to next question if revealed
      else if (key === ' ') {
        e.preventDefault();
        if (!isRevealed) {
          if (draftAnswer !== null) {
            handleConfirmAnswer();
          }
        } else {
          if (currentQuestionIndex < totalQuestions - 1) {
            handleNextQuestion();
          } else {
            handleFinish();
          }
        }
      }
      // l / L -> Toggle Lab Values Modal
      else if (key.toLowerCase() === 'l') {
        e.preventDefault();
        setShowLabModal((prev) => !prev);
      }
      // v / V -> Toggle Voice Reader
      else if (key.toLowerCase() === 'v') {
        e.preventDefault();
        handleToggleAudio();
      }
      // f / F -> Toggle Focus Mode; Shift+F or m / M -> Flag question
      else if (key.toLowerCase() === 'f') {
        e.preventDefault();
        if (e.shiftKey) {
          toggleFlag(currentQuestionIndex);
        } else {
          handleToggleFocusMode();
        }
      }
      else if (key.toLowerCase() === 'm') {
        e.preventDefault();
        toggleFlag(currentQuestionIndex);
      }
      // h / H -> Toggle Attending Tip & Key Clues Highlighter (AMBOSS mode)
      else if (key.toLowerCase() === 'h') {
        e.preventDefault();
        setShowAttendingTip((prev) => !prev);
      }
      // Arrow navigation
      else if (key === 'ArrowRight') {
        e.preventDefault();
        if (isRevealed || session.mode === 'exam') {
          if (currentQuestionIndex < totalQuestions - 1) {
            handleNextQuestion();
          } else {
            handleFinish();
          }
        }
      }
      else if (key === 'ArrowLeft') {
        e.preventDefault();
        handlePreviousQuestion();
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
    showCalcModal,
    showShortcutsModal,
    showVoiceSettings,
    showAttendingTip,
    focusMode,
    activeOptions,
    isPacing,
    isCheckingExplanation,
    language,
    session?.mode,
  ]);

  // Unified background question card renderer (100% Pixel-for-Pixel Identical to active card)
  const renderBackgroundCard = (
    qItem: any,
    cardRef: React.RefObject<HTMLDivElement>,
    transform: string
  ) => {
    if (!qItem) return null;
    const rawText = language === 'en'
      ? (qItem.question_en || qItem.textEn || qItem.text)
      : (qItem.question_ar || qItem.textAr || qItem.text);
    const cleanText = cleanQuestionText(rawText || '');
    const { body, leadIn } = splitQuestionLeadIn(cleanText);
    const isEnglish = language === 'en' ? true : /^[A-Za-z0-9\s"'(]/.test(cleanText.trim());
    const letterMap = isEnglish || language !== 'ar'
      ? ['A', 'B', 'C', 'D', 'E', 'F']
      : ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

    const rawOpts = language === 'en'
      ? (qItem.options_en || qItem.optionsEn)
      : (qItem.options_ar || qItem.optionsAr);
    const options: string[] = (Array.isArray(rawOpts) && rawOpts.length > 0)
      ? rawOpts
      : (qItem.options || []);

    return (
      <div
        ref={cardRef}
        className="absolute inset-x-0 top-0 card p-3.5 md:p-6 pointer-events-none border border-slate-200/80 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900 rounded-2xl select-none"
        style={{
          zIndex: 10,
          display: 'none',
          opacity: 0,
          transform,
        }}
        aria-hidden="true"
      >
        {/* Header Badges - 100% exact match to active card */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 items-center">
          {qItem.reviewStatus === 'approved' ? (
            <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'معتمد طبياً' : 'Medically Approved'}</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
              <Clock className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'قيد المراجعة الطبية' : 'In Medical Review'}</span>
            </span>
          )}
          <span
            title="صعوبة تقديرية أولية، تتم معايرتها تدريجياً عبر نسب إجابات الطلاب الحقيقية"
            className={`text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-medium ${getDifficultyColor(qItem.difficulty)}`}
          >
            {getDifficultyLabel(qItem.difficulty, language, qItem.difficultySource || 'heuristic')}
          </span>
          <span className="text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400">
            {getQuestionTypeLabel(qItem.type, language)}
          </span>
          <div className="text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-mono font-semibold flex items-center gap-1 border border-slate-200/80 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>00:00</span>
          </div>
        </div>

        {/* Full Question Text (Vignette Body + Bold Lead-in Stem) - 100% Uncut */}
        <div
          dir={isEnglish ? 'ltr' : 'rtl'}
          className={`mb-6 ${isEnglish ? 'text-left font-sans' : 'text-right'}`}
        >
          {/* Patient Story / Vignette Body */}
          <div className="text-sm leading-[1.75] md:text-lg font-normal text-slate-900 dark:text-slate-100">
            {renderVignetteWithHighlights(
              body,
              userHighlights[qItem.id] || [],
              false,
              () => {},
              language
            )}
          </div>

          {/* Bold Question Stem Lead-in */}
          {leadIn && (
            <div className="mt-3 pt-2.5 md:mt-3.5 md:pt-3 border-t border-slate-200/80 dark:border-slate-800 font-extrabold text-slate-900 dark:text-white text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
              {renderVignetteWithHighlights(
                leadIn,
                userHighlights[qItem.id] || [],
                false,
                () => {},
                language
              )}
            </div>
          )}
        </div>

        {/* Clinical Media & Diagnostic Findings Viewer Preview */}
        <ClinicalMediaViewer
          question={qItem}
          isRevealed={false}
          language={language}
        />

        {/* Full Options - Exact Match to front card options */}
        <div className="space-y-3">
          {options.map((option, idx) => (
            <div
              key={idx}
              dir={isEnglish ? 'ltr' : 'rtl'}
              className="option-btn p-2.5 md:p-4 relative overflow-hidden flex items-center justify-between gap-2.5 md:gap-3 cursor-default select-none shadow-[0_4px_0_0_rgba(15,23,42,0.08)] dark:shadow-[0_4px_0_0_rgba(0,0,0,0.35)]"
            >
              <div className="flex items-center gap-2.5 md:gap-3.5 flex-1 min-w-0 z-10">
                <span className="w-6 h-6 text-xs md:w-8 md:h-8 md:text-sm rounded-full flex items-center justify-center font-bold flex-shrink-0 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                  {letterMap[idx]}
                </span>
                <span className={cn('flex-1 leading-relaxed text-xs sm:text-sm md:text-base font-normal', isEnglish ? 'text-left' : 'text-right')}>
                  {option}
                </span>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0 z-10" dir={isEnglish ? 'ltr' : 'rtl'}>
                <div className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 opacity-70 bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shrink-0">
                  <EyeOff className="w-3.5 h-3.5" />
                  <span className="text-[11px] whitespace-nowrap hidden md:inline">
                    {language === 'ar' ? 'شطب' : 'Strike'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Answer & Explanation Button Bar */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="w-full md:w-auto flex items-center gap-3">
            <div className="w-full md:w-auto flex items-center justify-center gap-2 px-5 py-3 md:py-2.5 rounded-xl font-bold text-sm bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 opacity-60">
              <span>{language === 'ar' ? 'اختر إجابة أولاً للتحقق' : 'Select an answer to submit'}</span>
            </div>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden md:inline">
            {language === 'ar'
              ? '🖱️ اضغط مرتين (Double-Click) على الخيار لتأكيده فوراً | كليك يمين أو [شطب] لاستبعاده'
              : '🖱️ Double-click an option to confirm immediately | Right-click or [Cross-out] to eliminate'}
          </span>
        </div>
      </div>
    );
  };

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
        <div className={cn('mx-auto px-4 py-2.5 sm:py-3 transition-all', focusMode ? 'max-w-5xl' : 'max-w-3xl')}>
          <div className="flex items-center justify-between gap-1 sm:gap-2 mb-2">
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <span className="text-xs sm:text-sm font-bold whitespace-nowrap">
                {language === 'ar'
                  ? `السؤال ${currentQuestionIndex + 1} / ${totalQuestions}`
                  : `Q ${currentQuestionIndex + 1} / ${totalQuestions}`}
              </span>
              {focusMode && (
                <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs bg-teal-100 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border border-teal-300/70 dark:border-teal-800 px-2 py-0.5 rounded-full font-bold">
                  {language === 'ar' ? 'وضع التركيز' : 'Focus Mode'}
                </span>
              )}
              {!focusMode && isPracticeMode && (
                <span className="text-[11px] sm:text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full font-semibold">
                  {language === 'ar' ? 'تدريب' : 'Practice'}
                </span>
              )}
              {!focusMode && isPracticeMode && practiceStreak >= 2 && (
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

              {/* Offline Resilience & Auto-Sync Badges */}
              {isOffline ? (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-700 dark:text-amber-300 text-[10px] sm:text-xs font-bold animate-pulse">
                  <WifiOff className="w-3 h-3 text-amber-600" />
                  <span className="hidden sm:inline">
                    {language === 'ar' ? 'وضع عدم الاتصال — إجاباتك محفوظة' : 'Offline Mode — Saved Locally'}
                  </span>
                  <span className="sm:hidden">{language === 'ar' ? 'أوفلاين' : 'Offline'}</span>
                </div>
              ) : showSyncSuccess ? (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-700 dark:text-emerald-300 text-[10px] sm:text-xs font-bold animate-fade-in">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>{language === 'ar' ? 'تمت المزامنة سحابياً' : 'Synced to Cloud'}</span>
                </div>
              ) : null}
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Clinical Vignette Font Size Control (A- / A / A+) */}
              <div
                className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100/90 dark:bg-slate-800/90 p-0.5 shrink-0"
                role="group"
                aria-label={language === 'ar' ? 'حجم خط الحالة الإكلينيكية' : 'Clinical vignette font size'}
              >
                {([
                  { key: 'sm', label: 'A-' },
                  { key: 'md', label: 'A' },
                  { key: 'lg', label: 'A+' },
                ] as const).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleChangeFontSize(item.key)}
                    className={cn(
                      'px-1.5 sm:px-2 py-1 rounded-md text-[11px] font-extrabold transition-colors cursor-pointer leading-none',
                      vignetteFontSize === item.key
                        ? 'bg-teal-600 text-white shadow-2xs'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700'
                    )}
                    title={
                      item.key === 'sm'
                        ? language === 'ar' ? 'تصغير الخط' : 'Smaller text'
                        : item.key === 'lg'
                        ? language === 'ar' ? 'تكبير الخط' : 'Larger text'
                        : language === 'ar' ? 'الحجم الافتراضي للخط' : 'Default text size'
                    }
                    aria-pressed={vignetteFontSize === item.key}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Focus Mode Toggle Button */}
              <button
                type="button"
                onClick={handleToggleFocusMode}
                className={cn(
                  'inline-flex items-center gap-1 sm:gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-bold transition-all border shrink-0 cursor-pointer shadow-xs',
                  focusMode
                    ? 'bg-teal-600 hover:bg-teal-700 text-white border-teal-500 ring-2 ring-teal-400/40'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700'
                )}
                title={
                  focusMode
                    ? language === 'ar' ? 'خروج من وضع التركيز (اختصار F أو Esc)' : 'Exit Focus Mode (F or Esc)'
                    : language === 'ar' ? 'تفعيل وضع التركيز (اختصار F)' : 'Enter Focus Mode (Hotkey F)'
                }
              >
                {focusMode ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" />
                    <span>{language === 'ar' ? 'خروج من التركيز' : 'Exit Focus'}</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    <span className="hidden lg:inline">{language === 'ar' ? 'تركيز' : 'Focus'}</span>
                  </>
                )}
              </button>

              {!focusMode && (
                <>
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
                <Highlighter className="w-3.5 h-3.5" />
                <span>
                  {language === 'ar' ? 'قلم التظليل' : 'Highlighter'}
                </span>
              </button>

              {/* Clear Highlights button if any exists for this question (Desktop Only) */}
              {(userHighlights[currentQuestion?.id]?.length || 0) > 0 && (
                <button
                  type="button"
                  onClick={handleClearHighlights}
                  className="hidden md:inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 border border-slate-200 dark:border-slate-700 transition-colors"
                  title={language === 'ar' ? 'مسح تظليلات هذا السؤال' : 'Clear highlights'}
                >
                  <Eraser className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? 'مسح' : 'Clear'}</span>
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
                title={language === 'ar' ? 'تلميح سريري وتظليل العلامات الدالة (اختصار H)' : 'Attending Tip & Clues (Hotkey H)'}
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span className="hidden sm:inline">
                  {showAttendingTip
                    ? (language === 'ar' ? 'إخفاء التلميح' : 'Hide Tip')
                    : (language === 'ar' ? 'تلميح سريري' : 'Attending Tip')}
                </span>
                <kbd className="text-[10px] bg-amber-200/80 dark:bg-amber-800/80 text-amber-900 dark:text-amber-200 px-1 rounded font-mono hidden md:inline">
                  H
                </kbd>
              </button>

              {/* Smart Audio Case Reader & Voice Settings Group */}
              <div className="relative inline-flex items-center shrink-0">
                <button
                  type="button"
                  onClick={handleToggleAudio}
                  className={cn(
                    'flex items-center gap-1 sm:gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-l-lg rtl:rounded-l-none rtl:rounded-r-lg text-xs font-bold transition-all border shrink-0 cursor-pointer shadow-xs border-r-0 rtl:border-r rtl:border-l-0',
                    isSpeaking
                      ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-200 border-rose-300 dark:border-rose-700 ring-2 ring-rose-400/50 animate-pulse'
                      : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 border-emerald-200 dark:border-emerald-800'
                  )}
                  title={language === 'ar' ? 'استمع لنص الحالة السريرية بصوت طبيعي' : 'Listen to Clinical Case (Natural Voice)'}
                >
                  {isSpeaking ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current text-rose-600 dark:text-rose-400" />
                      <span>{language === 'ar' ? 'إيقاف' : 'Stop'}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="hidden sm:inline">{language === 'ar' ? 'استمع للحالة' : 'Listen'}</span>
                    </>
                  )}
                </button>

                {/* Voice Settings Popover Trigger */}
                <button
                  type="button"
                  onClick={() => setShowVoiceSettings((prev) => !prev)}
                  className={cn(
                    'p-1.5 sm:px-2 sm:py-1.5 rounded-r-lg rtl:rounded-r-none rtl:rounded-l-lg text-xs font-bold transition-all border shrink-0 cursor-pointer shadow-xs',
                    showVoiceSettings
                      ? 'bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100 border-emerald-300 dark:border-emerald-700'
                      : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 border-emerald-200 dark:border-emerald-800'
                  )}
                  title={language === 'ar' ? 'إعدادات الصوت والسرعة واللهجة' : 'Voice, Speed & Accent Settings'}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                </button>

                {/* Voice Settings Popover */}
                {showVoiceSettings && (
                  <div
                    ref={voiceSettingsRef}
                    className="absolute top-full mt-2 left-0 sm:left-auto sm:right-0 z-50 w-72 p-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl animate-sleek-in text-xs space-y-3"
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                        <SlidersHorizontal className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span>{language === 'ar' ? 'إعدادات الصوت السريري' : 'Medical Voice Settings'}</span>
                      </div>
                      <span
                        className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 truncate max-w-[120px]"
                        title={bestVoice?.name || 'Natural Engine'}
                      >
                        {bestVoice
                          ? bestVoice.name.replace(/Microsoft|Google|Online|\(Natural\)|\(United States\)|\(United Kingdom\)/gi, '').trim() || 'Natural Voice'
                          : 'Natural Voice'}
                      </span>
                    </div>

                    {/* Reading Speed */}
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                        {language === 'ar' ? 'سرعة القراءة السريرية:' : 'Reading Speed:'}
                      </div>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[
                          { val: 0.8, label: '0.8x' },
                          { val: 0.9, label: '0.9x' },
                          { val: 1.0, label: '1.0x' },
                          { val: 1.2, label: '1.2x' },
                        ].map((spd) => (
                          <button
                            key={spd.val}
                            type="button"
                            onClick={() => updateTtsSettings({ rate: spd.val })}
                            className={cn(
                              'py-1.5 px-2 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-1 cursor-pointer',
                              ttsSettings.rate === spd.val
                                ? 'bg-emerald-600 text-white shadow-xs'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                            )}
                          >
                            <span>{spd.label}</span>
                            {spd.val === 0.9 && <span className="text-[9px] opacity-80">★</span>}
                          </button>
                        ))}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">
                        {ttsSettings.rate === 0.9
                          ? (language === 'ar' ? '★ 0.9x السرعة المتزنة الموصى بها لاستيعاب الحالات' : '★ 0.9x Recommended balanced medical pace')
                          : ttsSettings.rate === 0.8
                          ? (language === 'ar' ? 'سرعة هادئة للاستيعاب الدقيق' : 'Slow pacing for detailed comprehension')
                          : ttsSettings.rate === 1.2
                          ? (language === 'ar' ? 'سرعة عالية للمراجعة السريعة' : 'Fast pacing for quick review')
                          : (language === 'ar' ? 'سرعة طبيعية عادية' : 'Normal 1.0x pace')}
                      </p>
                    </div>

                    {/* Accent Selector */}
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                        {language === 'ar' ? 'اللكنة الإنجليزية:' : 'Accent & Dialect:'}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => updateTtsSettings({ accent: 'us' })}
                          className={cn(
                            'p-2 rounded-xl font-bold text-xs transition-all flex items-center justify-between gap-1.5 border cursor-pointer',
                            ttsSettings.accent === 'us'
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border-emerald-400 dark:border-emerald-700 ring-1 ring-emerald-400'
                              : 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                          )}
                        >
                          <span className="flex items-center gap-1.5">
                            <span>🇺🇸</span>
                            <span>{language === 'ar' ? 'أمريكية (US)' : 'US Accent'}</span>
                          </span>
                          {ttsSettings.accent === 'us' && <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                        </button>

                        <button
                          type="button"
                          onClick={() => updateTtsSettings({ accent: 'uk' })}
                          className={cn(
                            'p-2 rounded-xl font-bold text-xs transition-all flex items-center justify-between gap-1.5 border cursor-pointer',
                            ttsSettings.accent === 'uk'
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border-emerald-400 dark:border-emerald-700 ring-1 ring-emerald-400'
                              : 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                          )}
                        >
                          <span className="flex items-center gap-1.5">
                            <span>🇬🇧</span>
                            <span>{language === 'ar' ? 'بريطانية (UK)' : 'UK Accent'}</span>
                          </span>
                          {ttsSettings.accent === 'uk' && <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Lab Values Reference Modal Trigger */}
              <button
                type="button"
                onClick={() => setShowLabModal(true)}
                className="flex items-center gap-1 sm:gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/40 text-xs font-bold transition-all border border-teal-200 dark:border-teal-800 shrink-0 cursor-pointer"
                title={language === 'ar' ? 'القيم المعملية المرجعية (Lab Values)' : 'Reference Lab Values'}
              >
                <FlaskConical className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600 dark:text-teal-400" />
                <span className="hidden sm:inline">{language === 'ar' ? 'القيم المعملية' : 'Lab Values'}</span>
              </button>

              {/* Clinical Calculators Modal Trigger */}
              <button
                type="button"
                onClick={() => setShowCalcModal(true)}
                className="flex items-center gap-1 sm:gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 text-xs font-bold transition-all border border-indigo-200 dark:border-indigo-800 shrink-0 cursor-pointer"
                title={language === 'ar' ? 'حاسبة إكلينيكية (Clinical Calculators)' : 'Clinical Calculators'}
              >
                <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600 dark:text-indigo-400" />
                <span className="hidden sm:inline">{language === 'ar' ? 'حاسبة إكلينيكية' : 'Clinical Calc'}</span>
              </button>

              {/* Power-User Keyboard Shortcuts HUD Button */}
              <button
                type="button"
                onClick={() => setShowShortcutsModal(true)}
                className="flex items-center gap-1 sm:gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold transition-all border border-slate-200 dark:border-slate-700 shrink-0 cursor-pointer shadow-xs"
                title={language === 'ar' ? 'اختصارات الكيبورد السريعة (اختصار ?)' : 'Keyboard Shortcuts HUD (Hotkey ?)'}
              >
                <Keyboard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600 dark:text-teal-400" />
                <span className="hidden sm:inline">{language === 'ar' ? 'الاختصارات' : 'Keys'}</span>
                <kbd className="text-[10px] bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 px-1 rounded font-mono hidden md:inline">
                  ?
                </kbd>
              </button>
                </>
              )}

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

          {/* Interactive Question Navigator Strip (hidden in Focus Mode) */}
          {!focusMode && (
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
          )}
        </div>
      </div>

      {/* Question Area (Dual-Card Stacked Deck Architecture) */}
      <div className={cn('mx-auto px-3 sm:px-4 py-4 sm:py-6 relative transition-all', focusMode ? 'max-w-5xl' : 'max-w-3xl')}>
        {/* 1:1 Interactive Finger-Tracked Question Carousel Stack (Solid 100% Background, Zero Bleed) */}
        <div className="relative mb-4 overflow-x-clip">
          {/* Incoming Next Question Card Stacked in Background (100% Pixel-for-Pixel Identical) */}
          {nextQuestionItem && renderBackgroundCard(nextQuestionItem, nextCardRef, 'translate3d(28%, 12px, 0) scale(0.94)')}

          {/* Incoming Previous Question Card Stacked in Background (100% Pixel-for-Pixel Identical) */}
          {prevQuestionItem && renderBackgroundCard(prevQuestionItem, prevCardRef, 'translate3d(-28%, 12px, 0) scale(0.94)')}

          {/* Active Front Question Card (1:1 Finger Tracked, Solid 100% Background, Zero Bleed) */}
          <div
            ref={currentCardRef}
            key={currentQuestion.id}
            className="relative card p-3.5 md:p-6 z-20 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl rounded-2xl transition-[box-shadow,border-color]"
            style={{ touchAction: 'pan-y' }}
          >
          {/* Badges */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 items-center">
            {currentQuestion.reviewStatus === 'approved' ? (
              <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'معتمد طبياً' : 'Medically Approved'}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                <Clock className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'قيد المراجعة الطبية' : 'In Medical Review'}</span>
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
                {Math.floor(questionSeconds / 60).toString().padStart(2, '0')}:{(questionSeconds % 60).toString().padStart(2, '0')}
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
                <div className={cn('font-normal text-slate-900 dark:text-slate-100', fontSizeClasses.vignette)}>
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
                  <div className={cn('mt-3 pt-2.5 md:mt-3.5 md:pt-3 border-t border-slate-200/80 dark:border-slate-800 font-extrabold text-slate-900 dark:text-white', fontSizeClasses.leadIn)}>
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
                    {language === 'ar' ? 'تلميح سريري (Attending Tip - AMBOSS Style)' : 'Attending Clinical Tip (AMBOSS Style)'}
                  </h4>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-200/80 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 font-bold">
                  {language === 'ar' ? 'تم تظليل العلامات الدالة' : 'Key Clues Highlighted'}
                </span>
              </div>
              <p className="text-xs md:text-sm leading-relaxed text-amber-900/90 dark:text-amber-200/90 font-medium">
                {currentQuestion.mnemonic ? (
                  <>
                    <span className="font-bold">{language === 'ar' ? 'قاعدة التذكر:' : 'Key Mnemonic:'} </span>
                    <span className="bg-amber-200/60 dark:bg-amber-900/60 px-1.5 py-0.5 rounded font-mono font-bold mr-1">{currentQuestion.mnemonic}</span>
                    {' — '}
                  </>
                ) : null}
                {language === 'ar'
                  ? 'انتبه إلى الأرقام والعلامات الحيوية المظللة في نص السؤال؛ ركز على التسلسل الزمني للأعراض واستبعد الخيارات التي لا تتوافق مع التطور الحاد للحالة قبل اتخاذ القرار.'
                  : 'Notice the highlighted vital signs and clues in the vignette. Prioritize physiological cause-and-effect over isolated symptoms.'}
              </p>
            </div>
          )}

          {/* Clinical Media & Diagnostic Findings Viewer (ECG, CXR, Histology & Images) */}
          <ClinicalMediaViewer
            question={currentQuestion}
            isRevealed={isRevealed}
            language={language}
          />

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
                    'p-2.5 md:p-4 relative overflow-hidden flex items-center justify-between gap-2.5 md:gap-3 cursor-pointer select-none transition-all duration-150',
                    'shadow-[0_4px_0_0_rgba(15,23,42,0.08)] dark:shadow-[0_4px_0_0_rgba(0,0,0,0.35)] active:translate-y-[2px] active:shadow-none',
                    draftAnswer === idx && !isRevealed && 'shadow-sm',
                    isEliminated && 'opacity-50 grayscale bg-slate-100/60 dark:bg-slate-800/40 border-dashed',
                    isRevealed && idx === actualCorrectIndex && 'ring-2 ring-emerald-500/60 shadow-[0_4px_0_0_rgba(16,185,129,0.35)]',
                    isRevealed && currentAnswer === idx && currentAnswer !== actualCorrectIndex && 'ring-2 ring-red-500/60 shadow-[0_4px_0_0_rgba(239,68,68,0.35)]'
                  )}
                >
                  {/* Option Badge + Option Text */}
                  <div className="flex items-center gap-2.5 md:gap-3.5 flex-1 min-w-0 z-10">
                    <span
                      className={cn(
                        'w-6 h-6 text-xs md:w-8 md:h-8 md:text-sm rounded-full flex items-center justify-center font-bold flex-shrink-0 transition-colors',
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
                        'flex-1 leading-relaxed transition-all',
                        fontSizeClasses.option,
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
                      <EyeOff className="w-3.5 h-3.5" />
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
                <Target className="w-4 h-4 text-emerald-600 shrink-0" />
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
                        <span>{language === 'ar' ? 'تأكيد الإجابة وعرض الشرح (Submit Answer)' : 'Submit Answer & View Explanation'}</span>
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
                {renderStructuredReasoning(
                  parsedExplanation.reasoning,
                  actualCorrectIndex,
                  letterMap,
                  language,
                  fontSizeClasses.explanation
                )}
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
                <p className={cn('font-semibold leading-relaxed text-emerald-950 dark:text-emerald-100', fontSizeClasses.explanation)}>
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

        {/* Report Question Error Modal (lazy-mounted on demand) */}
        {showReportModal && (
          <ReportQuestionModal
            questionId={currentQuestion.id}
            subjectId={session.subjectId}
            isOpen={showReportModal}
            onClose={() => setShowReportModal(false)}
          />
        )}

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
        <div className={cn('mx-auto px-4 py-3 flex items-center justify-between gap-3 transition-all', focusMode ? 'max-w-5xl' : 'max-w-3xl')}>
          <button
            onClick={handlePreviousQuestion}
            disabled={currentQuestionIndex === 0}
            className="btn-ghost flex items-center gap-1 disabled:opacity-30 active:scale-[0.97] transition-all duration-200"
          >
            {language === 'ar' ? (
              <>
                <ChevronRight className="w-5 h-5" />
                <span>السابق</span>
              </>
            ) : (
              <>
                <ChevronLeft className="w-5 h-5" />
                <span>Previous</span>
              </>
            )}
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
                {language === 'ar' ? (
                  <>
                    <span>السؤال التالي</span>
                    <ChevronLeft className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    <span>Next Question</span>
                    <ChevronRight className="w-5 h-5" />
                  </>
                )}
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
                language === 'ar' ? (
                  <>
                    <span>التالي</span>
                    <ChevronLeft className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    <span>Next</span>
                    <ChevronRight className="w-5 h-5" />
                  </>
                )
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

      {/* Lazy-Loaded Heavy Quiz Modals (only fetched & mounted when opened) */}
      {showLabModal && (
        <LabValuesModal
          isOpen={showLabModal}
          onClose={() => setShowLabModal(false)}
        />
      )}

      {showCalcModal && (
        <ClinicalCalculatorsModal
          isOpen={showCalcModal}
          onClose={() => setShowCalcModal(false)}
        />
      )}

      {showShortcutsModal && (
        <KeyboardShortcutsModal
          isOpen={showShortcutsModal}
          onClose={() => setShowShortcutsModal(false)}
          language={language}
        />
      )}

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
