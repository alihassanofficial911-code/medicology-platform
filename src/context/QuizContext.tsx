'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { QuizSession, QuizResult, QuestionResult, QuizMode, Difficulty, Question } from '@/lib/types';
import { generateId, shuffleArray, getFromStorage, saveToStorage } from '@/lib/utils';
import { useContent } from './ContentContext';

interface QuizConfig {
  mode: QuizMode;
  subjectId: string;
  subjectNameAr: string;
  chapterIds?: string[];
  difficulty?: Difficulty | 'all';
  questionCount?: number;
  timeLimit?: number; // minutes
}

export interface ActiveSessionSummary {
  subjectId: string;
  subjectNameAr: string;
  totalQuestions: number;
  currentIndex: number;
  answeredCount: number;
  mode: QuizMode;
}

interface QuizContextType {
  session: QuizSession | null;
  isSessionLoaded: boolean;
  currentQuestionIndex: number;
  timeRemaining: number;
  isFinished: boolean;
  activeSessionSummary: ActiveSessionSummary | null;
  clearActiveSession: () => void;
  startQuiz: (config: QuizConfig, questionsOverride?: Question[]) => boolean;
  updateQuestionAnswer: (questionIndex: number, answerData: {
    correctAnswer: number;
    explanation?: string;
    explanationEn?: string;
    explanationAr?: string;
    educationalObjectiveEn?: string;
    educationalObjectiveAr?: string;
    reference?: string;
    mnemonic?: string;
    source?: string;
    isCorrect?: boolean;
  }) => void;
  answerQuestion: (questionIndex: number, answerIndex: number) => void;
  toggleFlag: (questionIndex: number) => void;
  goToQuestion: (index: number) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  finishQuiz: () => void;
  getResults: () => QuizResult | null;
  getQuestions: () => Question[];
  resetQuiz: () => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const { getQuestionsBySubject, getQuestionsByChapter } = useContent();
  const [session, setSession] = useState<QuizSession | null>(null);
  const [isSessionLoaded, setIsSessionLoaded] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load active uncompleted session from localStorage on mount with strict validity checks
  useEffect(() => {
    try {
      const saved = localStorage.getItem('med_active_quiz_session');
      if (saved) {
        const data = JSON.parse(saved);
        const isValid =
          data &&
          typeof data === 'object' &&
          data.session &&
          typeof data.session === 'object' &&
          !data.session.completed &&
          Array.isArray(data.session.answers) &&
          Array.isArray(data.quizQuestions) &&
          data.quizQuestions.length > 0 &&
          data.quizQuestions[0] &&
          Array.isArray(data.quizQuestions[0].options) &&
          data.quizQuestions[0].options.length > 0;

        if (isValid) {
          const validIndex =
            typeof data.currentQuestionIndex === 'number' &&
            data.currentQuestionIndex >= 0 &&
            data.currentQuestionIndex < data.quizQuestions.length
              ? data.currentQuestionIndex
              : 0;

          setSession(data.session);
          setQuizQuestions(data.quizQuestions);
          setCurrentQuestionIndex(validIndex);
          setTimeRemaining(typeof data.timeRemaining === 'number' ? data.timeRemaining : 0);
        } else {
          // If corrupted or invalid, clear immediately to prevent runtime errors
          localStorage.removeItem('med_active_quiz_session');
          setSession(null);
          setQuizQuestions([]);
        }
      }
    } catch (e) {
      console.warn('Error restoring quiz session, clearing storage:', e);
      try {
        localStorage.removeItem('med_active_quiz_session');
      } catch {}
    } finally {
      setIsSessionLoaded(true);
    }
  }, []);

  // Persist active session changes to localStorage & sessionStorage
  useEffect(() => {
    if (session && !session.completed && !isFinished && quizQuestions.length > 0) {
      try {
        const payload = JSON.stringify({
          session,
          quizQuestions,
          currentQuestionIndex,
          timeRemaining,
        });
        localStorage.setItem('med_active_quiz_session', payload);
        sessionStorage.setItem('medicology_active_quiz_session', payload);
      } catch (e) {}
    } else if (session?.completed || isFinished) {
      try {
        localStorage.removeItem('med_active_quiz_session');
        sessionStorage.removeItem('medicology_active_quiz_session');
      } catch (e) {}
    }
  }, [session, quizQuestions, currentQuestionIndex, timeRemaining, isFinished]);

  // Timer effect for exam mode
  useEffect(() => {
    if (session?.mode === 'exam' && !isFinished && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            finishQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [session?.mode, isFinished, timeRemaining > 0]);

  const updateQuestionAnswer = useCallback((questionIndex: number, answerData: {
    correctAnswer: number;
    explanation?: string;
    explanationEn?: string;
    explanationAr?: string;
    educationalObjectiveEn?: string;
    educationalObjectiveAr?: string;
    reference?: string;
    mnemonic?: string;
    source?: string;
    isCorrect?: boolean;
  }) => {
    setQuizQuestions((prev) => {
      const copy = [...prev];
      if (copy[questionIndex]) {
        copy[questionIndex] = {
          ...copy[questionIndex],
          correctAnswer: answerData.correctAnswer,
          explanation: answerData.explanation ?? copy[questionIndex].explanation,
          explanationEn: answerData.explanationEn ?? copy[questionIndex].explanationEn,
          explanationAr: answerData.explanationAr ?? copy[questionIndex].explanationAr,
          educational_objective_en: answerData.educationalObjectiveEn ?? copy[questionIndex].educational_objective_en,
          educational_objective_ar: answerData.educationalObjectiveAr ?? copy[questionIndex].educational_objective_ar,
          reference: answerData.reference ?? copy[questionIndex].reference,
          mnemonic: answerData.mnemonic ?? copy[questionIndex].mnemonic,
          source: answerData.source ?? copy[questionIndex].source,
        };
      }
      return copy;
    });
  }, []);

  const startQuiz = useCallback((config: QuizConfig, questionsOverride?: Question[]): boolean => {
    let filtered: Question[] = [];

    if (questionsOverride && questionsOverride.length > 0) {
      filtered = questionsOverride;
    } else {
      // Filter questions based on config
      if (config.chapterIds && config.chapterIds.length > 0) {
        filtered = config.chapterIds.flatMap((chId) =>
          getQuestionsByChapter(config.subjectId, chId)
        );
      } else {
        filtered = getQuestionsBySubject(config.subjectId);
      }

      // Filter by difficulty
      if (config.difficulty && config.difficulty !== 'all') {
        filtered = filtered.filter((q) => q.difficulty === config.difficulty);
      }

      if (filtered.length === 0) return false;

      // Shuffle and limit
      filtered = shuffleArray(filtered);
      if (config.questionCount && config.questionCount < filtered.length) {
        filtered = filtered.slice(0, config.questionCount);
      }
    }

    if (filtered.length === 0) return false;

    const newSession: QuizSession = {
      id: generateId(),
      mode: config.mode,
      subjectId: config.subjectId,
      subjectNameAr: config.subjectNameAr,
      chapterIds: config.chapterIds || [],
      questionIds: filtered.map((q) => q.id),
      answers: new Array(filtered.length).fill(null),
      flagged: new Array(filtered.length).fill(false),
      startTime: new Date().toISOString(),
      timeLimit: config.timeLimit,
      completed: false,
    };

    setQuizQuestions(filtered);
    setSession(newSession);
    setCurrentQuestionIndex(0);
    setIsFinished(false);
    const initialTimeRemaining = config.mode === 'exam' && config.timeLimit ? config.timeLimit * 60 : 0;
    setTimeRemaining(initialTimeRemaining);

    // Immediate offline & reload resilience cache
    try {
      const immediatePayload = JSON.stringify({
        session: newSession,
        quizQuestions: filtered,
        currentQuestionIndex: 0,
        timeRemaining: initialTimeRemaining,
      });
      localStorage.setItem('med_active_quiz_session', immediatePayload);
      sessionStorage.setItem('medicology_active_quiz_session', immediatePayload);
    } catch {}

    return true;
  }, [getQuestionsByChapter, getQuestionsBySubject]);

  const answerQuestion = useCallback((questionIndex: number, answerIndex: number) => {
    if (!session || isFinished) return;
    // In practice mode, don't allow changing answer after first selection
    if (session.mode === 'practice' && session.answers[questionIndex] !== null) return;

    setSession((prev) => {
      if (!prev) return prev;
      const newAnswers = [...prev.answers];
      newAnswers[questionIndex] = answerIndex;
      return { ...prev, answers: newAnswers };
    });
  }, [session, isFinished]);

  const toggleFlag = useCallback((questionIndex: number) => {
    if (!session) return;
    setSession((prev) => {
      if (!prev) return prev;
      const newFlagged = [...prev.flagged];
      newFlagged[questionIndex] = !newFlagged[questionIndex];
      return { ...prev, flagged: newFlagged };
    });
  }, [session]);

  const goToQuestion = useCallback((index: number) => {
    if (!session) return;
    if (index >= 0 && index < session.questionIds.length) {
      setCurrentQuestionIndex(index);
    }
  }, [session]);

  const nextQuestion = useCallback(() => {
    if (!session) return;
    if (currentQuestionIndex < session.questionIds.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  }, [session, currentQuestionIndex]);

  const previousQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  }, [currentQuestionIndex]);

  const finishQuiz = useCallback(() => {
    if (!session) return;
    if (timerRef.current) clearInterval(timerRef.current);

    const updatedSession = {
      ...session,
      completed: true,
      endTime: new Date().toISOString(),
    };
    setSession(updatedSession);
    setIsFinished(true);

    // Save to history
    const results = calculateResults(updatedSession, quizQuestions);
    if (results) {
      const history = getFromStorage<any[]>('quiz-history', []);
      history.unshift({
        sessionId: updatedSession.id,
        subjectId: updatedSession.subjectId,
        subjectNameAr: updatedSession.subjectNameAr,
        mode: updatedSession.mode,
        score: results.score,
        totalQuestions: results.totalQuestions,
        correctAnswers: results.correctAnswers,
        date: updatedSession.endTime,
      });
      saveToStorage('quiz-history', history.slice(0, 100)); // Keep last 100

      // Save mistakes
      const mistakes = getFromStorage<string[]>('mistakes', []);
      const newMistakes = results.questionResults
        .filter((qr) => !qr.isCorrect && qr.userAnswer !== null)
        .map((qr) => qr.questionId);
      const allMistakes = Array.from(new Set([...newMistakes, ...mistakes]));
      saveToStorage('mistakes', allMistakes);

      // Sync exam attempts and score to backend database
      try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('med_token') : null;
        fetch('/api/quiz/submit-exam', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: token ? `Bearer ${token}` : '',
          },
          body: JSON.stringify({
            sessionId: updatedSession.id,
            subjectId: updatedSession.subjectId,
            submissions: quizQuestions.map((q, idx) => ({
              questionId: q.id,
              selectedAnswer: updatedSession.answers[idx],
            })),
            timeTakenSeconds: results.timeTaken,
          }),
        }).catch(() => {});
      } catch {}
    }
  }, [session, quizQuestions]);

  const calculateResults = (sess: QuizSession, questions: Question[]): QuizResult | null => {
    if (!sess) return null;

    const questionResults: QuestionResult[] = questions.map((q, idx) => {
      const userAnswer = sess.answers[idx];
      return {
        questionId: q.id,
        userAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect: userAnswer === q.correctAnswer,
        isFlagged: sess.flagged[idx],
      };
    });

    const correctAnswers = questionResults.filter((qr) => qr.isCorrect).length;
    const wrongAnswers = questionResults.filter((qr) => !qr.isCorrect && qr.userAnswer !== null).length;
    const unanswered = questionResults.filter((qr) => qr.userAnswer === null).length;

    const startTime = new Date(sess.startTime).getTime();
    const endTime = sess.endTime ? new Date(sess.endTime).getTime() : Date.now();
    const timeTaken = Math.floor((endTime - startTime) / 1000);

    return {
      sessionId: sess.id,
      totalQuestions: questions.length,
      correctAnswers,
      wrongAnswers,
      unanswered,
      score: questions.length > 0 ? Math.round((correctAnswers / questions.length) * 100) : 0,
      timeTaken,
      questionResults,
    };
  };

  const getResults = useCallback((): QuizResult | null => {
    if (!session) return null;
    return calculateResults(session, quizQuestions);
  }, [session, quizQuestions]);

  const getQuestions = useCallback((): Question[] => {
    return quizQuestions;
  }, [quizQuestions]);

  const resetQuiz = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    try {
      localStorage.removeItem('med_active_quiz_session');
    } catch (e) {}
    setSession(null);
    setQuizQuestions([]);
    setCurrentQuestionIndex(0);
    setTimeRemaining(0);
    setIsFinished(false);
  }, []);

  const clearActiveSession = useCallback(() => {
    resetQuiz();
  }, [resetQuiz]);

  const activeSessionSummary = useMemo<ActiveSessionSummary | null>(() => {
    if (
      !session ||
      session.completed ||
      isFinished ||
      !Array.isArray(quizQuestions) ||
      quizQuestions.length === 0 ||
      !Array.isArray(session.answers)
    ) {
      return null;
    }
    const answeredCount = session.answers.filter((a) => a !== null).length;
    return {
      subjectId: session.subjectId,
      subjectNameAr: session.subjectNameAr || session.subjectId,
      totalQuestions: quizQuestions.length,
      currentIndex: Math.min((currentQuestionIndex || 0) + 1, quizQuestions.length),
      answeredCount,
      mode: session.mode,
    };
  }, [session, isFinished, quizQuestions, currentQuestionIndex]);

  return (
    <QuizContext.Provider
      value={{
        session,
        isSessionLoaded,
        currentQuestionIndex,
        timeRemaining,
        isFinished,
        activeSessionSummary,
        clearActiveSession,
        startQuiz,
        updateQuestionAnswer,
        answerQuestion,
        toggleFlag,
        goToQuestion,
        nextQuestion,
        previousQuestion,
        finishQuiz,
        getResults,
        getQuestions,
        resetQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}
