'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  BookOpen,
  ClipboardCheck,
  Clock,
  Hash,
  Filter,
  Play,
  Lock,
  Sparkles,
  CheckCircle2,
  Target,
  GraduationCap,
  Zap,
  Dna,
  FileText,
  Swords,
  Flame,
  Stethoscope,
} from 'lucide-react';
import { useQuiz } from '@/context/QuizContext';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { useAuth } from '@/context/AuthContext';
import dynamic from 'next/dynamic';
import {
  resolveUniversityCurriculum,
  getSubjectYearForUniversity,
  formatYearLevelLabel,
} from '@/lib/data/universityCurricula';
import {
  getLotusSubjectsFor as getLotusSubjectsForStudent,
  DEFAULT_LOTUS_DEPARTMENT_ID,
  isActiveLotusDepartment,
} from '@/lib/data/lotusAppliedHealth';
import { LotusYearLevel, YearLevel } from '@/lib/types';
import { QuizSetupSkeleton, WeakAreasCardSkeleton } from '@/components/ui/SkeletonLoaders';

const ResumeQuizBanner = dynamic(() => import('@/components/quiz/ResumeQuizBanner'), {
  ssr: false,
});
const DailyGoalWidget = dynamic(() => import('@/components/quiz/DailyGoalWidget'), {
  ssr: false,
});
const StreakAndCountdownWidget = dynamic(() => import('@/components/stats/StreakAndCountdownWidget'), {
  ssr: false,
});
const LotusVerificationBanner = dynamic(() => import('@/components/lotus/LotusVerificationBanner'), {
  ssr: false,
});
const WeakAreasCard = dynamic(() => import('@/components/quiz/WeakAreasCard'), {
  ssr: false,
  loading: () => <WeakAreasCardSkeleton />,
});

function QuizSetupForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { startQuiz } = useQuiz();
  const { language, t } = useLanguage();
  const { subjects, getSubjectById, getQuestionsBySubject, countsBySubject } = useContent();
  const { hasAccessToSubject, getSubjectFreeTrialCount, getSubjectPrice } = useSubscription();
  const { user } = useAuth();

  const isLotusStudent = user?.facultyType === 'applied_health_lotus';
  const isUnverifiedLotus = isLotusStudent && user?.role !== 'admin' && user?.verificationStatus !== 'verified';

  const activeCurriculum = useMemo(
    () => resolveUniversityCurriculum(user?.university),
    [user?.university]
  );
  const activeUserYear = ((user?.yearLevel && user.yearLevel >= 1 && user.yearLevel <= 6 ? user.yearLevel : 1) as YearLevel);

  const prioritizedSubjects = useMemo(() => {
    if (isLotusStudent) {
      const lotusAll = subjects.filter(
        (s) =>
          s.facultyType === 'applied_health_lotus' &&
          (user?.role === 'admin' ||
            s.departmentId === 'shared' ||
            !s.departmentId ||
            isActiveLotusDepartment(s.departmentId) ||
            (user?.verificationStatus === 'verified' && s.departmentId === user?.departmentId))
      );
      const targetYear = ((activeUserYear >= 1 && activeUserYear <= 4 ? activeUserYear : 1) as LotusYearLevel);
      const targetDept =
        isActiveLotusDepartment(user?.departmentId) || user?.verificationStatus === 'verified'
          ? (user?.departmentId || DEFAULT_LOTUS_DEPARTMENT_ID)
          : DEFAULT_LOTUS_DEPARTMENT_ID;
      const matched = getLotusSubjectsForStudent(targetDept, targetYear);
      const matchedIds = new Set(matched.map((s) => s.id));
      const currentYearList = lotusAll.filter((s) => matchedIds.has(s.id));
      const otherList = lotusAll.filter((s) => !matchedIds.has(s.id));
      return { currentYearList, otherList };
    }

    const medSubjects = subjects.filter((s) => (s.facultyType || 'medicine') === 'medicine');
    const currentYearIds = activeCurriculum.years[activeUserYear]?.subjects || [];
    const currentYearList = currentYearIds
      .map((id) => medSubjects.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));

    const currentSet = new Set(currentYearIds);
    const otherRank = new Map<string, number>();
    let idx = 0;
    for (const lvl of [1, 2, 3, 4, 5] as YearLevel[]) {
      for (const id of activeCurriculum.years[lvl].subjects) {
        if (!otherRank.has(id)) otherRank.set(id, idx++);
      }
    }
    const otherList = medSubjects
      .filter((s) => !currentSet.has(s.id))
      .sort((a, b) => (otherRank.get(a.id) ?? 99) - (otherRank.get(b.id) ?? 99));

    return { currentYearList, otherList };
  }, [subjects, activeCurriculum, activeUserYear, isLotusStudent, user?.departmentId]);

  const paramSubject = searchParams.get('subject') || '';
  const paramChapter = searchParams.get('chapter') || '';
  const paramChapters = searchParams.get('chapters') || '';
  const paramMode = (searchParams.get('mode') as 'practice' | 'exam') || 'practice';
  const paramDifficulty = searchParams.get('difficulty') || 'all';
  const paramCount = searchParams.get('count') ? parseInt(searchParams.get('count')!) : 10;
  const paramTime = searchParams.get('time') ? parseInt(searchParams.get('time')!) : 20;

  // Friend Challenge parameters
  const paramChallenge = searchParams.get('challenge') || '';
  const paramChallengerScore = searchParams.get('challengerScore') || searchParams.get('score') || '';
  const paramChallengeTitle = searchParams.get('title') || '';
  const challengeQuestionIds = useMemo(
    () => paramChallenge.split(',').map((s) => s.trim()).filter(Boolean),
    [paramChallenge]
  );
  const [isStartingChallenge, setIsStartingChallenge] = useState(false);

  // Top Segmented Control Tab
  const paramTab = searchParams.get('tab');
  const [activeQuizTab, setActiveQuizTab] = useState<'custom' | 'weak_areas' | 'board_mocks'>(() => {
    if (paramTab === 'weak_areas') return 'weak_areas';
    if (paramTab === 'board_mocks') return 'board_mocks';
    return 'custom';
  });

  const [selectedSubject, setSelectedSubject] = useState(paramSubject);
  const [selectedChapters, setSelectedChapters] = useState<string[]>(
    paramChapter ? [paramChapter] : paramChapters ? paramChapters.split(',') : []
  );
  const [mode, setMode] = useState<'practice' | 'exam'>(paramMode);
  const [difficulty, setDifficulty] = useState(paramDifficulty);
  const [questionCount, setQuestionCount] = useState(paramCount);
  const [timeLimit, setTimeLimit] = useState(paramTime);
  const [error, setError] = useState('');

  const subject = selectedSubject ? getSubjectById(selectedSubject) : null;
  const isSubscribed = selectedSubject ? hasAccessToSubject(selectedSubject) : false;
  const freeTrialLimit = selectedSubject ? getSubjectFreeTrialCount(selectedSubject) : 5;
  const subjectPrice = selectedSubject ? getSubjectPrice(selectedSubject) : 59;

  const availableQuestions = useMemo(() => {
    if (!selectedSubject) return 0;
    if (subject?.facultyType === 'applied_health_lotus' || selectedSubject.startsWith('lum-')) {
      return countsBySubject[selectedSubject] ?? subject?.questionCount ?? 0;
    }
    return countsBySubject[selectedSubject] ?? 300;
  }, [selectedSubject, subject, countsBySubject]);

  const effectiveQuestionCount = useMemo(() => {
    const raw = Math.min(questionCount, availableQuestions);
    if (!isSubscribed && mode === 'practice') {
      return Math.min(raw, freeTrialLimit);
    }
    return raw;
  }, [questionCount, availableQuestions, isSubscribed, mode, freeTrialLimit]);

  const handleStart = async () => {
    if (!selectedSubject || !subject) {
      setError(language === 'ar' ? 'اختر مادة أولاً' : 'Please select a subject first');
      return;
    }

    if (isUnverifiedLotus) {
      setError(
        language === 'ar'
          ? 'يرجى انتظار اعتماد توثيق الهوية الجامعية قبل بدء الاختبار.'
          : 'Please wait for University ID Verification before starting.'
      );
      return;
    }

    if (subject.facultyType === 'applied_health_lotus' && availableQuestions === 0) {
      setError(
        language === 'ar'
          ? 'يجري تحديث محتوى هذا المقرر وإضافة الأسئلة تباعاً.'
          : 'Course content and questions are being updated progressively.'
      );
      return;
    }

    if (!isSubscribed && mode === 'exam') {
      router.push(`/pricing?subject=${selectedSubject}&plan=single_subject`);
      return;
    }

    const countToUse = isSubscribed ? Math.min(questionCount, 50) : Math.min(questionCount, freeTrialLimit);

    // 1. Fetch targeted batch of 20-50 questions from API
    try {
      const params = new URLSearchParams({
        subjectId: selectedSubject,
        count: String(countToUse),
        mode,
      });
      if (difficulty !== 'all') params.set('difficulty', difficulty);
      if (selectedChapters.length > 0) params.set('chapterId', selectedChapters[0]);

      const res = await fetch(`/api/quiz/questions?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.questions) && data.questions.length > 0) {
          const success = startQuiz(
            {
              mode,
              subjectId: selectedSubject,
              subjectNameAr: subject.nameAr,
              chapterIds: selectedChapters.length > 0 ? selectedChapters : undefined,
              difficulty: difficulty as any,
              questionCount: data.questions.length,
              timeLimit: mode === 'exam' ? timeLimit : undefined,
            },
            data.questions
          );

          if (success) {
            router.push('/quiz/session');
            return;
          }
        }
      }
    } catch (e) {
      console.warn('API quiz questions fetch fallback:', e);
    }

    // 2. Fallback if offline/network error
    const success = startQuiz({
      mode,
      subjectId: selectedSubject,
      subjectNameAr: subject.nameAr,
      chapterIds: selectedChapters.length > 0 ? selectedChapters : undefined,
      difficulty: difficulty as any,
      questionCount: countToUse,
      timeLimit: mode === 'exam' ? timeLimit : undefined,
    });

    if (success) {
      router.push('/quiz/session');
    } else {
      setError(language === 'ar' ? 'حصلت مشكلة في تجهيز الأسئلة، يرجى المحاولة ثانية' : 'Error loading questions, please try again');
    }
  };

  const handleStartChallenge = async () => {
    if (!challengeQuestionIds.length) return;
    setIsStartingChallenge(true);
    try {
      let challengeQuestions: any[] = [];
      try {
        const res = await fetch(`/api/quiz/questions?ids=${encodeURIComponent(paramChallenge)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.questions) && data.questions.length > 0) {
            challengeQuestions = data.questions;
          }
        }
      } catch {}

      if (challengeQuestions.length === 0) {
        const { getQuestionById } = await import('@/lib/sample-data');
        challengeQuestions = challengeQuestionIds
          .map((id) => getQuestionById(id))
          .filter(Boolean) as any[];
      }

      if (challengeQuestions.length > 0) {
        const subId = challengeQuestions[0].subjectId || paramSubject || 'cardiology';
        const sub = getSubjectById(subId);
        const started = startQuiz(
          {
            mode: 'practice',
            subjectId: subId,
            subjectNameAr: sub?.nameAr || paramChallengeTitle || (language === 'ar' ? 'تحدي الأصدقاء' : 'Friend Challenge'),
            questionCount: challengeQuestions.length,
          },
          challengeQuestions
        );
        if (started) {
          router.push('/quiz/session');
          return;
        }
      }
    } catch (e) {
      console.error('Failed to start challenge:', e);
    } finally {
      setIsStartingChallenge(false);
    }
  };

  const [loadingMock, setLoadingMock] = useState<'clinical' | 'basic' | null>(null);

  const handleStartMockBlock = async (type: 'clinical' | 'basic') => {
    setLoadingMock(type);
    try {
      const mockSubjectId = type === 'clinical' ? 'emle-clinical-mock' : 'usmle-step1-mock';
      const mockTitleAr =
        type === 'clinical'
          ? 'امتحان مزاولة المهنة المصري (EMLE) - البلوك الإكلينيكي الشامل'
          : 'محاكي العلوم الطبية الأساسية (USMLE Step 1 Comprehensive Block)';

      const clinicalSubjectsList = ['internal-medicine', 'general-surgery', 'pediatrics', 'obgyn', 'ophthalmology', 'ent'];
      const basicSubjectsList = ['anatomy', 'physiology', 'pathology', 'pharmacology', 'microbiology', 'biochemistry'];
      const targetList = type === 'clinical' ? clinicalSubjectsList : basicSubjectsList;

      let fetchedQuestions: any[] = [];
      try {
        const res = await fetch(`/api/quiz/questions?subjectId=${type === 'clinical' ? 'all-clinical' : 'all-basic'}&count=40&mode=exam`);
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.questions) && data.questions.length > 0) {
            fetchedQuestions = data.questions;
          }
        }
      } catch (e) {
        console.warn('API mock questions fetch fallback:', e);
      }

      // Robust fallback to client-side questions pool
      if (!fetchedQuestions || fetchedQuestions.length < 20) {
        const perSubject = Math.ceil(40 / targetList.length);
        const pool: any[] = [];
        for (const subId of targetList) {
          const subQs = getQuestionsBySubject(subId);
          if (subQs && subQs.length > 0) {
            const shuffled = [...subQs].sort(() => Math.random() - 0.5);
            pool.push(...shuffled.slice(0, perSubject));
          }
        }
        fetchedQuestions = pool.sort(() => Math.random() - 0.5).slice(0, 40);
      }

      if (fetchedQuestions.length > 0) {
        const started = startQuiz(
          {
            mode: 'exam',
            subjectId: mockSubjectId,
            subjectNameAr: mockTitleAr,
            questionCount: fetchedQuestions.length,
            timeLimit: 60, // 60 minutes
          },
          fetchedQuestions
        );

        if (started) {
          router.push('/quiz/session');
          return;
        }
      } else {
        setError(language === 'ar' ? 'تعذر تحميل أسئلة المحاكي، يرجى المحاولة مرة أخرى' : 'Failed to load mock exam questions');
      }
    } catch (err) {
      console.error('Error starting mock block:', err);
      setError(language === 'ar' ? 'حدث خطأ أثناء بدء الامتحان المحاكي' : 'Error starting mock block');
    } finally {
      setLoadingMock(null);
    }
  };

  // Sync tab query param changes (e.g. from Command Palette)
  useEffect(() => {
    if (paramTab === 'weak_areas' || paramTab === 'board_mocks' || paramTab === 'custom') {
      setActiveQuizTab(paramTab);
    }
  }, [paramTab]);

  // Sync state reactively when search params change (e.g. navigation from subject page)
  useEffect(() => {
    if (paramSubject) {
      setSelectedSubject(paramSubject);
    }
    if (paramChapter) {
      setSelectedChapters([paramChapter]);
    } else if (paramChapters) {
      setSelectedChapters(paramChapters.split(','));
    }
    if (paramMode) {
      setMode(paramMode);
    }
    if (paramDifficulty && paramDifficulty !== 'all') {
      setDifficulty(paramDifficulty);
    }
    if (paramCount) {
      setQuestionCount(paramCount);
    }
    if (paramTime) {
      setTimeLimit(paramTime);
    }
  }, [paramSubject, paramChapter, paramChapters, paramMode, paramDifficulty, paramCount, paramTime]);

  // Auto-start if autostart param is true
  useEffect(() => {
    if (paramSubject && searchParams.get('autostart') === 'true') {
      handleStart();
    }
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 md:py-8">
      {/* Verification Gate for Unverified Lotus Applied Health Students */}
      {isUnverifiedLotus && (
        <div className="mb-6">
          <LotusVerificationBanner />
        </div>
      )}

      {/* Resume Incomplete Active Quiz Banner */}
      <ResumeQuizBanner className="mb-6" />

      {/* Friend Challenge Card */}
      {challengeQuestionIds.length > 0 && (
        <div className="card p-6 mb-8 border-2 border-amber-500 bg-gradient-to-br from-amber-500/10 via-purple-500/10 to-teal-500/10 dark:from-amber-950/40 dark:via-purple-950/30 dark:to-teal-950/30 shadow-xl rounded-2xl animate-fade-in-up">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
              <Flame className="w-6 h-6 text-amber-500 animate-pulse" />
            </div>
            <div className="flex-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-amber-500 text-white shadow-sm mb-2">
                <Swords className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'تحدي الأصدقاء الحصري' : 'Friend Challenge'}</span>
              </span>
              <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white leading-tight">
                {language === 'ar'
                  ? `صديقك يتحداك في هذا الاختبار وحقق نسبة ${paramChallengerScore || '80'}%! هل يمكنك التفوق عليه؟`
                  : `Your friend scored ${paramChallengerScore || '80'}% on this exact quiz and challenges you to beat them!`}
              </h2>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 mt-1.5 font-medium">
                {language === 'ar'
                  ? `ستخوض الاختبار بنفس الأسئلة (${challengeQuestionIds.length} سؤال إكلينيكي) في ${paramChallengeTitle || 'المادة'}. أثبت جدارتك وحقق سكور أعلى!`
                  : `You will face the exact same ${challengeQuestionIds.length} clinical questions. Test your knowledge and aim for 100%!`}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleStartChallenge}
              disabled={isStartingChallenge}
              className="w-full sm:w-auto flex-1 btn-primary py-3.5 px-6 font-black text-base shadow-lg shadow-teal-600/30 flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              {isStartingChallenge ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{language === 'ar' ? 'جارٍ تحضير أسئلة التحدي...' : 'Preparing challenge...'}</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-amber-300" />
                  <span>{language === 'ar' ? 'ابدأ التحدي الآن وتفوق عليه!' : 'Accept Challenge & Start Now!'}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                router.replace('/quiz');
              }}
              className="w-full sm:w-auto px-4 py-3 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            >
              {language === 'ar' ? 'تخطي والبدء باختبار مخصص' : 'Skip & customize quiz'}
            </button>
          </div>
        </div>
      )}

      {/* Daily Study Goal & Streak Shield Tracker Widget */}
      <DailyGoalWidget mode="full" className="mb-4 max-w-4xl mx-auto" />

      {/* Smart University & EMLE Exam Countdown */}
      <StreakAndCountdownWidget variant="countdown_only" className="mb-6 max-w-4xl mx-auto" />

      {/* Top Segmented Control */}
      <div className="grid grid-cols-3 p-1.5 bg-slate-100 dark:bg-slate-800/90 rounded-2xl mb-6 max-w-xl mx-auto border border-slate-200/80 dark:border-slate-700/60 shadow-inner gap-1">
        <button
          type="button"
          onClick={() => setActiveQuizTab('custom')}
          className={`py-2.5 px-2.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeQuizTab === 'custom'
              ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-md font-black'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="truncate">{language === 'ar' ? 'اختبار مخصص' : 'Custom Quiz'}</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveQuizTab('weak_areas')}
          className={`py-2.5 px-2.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeQuizTab === 'weak_areas'
              ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-md font-black'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="truncate">{language === 'ar' ? 'نقاط الضعف (15)' : 'Weak Areas (15)'}</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveQuizTab('board_mocks')}
          className={`py-2.5 px-2.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeQuizTab === 'board_mocks'
              ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-md font-black'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="truncate">{language === 'ar' ? 'البورد (EMLE)' : 'Board Mocks'}</span>
        </button>
      </div>

      {activeQuizTab === 'weak_areas' ? (
        <div className="animate-fade-in">
          <WeakAreasCard />
        </div>
      ) : activeQuizTab === 'board_mocks' ? (
        /* Tab 2: Board Mock Exams */
        <div className="rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl border border-indigo-500/30 relative overflow-hidden animate-fade-in">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm">
                <GraduationCap className="w-4 h-4 text-white" />
                <span>{language === 'ar' ? 'محاكي الامتحان القومي الموحد' : 'National Licensing Exam'}</span>
              </span>
              <div className="flex items-center gap-2 text-[11px] text-indigo-200/90 font-medium">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{language === 'ar' ? 'معايير EMLE & USMLE المعتمدة' : 'Standard Board Timing & Format'}</span>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white mb-2 flex items-center gap-2">
              <Stethoscope className="w-6 h-6 text-teal-400" />
              <span>{language === 'ar' ? 'محاكي امتحان مزاولة المهنة المصري الشامل (EMLE)' : 'EMLE & USMLE Comprehensive Mock Exams'}</span>
            </h2>

            <p className="text-xs sm:text-sm text-indigo-100/80 mb-5 leading-relaxed font-medium">
              {language === 'ar'
                ? 'بلوكات تدريبية متكاملة وفق مواصفات المجلس الصحي المصري (أدوار فبراير / مايو / نوفمبر)؛ تجمع حالات إكلينيكية متوازنة لقياس جاهزيتك للامتحان القومي تحت ضغط الوقت الفعلي مع تصحيح وشرح تفصيلي فوري.'
                : 'Full timed blocks simulating the Egyptian Medical Licensing Examination (Feb/May/Nov cycles) & USMLE Step 1 with balanced clinical vignettes, countdown timer, and comprehensive rationales.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Clinical Block */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-400/50 hover:bg-white/10 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-teal-300" />
                      <span>{language === 'ar' ? 'المرحلة الإكلينيكية' : 'Clinical Phase'}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-teal-500/20 text-teal-200 border border-teal-500/30">
                      {language === 'ar' ? '40 سؤالاً • 60 دقيقة' : '40 Qs • 60 min'}
                    </span>
                  </div>
                  <h3 className="font-black text-base text-white mb-1">
                    {language === 'ar' ? 'البلوك الإكلينيكي الشامل (EMLE)' : 'Clinical Comprehensive Block'}
                  </h3>
                  <p className="text-[11px] text-slate-300 mb-4 line-clamp-2">
                    {language === 'ar'
                      ? 'باطنة عامة • جراحة عامة • أطفال • نساء وتوليد • رمد • أنف وأذن وحنجرة'
                      : 'Internal Med • Surgery • Pediatrics • OB/GYN • Ophthalmology • ENT'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleStartMockBlock('clinical')}
                  disabled={Boolean(loadingMock)}
                  className="w-full py-2.5 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white shadow-md shadow-teal-500/25 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loadingMock === 'clinical' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>{language === 'ar' ? 'جارٍ تجهيز البلوك...' : 'Preparing block...'}</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 text-white" />
                      <span>{language === 'ar' ? 'بدء البلوك الإكلينيكي (40 سؤالاً)' : 'Start Clinical Block (40 Qs)'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Basic Science Block */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-400/50 hover:bg-white/10 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                      <Dna className="w-3.5 h-3.5 text-indigo-300" />
                      <span>{language === 'ar' ? 'العلوم الطبية الأساسية' : 'Basic Sciences'}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-indigo-500/20 text-indigo-200 border border-indigo-500/30">
                      {language === 'ar' ? '40 سؤالاً • 60 دقيقة' : '40 Qs • 60 min'}
                    </span>
                  </div>
                  <h3 className="font-black text-base text-white mb-1">
                    {language === 'ar' ? 'بلوك العلوم الأساسية (USMLE Step 1)' : 'USMLE Step 1 Basic Sciences'}
                  </h3>
                  <p className="text-[11px] text-slate-300 mb-4 line-clamp-2">
                    {language === 'ar'
                      ? 'تشريح • وظائف أعضاء • علم الأمراض • علم الأدوية • ميكروبيولوجي • كيمياء حيوية'
                      : 'Anatomy • Physiology • Pathology • Pharmacology • Microbiology • Biochem'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleStartMockBlock('basic')}
                  disabled={Boolean(loadingMock)}
                  className="w-full py-2.5 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-md shadow-indigo-500/25 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loadingMock === 'basic' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>{language === 'ar' ? 'جارٍ تجهيز البلوك...' : 'Preparing block...'}</span>
                    </>
                  ) : (
                    <>
                      <Dna className="w-4 h-4 text-white" />
                      <span>{language === 'ar' ? 'بدء بلوك الأساسيات (40 سؤالاً)' : 'Start Basic Block (40 Qs)'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Tab 1: Custom Practice */
        <div className="card p-5 sm:p-6 space-y-5 animate-fade-in shadow-xl rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <span>{language === 'ar' ? 'تخصيص جلسة الاختبار' : 'Customize Practice Session'}</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {language === 'ar' ? 'حدد المادة والأبواب وعدد الأسئلة ونمط التدريب' : 'Select course, modules, questions count and mode'}
              </p>
            </div>
          </div>

          {/* Subject Selection (Ordered by Student's University 5+2 Curriculum) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label className="text-slate-800 dark:text-slate-200 font-semibold tracking-wide text-xs uppercase flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span>{t('quiz.select.subject', 'المادة الدراسية')}</span>
              </label>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                {isLotusStudent
                  ? language === 'ar'
                    ? 'جامعة اللوتس (LUM) — علوم الأشعة والتصوير الطبي'
                    : 'Lotus Univ (LUM) — Radiology & Medical Imaging'
                  : language === 'ar'
                  ? activeCurriculum.badgeAr
                  : activeCurriculum.badgeEn}
              </span>
            </div>

            {/* Quick-pick pills for student's current year subjects at their university */}
            {prioritizedSubjects.currentYearList.length > 0 && (
              <div className="mb-2.5">
                <span className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1.5 font-medium">
                  {isLotusStudent
                    ? language === 'ar'
                      ? `مقررات الفرقة ${activeUserYear > 4 ? 1 : activeUserYear} — جامعة اللوتس (LUM):`
                      : `Year ${activeUserYear > 4 ? 1 : activeUserYear} Courses — Lotus Univ (LUM):`
                    : language === 'ar'
                    ? `مقررات ${formatYearLevelLabel(activeUserYear, 'ar')} في ${activeCurriculum.shortNameAr}:`
                    : `${formatYearLevelLabel(activeUserYear, 'en')} courses at ${activeCurriculum.shortNameEn}:`}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {prioritizedSubjects.currentYearList.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSelectedSubject(s.id);
                        setSelectedChapters([]);
                        setError('');
                      }}
                      className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer border ${
                        selectedSubject === s.id
                          ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-teal-500'
                      }`}
                    >
                      <span>{s.icon}</span>
                      <span>{language === 'ar' ? s.nameAr : s.nameEn}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <select
              value={selectedSubject}
              onChange={(e) => {
                setSelectedSubject(e.target.value);
                setSelectedChapters([]);
                setError('');
              }}
              className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary-500 focus:outline-none text-sm font-semibold shadow-xs"
            >
              <option value="">{language === 'ar' ? '-- اختر المادة الدراسية --' : '-- Select Medical Course --'}</option>
              <optgroup
                label={
                  isLotusStudent
                    ? language === 'ar'
                      ? `⭐ مقررات الفرقة ${activeUserYear > 4 ? 1 : activeUserYear} — جامعة اللوتس`
                      : `⭐ Year ${activeUserYear > 4 ? 1 : activeUserYear} — Lotus Univ (LUM)`
                    : language === 'ar'
                    ? `⭐ مقررات ${formatYearLevelLabel(activeUserYear, 'ar')} (${activeCurriculum.shortNameAr})`
                    : `⭐ ${formatYearLevelLabel(activeUserYear, 'en')} (${activeCurriculum.shortNameEn})`
                }
              >
                {prioritizedSubjects.currentYearList.map((s) => (
                  <option key={s.id} value={s.id}>
                    {language === 'ar' ? `${s.icon} ${s.nameAr} (${s.nameEn})` : `${s.icon} ${s.nameEn} (${s.nameAr})`}
                  </option>
                ))}
              </optgroup>
              {prioritizedSubjects.otherList.length > 0 && (
                <optgroup
                  label={
                    isLotusStudent
                      ? language === 'ar'
                        ? '📚 باقي مقررات جامعة اللوتس'
                        : '📚 Other Lotus Courses'
                      : language === 'ar'
                      ? `📚 باقي المقررات — ${activeCurriculum.shortNameAr}`
                      : `📚 Other Courses — ${activeCurriculum.shortNameEn}`
                  }
                >
                  {prioritizedSubjects.otherList.map((s) => {
                    const yr = isLotusStudent
                      ? s.yearLevel
                      : getSubjectYearForUniversity(s.id, activeCurriculum.id, s.yearLevel);
                    return (
                      <option key={s.id} value={s.id}>
                        {isLotusStudent
                          ? language === 'ar'
                            ? `${s.icon} ${s.nameAr} — الفرقة ${yr}`
                            : `${s.icon} ${s.nameEn} — Year ${yr}`
                          : language === 'ar'
                          ? `${s.icon} ${s.nameAr} — ${formatYearLevelLabel(yr, 'ar', true)}`
                          : `${s.icon} ${s.nameEn} — ${formatYearLevelLabel(yr, 'en', true)}`}
                      </option>
                    );
                  })}
                </optgroup>
              )}
            </select>
          </div>

          {/* Chapter Selection */}
          {subject && subject.chapters && subject.chapters.length > 0 && (
            <div>
              <label className="text-slate-800 dark:text-slate-200 font-semibold tracking-wide text-xs uppercase flex items-center gap-1.5 mb-2">
                <BookOpen className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                <span>{language === 'ar' ? 'الأبواب والفصول (اختياري)' : 'Chapters / Modules (Optional)'}</span>
              </label>
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-1.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-900/50">
                {subject.chapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setSelectedChapters((prev) =>
                        prev.includes(ch.id)
                          ? prev.filter((c) => c !== ch.id)
                          : [...prev, ch.id]
                      );
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      selectedChapters.includes(ch.id)
                        ? 'bg-primary-600 text-white shadow-sm'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {language === 'ar' ? ch.nameAr : ch.nameEn}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                {language === 'ar' ? 'عند عدم التحديد، سيتم تضمين جميع الأبواب والفصول تلقائياً' : 'If none selected, all chapters are included'}
              </p>
            </div>
          )}

          {/* Mode Selection */}
          <div>
            <label className="text-slate-800 dark:text-slate-200 font-semibold tracking-wide text-xs uppercase flex items-center gap-1.5 mb-2">
              <Target className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              <span>{language === 'ar' ? 'نمط الاختبار' : 'Quiz Mode'}</span>
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl h-12 border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setMode('practice')}
                className={`h-full rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  mode === 'practice'
                    ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm border border-slate-300 dark:border-slate-700 font-black'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>{language === 'ar' ? 'تدريب فوري (شرح مباشر)' : 'Practice (Instant Rationale)'}</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('exam')}
                className={`h-full rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  mode === 'exam'
                    ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm border border-slate-300 dark:border-slate-700 font-black'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>{language === 'ar' ? 'امتحان بعداد وقت' : 'Timed Exam'}</span>
              </button>
            </div>
          </div>

          {/* Difficulty Selection */}
          <div>
            <label className="text-slate-800 dark:text-slate-200 font-semibold tracking-wide text-xs uppercase flex items-center gap-1.5 mb-2">
              <Filter className="w-4 h-4 text-slate-600 dark:text-slate-400" />
              <span>{language === 'ar' ? 'مستوى الصعوبة' : 'Difficulty'}</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'all', label: language === 'ar' ? 'الكل' : 'All', dot: 'bg-slate-400' },
                { value: 'easy', label: language === 'ar' ? 'سهل' : 'Easy', dot: 'bg-emerald-500' },
                { value: 'medium', label: language === 'ar' ? 'متوسط' : 'Medium', dot: 'bg-amber-500' },
                { value: 'hard', label: language === 'ar' ? 'صعب' : 'Hard', dot: 'bg-rose-500' },
              ].map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setDifficulty(d.value)}
                  className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer border ${
                    difficulty === d.value
                      ? 'bg-primary-600 text-white shadow-sm border-primary-600'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${d.dot}`} />
                  <span>{d.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Question Count Selection */}
          <div>
            <label className="text-slate-800 dark:text-slate-200 font-semibold tracking-wide text-xs uppercase flex items-center gap-1.5 mb-2">
              <Hash className="w-4 h-4 text-slate-600 dark:text-slate-400" />
              <span>{t('quiz.select.count', 'عدد الأسئلة')}</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {[5, 10, 15, 20, 30, 50].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setQuestionCount(n)}
                  className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                    questionCount === n
                      ? 'bg-primary-600 text-white shadow-sm border-primary-600'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {n} {language === 'ar' ? 'سؤال' : 'Q'}
                </button>
              ))}
              {availableQuestions > 0 && (
                <button
                  type="button"
                  onClick={() => setQuestionCount(availableQuestions)}
                  className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                    questionCount === availableQuestions
                      ? 'bg-primary-600 text-white shadow-sm border-primary-600'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {language === 'ar' ? `الكل (${availableQuestions})` : `All (${availableQuestions})`}
                </button>
              )}
            </div>
          </div>

          {/* Time Limit (Exam mode) */}
          {mode === 'exam' && (
            <div>
              <label className="text-slate-800 dark:text-slate-200 font-semibold tracking-wide text-xs uppercase flex items-center gap-1.5 mb-2">
                <Clock className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                <span>{language === 'ar' ? 'المدة (بالدقائق)' : 'Time Limit (Minutes)'}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {[10, 15, 20, 30, 45, 60].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeLimit(t)}
                    className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                      timeLimit === t
                        ? 'bg-primary-600 text-white shadow-sm border-primary-600'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {t} {language === 'ar' ? 'دقيقة' : 'min'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Subscription / Free Trial Status */}
          {selectedSubject && (
            isSubscribed ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl p-3 flex items-center justify-between text-xs">
                <span className="text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  {language === 'ar'
                    ? 'المادة مفعلة بالكامل في اشتراكك (وصول غير محدود)'
                    : 'Course fully unlocked in your subscription (Unlimited access)'}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-200 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-700 dark:text-emerald-300" />
                  <span>{language === 'ar' ? 'مفتوح بالكامل' : 'Fully Unlocked'}</span>
                </span>
              </div>
            ) : (
              <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl p-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    {language === 'ar' ? 'وضع التجربة المجانية (Free Trial)' : 'Free Trial Mode'}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 dark:bg-amber-900 text-amber-800 dark:text-amber-200">
                    {language === 'ar' ? `متاح حتى ${freeTrialLimit} أسئلة` : `Up to ${freeTrialLimit} Qs Free`}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                  {mode === 'exam'
                    ? (language === 'ar' ? 'وضع الامتحان الشامل بعداد وقت متاح للمشتركين فقط.' : 'Timed Exam mode is available for subscribers only.')
                    : (language === 'ar'
                      ? `يمكنك تجربة حتى ${freeTrialLimit} أسئلة مجاناً في وضع التدريب. لفتح جميع الـ ${availableQuestions} سؤال والامتحانات، اشترك الآن.`
                      : `You can practice up to ${freeTrialLimit} questions free. Upgrade now to unlock all ${availableQuestions} questions and timed exams.`)}
                </p>
                <div className="pt-1 flex items-center gap-2">
                  <Link
                    href={`/pricing?subject=${selectedSubject}&plan=single_subject`}
                    className="font-bold text-amber-700 dark:text-amber-400 hover:underline"
                  >
                    {language === 'ar'
                      ? `اشترك في هذه المادة بـ ${subjectPrice} ج.م فقط ←`
                      : `Subscribe to this course for ${subjectPrice} EGP only →`}
                  </Link>
                  <span className="text-slate-300 dark:text-slate-600">|</span>
                  <Link
                    href="/pricing"
                    className="font-bold text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    {language === 'ar' ? 'الباقة الشاملة' : 'All-Access Pass'}
                  </Link>
                </div>
              </div>
            )
          )}

          {/* Preview / Summary bar */}
          {selectedSubject && (
            <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-3 text-center border border-slate-100 dark:border-slate-800">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'ar' ? 'الأسئلة المتاحة: ' : 'Available Questions: '}
                <strong className="text-primary-600 dark:text-primary-400 font-black">{availableQuestions}</strong>
                {' · '}
                {language === 'ar' ? 'سيتم اختيار: ' : 'Session questions: '}
                <strong className="text-primary-600 dark:text-primary-400 font-black">
                  {effectiveQuestionCount}
                </strong>{' '}
                {language === 'ar' ? 'سؤال' : 'Questions'} {!isSubscribed && mode === 'practice' && (language === 'ar' ? '(تجربة مجانية)' : '(Free Trial)')}
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-xl text-xs text-center font-bold">
              {error}
            </div>
          )}

          {/* Start / Subscribe Button */}
          {!isSubscribed && mode === 'exam' ? (
            <Link
              href={`/pricing?subject=${selectedSubject}&plan=single_subject`}
              className="w-full text-center py-3.5 px-4 rounded-xl font-black text-sm bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 active:scale-[0.99] transition-all"
            >
              <Lock className="w-4 h-4" />
              <span>
                {language === 'ar'
                  ? `اشترك لفتح وضع الامتحانات (${subjectPrice} ج.م)`
                  : `Upgrade to Unlock Exam Mode (${subjectPrice} EGP)`}
              </span>
            </Link>
          ) : (
            <button
              onClick={handleStart}
              disabled={!selectedSubject || availableQuestions === 0 || isUnverifiedLotus}
              className="btn-primary w-full py-3.5 px-6 rounded-xl font-black text-base shadow-lg shadow-primary-600/25 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>
                {mode === 'practice'
                  ? !isSubscribed
                    ? (language === 'ar'
                      ? `ابدأ التدريب المجاني (${effectiveQuestionCount} أسئلة)`
                      : `Start Free Practice (${effectiveQuestionCount} Qs)`)
                    : (language === 'ar' ? 'ابدأ التدريب الآن' : 'Start Practice Session')
                  : (language === 'ar' ? 'ابدأ الامتحان المؤقت' : 'Start Timed Exam')}
              </span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function QuizSetupPage() {
  return (
    <Suspense fallback={<QuizSetupSkeleton />}>
      <QuizSetupForm />
    </Suspense>
  );
}