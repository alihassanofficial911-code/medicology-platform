'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { BookOpen, ClipboardCheck, Settings2, ChevronDown, ChevronUp, Sparkles, Lock, CheckCircle2, Play, Video as VideoIcon, Clock } from 'lucide-react';
import { getDifficultyLabel, getFromStorage } from '@/lib/utils';
import ProgressBar from '@/components/ui/ProgressBar';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { PublicVideoInfo } from '@/lib/types';
import { placeholderVideos } from '@/lib/video/sample-videos';

export default function SubjectDetailPage() {
  const params = useParams();
  const subjectId = params.subjectId as string;
  const { language, t } = useLanguage();
  const { getSubjectById, getQuestionsBySubject, getQuestionsByChapter } = useContent();
  const { hasAccessToSubject, getSubjectFreeTrialCount, getSubjectPrice } = useSubscription();

  const subject = getSubjectById(subjectId);
  const isSubscribed = hasAccessToSubject(subjectId);
  const freeTrialCount = getSubjectFreeTrialCount(subjectId);
  const subjectPrice = getSubjectPrice(subjectId);

  const [showCustomExam, setShowCustomExam] = useState(false);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedCount, setSelectedCount] = useState<number>(10);
  const [selectedMode, setSelectedMode] = useState<'practice' | 'exam'>('practice');
  const [subjectVideos, setSubjectVideos] = useState<PublicVideoInfo[]>(() =>
    placeholderVideos
      .filter((v) => v.subjectId === subjectId && (v.isPublished || v.isPlaceholder))
      .map((v) => ({
        ...v,
        providerVideoId: v.isFreePreview ? v.providerVideoId : null,
        hasAccess: v.isFreePreview,
      }))
  );
  const [loadingVideos, setLoadingVideos] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function fetchVideos() {
      try {
        setLoadingVideos(true);
        const res = await fetch(`/api/videos?subjectId=${subjectId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success && isMounted) {
            setSubjectVideos(data.videos || []);
          }
        }
      } catch (err) {
        console.error('Error fetching subject videos:', err);
      } finally {
        if (isMounted) setLoadingVideos(false);
      }
    }
    fetchVideos();
    return () => {
      isMounted = false;
    };
  }, [subjectId]);

  if (!subject) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">😕</div>
        <h1 className="text-2xl font-bold mb-2">
          {language === 'ar' ? 'المادة غير موجودة' : 'Subject Not Found'}
        </h1>
        <p className="text-slate-500 mb-6">
          {language === 'ar' ? 'المادة اللي بتدور عليها مش متاحة حالياً' : 'The requested course is currently unavailable'}
        </p>
        <Link href="/subjects" className="btn-primary inline-block">
          {language === 'ar' ? 'العودة للمواد' : 'Back to Subjects'}
        </Link>
      </div>
    );
  }

  const subjectQuestions = getQuestionsBySubject(subjectId);
  const totalQuestions = Math.max(subjectQuestions.length, 300);

  const getProgress = () => {
    const history = getFromStorage<any[]>('quiz-history', []);
    const sessions = history.filter((h: any) => h.subjectId === subjectId);
    if (sessions.length === 0) return { solved: 0, accuracy: 0 };
    const totalSolved = sessions.reduce((sum: number, h: any) => sum + (h.totalQuestions || 0), 0);
    const avgScore = sessions.reduce((sum: number, h: any) => sum + (h.score || 0), 0) / sessions.length;
    return { solved: totalSolved, accuracy: Math.round(avgScore) };
  };

  const progress = getProgress();

  const toggleChapter = (chapterId: string) => {
    setSelectedChapters((prev) =>
      prev.includes(chapterId)
        ? prev.filter((c) => c !== chapterId)
        : [...prev, chapterId]
    );
  };

  const buildQuizUrl = (mode: string, chapter?: string) => {
    const params = new URLSearchParams();
    params.set('subject', subjectId);
    params.set('mode', mode);
    if (chapter) params.set('chapter', chapter);
    return `/quiz?${params.toString()}`;
  };

  const buildCustomQuizUrl = () => {
    const params = new URLSearchParams();
    params.set('subject', subjectId);
    params.set('mode', selectedMode);
    if (selectedChapters.length > 0) params.set('chapters', selectedChapters.join(','));
    if (selectedDifficulty !== 'all') params.set('difficulty', selectedDifficulty);
    params.set('count', selectedCount.toString());
    if (selectedMode === 'exam') params.set('time', '30');
    return `/quiz?${params.toString()}`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Subscription Banner */}
      {isSubscribed ? (
        <div className="mb-6 p-4 rounded-2xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-green-800 dark:text-green-300 font-bold">
            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
            <span>
              {language === 'ar'
                ? `هذه المادة مفعلة بالكامل في اشتراكك (أكثر من 300+ سؤال وحالة إكلينيكية مفتوحة بلا حدود)`
                : `This course is fully active in your subscription (Over 300+ clinical vignettes unlocked)`}
            </span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200 whitespace-nowrap">
            {language === 'ar' ? 'اشتراك نشط ✅' : 'Active Pass ✅'}
          </span>
        </div>
      ) : (
        <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-900 border border-amber-200 dark:border-amber-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">⭐</span>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <span>
                  {language === 'ar'
                    ? `أنت في وضع التجربة المجانية لكورس ${subject.nameAr}`
                    : `You are in Free Trial Mode for ${subject.nameEn}`}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  {language === 'ar'
                    ? `أول ${freeTrialCount} أسئلة مجانية للمادة`
                    : `${freeTrialCount} Free Questions / Course`}
                </span>
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {language === 'ar'
                  ? `يمكنك تجربة أول ${freeTrialCount} أسئلة في هذه المادة مجاناً. لفتح بنك الأسئلة بالكامل (أكثر من 300+ سؤال وحالة إكلينيكية) والامتحانات بعداد وقت، اشترك الآن.`
                  : `You can try up to ${freeTrialCount} questions for this course for free. Upgrade now to unlock all 300+ clinical questions and timed exams.`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Link
              href={`/pricing?subject=${subjectId}&plan=single_subject`}
              className="py-2.5 px-4 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-sm transition-all"
            >
              {language === 'ar' ? `اشترك في المادة (${subjectPrice} ج.م)` : `Unlock Course (${subjectPrice} EGP)`}
            </Link>
            <Link
              href="/pricing"
              className="py-2.5 px-3 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
            >
              {language === 'ar' ? 'الباقة الشاملة' : 'All-Access Pass'}
            </Link>
          </div>
        </div>
      )}

      {/* Subject Header */}
      <div className="card p-6 md:p-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="text-5xl">{subject.icon}</div>
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold">
              {language === 'ar' ? subject.nameAr : subject.nameEn}
            </h1>
            {language === 'ar' ? (
              <p className="text-lg text-slate-500 dark:text-slate-400">
                {subject.nameEn}
              </p>
            ) : (
              <p className="text-lg text-slate-500 dark:text-slate-400">
                Medical Curriculum · Year {subject.yearLevel}
              </p>
            )}
            <p className="text-sm font-semibold text-primary-700 dark:text-primary-300 mt-1">
              {language === 'ar'
                ? `أكثر من 300+ سؤال وحالة إكلينيكية · ${subject.chapters.length} أبواب · الفرقة ${subject.yearLevel}`
                : `Over 300+ Clinical Vignettes · ${subject.chapters.length} Chapters · Year ${subject.yearLevel}`}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={buildQuizUrl('practice')} className="btn-primary text-center text-sm">
              <BookOpen className="w-4 h-4 inline-block ml-1" />
              {language === 'ar' ? 'تدريب سريع' : 'Quick Practice'}
            </Link>
            <Link href={buildQuizUrl('exam')} className="btn-secondary text-center text-sm">
              <ClipboardCheck className="w-4 h-4 inline-block ml-1" />
              {language === 'ar' ? 'امتحان شامل' : 'Full Exam'}
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">{progress.solved}</div>
            <div className="text-xs text-slate-500">
              {language === 'ar' ? 'أسئلة محلولة' : 'Solved Questions'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">{progress.accuracy}%</div>
            <div className="text-xs text-slate-500">
              {language === 'ar' ? 'نسبة الصح' : 'Accuracy Rate'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">+{totalQuestions}</div>
            <div className="text-xs text-slate-500">
              {language === 'ar' ? 'سؤال إكلينيكي' : 'Clinical Questions'}
            </div>
          </div>
        </div>
      </div>

      {/* Video Lectures Section */}
      {subjectVideos.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <VideoIcon className="w-5 h-5 text-primary-600" />
              {language === 'ar' ? '🎥 شروحات ومحاضرات الفيديو السريرية' : '🎥 Clinical Video Lectures'}
            </h2>
            <span className="text-xs text-slate-500 font-medium">
              {subjectVideos.length} {language === 'ar' ? 'محاضرة متاحة' : 'lectures available'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjectVideos.map((vid) => (
              <div
                key={vid.id}
                className="card p-4 sm:p-5 flex flex-col justify-between hover:border-primary-400 dark:hover:border-primary-600 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    {vid.isFreePreview ? (
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        {language === 'ar' ? 'معاينة مجانية' : 'Free Preview'}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-primary-50 text-primary-700 dark:bg-primary-950/40 dark:text-primary-300 border border-primary-200 dark:border-primary-800">
                        {language === 'ar' ? 'مشمول بالاشتراك' : 'Subscribed'}
                      </span>
                    )}

                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      {Math.ceil(vid.durationSeconds / 60)} {language === 'ar' ? 'دقيقة' : 'min'}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-primary-600 transition-colors line-clamp-2 mb-1">
                    {language === 'ar' ? vid.titleAr : vid.titleEn}
                  </h3>

                  {vid.descriptionAr && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
                      {language === 'ar' ? vid.descriptionAr : vid.descriptionEn}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                  {vid.userProgress?.completed ? (
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {language === 'ar' ? 'مكتمل' : 'Completed'}
                    </span>
                  ) : vid.userProgress?.lastPositionSeconds ? (
                    <span className="text-xs text-slate-500">
                      {language === 'ar'
                        ? `تمت مشاهدة دقيقة ${Math.floor(vid.userProgress.lastPositionSeconds / 60)}`
                        : `Watched ${Math.floor(vid.userProgress.lastPositionSeconds / 60)}m`}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">
                      {language === 'ar' ? 'لم تبدأ بعد' : 'Not started'}
                    </span>
                  )}

                  <Link
                    href={`/videos/${vid.id}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors shadow-sm"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    {language === 'ar' ? 'شاهد المحاضرة' : 'Watch Lecture'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Chapters */}
      <h2 className="text-xl font-bold mb-4">
        {language === 'ar' ? '📖 الأبواب والفصول' : '📖 Chapters & Modules'}
      </h2>
      <div className="space-y-4 mb-8">
        {subject.chapters.map((chapter) => {
          const chapterQuestions = getQuestionsByChapter(subjectId, chapter.id);
          const chapterQCount = chapterQuestions.length;
          const calibratedQuestions = chapterQuestions.filter(
            (q) => q.difficultySource === 'calibrated' && (q.totalAttempts || 0) >= 30
          );
          const isCalibrated = calibratedQuestions.length > 0;
          const easyCount = calibratedQuestions.filter((q) => (q.calibratedDifficulty || q.difficulty) === 'easy').length;
          const mediumCount = calibratedQuestions.filter((q) => (q.calibratedDifficulty || q.difficulty) === 'medium').length;
          const hardCount = calibratedQuestions.filter((q) => (q.calibratedDifficulty || q.difficulty) === 'hard').length;

          return (
            <div key={chapter.id} className="card p-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex-1">
                  <h3 className="font-bold text-base">
                    {language === 'ar' ? chapter.nameAr : chapter.nameEn}
                  </h3>
                  {language === 'ar' ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {chapter.nameEn}
                    </p>
                  ) : null}
                  <div className="flex flex-wrap gap-2 mt-2 items-center">
                    {isCalibrated ? (
                      <>
                        <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full">
                          {language === 'ar' ? `سهل (معاير): ${easyCount}` : `Easy (Calibrated): ${easyCount}`}
                        </span>
                        <span className="text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 px-2 py-0.5 rounded-full">
                          {language === 'ar' ? `متوسط (معاير): ${mediumCount}` : `Medium (Calibrated): ${mediumCount}`}
                        </span>
                        <span className="text-xs bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 px-2 py-0.5 rounded-full">
                          {language === 'ar' ? `صعب (معاير): ${hardCount}` : `Hard (Calibrated): ${hardCount}`}
                        </span>
                      </>
                    ) : (
                      <span className="text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                        {language === 'ar'
                          ? 'صعوبة تقديرية (قيد المعايرة من محاولات الطلاب)'
                          : 'Heuristic difficulty (under student calibration)'}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-center px-4">
                  <div className="text-base font-bold text-primary-600">
                    {language === 'ar' ? `+${Math.max(chapterQCount, 50)}` : `${Math.max(chapterQCount, 50)}+`}
                  </div>
                  <div className="text-xs text-slate-500 whitespace-nowrap">
                    {language === 'ar' ? 'سؤال إكلينيكي' : 'Clinical Qs'}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={buildQuizUrl('practice', chapter.id)}
                    className="px-4 py-2 text-sm rounded-lg bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors"
                  >
                    {language === 'ar' ? 'تدريب' : 'Practice'}
                  </Link>
                  <Link
                    href={buildQuizUrl('exam', chapter.id)}
                    className="px-4 py-2 text-sm rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    {language === 'ar' ? 'امتحان' : 'Exam'}
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Video Lectures & Study Materials Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <VideoIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {language === 'ar'
                ? '🎬 المحاضرات المرئية والملخصات المرفقة (Video Lectures & High-Yield PDFs)'
                : '🎬 Video Lectures & High-Yield Study Materials'}
            </h2>
          </div>
          <Link
            href="/videos"
            className="text-xs text-primary-600 hover:text-primary-700 font-bold inline-flex items-center gap-1"
          >
            {language === 'ar' ? 'عرض مكتبة جميع المواد ←' : 'Browse All Subjects Hub →'}
          </Link>
        </div>

        {subjectVideos.length === 0 ? (
          <div className="card p-6 text-center text-slate-500 text-sm">
            {language === 'ar'
              ? 'المحاضرات التفاعلية لهذه المادة قيد التجهيز والمونتاج الطبي وستتاح قريباً.'
              : 'Interactive video lectures for this subject are currently under production.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjectVideos.map((vid) => {
              const isAccessible = vid.isFreePreview || isSubscribed;
              const mins = Math.ceil((vid.durationSeconds || 0) / 60);

              return (
                <div
                  key={vid.id}
                  className="card p-4 flex flex-col justify-between hover:border-primary-400 dark:hover:border-primary-600 transition-all group"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      {vid.isFreePreview ? (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500 text-white shadow-sm">
                          معاينة مجانية 🆓
                        </span>
                      ) : isSubscribed ? (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-primary-600 text-white shadow-sm flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> مشمول باشتراكك
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500 text-slate-950 shadow-sm flex items-center gap-1">
                          <Lock className="w-3 h-3" /> للمشتركين
                        </span>
                      )}

                      <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                        <Clock className="w-3 h-3" />
                        {mins} دقيقة
                      </span>
                    </div>

                    <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white line-clamp-2 group-hover:text-primary-600 transition-colors">
                      {vid.titleAr}
                    </h3>
                    <h4 className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {vid.titleEn}
                    </h4>

                    {/* Rich Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {vid.lectureNotes && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800">
                          📝 ملخص سريري
                        </span>
                      )}
                      {(() => {
                        const realAtts = (vid.attachments || []).filter(
                          (a: any) => Boolean(a.url && a.url.trim().length > 0) || Boolean(a.content && a.content.trim().length > 20)
                        );
                        if (realAtts.length === 0) return null;
                        return (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            📄 {realAtts.length} {language === 'ar' ? 'ملفات PDF' : 'PDF Files'}
                          </span>
                        );
                      })()}
                      {vid.quickQuestions && vid.quickQuestions.length > 0 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                          🎯 أسئلة تطبيقية
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      href={`/videos/${vid.id}`}
                      className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                        isAccessible
                          ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{isAccessible ? 'مشاهدة المحاضرة والملخص' : 'تصفح المحاضرة (اشتراك)'}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Custom Exam Setup */}
      <div className="card p-5">
        <button
          onClick={() => setShowCustomExam(!showCustomExam)}
          className="flex items-center justify-between w-full"
        >
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-bold">
              {language === 'ar' ? '⚙️ إعداد امتحان مخصص' : '⚙️ Custom Exam Configuration'}
            </h2>
          </div>
          {showCustomExam ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {showCustomExam && (
          <div className="mt-6 space-y-6 animate-fade-in-up">
            {/* Chapter Selection */}
            <div>
              <label className="block font-semibold mb-2">
                {language === 'ar' ? 'اختر الأبواب:' : 'Select Chapters / Modules:'}
              </label>
              <div className="flex flex-wrap gap-2">
                {subject.chapters.map((ch) => (
                  <button
                    key={ch.id}
                    onClick={() => toggleChapter(ch.id)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                      selectedChapters.includes(ch.id)
                        ? 'bg-primary-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {language === 'ar' ? ch.nameAr : ch.nameEn}
                  </button>
                ))}
              </div>
              {selectedChapters.length === 0 && (
                <p className="text-xs text-slate-400 mt-1">
                  {language === 'ar' ? 'لو ما اخترتش حاجة هيتحط كل الأبواب' : 'If none selected, all chapters will be included'}
                </p>
              )}
            </div>

            {/* Difficulty */}
            <div>
              <label className="block font-semibold mb-2">
                {language === 'ar' ? 'الصعوبة:' : 'Difficulty:'}
              </label>
              <div className="flex gap-2">
                {[
                  { value: 'all', label: language === 'ar' ? 'الكل' : 'All' },
                  { value: 'easy', label: language === 'ar' ? 'سهل' : 'Easy' },
                  { value: 'medium', label: language === 'ar' ? 'متوسط' : 'Medium' },
                  { value: 'hard', label: language === 'ar' ? 'صعب' : 'Hard' },
                ].map((d) => (
                  <button
                    key={d.value}
                    onClick={() => setSelectedDifficulty(d.value)}
                    className={`px-4 py-2 rounded-lg text-sm transition-all ${
                      selectedDifficulty === d.value
                        ? 'bg-primary-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-700'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Count */}
            <div>
              <label className="block font-semibold mb-2">
                {language === 'ar' ? 'عدد الأسئلة:' : 'Number of Questions:'}
              </label>
              <div className="flex gap-2 flex-wrap">
                {[5, 10, 15, 20, 25, 30].map((n) => (
                  <button
                    key={n}
                    onClick={() => setSelectedCount(n)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedCount === n
                        ? 'bg-primary-600 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                {totalQuestions > 0 && (
                  <button
                    onClick={() => setSelectedCount(totalQuestions)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedCount === totalQuestions
                        ? 'bg-primary-600 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
                    }`}
                  >
                    {language === 'ar' ? `الكل (${totalQuestions})` : `All (${totalQuestions})`}
                  </button>
                )}
              </div>
            </div>

            {/* Mode */}
            <div>
              <label className="block font-semibold mb-2">
                {language === 'ar' ? 'الوضع:' : 'Mode:'}
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedMode('practice')}
                  className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
                    selectedMode === 'practice'
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-slate-100 dark:bg-slate-700'
                  }`}
                >
                  {language === 'ar' ? '📖 تدريب' : '📖 Practice'}
                </button>
                <button
                  onClick={() => setSelectedMode('exam')}
                  className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
                    selectedMode === 'exam'
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-slate-100 dark:bg-slate-700'
                  }`}
                >
                  {language === 'ar' ? '📝 امتحان' : '📝 Exam'}
                </button>
              </div>
            </div>

            <Link
              href={buildCustomQuizUrl()}
              className="btn-primary w-full text-center block"
            >
              {language === 'ar'
                ? `ابدأ (${selectedCount} سؤال - ${selectedMode === 'practice' ? 'تدريب' : 'امتحان'})`
                : `Start (${selectedCount} Questions - ${selectedMode === 'practice' ? 'Practice' : 'Exam'})`}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
