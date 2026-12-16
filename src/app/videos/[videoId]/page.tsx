'use client';

import React, { useEffect, useState, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Play,
  Pause,
  Lock,
  ArrowRight,
  Clock,
  BookOpen,
  FileText,
  HelpCircle,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Circle,
  Download,
  Printer,
  ListVideo,
  Bookmark,
  Layers,
  Eye,
  X,
  Volume2,
  Maximize2,
  Minimize2,
  Share2,
  Trash2,
  Send
} from 'lucide-react';
import MarkdownNotesViewer from '@/components/video/MarkdownNotesViewer';
import YouTubePlayer from '@/components/video/YouTubePlayer';
import { useAuth } from '@/context/AuthContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { useLanguage } from '@/context/LanguageContext';
import { sanitizeSafeUrl } from '@/lib/utils';

import { PublicVideoInfo, VideoAttachment, QuickRecallQuestion, VideoTimestamp } from '@/lib/types';

const singleVideoCache: Record<string, PublicVideoInfo> = {};

interface VideoDetail {
  id: string;
  subjectId: string;
  chapterId?: string;
  titleAr: string;
  titleEn: string;
  descriptionAr?: string;
  descriptionEn?: string;
  provider: string;
  durationSeconds: number;
  displayOrder: number;
  isFreePreview: boolean;
  isPublished: boolean;
  isPlaceholder?: boolean;
  transcriptAr?: string;
  transcriptEn?: string;
  lectureNotes?: string;
  timestamps?: VideoTimestamp[];
  attachments?: VideoAttachment[];
  quickQuestions?: QuickRecallQuestion[];
  linkedQuestions?: Array<{
    id: string;
    text: string;
    difficulty: string;
    type: string;
  }>;
  hasAccess: boolean;
  providerVideoId?: string | null;
  userEmailWatermark?: string;
  userProgress?: {
    lastPositionSeconds: number;
    completed: boolean;
  };
}

interface PersonalNote {
  id: string;
  timestampSeconds: number;
  timeFormatted: string;
  text: string;
  createdAt: string;
}

export default function VideoDetailPage() {
  const params = useParams();
  const videoId = params.videoId as string;
  const router = useRouter();
  const { user, isLoggedIn } = useAuth();
  const { hasAccessToSubject, hasFullAccess } = useSubscription();
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const defaultPlaceholder = useMemo(
    () => singleVideoCache[videoId] || null,
    [videoId]
  );

  const [video, setVideo] = useState<VideoDetail | null>(() => {
    if (!defaultPlaceholder) return null;
    return {
      id: defaultPlaceholder.id,
      subjectId: defaultPlaceholder.subjectId,
      chapterId: defaultPlaceholder.chapterId,
      titleAr: defaultPlaceholder.titleAr,
      titleEn: defaultPlaceholder.titleEn,
      descriptionAr: defaultPlaceholder.descriptionAr,
      descriptionEn: defaultPlaceholder.descriptionEn,
      provider: defaultPlaceholder.provider,
      durationSeconds: defaultPlaceholder.durationSeconds,
      displayOrder: defaultPlaceholder.displayOrder,
      isFreePreview: defaultPlaceholder.isFreePreview,
      isPublished: defaultPlaceholder.isPublished,
      isPlaceholder: defaultPlaceholder.isPlaceholder,
      transcriptAr: defaultPlaceholder.transcriptAr,
      transcriptEn: defaultPlaceholder.transcriptEn,
      lectureNotes: defaultPlaceholder.lectureNotes,
      timestamps: defaultPlaceholder.timestamps,
      attachments: defaultPlaceholder.attachments,
      quickQuestions: defaultPlaceholder.quickQuestions,
      hasAccess: defaultPlaceholder.isFreePreview,
      providerVideoId: defaultPlaceholder.isFreePreview ? defaultPlaceholder.providerVideoId : null,
    };
  });

  const [playToken, setPlayToken] = useState<{
    providerVideoId: string;
    initialPosition: number;
  } | null>(() => {
    if (defaultPlaceholder && defaultPlaceholder.isFreePreview) {
      return {
        providerVideoId: defaultPlaceholder.providerVideoId || '',
        initialPosition: 0,
      };
    }
    return null;
  });

  const [coursePlaylist, setCoursePlaylist] = useState<VideoDetail[]>([]);
  const [loading, setLoading] = useState(() => !defaultPlaceholder);
  const [playError, setPlayError] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(
    () => Boolean(defaultPlaceholder && !defaultPlaceholder.isFreePreview)
  );

  // UI state
  const [activeTab, setActiveTab] = useState<'notes' | 'files' | 'quiz' | 'studentNotes'>('notes');
  const [theaterMode, setTheaterMode] = useState(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(`med_video_completed_${videoId}`) === 'true';
    }
    return false;
  });
  const [currentPlaybackTime, setCurrentPlaybackTime] = useState<number>(0);
  const [seekRequestTime, setSeekRequestTime] = useState<number | null>(null);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);

  // File Preview Modal
  const [previewAttachment, setPreviewAttachment] = useState<VideoAttachment | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (previewAttachment) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [previewAttachment]);

  // Recall Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  // Timestamped Personal Notes
  const [notesList, setNotesList] = useState<PersonalNote[]>([]);
  const [newNoteText, setNewNoteText] = useState('');

  // Load Personal Notes from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(`med_notes_${videoId}`);
        if (saved) {
          setNotesList(JSON.parse(saved));
        }
      } catch (e) {
        console.error('Failed to load notes', e);
      }
    }
  }, [videoId]);

  const saveNotes = (updated: PersonalNote[]) => {
    setNotesList(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem(`med_notes_${videoId}`, JSON.stringify(updated));
    }
  };

  // 1. Fetch Video Metadata
  useEffect(() => {
    let isCancelled = false;

    async function loadVideo() {
      try {
        setLoading(true);
        const res = await fetch(`/api/videos/${videoId}`);
        if (!res.ok) {
          if (!defaultPlaceholder) {
            setVideo(null);
            if (res.status === 404) {
              setPlayError('المحاضرة غير موجودة أو غير منشورة حالياً.');
            } else {
              setPlayError('تعذر جلب تفاصيل المحاضرة.');
            }
          }
          setLoading(false);
          return;
        }

        const data = await res.json();
        if (data.success && !isCancelled) {
          singleVideoCache[videoId] = data.video;
            setVideo(data.video);

          if (data.video.userProgress?.completed) {
            setIsCompleted(true);
            if (typeof window !== 'undefined') {
              localStorage.setItem(`med_video_completed_${videoId}`, 'true');
            }
          }

          // 2. Fetch play token if accessible
          if (data.video.hasAccess) {
            fetchPlayToken();
          } else {
            setIsLocked(true);
            setLoading(false);
          }

          // 3. Fetch Subject Playlist
          loadPlaylist(data.video.subjectId);
        }
      } catch (err) {
        console.error(err);
        if (!defaultPlaceholder && !isCancelled) {
          setPlayError('فشل الاتصال بالخادم.');
        }
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }

    async function fetchPlayToken() {
      try {
        const playRes = await fetch(`/api/videos/${videoId}/play`);
        const playData = await playRes.json();

        if (playRes.ok && playData.success && !isCancelled) {
          setPlayToken({
            providerVideoId: playData.providerVideoId,
            initialPosition: playData.initialPosition || 0,
          });
          setIsLocked(false);
        } else {
          if (playData.error === 'subscription_required') {
            setIsLocked(true);
          } else {
            // If play endpoint has error, fallback to providerVideoId if available
            if (defaultPlaceholder && defaultPlaceholder.isFreePreview) {
              setPlayToken({
                providerVideoId: defaultPlaceholder.providerVideoId || '',
                initialPosition: 0,
              });
              setIsLocked(false);
            } else {
              setPlayError(playData.error || 'تعذر بدء تشغيل الفيديو');
            }
          }
        }
      } catch (err) {
        console.error(err);
      }
    }

    async function loadPlaylist(subId: string) {
      try {
        const res = await fetch(`/api/videos?subjectId=${subId}`);
        if (res.ok) {
          const pData = await res.json();
          if (pData.success && !isCancelled && Array.isArray(pData.videos)) {
            setCoursePlaylist(pData.videos);
          }
        }
      } catch (e) {
        console.warn('Could not fetch course playlist', e);
      }
    }

    loadVideo();

    return () => {
      isCancelled = true;
    };
  }, [videoId, defaultPlaceholder]);

  // Handle Progress Saving
  const handleProgress = async (position: number, completed: boolean, delta: number) => {
    setCurrentPlaybackTime(position);
    if (!isLoggedIn) return;
    try {
      await fetch(`/api/videos/${videoId}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          position,
          completed,
          watchDelta: delta,
        }),
      });
    } catch (err) {
      console.error('Error auto-saving progress:', err);
    }
  };

  // Toggle Completed Status
  const toggleCompleted = async () => {
    const nextVal = !isCompleted;
    setIsCompleted(nextVal);
    if (typeof window !== 'undefined') {
      localStorage.setItem(`med_video_completed_${videoId}`, String(nextVal));
    }
    if (isLoggedIn) {
      try {
        await fetch(`/api/videos/${videoId}/progress`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            position: currentPlaybackTime,
            completed: nextVal,
            watchDelta: 0,
          }),
        });
      } catch (e) {}
    }
  };

  const formatMinutes = (seconds: number) => {
    const mins = Math.ceil(seconds / 60);
    return isAr ? `${mins} دقيقة` : `${mins} min`;
  };

  const formatSecondsToClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Add personal note at current playback time
  const handleAddNote = () => {
    if (!newNoteText.trim()) return;
    const note: PersonalNote = {
      id: `note_${Date.now()}`,
      timestampSeconds: Math.floor(currentPlaybackTime),
      timeFormatted: formatSecondsToClock(currentPlaybackTime),
      text: newNoteText.trim(),
      createdAt: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
    };
    saveNotes([...notesList, note]);
    setNewNoteText('');
  };

  // Export Notes
  const exportNotesAsFile = () => {
    if (notesList.length === 0) return;
    const content = `# ملاحظاتي على محاضرة: ${video?.titleAr}\nالمادة: ${video?.subjectId}\nالتاريخ: ${new Date().toLocaleDateString('ar-EG')}\n\n` +
      notesList.map((n) => `[${n.timeFormatted}] ${n.text}`).join('\n\n');
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `notes_${video?.id || 'lecture'}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download Attachment
  const downloadAttachmentFile = (att: VideoAttachment) => {
    const safeAttUrl = sanitizeSafeUrl(att.url);
    if (safeAttUrl) {
      const a = document.createElement('a');
      a.href = safeAttUrl;
      a.download = att.title || 'attachment';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
    alert(
      isAr
        ? 'لم يتم ربط ملف قابل للتحميل لهذا المرفق بعد من قبل الإدارة.'
        : 'No downloadable file has been uploaded for this attachment yet.'
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen py-24 flex flex-col items-center justify-center text-center px-4">
        <div className="w-14 h-14 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4" />
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200">
          {isAr ? 'جاري تجهيز بيئة المحاضرة السريرية...' : 'Preparing clinical lecture environment...'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">{isAr ? 'يتم تحميل الملخصات والملفات المرفقة والأسئلة التطبيقية' : 'Loading clinical notes, attachments, and recall MCQs...'}</p>
      </div>
    );
  }

  if (playError && !video) {
    return (
      <div className="min-h-[60vh] max-w-xl mx-auto py-20 text-center px-4">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-950/50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold mb-3">{isAr ? 'المحاضرة غير متاحة' : 'Lecture Not Available'}</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm">{playError}</p>
        <Link href="/videos" className="btn-primary inline-flex items-center gap-2">
          <ArrowRight className="w-4 h-4 rotate-180" />
          {isAr ? 'العودة لفهرس المحاضرات' : 'Return to Lectures Hub'}
        </Link>
      </div>
    );
  }

  if (!video) return null;

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-6 px-3 sm:px-6 lg:px-8">
      {/* Printable Section Styling */}
      <style jsx global>{`
        @media print {
          nav, header, footer, .no-print {
            display: none !important;
          }
          body, main {
            background: white !important;
            color: black !important;
          }
          .printable-content {
            display: block !important;
            padding: 0 !important;
          }
        }
      `}</style>

      <div className={`mx-auto flex flex-col gap-6 transition-all ${theaterMode ? 'max-w-7xl' : 'max-w-6xl'}`}>
        {/* Navigation Breadcrumb & Quick Actions */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Link href="/videos" className="hover:text-primary-600 transition-colors font-medium">
              🎬 {isAr ? 'الشروحات والملفات' : 'Lectures & Files'}
            </Link>
            <span>/</span>
            <Link
              href={`/subjects/${video.subjectId}`}
              className="hover:text-primary-600 transition-colors uppercase font-mono font-bold text-slate-700 dark:text-slate-300"
            >
              {video.subjectId}
            </Link>
            <span>/</span>
            <span className="text-slate-900 dark:text-white font-bold truncate max-w-xs sm:max-w-md">
              {isAr ? video.titleAr : (video.titleEn || video.titleAr)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleCompleted}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                isCompleted
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-slate-700'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{isAr ? 'محاضرة مكتملة ✓' : 'Completed ✓'}</span>
                </>
              ) : (
                <>
                  <Circle className="w-4 h-4 text-slate-400" />
                  <span>{isAr ? 'تحديد كمكتملة' : 'Mark as Completed'}</span>
                </>
              )}
            </button>

            <button
              onClick={() => setTheaterMode(!theaterMode)}
              className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs hidden sm:flex items-center gap-1"
              title={isAr ? 'وضع المسرح' : 'Theater Mode'}
            >
              {theaterMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span>{theaterMode ? (isAr ? 'الوضع العادي' : 'Default View') : (isAr ? 'المسرح' : 'Theater Mode')}</span>
            </button>
          </div>
        </div>

        {/* Video Player + Chapters Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Player Container */}
          <div className={`space-y-4 ${theaterMode ? 'lg:col-span-12' : 'lg:col-span-8'}`}>
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200/90 dark:border-slate-800 p-3 sm:p-5 overflow-hidden">
              {isLocked || !playToken ? (
                <div className="aspect-video w-full bg-slate-900 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-white relative overflow-hidden border border-slate-800">
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-primary-950/40 opacity-90" />
                  <div className="relative z-10 max-w-md flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shadow-inner">
                      <Lock className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <span className="inline-block px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-xs font-bold border border-amber-500/30">
                        {isAr ? 'محتوى حصري للمشتركين' : 'Exclusive to Subscribers'}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold">{isAr ? video.titleAr : (video.titleEn || video.titleAr)}</h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {isAr
                          ? `هذه المحاضرة السريرية الشاملة (${formatMinutes(video.durationSeconds)}) متاحة للطلاب المشتركين في مادة ${video.subjectId} أو الباقة الشاملة.`
                          : `This comprehensive clinical lecture (${formatMinutes(video.durationSeconds)}) is available to students subscribed to ${video.subjectId} or the All-Access Pass.`}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center pt-2">
                      <Link
                        href={`/pricing?subject=${video.subjectId}`}
                        className="btn-primary w-full sm:w-auto px-6 py-2.5 text-sm font-bold flex items-center justify-center gap-2"
                      >
                        <Sparkles className="w-4 h-4" />
                        {isAr ? 'اشترك الآن للمشاهدة' : 'Subscribe to Watch'}
                      </Link>
                      {!isLoggedIn && (
                        <Link
                          href={`/login?redirect=/videos/${video.id}`}
                          className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-xs sm:text-sm text-slate-200 font-semibold transition-all text-center"
                        >
                          {isAr ? 'تسجيل الدخول' : 'Sign In'}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* Built-in Interactive Medical Lecture Player */
                <YouTubePlayer
                  videoId={playToken.providerVideoId || video.providerVideoId || undefined}
                  provider={video.provider}
                  initialPositionSeconds={playToken.initialPosition}
                  durationSeconds={video.durationSeconds}
                  isPlaceholder={video.isPlaceholder}
                  studentEmailWatermark={video.userEmailWatermark || user?.email}
                  titleAr={video.titleAr}
                  titleEn={video.titleEn}
                  descriptionAr={video.descriptionAr}
                  subjectId={video.subjectId}
                  chapterId={video.chapterId}
                  timestamps={video.timestamps}
                  lectureNotes={video.lectureNotes}
                  seekToSeconds={seekRequestTime}
                  onTimeUpdate={(time, chIdx) => {
                    setCurrentPlaybackTime(time);
                    setActiveChapterIndex(chIdx);
                  }}
                  onProgress={handleProgress}
                  onComplete={() => {
                    setIsCompleted(true);
                    if (typeof window !== 'undefined') {
                      localStorage.setItem(`med_video_completed_${videoId}`, 'true');
                    }
                  }}
                  theaterMode={theaterMode}
                  onToggleTheater={() => setTheaterMode(!theaterMode)}
                />
              )}
            </div>

            {/* Video Title and Subject Context */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-200/90 dark:border-slate-800 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h1 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                    {isAr ? video.titleAr : (video.titleEn || video.titleAr)}
                  </h1>
                  <h2 className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium font-sans">
                    {isAr ? video.titleEn : (video.titleAr !== video.titleEn ? video.titleAr : '')}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({ title: isAr ? video.titleAr : (video.titleEn || video.titleAr), url: window.location.href });
                      } else {
                        navigator.clipboard.writeText(window.location.href);
                        alert(isAr ? 'تم نسخ رابط المحاضرة بنجاح!' : 'Lecture link copied to clipboard!');
                      }
                    }}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 text-xs flex items-center gap-1 font-semibold"
                    title={isAr ? 'مشاركة الرابط' : 'Share Link'}
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{isAr ? 'مشاركة' : 'Share'}</span>
                  </button>
                </div>
              </div>

              {(isAr ? video.descriptionAr : (video.descriptionEn || video.descriptionAr)) && (
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                  {isAr ? video.descriptionAr : (video.descriptionEn || video.descriptionAr)}
                </p>
              )}
            </div>
          </div>

          {/* Interactive Timestamps / Chapters Panel */}
          <div className={`space-y-4 ${theaterMode ? 'lg:col-span-12' : 'lg:col-span-4'}`}>
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200/90 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
                  <ListVideo className="w-4 h-4 text-primary-600" />
                  <span>{isAr ? 'طوابع المحاضرة (Chapters)' : 'Lecture Chapters'}</span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">
                  {video.timestamps?.length || 0} {isAr ? 'أجزاء' : 'parts'}
                </span>
              </div>

              {video.timestamps && video.timestamps.length > 0 ? (
                <div className="space-y-1.5 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin">
                  {video.timestamps.map((ts, idx) => {
                    const isActive = activeChapterIndex === idx;
                    const nextTs = video.timestamps?.[idx + 1];
                    const isPassed = nextTs
                      ? currentPlaybackTime >= nextTs.seconds
                      : currentPlaybackTime >= ts.seconds + 30;

                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setSeekRequestTime(ts.seconds);
                        }}
                        className={`w-full ${isAr ? 'text-right' : 'text-left'} p-2.5 rounded-xl border transition-all flex items-center justify-between group ${
                          isActive
                            ? 'bg-primary-50 dark:bg-primary-950/70 border-primary-500 shadow-sm ring-1 ring-primary-500/50'
                            : 'border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span
                            className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold font-mono transition-colors ${
                              isActive
                                ? 'bg-primary-600 text-white animate-pulse'
                                : isPassed
                                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {isPassed && !isActive ? '✓' : idx + 1}
                          </span>
                          <span
                            className={`text-xs truncate transition-colors ${
                              isActive
                                ? 'text-primary-700 dark:text-primary-300 font-bold'
                                : 'text-slate-800 dark:text-slate-200 font-medium'
                            }`}
                          >
                            {isAr ? ts.title : (ts.titleEn || ts.title)}
                          </span>
                        </div>
                        <span
                          className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md flex-shrink-0 ${
                            isActive
                              ? 'bg-primary-600 text-white shadow-sm'
                              : 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/50'
                          }`}
                        >
                          {ts.time}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-400 text-center py-4">
                  {isAr ? 'لا توجد طوابع مسجلة لهذه المحاضرة.' : 'No chapters recorded for this lecture.'}
                </p>
              )}
            </div>

            {/* Course Playlist Sidebar Widget */}
            {coursePlaylist.length > 1 && (
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200/90 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
                    <BookOpen className="w-4 h-4 text-primary-600" />
                    <span>{isAr ? `محاضرات المادة (${coursePlaylist.length})` : `Course Lectures (${coursePlaylist.length})`}</span>
                  </div>
                  <Link
                    href={`/subjects/${video.subjectId}`}
                    className="text-[11px] text-primary-600 hover:underline font-bold"
                  >
                    {isAr ? 'فهرس المادة' : 'Subject Index'}
                  </Link>
                </div>

                <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1 scrollbar-thin">
                  {coursePlaylist.map((item) => {
                    const isCurrent = item.id === video.id;
                    return (
                      <Link
                        key={item.id}
                        href={`/videos/${item.id}`}
                        className={`block p-2.5 rounded-xl border text-xs transition-all ${
                          isCurrent
                            ? 'bg-primary-50/80 dark:bg-primary-950/60 border-primary-500 shadow-sm'
                            : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200/70 dark:border-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="font-bold text-[11px] text-slate-500 truncate">
                            {item.chapterId || item.subjectId}
                          </span>
                          <span className="font-mono text-[10px] text-slate-400">
                            {formatMinutes(item.durationSeconds)}
                          </span>
                        </div>
                        <div className="font-bold text-slate-900 dark:text-white line-clamp-1">
                          {isAr ? item.titleAr : (item.titleEn || item.titleAr)}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 4 Rich Educational Study Tabs */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200/90 dark:border-slate-800 overflow-hidden">
          {/* Tab Navigation Header */}
          <div className="no-print flex items-center border-b border-slate-200 dark:border-slate-800 overflow-x-auto scrollbar-none px-2 sm:px-4 bg-slate-50/70 dark:bg-slate-900/80">
            {[
              { id: 'notes', label: isAr ? '📝 الشرح والملخص السريري' : '📝 High-Yield Clinical Summary', badge: 'High-Yield' },
              {
                id: 'files',
                label: isAr ? '📂 الملفات والمرفقات' : '📂 Files & Attachments',
                badge: video.attachments ? `${video.attachments.length}` : '0',
              },
              {
                id: 'quiz',
                label: isAr ? '🎯 اختبر فهمك للمحاضرة' : '🎯 Quick Recall Check',
                badge: video.quickQuestions ? `${video.quickQuestions.length}` : '0',
              },
              {
                id: 'studentNotes',
                label: isAr ? '✍️ ملاحظاتي الزمنية' : '✍️ My Personal Notes',
                badge: notesList.length > 0 ? `${notesList.length}` : undefined,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-shrink-0 px-4 sm:px-6 py-4 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600 dark:text-primary-400 bg-white dark:bg-slate-900'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      activeTab === tab.id
                        ? 'bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab 1: Lecture Notes & High-Yield Summary */}
          {activeTab === 'notes' && (
            <div className="p-5 sm:p-8 space-y-6 printable-content">
              <div className="no-print flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {isAr ? 'الملخص السريري المكثف (High-Yield Summary)' : 'High-Yield Clinical Summary'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'معد خصيصاً للمراجعة السريعة وحفظ مفاتيح أسئلة البورد وامتحانات المعادلة'
                      : 'Designed for rapid review and high-yield board exam mastery'}
                  </p>
                </div>

                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <Printer className="w-4 h-4 text-primary-600" />
                  <span>{isAr ? '🖨️ طباعة / حفظ كـ PDF' : '🖨️ Print / Save PDF'}</span>
                </button>
              </div>

              <div className="bg-slate-50/50 dark:bg-slate-950/40 p-4 sm:p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                <MarkdownNotesViewer content={video.lectureNotes || ''} />
              </div>
            </div>
          )}

          {/* Tab 2: Study Files & Handouts */}
          {activeTab === 'files' && (() => {
            const realAttachments = (video.attachments || []).filter(
              (att) => Boolean(att.url && att.url.trim().length > 0) || Boolean(att.content && att.content.trim().length > 20)
            );
            return (
              <div className="p-5 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {isAr ? 'الملفات والمذكرات المرفقة' : 'Study Files & Handouts'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isAr
                        ? 'ملخصات ومذكرات PDF معتمدة ومرفوعة عبر الإدارة'
                        : 'Official verified handouts & PDF notes uploaded by administration'}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-lg">
                    {realAttachments.length} {isAr ? 'ملفات جاهزة' : 'Files Ready'}
                  </span>
                </div>

                {realAttachments.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {realAttachments.map((att) => (
                      <div
                        key={att.id}
                        className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:border-primary-400 dark:hover:border-primary-600 transition-all flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300 uppercase">
                              {att.type}
                            </span>
                            {att.size && (
                              <span className="text-[11px] font-mono text-slate-400">{att.size}</span>
                            )}
                          </div>
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                            {isAr ? att.title : (att.titleEn || att.title)}
                          </h4>
                          {(isAr ? att.description : (att.descriptionEn || att.description)) && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                              {isAr ? att.description : (att.descriptionEn || att.description)}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                          <button
                            onClick={() => setPreviewAttachment(att)}
                            className="flex-1 py-2 px-3 rounded-xl bg-primary-50 dark:bg-primary-950/60 hover:bg-primary-100 text-primary-700 dark:text-primary-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{isAr ? '👁️ معاينة فورية' : '👁️ Instant Preview'}</span>
                          </button>
                          <button
                            onClick={() => downloadAttachmentFile(att)}
                            className="py-2 px-3 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                            title={isAr ? 'تحميل الملف' : 'Download File'}
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>{isAr ? 'تحميل' : 'Download'}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 px-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
                    <FileText className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                      {isAr
                        ? 'لم يقم مدير المنصة برفع مذكرات أو ملفات PDF لهذه المحاضرة بعد.'
                        : 'No attached files or PDF notes have been uploaded for this lecture yet.'}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {isAr
                        ? 'تظهر هنا ملفات الـ PDF الفعلية فور رفعها واعتمادها من لوحة التحكم.'
                        : 'Actual PDF files will appear here once uploaded via the admin panel.'}
                    </p>
                  </div>
                )}
              </div>
            );
          })()}

          {/* Tab 3: Quick Recall Check MCQs */}
          {activeTab === 'quiz' && (
            <div className="p-5 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {isAr ? '🎯 اختبر فهمك السريع للمحاضرة (Quick Recall Check)' : '🎯 Quick Recall Check'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'أسئلة فورية تثبت أهم المفاهيم السريرية المشروحة في الفيديو'
                      : 'Immediate questions reinforcing key clinical concepts from the lecture'}
                  </p>
                </div>

                <Link
                  href={`/quiz?subject=${video.subjectId}${video.chapterId ? `&chapter=${video.chapterId}` : ''}`}
                  className="btn-primary text-xs font-bold px-4 py-2 inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{isAr ? '🚀 ابدأ اختباراً كاملاً على هذا الفصل' : '🚀 Start Full Chapter Quiz'}</span>
                </Link>
              </div>

              {video.quickQuestions && video.quickQuestions.length > 0 ? (
                <div className="space-y-6">
                  {video.quickQuestions.map((q, qIdx) => {
                    const selected = quizAnswers[qIdx];
                    const isAnswered = selected !== undefined;
                    const isCorrect = selected === q.correctIndex;

                    return (
                      <div
                        key={q.id || qIdx}
                        className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                            {qIdx + 1}
                          </span>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                            {isAr ? q.question : (q.questionEn || q.question)}
                          </h4>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                          {q.options.map((opt, optIdx) => {
                            let optStyle =
                              'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-primary-400';
                            if (isAnswered) {
                              if (optIdx === q.correctIndex) {
                                optStyle =
                                  'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                              } else if (selected === optIdx) {
                                optStyle =
                                  'bg-rose-50 dark:bg-rose-950/70 border-rose-500 text-rose-900 dark:text-rose-200 font-bold';
                              }
                            }

                            const optionText = isAr
                              ? opt
                              : (q.optionsEn && q.optionsEn[optIdx] ? q.optionsEn[optIdx] : opt);

                            return (
                              <button
                                key={optIdx}
                                onClick={() => {
                                  if (!isAnswered) {
                                    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
                                  }
                                }}
                                disabled={isAnswered}
                                className={`${isAr ? 'text-right' : 'text-left'} p-3 rounded-xl border text-xs leading-relaxed transition-all flex items-start gap-2 ${optStyle}`}
                              >
                                <span className="font-mono font-bold text-slate-400 flex-shrink-0">
                                  {String.fromCharCode(65 + optIdx)}.
                                </span>
                                <span>{optionText}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Explanation Box */}
                        {isAnswered && (
                          <div
                            className={`p-3.5 rounded-xl text-xs leading-relaxed border ${
                              isCorrect
                                ? 'bg-emerald-50/80 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                                : 'bg-amber-50/80 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                            }`}
                          >
                            <span className="font-bold block mb-1">
                              {isCorrect ? (isAr ? '✅ إجابة ممتازة وصحيحة!' : '✅ Excellent! Correct answer!') : (isAr ? '💡 التفسير الأكاديمي:' : '💡 Academic Explanation:')}
                            </span>
                            {isAr ? q.explanation : (q.explanationEn || q.explanation)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400 text-xs">
                  {isAr ? 'لا توجد أسئلة سريعة مسجلة لهذه المحاضرة.' : 'No quick recall questions recorded for this lecture.'}
                </div>
              )}
            </div>
          )}

          {/* Tab 4: Timestamped Personal Notes */}
          {activeTab === 'studentNotes' && (
            <div className="p-5 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {isAr ? '✍️ ملاحظاتي السريرية على المحاضرة' : '✍️ My Personal Clinical Notes'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'اكتب ملاحظاتك أثناء المشاهدة واربطها بتوقيت الفيديو الحالي للرجوع إليها بضغطة زر'
                      : 'Take notes while watching and link them to the current video time for easy review'}
                  </p>
                </div>

                {notesList.length > 0 && (
                  <button
                    onClick={exportNotesAsFile}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isAr ? '📥 تصدير الملاحظات (Markdown)' : '📥 Export Notes (Markdown)'}</span>
                  </button>
                )}
              </div>

              {/* Add Note Form */}
              <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-primary-600" />
                    {isAr ? 'توقيت الفيديو الحالي:' : 'Current Video Time:'}
                    <span className="font-mono text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950 px-2 py-0.5 rounded font-bold">
                      {formatSecondsToClock(currentPlaybackTime)}
                    </span>
                  </span>
                </div>

                <textarea
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder={
                    isAr
                      ? 'اكتب ملاحظتك الطبية أو سؤالاً للمراجعة هنا...'
                      : 'Write your clinical pearl, note, or review question here...'
                  }
                  rows={3}
                  className="w-full p-3 text-xs sm:text-sm bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />

                <div className="flex justify-end">
                  <button
                    onClick={handleAddNote}
                    disabled={!newNoteText.trim()}
                    className="btn-primary text-xs px-5 py-2 inline-flex items-center gap-1.5 font-bold disabled:opacity-50"
                  >
                    <Send className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                    <span>{isAr ? 'حفظ الملاحظة' : 'Save Note'}</span>
                  </button>
                </div>
              </div>

              {/* Notes List */}
              {notesList.length > 0 ? (
                <div className="space-y-2.5">
                  {notesList.map((n) => (
                    <div
                      key={n.id}
                      className="p-3.5 rounded-xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setCurrentPlaybackTime(n.timestampSeconds)}
                            className="font-mono font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950 px-2 py-0.5 rounded hover:underline inline-flex items-center gap-1"
                            title={isAr ? 'الانتقال لهذا التوقيت' : 'Seek to timestamp'}
                          >
                            <Play className="w-2.5 h-2.5" />
                            {n.timeFormatted}
                          </button>
                          <span className="text-[10px] text-slate-400">{n.createdAt}</span>
                        </div>
                        <p className="text-slate-800 dark:text-slate-200 leading-relaxed font-sans">
                          {n.text}
                        </p>
                      </div>

                      <button
                        onClick={() => saveNotes(notesList.filter((x) => x.id !== n.id))}
                        className="text-slate-400 hover:text-rose-500 p-1"
                        title={isAr ? 'حذف' : 'Delete'}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 text-center py-6">
                  {isAr
                    ? 'لم تكتب أي ملاحظات بعد. اكتب ملاحظاتك أعلاه لتُحفظ تلقائياً في حسابك.'
                    : 'No personal notes written yet. Write your notes above to save them.'}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* File Preview Modal (Mounted via Portal in document.body for true viewport centering) */}
      {previewAttachment && mounted && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-3xl max-h-[85vh] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-600" />
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {previewAttachment.title}
                  </h3>
                  <span className="text-[11px] text-slate-400 uppercase font-mono">
                    {previewAttachment.type} • {previewAttachment.size || 'PDF Document'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => downloadAttachmentFile(previewAttachment)}
                  className="px-3 py-1.5 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تحميل' : 'Download'}</span>
                </button>
                <button
                  onClick={() => setPreviewAttachment(null)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto max-h-[60vh] space-y-4 text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200 font-sans">
              {previewAttachment.url && (previewAttachment.type === 'pdf' || previewAttachment.url.endsWith('.pdf')) ? (
                <iframe
                  src={previewAttachment.url}
                  title={previewAttachment.title}
                  className="w-full h-[55vh] rounded-xl border border-slate-200 dark:border-slate-800"
                />
              ) : previewAttachment.url && (previewAttachment.type === 'image' || previewAttachment.url.match(/\.(png|jpg|jpeg|webp)$/i)) ? (
                <div className="flex justify-center">
                  <img
                    src={previewAttachment.url}
                    alt={previewAttachment.title}
                    loading="lazy"
                    decoding="async"
                    className="max-h-[55vh] max-w-full rounded-xl object-contain shadow-md"
                  />
                </div>
              ) : previewAttachment.content ? (
                <MarkdownNotesViewer content={previewAttachment.content} />
              ) : (
                <p className="whitespace-pre-line text-slate-700 dark:text-slate-300">
                  {previewAttachment.description || (isAr ? 'لا يوجد محتوى نصي إضافي لهذا المرفق.' : 'No additional content for this attachment.')}
                </p>
              )}
            </div>

            <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-center text-xs text-slate-400">
              {isAr
                ? '💡 يمكنك تحميل هذا الملف بصيغة Markdown أو طباعته للمذاكرة الورقية.'
                : '💡 You can download this file or print it for offline study.'}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
