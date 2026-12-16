'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  BookOpen,
  ClipboardCheck,
  Settings2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  CheckCircle2,
  FileText,
  Download,
  ExternalLink,
  HelpCircle,
  Video as VideoIcon,
  FolderOpen,
  Layers,
  X,
  Eye,
} from 'lucide-react';
import { getDifficultyLabel, getFromStorage } from '@/lib/utils';
import ProgressBar from '@/components/ui/ProgressBar';
import { useLanguage } from '@/context/LanguageContext';
import { sanitizeSafeUrl } from '@/lib/utils';
import { useContent } from '@/context/ContentContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { useAuth } from '@/context/AuthContext';
import LotusVerificationBanner from '@/components/lotus/LotusVerificationBanner';
import { isActiveLotusDepartment } from '@/lib/sample-data';
import { PublicVideoInfo } from '@/lib/types';

// In-memory client cache to guarantee 0ms instant transitions between subjects
const lecturesClientCache: Record<string, PublicVideoInfo[]> = {};

export default function SubjectDetailPage() {
  const params = useParams();
  const subjectId = params.subjectId as string;
  const { language, t } = useLanguage();
  const { getSubjectById, getQuestionsBySubject, getQuestionsByChapter, countsBySubject } = useContent();
  const { hasAccessToSubject, getSubjectFreeTrialCount, getSubjectPrice } = useSubscription();
  const { user } = useAuth();

  const isAr = language === 'ar';
  const subject = getSubjectById(subjectId);
  const isSubscribed = hasAccessToSubject(subjectId);
  const freeTrialCount = getSubjectFreeTrialCount(subjectId);
  const subjectPrice = getSubjectPrice(subjectId);

  const [showCustomExam, setShowCustomExam] = useState(false);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedCount, setSelectedCount] = useState<number>(10);
  const [selectedMode, setSelectedMode] = useState<'practice' | 'exam'>('practice');

  // Lectures & Files State - initialized from client cache for 0ms navigation
  const [lectures, setLectures] = useState<PublicVideoInfo[]>(() => lecturesClientCache[subjectId] || []);
  const [loadingLectures, setLoadingLectures] = useState(!lecturesClientCache[subjectId]);
  const [fileFilterChapter, setFileFilterChapter] = useState<string>('all');
  const [previewFile, setPreviewFile] = useState<{ title: string; url: string; type?: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (previewFile) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [previewFile]);

  // Fetch subject-specific lectures on-demand (lightweight ~3KB instead of 400KB bundle)
  useEffect(() => {
    let isCancelled = false;
    async function fetchSubjectLectures() {
      if (lecturesClientCache[subjectId]) {
        setLectures(lecturesClientCache[subjectId]);
        setLoadingLectures(false);
      }
      try {
        const res = await fetch(`/api/videos?subjectId=${encodeURIComponent(subjectId)}`);
        if (res.ok) {
          const json = await res.json();
          if (!isCancelled && json.success && Array.isArray(json.videos)) {
            lecturesClientCache[subjectId] = json.videos;
            setLectures(json.videos);
          }
        }
      } catch (e) {
        console.warn('Failed to load live lectures:', e);
      } finally {
        if (!isCancelled) setLoadingLectures(false);
      }
    }

    fetchSubjectLectures();
    return () => {
      isCancelled = true;
    };
  }, [subjectId, isSubscribed]);

  // Aggregate all files and attachments across subject lectures
  const allSubjectFiles = useMemo(() => {
    const list: Array<{
      id: string;
      title: string;
      lectureTitle: string;
      lectureId: string;
      chapterId?: string;
      url: string;
      type?: string;
      size?: string;
    }> = [];

    // Subject-level and chapter-level PDF handouts uploaded by Admin
    if (subject && Array.isArray(subject.attachments)) {
      subject.attachments.forEach((att, idx) => {
        const url = sanitizeSafeUrl(att.url);
        if (!url) return;
        list.push({
          id: `sub-${subject.id}-att-${att.id || idx}`,
          title: att.title || (isAr ? 'مذكرة المقرر (PDF)' : 'Course Handout (PDF)'),
          lectureTitle: isAr ? 'ملف عام للمادة' : 'Course-wide Handout',
          lectureId: '',
          chapterId: undefined,
          url,
          type: att.type || 'pdf',
          size: att.size || 'PDF',
        });
      });
    }

    if (subject && Array.isArray(subject.chapters)) {
      subject.chapters.forEach((ch) => {
        if (Array.isArray(ch.attachments)) {
          ch.attachments.forEach((att, idx) => {
            const url = sanitizeSafeUrl(att.url);
            if (!url) return;
            list.push({
              id: `ch-${ch.id}-att-${att.id || idx}`,
              title: att.title || (isAr ? 'مذكرة الوحدة (PDF)' : 'Unit Handout (PDF)'),
              lectureTitle: isAr ? ch.nameAr : ch.nameEn,
              lectureId: '',
              chapterId: ch.id,
              url,
              type: att.type || 'pdf',
              size: att.size || 'PDF',
            });
          });
        }
      });
    }

    lectures.forEach((lec) => {
      if (Array.isArray(lec.attachments)) {
        lec.attachments.forEach((att, idx) => {
          list.push({
            id: `${lec.id}-att-${idx}`,
            title: att.title || (isAr ? 'ملزمة المحاضرة (PDF)' : 'Lecture Handout (PDF)'),
            lectureTitle: isAr ? lec.titleAr : (lec.titleEn || lec.titleAr),
            lectureId: lec.id,
            chapterId: lec.chapterId,
            url: sanitizeSafeUrl(att.url) || '#',
            type: att.type || 'pdf',
            size: att.size || '2.4 MB',
          });
        });
      }
    });

    return list;
  }, [lectures, subject, isAr]);

  const filteredFiles = useMemo(() => {
    if (fileFilterChapter === 'all') return allSubjectFiles;
    return allSubjectFiles.filter((f) => f.chapterId === fileFilterChapter);
  }, [allSubjectFiles, fileFilterChapter]);

  if (!subject) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">😕</div>
        <h1 className="text-2xl font-bold mb-2">
          {isAr ? 'المادة غير موجودة' : 'Subject Not Found'}
        </h1>
        <p className="text-slate-500 mb-6">
          {isAr ? 'المادة اللي بتدور عليها مش متاحة حالياً' : 'The requested course is currently unavailable'}
        </p>
        <Link href="/subjects" className="btn-primary inline-block">
          {isAr ? 'العودة للمواد' : 'Back to Subjects'}
        </Link>
      </div>
    );
  }

  const isLotusSubject = subject.facultyType === 'applied_health_lotus';
  const isDisabledLotusDept =
    isLotusSubject &&
    Boolean(subject.departmentId && subject.departmentId !== 'shared' && !isActiveLotusDepartment(subject.departmentId)) &&
    user?.role !== 'admin';

  if (isDisabledLotusDept) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14 text-center space-y-4">
        <div className="text-5xl">🔒</div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">
          {isAr
            ? 'هذا القسم التخصصي قيد التجهيز وسيُفتح قريباً'
            : 'This Specialized Department Will Open Soon'}
        </h1>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          {isAr
            ? 'المتاح حالياً لطلاب جامعة اللوتس بالمنيا هو قسم تكنولوجيا علوم الأشعة والتصوير الطبي والفرقة الأولى المشتركة.'
            : 'Currently active at Lotus University (LUM) is Radiology & Medical Imaging Technology alongside Year 1 foundational courses.'}
        </p>
        <Link href="/subjects" className="btn-primary inline-block text-sm px-6 py-2.5">
          {isAr ? 'العودة للمواد المتاحة' : 'Back to Available Courses'}
        </Link>
      </div>
    );
  }

  const isAuthorizedLotusViewer =
    !isLotusSubject ||
    user?.role === 'admin' ||
    (user?.facultyType === 'applied_health_lotus' &&
      user?.verificationStatus === 'verified');

  if (isLotusSubject && !isAuthorizedLotusViewer) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-6">
        {user?.facultyType === 'applied_health_lotus' ? (
          <LotusVerificationBanner />
        ) : (
          <div className="card p-8 text-center rounded-3xl border border-indigo-200 dark:border-indigo-800 space-y-4">
            <div className="text-5xl">🏛️</div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">
              {isAr
                ? 'برنامج جامعة اللوتس بالمنيا'
                : 'Lotus University Program'}
            </h1>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              {isAr
                ? 'للوصول إلى مقررات كلية تكنولوجيا العلوم الصحية التطبيقية، يرجى إنشاء حساب وإتمام توثيق الهوية الجامعية.'
                : 'Access to Applied Health Sciences courses requires registration and University ID Verification.'}
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <Link href="/register" className="btn-primary text-sm px-6 py-2.5">
                {isAr ? 'التسجيل وتوثيق الهوية الجامعية' : 'Register & Verify University ID'}
              </Link>
              <Link href="/subjects" className="btn-secondary text-sm px-6 py-2.5">
                {isAr ? 'العودة للمواد' : 'Back to Subjects'}
              </Link>
            </div>
          </div>
        )}
      </div>
    );
  }

  const subjectQuestions = getQuestionsBySubject(subjectId);
  const totalQuestions = isLotusSubject
    ? (countsBySubject[subjectId] ?? subjectQuestions.length ?? 0)
    : Math.max(countsBySubject[subjectId] ?? subjectQuestions.length, 300);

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
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 animate-fade-in" dir={isAr ? 'rtl' : 'ltr'}>
      {/* Subscription Banner */}
      {isSubscribed ? (
        <div className="p-4 rounded-2xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-green-800 dark:text-green-300 font-bold">
            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
            <span>
              {isAr
                ? 'هذه المادة مفعلة بالكامل في اشتراكك (أكثر من 300+ سؤال وحالة إكلينيكية ومحاضرات وملازم مفتوحة)'
                : 'This course is fully active in your subscription (Over 300+ clinical vignettes, notes & handouts unlocked)'}
            </span>
          </div>
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-green-600 text-white font-bold text-[10px]">
            {isAr ? 'مشترك نشط' : 'Active Pass'}
          </span>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs">
            <span className="font-bold text-primary-800 dark:text-primary-300">
              {isAr ? 'تجربة مجانية متاحة:' : 'Free Preview Available:'}
            </span>{' '}
            <span className="text-slate-600 dark:text-slate-400">
              {isAr
                ? `يمكنك حل حتى ${freeTrialCount} أسئلة مجانية وتصفح ملخصات المحاضرات بدون اشتراك.`
                : `You can practice up to ${freeTrialCount} free trial questions and browse clinical summaries.`}
            </span>
          </div>
          <Link
            href={`/pricing?subject=${subjectId}`}
            className="btn-primary text-xs py-2 px-4 whitespace-nowrap self-start sm:self-auto flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isAr ? `فتح المادة بالكامل (${subjectPrice} ج.م)` : `Unlock Full Course (${subjectPrice} EGP)`}</span>
          </Link>
        </div>
      )}

      {/* Course Header Banner */}
      <div className="card p-6 bg-gradient-to-r from-primary-500/10 via-teal-500/5 to-transparent border-primary-200/60 dark:border-primary-800/60">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="text-5xl">{subject.icon}</div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="badge-primary text-xs font-bold">
                {isAr
                  ? subject.yearLevel === 6
                    ? 'الامتياز وEMLE'
                    : `الفرقة ${subject.yearLevel}`
                  : subject.yearLevel === 6
                    ? 'Internship & EMLE'
                    : `Year ${subject.yearLevel}`}
              </span>
              <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {subject.chapters.length} {isAr ? 'أبواب سريرية' : 'Modules'}
              </span>
              {lectures.length > 0 && (
                <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-primary-100 dark:bg-primary-950 text-primary-700 dark:text-primary-300">
                  {lectures.length} {isAr ? 'محاضرة متكاملة' : 'Lectures'}
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {isAr ? subject.nameAr : subject.nameEn}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {isAr ? subject.nameEn : (subject.nameAr !== subject.nameEn ? subject.nameAr : '')}
            </p>
          </div>
          <div className="flex flex-col gap-2 w-full sm:w-auto">
            {totalQuestions > 0 ? (
              <>
                <Link
                  href={buildQuizUrl('practice')}
                  className="btn-primary text-center flex items-center justify-center gap-2 text-sm shadow-md"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{isAr ? 'بدء تدريب شامل' : 'Start Full Practice'}</span>
                </Link>
                <Link
                  href={buildQuizUrl('exam')}
                  className="btn-secondary text-center flex items-center justify-center gap-2 text-sm"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>{isAr ? 'امتحان محاكاة' : 'Mock Exam'}</span>
                </Link>
              </>
            ) : (
              <div className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 text-center">
                {isAr
                  ? 'يجري تحديث محتوى هذا المقرر وإضافة الأسئلة تباعاً'
                  : 'Course content and questions are being updated progressively'}
              </div>
            )}
          </div>
        </div>

        {/* Progress & Questions Counter */}
        <div className={`grid ${lectures.length > 0 || isLotusSubject ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-4 mt-6 pt-6 border-t border-slate-200 dark:border-slate-700/60 text-center`}>
          <div>
            <div className="text-xl font-black text-primary-600">
              {isLotusSubject ? totalQuestions : `${totalQuestions}+`}
            </div>
            <div className="text-xs text-slate-500">
              {isLotusSubject
                ? isAr
                  ? 'أسئلة المقرر'
                  : 'Questions'
                : isAr
                ? 'سؤال إكلينيكي'
                : 'Clinical Questions'}
            </div>
          </div>
          {(lectures.length > 0 || isLotusSubject) && (
            <>
              <div>
                <div className="text-xl font-black text-teal-600">{lectures.length}</div>
                <div className="text-xs text-slate-500">{isAr ? 'محاضرات وملخصات' : 'Lectures & Notes'}</div>
              </div>
              <div>
                <div className="text-xl font-black text-amber-600">{allSubjectFiles.length}</div>
                <div className="text-xs text-slate-500">{isAr ? 'مذكرات وملفات PDF' : 'PDF Handouts'}</div>
              </div>
            </>
          )}
          {!isLotusSubject && lectures.length === 0 && (
            <div>
              <div className="text-xl font-black text-teal-600">{subject.chapters.length}</div>
              <div className="text-xs text-slate-500">{isAr ? 'أبواب سريرية' : 'Clinical Modules'}</div>
            </div>
          )}
          <div>
            <div className="text-xl font-black text-emerald-600">{progress.accuracy}%</div>
            <div className="text-xs text-slate-500">{isAr ? 'نسبة الدقة' : 'Your Accuracy'}</div>
          </div>
        </div>
      </div>

      {/* SECTION 1: Subject Files & Study Summaries Library (Only shown when files exist) */}
      {allSubjectFiles.length > 0 && (
      <div className="card p-6 border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-6 h-6 text-primary-600" />
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {isAr ? '📂 مكتبة ملفات وملازم المادة' : '📂 Course Handouts & Study Library'}
              </h2>
              <p className="text-xs text-slate-500">
                {isAr
                  ? 'ملازم PDF، ملخصات سريعة، ومخططات سريرية عالية الأهمية قابلة للتحميل والمعاينة الفورية.'
                  : 'Downloadable PDF handouts, clinical flowcharts, and high-yield study notes.'}
              </p>
            </div>
          </div>

          {/* Chapter Filter for Files */}
          {subject.chapters.length > 1 && (
            <select
              value={fileFilterChapter}
              onChange={(e) => setFileFilterChapter(e.target.value)}
              className="text-xs bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200"
            >
              <option value="all">
                {isAr ? `كل الأبواب (${allSubjectFiles.length} ملف)` : `All Modules (${allSubjectFiles.length} files)`}
              </option>
              {subject.chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {isAr ? ch.nameAr : ch.nameEn}
                </option>
              ))}
            </select>
          )}
        </div>

        {filteredFiles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {filteredFiles.map((file) => (
              <div
                key={file.id}
                className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-850 hover:border-primary-400 dark:hover:border-primary-600 transition-all flex flex-col justify-between gap-3 group"
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                    PDF
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate" title={file.title}>
                      {file.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5" title={file.lectureTitle}>
                      {file.lectureTitle}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5 text-[10px] text-slate-400">
                      <span>{file.size}</span>
                      <span>•</span>
                      <span className="text-emerald-600 font-semibold">{isAr ? 'جاهز للتحميل' : 'Ready'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                  <button
                    onClick={() => setPreviewFile(file)}
                    className="flex-1 py-1.5 px-2.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5 text-primary-600" />
                    <span>{isAr ? 'معاينة' : 'Preview'}</span>
                  </button>
                  <a
                    href={sanitizeSafeUrl(file.url) || '#'}
                    download
                    className="py-1.5 px-3 rounded-lg text-xs font-bold bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800 hover:bg-primary-100 transition-colors flex items-center gap-1"
                    title={isAr ? 'تحميل مباشر' : 'Direct Download'}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تحميل' : 'Download'}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-slate-500 bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
            <FileText className="w-8 h-8 mx-auto text-slate-400 mb-2 opacity-50" />
            <p className="text-xs font-medium">
              {isAr ? 'لا توجد ملفات مرفقة لهذا الباب حالياً.' : 'No files attached to this module currently.'}
            </p>
          </div>
        )}
      </div>
      )}

      {/* SECTION 2: Course Lectures — Step-by-Step Study Cards (Only shown when lectures exist) */}
      {lectures.length > 0 && (
      <div className="card p-6 border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-6 h-6 text-teal-600" />
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {isAr ? '📚 محاضرات المادة المتكاملة (ملخصات سريرية وملازم)' : '📚 Course Study Lectures — High-Yield Hub'}
              </h2>
              <p className="text-xs text-slate-500">
                {isAr
                  ? 'محاضرات دراسية متسلسلة لكل باب: ملخص مكتوب، نقاط ذهبية للامتحان، ملفات PDF، وأسئلة استدعاء فوري.'
                  : 'Step-by-step lecture cards: written summaries, exam pearls, handouts, and quick recall quizzes.'}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 self-start sm:self-auto">
            {lectures.length} {isAr ? 'محاضرة دراسية' : 'Lectures'}
          </span>
        </div>

        <div className="space-y-4">
          {lectures.map((lec, index) => {
            const hasVideoVisible = Boolean(lec.showVideo);
            const rawNotes = lec.lectureNotes || (isAr ? lec.descriptionAr : lec.descriptionEn) || '';
            const notesPreview = rawNotes.length > 180 ? rawNotes.slice(0, 180) + '...' : rawNotes;

            return (
              <div
                key={lec.id}
                className="p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md transition-all space-y-3.5"
              >
                {/* Header row: Order badge, Title, and Video indicator */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-primary-100 dark:bg-primary-900/60 text-primary-700 dark:text-primary-300 text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                      #{index + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                          {lec.chapterId || subjectId}
                        </span>
                        {hasVideoVisible ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                            <VideoIcon className="w-3 h-3" />
                            <span>{isAr ? 'فيديو متاح' : 'Video Active'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                            <BookOpen className="w-3 h-3 text-primary-600" />
                            <span>{isAr ? 'ملخص وملازم مكتوبة' : 'Notes & Handouts'}</span>
                          </span>
                        )}
                        {lec.isFreePreview && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 border border-emerald-200">
                            {isAr ? 'معاينة مجانية' : 'Free Preview'}
                          </span>
                        )}
                      </div>
                      <h3 className="font-extrabold text-base text-slate-900 dark:text-white mt-1">
                        {isAr ? lec.titleAr : (lec.titleEn || lec.titleAr)}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {isAr ? lec.titleEn : (lec.titleAr !== lec.titleEn ? lec.titleAr : '')}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 flex items-center gap-2 self-start sm:self-auto font-mono">
                    <span>⏱️ {Math.ceil((lec.durationSeconds || 900) / 60)} {isAr ? 'دقيقة' : 'min'}</span>
                  </div>
                </div>

                {/* Clinical Notes Excerpt */}
                {notesPreview && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span className="font-bold text-primary-600 inline-block ml-1">
                      💡 {isAr ? 'النقاط الذهبية والملخص:' : 'Clinical High-Yield:'}
                    </span>{' '}
                    <span>{notesPreview}</span>
                  </div>
                )}

                {/* Badges: Attachments & Quick Recall Questions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {lec.attachments && lec.attachments.length > 0 && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                        <span className="px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800/60 font-semibold flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5" />
                          <span>{lec.attachments.length} {isAr ? 'ملازم PDF' : 'PDFs'}</span>
                        </span>
                      </div>
                    )}

                    {lec.quickQuestions && lec.quickQuestions.length > 0 && (
                      <span className="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/60 text-xs font-semibold flex items-center gap-1">
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>{lec.quickQuestions.length} {isAr ? 'سؤال تثبيت فوري' : 'Recall MCQs'}</span>
                      </span>
                    )}
                  </div>

                  {/* Actions: Hub Detail Link */}
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/videos/${lec.id}`}
                      className="btn-primary text-xs py-2 px-4 font-bold flex items-center gap-1.5 shadow-sm"
                    >
                      <span>{isAr ? 'تصفح المحاضرة والملخص' : 'Open Lecture Hub'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      )}

      {/* SECTION 3: Chapters & Modules */}
      <h2 className="text-xl font-bold">
        {isAr ? '📖 الأبواب والفصول الإكلينيكية' : '📖 Chapters & Modules'}
      </h2>
      <div className="space-y-4">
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
                    {isAr ? chapter.nameAr : chapter.nameEn}
                  </h3>
                  {isAr ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {chapter.nameEn}
                    </p>
                  ) : null}
                  <div className="flex flex-wrap gap-2 mt-2 items-center">
                    {isCalibrated ? (
                      <>
                        <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full">
                          {isAr ? `سهل (معاير): ${easyCount}` : `Easy (Calibrated): ${easyCount}`}
                        </span>
                        <span className="text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 px-2 py-0.5 rounded-full">
                          {isAr ? `متوسط (معاير): ${mediumCount}` : `Medium (Calibrated): ${mediumCount}`}
                        </span>
                        <span className="text-xs bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 px-2 py-0.5 rounded-full">
                          {isAr ? `صعب (معاير): ${hardCount}` : `Hard (Calibrated): ${hardCount}`}
                        </span>
                      </>
                    ) : (
                      <span className="text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                        {isAr
                          ? 'صعوبة تقديرية (قيد المعايرة من محاولات الطلاب)'
                          : 'Heuristic difficulty (under student calibration)'}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-center px-4">
                  <div className="text-base font-bold text-primary-600">
                    {isLotusSubject ? chapterQCount : `+${Math.max(chapterQCount, 50)}`}
                  </div>
                  <div className="text-xs text-slate-500 whitespace-nowrap">
                    {isAr ? 'أسئلة' : 'Questions'}
                  </div>
                </div>
                <div className="flex gap-2">
                  {(!isLotusSubject || chapterQCount > 0) ? (
                    <>
                      <Link
                        href={buildQuizUrl('practice', chapter.id)}
                        className="px-4 py-2 text-sm rounded-lg bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors"
                      >
                        {isAr ? 'تدريب' : 'Practice'}
                      </Link>
                      <Link
                        href={buildQuizUrl('exam', chapter.id)}
                        className="px-4 py-2 text-sm rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                      >
                        {isAr ? 'امتحان' : 'Exam'}
                      </Link>
                    </>
                  ) : (
                    <span className="px-3 py-1.5 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 font-semibold">
                      {isAr ? 'قريباً' : 'Coming Soon'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* SECTION 4: Custom Exam Setup */}
      <div className="card p-5">
        <button
          onClick={() => setShowCustomExam(!showCustomExam)}
          className="flex items-center justify-between w-full"
        >
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-bold">
              {isAr ? '⚙️ إعداد امتحان مخصص' : '⚙️ Custom Exam Configuration'}
            </h2>
          </div>
          {showCustomExam ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {showCustomExam && (
          <div className="mt-6 space-y-6 animate-fade-in-up">
            {/* Chapter Selection */}
            <div>
              <label className="block font-semibold mb-2">
                {isAr ? 'اختر الأبواب:' : 'Select Chapters / Modules:'}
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
                    {isAr ? ch.nameAr : ch.nameEn}
                  </button>
                ))}
              </div>
              {selectedChapters.length === 0 && (
                <p className="text-xs text-slate-400 mt-1">
                  {isAr ? 'لو ما اخترتش حاجة هيتحط كل الأبواب' : 'If none selected, all chapters will be included'}
                </p>
              )}
            </div>

            {/* Difficulty */}
            <div>
              <label className="block font-semibold mb-2">
                {isAr ? 'الصعوبة:' : 'Difficulty:'}
              </label>
              <div className="flex gap-2">
                {[
                  { value: 'all', label: isAr ? 'الكل' : 'All' },
                  { value: 'easy', label: isAr ? 'سهل' : 'Easy' },
                  { value: 'medium', label: isAr ? 'متوسط' : 'Medium' },
                  { value: 'hard', label: isAr ? 'صعب' : 'Hard' },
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
                {isAr ? 'عدد الأسئلة:' : 'Number of Questions:'}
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
                    {isAr ? `الكل (${totalQuestions})` : `All (${totalQuestions})`}
                  </button>
                )}
              </div>
            </div>

            {/* Mode */}
            <div>
              <label className="block font-semibold mb-2">
                {isAr ? 'الوضع:' : 'Mode:'}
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
                  {isAr ? '📖 تدريب' : '📖 Practice'}
                </button>
                <button
                  onClick={() => setSelectedMode('exam')}
                  className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
                    selectedMode === 'exam'
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-slate-100 dark:bg-slate-700'
                  }`}
                >
                  {isAr ? '📝 امتحان' : '📝 Exam'}
                </button>
              </div>
            </div>

            <Link
              href={buildCustomQuizUrl()}
              className="btn-primary w-full text-center block"
            >
              {isAr
                ? `ابدأ (${selectedCount} سؤال - ${selectedMode === 'practice' ? 'تدريب' : 'امتحان'})`
                : `Start (${selectedCount} Questions - ${selectedMode === 'practice' ? 'Practice' : 'Exam'})`}
            </Link>
          </div>
        )}
      </div>

      {/* File Preview Modal (Mounted via Portal in document.body for true viewport centering) */}
      {previewFile && mounted && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-red-500" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white truncate max-w-md">
                  {previewFile.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewFile(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 text-center bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-600 mx-auto flex items-center justify-center font-bold text-xl shadow-inner">
                PDF
              </div>
              <h4 className="font-extrabold text-slate-900 dark:text-white">
                {previewFile.title}
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                {isAr
                  ? 'هذا الملف السريري متاح للتحميل والقراءة المباشرة على جهازك أو طباعته للمذاكرة السريعة.'
                  : 'This clinical file is ready for direct download, offline reading, or printing.'}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setPreviewFile(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
              <a
                href={sanitizeSafeUrl(previewFile.url) || '#'}
                download
                className="btn-primary text-xs py-2 px-5 font-bold flex items-center gap-2 shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>{isAr ? 'تحميل الملف الآن' : 'Download Handout'}</span>
              </a>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
