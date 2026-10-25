'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Play,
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
} from 'lucide-react';
import YouTubePlayer from '@/components/video/YouTubePlayer';
import { useAuth } from '@/context/AuthContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { placeholderVideos } from '@/lib/video/sample-videos';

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
  transcriptAr?: string;
  transcriptEn?: string;
  linkedQuestions?: Array<{
    id: string;
    text: string;
    difficulty: string;
    type: string;
  }>;
  hasAccess: boolean;
  userEmailWatermark?: string;
  userProgress?: {
    lastPositionSeconds: number;
    completed: boolean;
  };
}

export default function VideoDetailPage() {
  const params = useParams();
  const videoId = params.videoId as string;
  const router = useRouter();
  const { user, isLoggedIn } = useAuth();
  const { hasAccessToSubject } = useSubscription();

  const defaultPlaceholder = placeholderVideos.find((v) => v.id === videoId && v.isPublished);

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
      transcriptAr: defaultPlaceholder.transcriptAr,
      transcriptEn: defaultPlaceholder.transcriptEn,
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
        providerVideoId: defaultPlaceholder.providerVideoId,
        initialPosition: 0,
      };
    }
    return null;
  });
  const [loading, setLoading] = useState(() => !defaultPlaceholder);
  const [playError, setPlayError] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(() => Boolean(defaultPlaceholder && !defaultPlaceholder.isFreePreview));
  const [showTranscript, setShowTranscript] = useState(false);

  // 1. Fetch Video Metadata
  useEffect(() => {
    let isCancelled = false;

    async function loadVideo() {
      try {
        setLoading(true);
        const res = await fetch(`/api/videos/${videoId}`);
        if (!res.ok) {
          if (res.status === 404) {
            setPlayError('المحاضرة غير موجودة أو غير منشورة حالياً.');
          } else {
            setPlayError('تعذر جلب تفاصيل المحاضرة.');
          }
          setLoading(false);
          return;
        }

        const data = await res.json();
        if (data.success && !isCancelled) {
          setVideo(data.video);

          // 2. If video has access, fetch play token
          if (data.video.hasAccess) {
            fetchPlayToken();
          } else {
            setIsLocked(true);
            setLoading(false);
          }
        }
      } catch (err) {
        console.error(err);
        if (!isCancelled) setPlayError('فشل الاتصال بالخادم.');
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
            setPlayError(playData.error || 'تعذر بدء تشغيل الفيديو');
          }
        }
      } catch (err) {
        console.error(err);
      }
    }

    loadVideo();

    return () => {
      isCancelled = true;
    };
  }, [videoId]);

  // Handle Progress Saving
  const handleProgress = async (position: number, completed: boolean, delta: number) => {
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

  const formatMinutes = (seconds: number) => {
    const mins = Math.ceil(seconds / 60);
    return `${mins} دقيقة`;
  };

  if (loading) {
    return (
      <div className="min-h-screen py-16 flex flex-col items-center justify-center text-center px-4">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4" />
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200">جاري تحميل المحاضرة...</h2>
      </div>
    );
  }

  if (playError && !video) {
    return (
      <div className="min-h-[60vh] max-w-xl mx-auto py-16 text-center px-4">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-950/50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold mb-3">المحاضرة غير متاحة</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm">{playError}</p>
        <Link href="/subjects" className="btn-primary inline-flex items-center gap-2">
          <ArrowRight className="w-4 h-4" />
          العودة لقائمة المواد
        </Link>
      </div>
    );
  }

  if (!video) return null;

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <Link href="/subjects" className="hover:text-primary-600 transition-colors">
            المواد
          </Link>
          <span>/</span>
          <Link
            href={`/subjects/${video.subjectId}`}
            className="hover:text-primary-600 transition-colors uppercase font-mono font-medium"
          >
            {video.subjectId}
          </Link>
          <span>/</span>
          <span className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-xs">
            {video.titleAr}
          </span>
        </div>

        {/* Video Player or Locked Paywall State */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-4 sm:p-6">
          {isLocked || !playToken ? (
            <div className="aspect-video w-full bg-slate-900 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-white relative overflow-hidden border border-slate-800">
              {/* Blurred background preview placeholder */}
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-primary-950/40 opacity-90" />

              <div className="relative z-10 max-w-md flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shadow-inner">
                  <Lock className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <span className="inline-block px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-xs font-bold border border-amber-500/30">
                    محتوى حصري للمشتركين
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold">{video.titleAr}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    هذه المحاضرة السريرية التفصيلية ({formatMinutes(video.durationSeconds)}) متاحة للطلاب المشتركين في
                    مادة {video.subjectId} أو الباقة الشاملة لكل المواد.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center pt-2">
                  <Link
                    href={`/pricing?subject=${video.subjectId}`}
                    className="btn-primary w-full sm:w-auto px-6 py-2.5 text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    اشترك الآن للمشاهدة
                  </Link>
                  {!isLoggedIn && (
                    <Link
                      href={`/login?redirect=/videos/${video.id}`}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-xs sm:text-sm text-slate-200 font-semibold transition-all text-center"
                    >
                      تسجيل الدخول
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <YouTubePlayer
              videoId={playToken.providerVideoId}
              initialPositionSeconds={playToken.initialPosition}
              durationSeconds={video.durationSeconds}
              studentEmailWatermark={video.userEmailWatermark || user?.email}
              onProgress={handleProgress}
            />
          )}

          {/* Video Title and Metadata */}
          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  {video.isFreePreview ? (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      معاينة مجانية مفتوحة
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary-100 text-primary-800 dark:bg-primary-950/60 dark:text-primary-300 border border-primary-200 dark:border-primary-800">
                      مشمول بالاشتراك
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {formatMinutes(video.durationSeconds)}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {video.titleAr}
                </h1>
                <h2 className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                  {video.titleEn}
                </h2>
              </div>

              {video.linkedQuestions && video.linkedQuestions.length > 0 && (
                <Link
                  href={`/quiz?subject=${video.subjectId}&linkedVideo=${video.id}`}
                  className="btn-secondary text-xs sm:text-sm flex items-center gap-1.5 px-4 py-2"
                >
                  <BookOpen className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                  حل أسئلة المحاضرة ({video.linkedQuestions.length})
                </Link>
              )}
            </div>

            {/* Description */}
            {video.descriptionAr && (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {video.descriptionAr}
              </p>
            )}
          </div>
        </div>

        {/* Collapsible Transcript Section */}
        {video.transcriptAr && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <button
              onClick={() => setShowTranscript((prev) => !prev)}
              className="w-full p-4 sm:p-5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                <FileText className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <span>التفريغ النصي للشرح الطبي (Transcript)</span>
              </div>
              {showTranscript ? (
                <ChevronUp className="w-5 h-5 text-slate-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-400" />
              )}
            </button>

            {showTranscript && (
              <div className="p-4 sm:p-6 pt-0 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line bg-slate-50/50 dark:bg-slate-950/40">
                {video.transcriptAr}
                {video.transcriptEn && (
                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-sans" dir="ltr">
                    <h5 className="font-bold text-xs mb-1 text-slate-600 dark:text-slate-300">English Summary:</h5>
                    {video.transcriptEn}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Linked Quiz Questions Section */}
        {video.linkedQuestions && video.linkedQuestions.length > 0 && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  أسئلة تدريبية مرتبطة بالشرح
                </h3>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {video.linkedQuestions.length} سؤال متاح
              </span>
            </div>

            <div className="space-y-2.5">
              {video.linkedQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {idx + 1}
                    </span>
                    <span className="truncate text-slate-800 dark:text-slate-200">{q.text}</span>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 flex-shrink-0">
                    {q.difficulty === 'easy' ? 'سهل' : q.difficulty === 'medium' ? 'متوسط' : 'صعب'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Transparent Technical Disclaimer */}
        <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 text-center">
          ℹ️ <strong>إخلاء مسؤولية تقني:</strong> يتم بث شروحات الفيديو عبر خوادم يوتيوب الخاصة (فيديوهات غير مدرجة)
          لتوفير سرعة تشغيل فائقة وتوفير استهلاك الباقة لطلاب كليات الطب في مصر.
          معرّفات الفيديوهات مشفرة ومحمية على السيرفر، مع العلم بأن يوتيوب لا يقدم حماية DRM مانعة للنسخ بنسبة 100%.
        </div>
      </div>
    </div>
  );
}
