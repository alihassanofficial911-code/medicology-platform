'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, ClipboardCheck, Clock, Hash, Filter, Play, Lock, Sparkles, CheckCircle2 } from 'lucide-react';
import { useQuiz } from '@/context/QuizContext';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { useSubscription } from '@/context/SubscriptionContext';
import ResumeQuizBanner from '@/components/quiz/ResumeQuizBanner';

function QuizSetupForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { startQuiz } = useQuiz();
  const { language, t } = useLanguage();
  const { subjects, getSubjectById, getQuestionsBySubject, getQuestionsByChapter } = useContent();
  const { hasAccessToSubject, getSubjectFreeTrialCount, getSubjectPrice } = useSubscription();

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
    // Each of the 16 medical subjects has 300 questions (4,800 questions total)
    return 300;
  }, [selectedSubject]);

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
          ? '🇪🇬 امتحان مزاولة المهنة المصري (EMLE) - البلوك الإكلينيكي الشامل'
          : '🧬 محاكي العلوم الطبية الأساسية (USMLE Step 1 Comprehensive Block)';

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
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Resume Incomplete Active Quiz Banner */}
      <ResumeQuizBanner className="mb-6" />

      {/* Friend Challenge Card */}
      {challengeQuestionIds.length > 0 && (
        <div className="card p-6 mb-8 border-2 border-amber-500 bg-gradient-to-br from-amber-500/10 via-purple-500/10 to-teal-500/10 dark:from-amber-950/40 dark:via-purple-950/30 dark:to-teal-950/30 shadow-xl rounded-2xl animate-fade-in-up">
          <div className="flex items-start gap-4 mb-4">
            <span className="text-4xl animate-bounce">🔥</span>
            <div className="flex-1">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-black bg-amber-500 text-white shadow-sm mb-2">
                {language === 'ar' ? '⚔️ تحدي الأصدقاء الحصري' : '⚔️ Friend Challenge'}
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
                  <span>⚡</span>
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

      {/* 🇪🇬 محاكي امتحان مزاولة المهنة المصري الشامل (EMLE & USMLE Comprehensive Mock Exam) */}
      <div className="mb-8 rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl border border-indigo-500/30 relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm">
              <span>🇪🇬</span>
              <span>{language === 'ar' ? 'محاكي الامتحان القومي الموحد' : 'National Licensing Exam'}</span>
            </span>
            <div className="flex items-center gap-2 text-[11px] text-indigo-200/90 font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{language === 'ar' ? 'معايير EMLE & USMLE المعتمدة' : 'Standard Board Timing & Format'}</span>
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white mb-2 flex items-center gap-2">
            <span>🩺</span>
            <span>{language === 'ar' ? 'محاكي امتحان مزاولة المهنة المصري الشامل (EMLE Mock Exam)' : 'EMLE & USMLE Comprehensive Mock Exams'}</span>
          </h2>

          <p className="text-xs sm:text-sm text-indigo-100/80 mb-5 leading-relaxed font-medium">
            {language === 'ar'
              ? 'بلوكات تدريبية كاملة بنظام الامتحان الموحد ومواصفات البورد؛ تجمع حالات إكلينيكية متوازنة لقياس جاهزيتك للامتحان القومي تحت ضغط الوقت الفعلي مع تصحيح وشرح تفصيلي فوري.'
              : 'Full timed blocks simulating the Egyptian Medical Licensing Examination & USMLE Step 1 with balanced vignettes, countdown timer, and comprehensive rationale upon completion.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Clinical Block */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-400/50 hover:bg-white/10 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-teal-300 flex items-center gap-1">
                    <span>⚡</span>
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
                    <span>⚡</span>
                    <span>{language === 'ar' ? 'بدء البلوك الإكلينيكي (40 سؤالاً)' : 'Start Clinical Block (40 Qs)'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Basic Science Block */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-400/50 hover:bg-white/10 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-indigo-300 flex items-center gap-1">
                    <span>🧬</span>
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
                    <span>🧬</span>
                    <span>{language === 'ar' ? 'بدء بلوك الأساسيات (40 سؤالاً)' : 'Start Basic Block (40 Qs)'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('quiz.setup.title', '📝 إعداد الاختبار')}</h1>
        <p className="text-slate-500 dark:text-slate-400">{t('quiz.setup.subtitle', 'خصّص اختبارك حسب ما تحتاج')}</p>
      </div>

      <div className="card p-6 space-y-6">
        {/* Subject Selection */}
        <div>
          <label className="block font-semibold mb-2 text-sm">
            <BookOpen className="w-4 h-4 inline-block ml-1" />
            {t('quiz.select.subject', 'المادة')}
          </label>
          <select
            value={selectedSubject}
            onChange={(e) => {
              setSelectedSubject(e.target.value);
              setSelectedChapters([]);
              setError('');
            }}
            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:outline-none text-base"
          >
            <option value="">{language === 'ar' ? '-- اختر المادة الدراسية --' : '-- Select Medical Course --'}</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.icon} {language === 'ar' ? `${s.nameAr} (${s.nameEn})` : `${s.nameEn} (${s.nameAr})`}
              </option>
            ))}
          </select>
        </div>

        {/* Chapter Selection */}
        {subject && (
          <div>
            <label className="block font-semibold mb-2 text-sm">
              {language === 'ar' ? '📖 الأبواب والفصول (اختياري)' : '📖 Chapters / Modules (Optional)'}
            </label>
            <div className="flex flex-wrap gap-2">
              {subject.chapters.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => {
                    setSelectedChapters((prev) =>
                      prev.includes(ch.id)
                        ? prev.filter((c) => c !== ch.id)
                        : [...prev, ch.id]
                    );
                  }}
                  className={`px-3 py-2 rounded-lg text-sm transition-all ${
                    selectedChapters.includes(ch.id)
                      ? 'bg-primary-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {language === 'ar' ? ch.nameAr : ch.nameEn}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {language === 'ar' ? 'لو ما اخترتش حاجة هيتحط كل الأبواب' : 'If none selected, all chapters will be included'}
            </p>
          </div>
        )}

        {/* Mode Selection */}
        <div>
          <label className="block font-semibold mb-2 text-sm">
            {language === 'ar' ? '🎯 وضع الاختبار' : '🎯 Quiz Mode'}
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setMode('practice')}
              className={`p-4 rounded-xl text-center transition-all border-2 ${
                mode === 'practice'
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30'
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
            >
              <BookOpen className={`w-8 h-8 mx-auto mb-2 ${mode === 'practice' ? 'text-primary-600' : 'text-slate-400'}`} />
              <div className="font-bold text-sm">
                {language === 'ar' ? 'تدريب' : 'Practice'}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {language === 'ar' ? 'الشرح بعد كل سؤال' : 'Instant rationale per question'}
              </div>
            </button>
            <button
              onClick={() => setMode('exam')}
              className={`p-4 rounded-xl text-center transition-all border-2 ${
                mode === 'exam'
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30'
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
            >
              <ClipboardCheck className={`w-8 h-8 mx-auto mb-2 ${mode === 'exam' ? 'text-primary-600' : 'text-slate-400'}`} />
              <div className="font-bold text-sm">
                {language === 'ar' ? 'امتحان' : 'Exam Simulation'}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {language === 'ar' ? 'بوقت محدد ونتيجة في الآخر' : 'Timed exam with final score breakdown'}
              </div>
            </button>
          </div>
        </div>

        {/* Difficulty */}
        <div>
          <label className="block font-semibold mb-2 text-sm">
            <Filter className="w-4 h-4 inline-block ml-1" />
            {language === 'ar' ? 'الصعوبة' : 'Difficulty'}
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'all', label: language === 'ar' ? 'الكل' : 'All', emoji: '📊' },
              { value: 'easy', label: language === 'ar' ? 'سهل' : 'Easy', emoji: '🟢' },
              { value: 'medium', label: language === 'ar' ? 'متوسط' : 'Medium', emoji: '🟡' },
              { value: 'hard', label: language === 'ar' ? 'صعب' : 'Hard', emoji: '🔴' },
            ].map((d) => (
              <button
                key={d.value}
                onClick={() => setDifficulty(d.value)}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  difficulty === d.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200'
                }`}
              >
                {d.emoji} {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Question Count */}
        <div>
          <label className="block font-semibold mb-2 text-sm">
            <Hash className="w-4 h-4 inline-block ml-1" />
            {t('quiz.select.count', 'عدد الأسئلة')}
          </label>
          <div className="flex flex-wrap gap-2">
            {[5, 10, 15, 20, 25, 30, 50].map((n) => (
              <button
                key={n}
                onClick={() => setQuestionCount(n)}
                className={`px-3.5 py-2 rounded-lg text-sm min-w-[3rem] font-medium transition-all ${
                  questionCount === n
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200'
                }`}
              >
                {n} {language === 'ar' ? 'سؤال' : 'Q'}
              </button>
            ))}
            {availableQuestions > 0 && (
              <button
                onClick={() => setQuestionCount(availableQuestions)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  questionCount === availableQuestions
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-800 dark:text-slate-200'
                }`}
              >
                {language === 'ar' ? `كل المتاح (${availableQuestions})` : `All (${availableQuestions})`}
              </button>
            )}
          </div>
        </div>

        {/* Time Limit (Exam mode) */}
        {mode === 'exam' && (
          <div>
            <label className="block font-semibold mb-2 text-sm">
              <Clock className="w-4 h-4 inline-block ml-1" />
              {language === 'ar' ? 'المدة (بالدقائق)' : 'Time Limit (Minutes)'}
            </label>
            <div className="flex flex-wrap gap-2">
              {[10, 15, 20, 30, 45, 60].map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeLimit(t)}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    timeLimit === t
                      ? 'bg-primary-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {t} {language === 'ar' ? 'د' : 'min'}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Subscription / Free Trial Status */}
        {selectedSubject && (
          isSubscribed ? (
            <div className="bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 rounded-xl p-3 flex items-center justify-between text-xs">
              <span className="text-green-800 dark:text-green-300 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                {language === 'ar'
                  ? 'المادة مفعلة بالكامل في اشتراكك (وصول غير محدود)'
                  : 'Course fully unlocked in your subscription (Unlimited access)'}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200">
                {language === 'ar' ? 'مفتوح بالكامل ✅' : 'Fully Unlocked ✅'}
              </span>
            </div>
          ) : (
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl p-3.5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  {language === 'ar' ? 'وضع التجربة المجانية (Free Trial)' : 'Free Trial Mode'}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 dark:bg-amber-900 text-amber-800 dark:text-amber-200">
                  {language === 'ar' ? `متاح حتى ${freeTrialLimit} أسئلة` : `Up to ${freeTrialLimit} Qs Free`}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-[11px]">
                {mode === 'exam'
                  ? (language === 'ar' ? '🔒 وضع الامتحان الشامل بعداد وقت متاح للمشتركين فقط.' : '🔒 Timed Exam mode is available for subscribers only.')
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
                <span className="text-slate-300">|</span>
                <Link
                  href="/pricing"
                  className="font-bold text-primary-600 hover:underline"
                >
                  {language === 'ar' ? 'الباقة الشاملة' : 'All-Access Pass'}
                </Link>
              </div>
            </div>
          )
        )}

        {/* Preview */}
        {selectedSubject && (
          <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {language === 'ar' ? 'الأسئلة المتاحة: ' : 'Available Questions: '}
              <strong className="text-primary-600">{availableQuestions}</strong>
              {' · '}
              {language === 'ar' ? 'سيتم اختيار: ' : 'Session questions: '}
              <strong className="text-primary-600">
                {effectiveQuestionCount}
              </strong>{' '}
              {language === 'ar' ? 'سؤال' : 'Questions'} {!isSubscribed && mode === 'practice' && (language === 'ar' ? '(تجربة مجانية)' : '(Free Trial)')}
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-xl text-sm text-center">
            {error}
          </div>
        )}

        {/* Start / Subscribe Button */}
        {!isSubscribed && mode === 'exam' ? (
          <Link
            href={`/pricing?subject=${selectedSubject}&plan=single_subject`}
            className="w-full text-center py-4 px-4 rounded-xl font-bold text-base bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg flex items-center justify-center gap-2"
          >
            <Lock className="w-5 h-5" />
            <span>
              {language === 'ar'
                ? `اشترك لفتح وضع الامتحانات (${subjectPrice} ج.م)`
                : `Upgrade to Unlock Exam Mode (${subjectPrice} EGP)`}
            </span>
          </Link>
        ) : (
          <button
            onClick={handleStart}
            disabled={!selectedSubject || availableQuestions === 0}
            className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5" />
            {mode === 'practice'
              ? !isSubscribed
                ? (language === 'ar'
                  ? `ابدأ التدريب المجاني (${effectiveQuestionCount} أسئلة)`
                  : `Start Free Practice (${effectiveQuestionCount} Qs)`)
                : (language === 'ar' ? 'ابدأ التدريب' : 'Start Practice')
              : (language === 'ar' ? 'ابدأ الامتحان' : 'Start Exam')}
          </button>
        )}
      </div>
    </div>
  );
}

export default function QuizSetupPage() {
  return (
    <Suspense fallback={<div className="max-w-2xl mx-auto p-12 text-center text-slate-500">جاري التحميل...</div>}>
      <QuizSetupForm />
    </Suspense>
  );
}
