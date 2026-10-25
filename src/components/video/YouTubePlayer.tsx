'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, AlertTriangle, CheckCircle, Volume2, Maximize, Smartphone, ShieldCheck, VideoOff, Clock } from 'lucide-react';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface YouTubePlayerProps {
  videoId: string; // 11-char ID delivered securely via /api/videos/[id]/play
  initialPositionSeconds?: number;
  durationSeconds?: number;
  isPlaceholder?: boolean;
  studentEmailWatermark?: string;
  onProgress?: (position: number, completed: boolean, delta: number) => void;
  onComplete?: () => void;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2];

export default function YouTubePlayer({
  videoId,
  initialPositionSeconds = 0,
  durationSeconds = 0,
  isPlaceholder = false,
  studentEmailWatermark,
  onProgress,
  onComplete,
}: YouTubePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastRecordedTimeRef = useRef<number>(initialPositionSeconds);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSpeed, setCurrentSpeed] = useState<number>(1);
  const [currentTime, setCurrentTime] = useState<number>(initialPositionSeconds);
  const [duration, setDuration] = useState<number>(durationSeconds);
  const [isReady, setIsReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  // Detect iOS for fullscreen note
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userAgent = window.navigator.userAgent || '';
      const isAppleDevice = /iPad|iPhone|iPod/.test(userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      setIsIOS(isAppleDevice);
    }
  }, []);

  // Save progress callback
  const reportProgress = useCallback(
    (pos: number, completedNow: boolean) => {
      if (!onProgress) return;
      const delta = Math.max(0, Math.round(pos - lastRecordedTimeRef.current));
      lastRecordedTimeRef.current = pos;
      onProgress(pos, completedNow, delta);
    },
    [onProgress]
  );

  // Initialize YouTube IFrame Player (Only if NOT a placeholder)
  useEffect(() => {
    if (isPlaceholder) {
      return;
    }

    let isCancelled = false;
    const playerId = `yt-player-${videoId}`;

    // Lazy load the YouTube IFrame API script strictly when this component mounts
    const loadApiAndInit = () => {
      const initPlayer = () => {
        if (isCancelled || !window.YT || !window.YT.Player) return;

        try {
          if (playerRef.current) {
            try {
              playerRef.current.destroy();
            } catch {}
          }

          const origin = typeof window !== 'undefined' ? window.location.origin : '';

          playerRef.current = new window.YT.Player(playerId, {
            videoId,
            host: 'https://www.youtube-nocookie.com',
            playerVars: {
              playsinline: 1,
              rel: 0,
              modestbranding: 1,
              enablejsapi: 1,
              origin,
              cc_lang_pref: 'ar',
              cc_load_policy: 1,
              controls: 1,
              start: Math.floor(initialPositionSeconds),
            },
            events: {
              onReady: (event: any) => {
                if (isCancelled) return;
                setIsReady(true);
                const videoDur = event.target.getDuration();
                if (videoDur > 0) setDuration(videoDur);

                // Resume from saved position if specified
                if (initialPositionSeconds > 0) {
                  event.target.seekTo(initialPositionSeconds, true);
                }
              },
              onStateChange: (event: any) => {
                if (isCancelled) return;
                // YT.PlayerState: -1 unstarted, 0 ended, 1 playing, 2 paused, 3 buffering, 5 cued
                const state = event.data;
                const player = event.target;

                if (state === 1) {
                  // Playing
                  setIsPlaying(true);
                  if (!progressIntervalRef.current) {
                    progressIntervalRef.current = setInterval(() => {
                      if (!playerRef.current || typeof playerRef.current.getCurrentTime !== 'function') return;
                      const pos = playerRef.current.getCurrentTime();
                      setCurrentTime(pos);

                      const totalDur = playerRef.current.getDuration() || duration;
                      if (totalDur > 0 && pos >= totalDur * 0.9 && !isCompleted) {
                        setIsCompleted(true);
                        if (onComplete) onComplete();
                        reportProgress(pos, true);
                      } else {
                        reportProgress(pos, false);
                      }
                    }, 12000); // Record progress every 12 seconds
                  }
                } else {
                  // Paused, Ended, or Buffering
                  setIsPlaying(false);
                  if (progressIntervalRef.current) {
                    clearInterval(progressIntervalRef.current);
                    progressIntervalRef.current = null;
                  }

                  if (typeof player.getCurrentTime === 'function') {
                    const pos = player.getCurrentTime();
                    setCurrentTime(pos);
                    const totalDur = player.getDuration() || duration;
                    const completed = state === 0 || (totalDur > 0 && pos >= totalDur * 0.9);
                    if (completed && !isCompleted) {
                      setIsCompleted(true);
                      if (onComplete) onComplete();
                    }
                    reportProgress(pos, completed);
                  }
                }
              },
              onError: (event: any) => {
                if (isCancelled) return;
                console.error('YouTube Player Error Code:', event.data);
                let message = 'تعذر تشغيل هذا الفيديو حالياً.';
                if (event.data === 150 || event.data === 101) {
                  message = 'مالك الفيديو لم يفعّل إذن التضمين (Embed) لهذا الفيديو.';
                } else if (event.data === 100) {
                  message = 'الفيديو المطلوب غير موجود أو تم حذفه.';
                }
                setLoadError(message);
              },
            },
          });
        } catch (err) {
          console.error('Error instantiating YouTube player:', err);
          setLoadError('تعذر تهيئة مشغل الفيديو.');
        }
      };

      if (window.YT && window.YT.Player) {
        initPlayer();
      } else {
        // Inject script lazily
        const existingScript = document.querySelector('script[src*="youtube.com/iframe_api"]');
        if (!existingScript) {
          const tag = document.createElement('script');
          tag.src = 'https://www.youtube.com/iframe_api';
          tag.async = true;
          document.body.appendChild(tag);
        }

        const prevCallback = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (typeof prevCallback === 'function') prevCallback();
          initPlayer();
        };
      }
    };

    loadApiAndInit();

    return () => {
      isCancelled = true;
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {}
        playerRef.current = null;
      }
    };
  }, [videoId, initialPositionSeconds, onComplete, reportProgress, isPlaceholder]);

  // Handle Playback Rate change
  const handleSpeedChange = (speed: number) => {
    setCurrentSpeed(speed);
    if (playerRef.current && typeof playerRef.current.setPlaybackRate === 'function') {
      playerRef.current.setPlaybackRate(speed);
    }
  };

  // Format seconds to mm:ss or hh:mm:ss
  const formatTime = (secs: number) => {
    const s = Math.floor(secs);
    const m = Math.floor(s / 60);
    const h = Math.floor(m / 60);
    const remainingM = m % 60;
    const remainingS = s % 60;
    if (h > 0) {
      return `${h}:${remainingM.toString().padStart(2, '0')}:${remainingS.toString().padStart(2, '0')}`;
    }
    return `${remainingM}:${remainingS.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration > 0 ? Math.min(100, Math.round((currentTime / duration) * 100)) : 0;

  // Placeholder Card View: Strictly NO YouTube iframe injected or loaded
  if (isPlaceholder) {
    return (
      <div className="w-full flex flex-col gap-3 font-sans">
        <div className="relative w-full aspect-video bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/80 flex flex-col items-center justify-center p-6 text-center text-white">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-4 text-amber-400">
            <Clock className="w-8 h-8" />
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-2">
            قيد الإنتاج والمونتاج
          </span>
          <h3 className="text-lg sm:text-xl font-bold mb-2">فيديو نائب – سيُضاف قريباً</h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
            هذه المحاضرة قيد التجهيز والمونتاج الطبي المعتمد، وستتاح للمشاهدة فور اكتمال مراجعتها الأكاديمية.
          </p>
        </div>

        {/* Watermark Notice */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-primary-500 flex-shrink-0" />
            <span>
              محاضرة تدريبية سريرية •
              {studentEmailWatermark ? (
                <span className="font-mono text-slate-700 dark:text-slate-300 font-medium mr-1">
                  مرخص للطالب ({studentEmailWatermark})
                </span>
              ) : (
                <span className="mr-1">معاينة تدريبية</span>
              )}
            </span>
          </div>
          <div className="text-[11px] text-slate-400 text-left" dir="ltr">
            Med Question Bank • Clinical Lecture
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-3 font-sans">
      {/* 1. Main 16:9 Video Player Container */}
      <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
        <div id={`yt-player-${videoId}`} className="w-full h-full" />

        {/* Loading overlay */}
        {!isReady && !loadError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-white gap-3 z-10">
            <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs sm:text-sm text-slate-300">جاري تحميل المحاضرة بأعلى جودة...</p>
          </div>
        )}

        {/* Error overlay */}
        {loadError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/95 text-white p-6 text-center gap-3 z-20">
            <AlertTriangle className="w-12 h-12 text-amber-400" />
            <h4 className="font-bold text-base sm:text-lg">تنبيه تشغيل المحاضرة</h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md">{loadError}</p>
            <p className="text-[11px] text-slate-400">
              يرجى التأكد من أن الفيديو مسموح بتضمينه في إعدادات المنصة.
            </p>
          </div>
        )}
      </div>

      {/* 2. Custom Player Controls & Speed Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm text-xs sm:text-sm">
        {/* Playback Speed Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 ml-1">سرعة العرض:</span>
          {SPEED_OPTIONS.map((rate) => (
            <button
              key={rate}
              onClick={() => handleSpeedChange(rate)}
              type="button"
              className={`px-2 py-1 rounded-md text-xs font-bold transition-all ${
                currentSpeed === rate
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              {rate}x
            </button>
          ))}
        </div>

        {/* Watch Time & Completion Indicator */}
        <div className="flex items-center gap-2">
          {isCompleted ? (
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-xs bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              <CheckCircle className="w-3.5 h-3.5" />
              تم إكمال المشاهدة (90%+)
            </span>
          ) : (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              تمت مشاهدة {progressPercentage}% ({formatTime(currentTime)} / {formatTime(duration)})
            </span>
          )}
        </div>
      </div>

      {/* 3. Watermark and Security Bar (Clean, no mentions of DRM absence or network economics) */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-primary-500 flex-shrink-0" />
          <span>
            بث عالي الدقة •
            {studentEmailWatermark ? (
              <span className="font-mono text-slate-700 dark:text-slate-300 font-medium mr-1">
                مرخص للطالب ({studentEmailWatermark})
              </span>
            ) : (
              <span className="mr-1">معاينة تجريبية مفتوحة</span>
            )}
          </span>
        </div>

        <div className="text-[11px] text-slate-400 text-left" dir="ltr">
          YouTube No-Cookie CDN
        </div>
      </div>

      {/* 4. iPhone Fullscreen Notice */}
      {isIOS && (
        <div className="flex items-start gap-2 p-2.5 bg-blue-50/70 dark:bg-blue-950/30 rounded-xl border border-blue-200 dark:border-blue-900 text-xs text-blue-800 dark:text-blue-300">
          <Smartphone className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-600 dark:text-blue-400" />
          <p className="leading-relaxed">
            <strong>ملاحظة لأجهزة iPhone و iPad:</strong> متصفح Safari يعرض وضع ملء الشاشة عبر المشغل المدمج لنظام iOS،
            ويمكنك ضبط السرعة وإغلاق الفيديو والعودة دون فقدان موضعك المحفوظ.
          </p>
        </div>
      )}
    </div>
  );
}
