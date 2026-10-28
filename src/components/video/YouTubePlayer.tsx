'use client';

import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  CheckCircle,
  Clock,
  Sparkles,
  BookOpen,
  Award,
  ShieldCheck,
  Stethoscope,
  Activity,
  Layers,
  HelpCircle,
  Video as VideoIcon
} from 'lucide-react';
import { VideoTimestamp } from '@/lib/types';
import { useLanguage } from '@/context/LanguageContext';

export interface YouTubePlayerProps {
  videoId?: string;
  provider?: string;
  videoUrl?: string;
  initialPositionSeconds?: number;
  durationSeconds?: number;
  isPlaceholder?: boolean;
  studentEmailWatermark?: string;
  titleAr?: string;
  titleEn?: string;
  descriptionAr?: string;
  subjectId?: string;
  chapterId?: string;
  timestamps?: VideoTimestamp[];
  lectureNotes?: string;
  seekToSeconds?: number | null;
  onTimeUpdate?: (currentTime: number, activeChapterIndex: number) => void;
  onProgress?: (position: number, completed: boolean, delta: number) => void;
  onComplete?: () => void;
  theaterMode?: boolean;
  onToggleTheater?: () => void;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2];

export default function YouTubePlayer({
  videoId,
  provider = 'interactive',
  videoUrl,
  initialPositionSeconds = 0,
  durationSeconds = 900,
  isPlaceholder = false,
  studentEmailWatermark,
  titleAr = 'محاضرة سريرية تفاعلية',
  titleEn,
  descriptionAr,
  subjectId = 'general',
  chapterId,
  timestamps = [],
  lectureNotes = '',
  seekToSeconds = null,
  onTimeUpdate,
  onProgress,
  onComplete,
  theaterMode = false,
  onToggleTheater,
}: YouTubePlayerProps) {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const lastRecordedTimeRef = useRef<number>(initialPositionSeconds);

  // Determine if this is an HTML5 direct video (uploaded file or direct URL)
  const isHtml5Video = useMemo(() => {
    if (provider === 'file' || provider === 'url' || provider === 'html5') return true;
    if (videoUrl && (videoUrl.startsWith('http') || videoUrl.startsWith('/'))) return true;
    if (videoId && (videoId.startsWith('/uploads/') || videoId.startsWith('http://') || videoId.startsWith('https://') || videoId.endsWith('.mp4') || videoId.endsWith('.webm'))) {
      return true;
    }
    return false;
  }, [provider, videoUrl, videoId]);

  const resolvedVideoSrc = useMemo(() => {
    if (videoUrl) return videoUrl;
    if (videoId && (videoId.startsWith('/') || videoId.startsWith('http'))) return videoId;
    return '';
  }, [videoUrl, videoId]);

  // Fallback duration if 0
  const [videoDuration, setVideoDuration] = useState<number>(durationSeconds > 0 ? durationSeconds : 1200);
  const effectiveDuration = videoDuration > 0 ? videoDuration : 1200;

  // Playback state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(initialPositionSeconds);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [isAudioNarrating, setIsAudioNarrating] = useState<boolean>(false);
  const [isSpeakingNow, setIsSpeakingNow] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Active chapter index based on current time
  const activeChapterIndex = useMemo(() => {
    if (!timestamps || timestamps.length === 0) return 0;
    for (let i = timestamps.length - 1; i >= 0; i--) {
      if (currentTime >= timestamps[i].seconds) {
        return i;
      }
    }
    return 0;
  }, [currentTime, timestamps]);

  // Report time updates to parent
  useEffect(() => {
    if (onTimeUpdate) {
      onTimeUpdate(currentTime, activeChapterIndex);
    }
  }, [currentTime, activeChapterIndex, onTimeUpdate]);

  // Handle external seek request (e.g. from Chapters sidebar)
  useEffect(() => {
    if (seekToSeconds !== null && seekToSeconds !== undefined) {
      setCurrentTime(seekToSeconds);
      if (videoRef.current) {
        videoRef.current.currentTime = seekToSeconds;
      }
      lastRecordedTimeRef.current = seekToSeconds;
    }
  }, [seekToSeconds]);

  // Parse notes to extract slide bullets and pearls per chapter
  const currentSlide = useMemo(() => {
    const activeTs = timestamps?.[activeChapterIndex];
    const chTitle = isAr
      ? (activeTs?.title || titleAr)
      : (activeTs?.titleEn || activeTs?.title || titleEn || titleAr);
    const timeFormatted = activeTs?.time || '00:00';

    let bullets: string[] = [];
    let examPearl: string = '';

    // Check if timestamp already has explicit bullets or pearls
    if (!isAr && activeTs?.bulletsEn && activeTs.bulletsEn.length > 0) {
      bullets = [...activeTs.bulletsEn];
    } else if (activeTs?.bullets && activeTs.bullets.length > 0) {
      bullets = [...activeTs.bullets];
    }

    if (!isAr && activeTs?.examPearlEn) {
      examPearl = activeTs.examPearlEn;
    } else if (activeTs?.examPearl) {
      examPearl = activeTs.examPearl;
    }

    if (bullets.length === 0 && lectureNotes) {
      const sections = lectureNotes.split(/(?=###?\s)/).filter(Boolean);
      let matchedSection = '';
      if (sections[activeChapterIndex]) {
        matchedSection = sections[activeChapterIndex];
      } else {
        matchedSection = sections.find((s) => s.includes(chTitle)) || sections[0] || '';
      }

      if (matchedSection) {
        const lines = matchedSection.split('\n');
        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (line.includes('🎯') || line.includes('Pearl') || line.includes('لؤلؤة') || line.includes('امتحان')) {
            if (!examPearl) {
              examPearl = line.replace(/^[#\-*🎯\s]+/, '').replace(/\*\*/g, '').trim();
            }
          } else if (line.startsWith('-') || line.startsWith('*') || /^\d+\./.test(line)) {
            const clean = line.replace(/^[#\-*\d.\s]+/, '').replace(/\*\*/g, '').trim();
            if (clean && bullets.length < 4) {
              bullets.push(clean);
            }
          }
        }
      }
    }

    if (bullets.length === 0) {
      bullets = isAr
        ? [
            `مراجعة سريرية تفصيلية لمحور: ${chTitle}.`,
            'الربط بين الآلية المرضية / التشريحية والتطبيق الإكلينيكي في الامتحانات.',
            'التركيز على الفروق التشخيصية والاستراتيجيات العلاجية الأكثر تكراراً في امتحانات الجامعات المصرية و USMLE.'
          ]
        : [
            `Detailed clinical review and mechanisms of: ${titleEn || chTitle}.`,
            'Bridging foundational pathology/anatomy with high-yield clinical board exam questions.',
            'Mastering differential diagnosis pearls and avoiding common distractors (USMLE/EMLE style).'
          ];
    }

    if (!examPearl) {
      examPearl = isAr
        ? 'ركز على العلامات التشخيصية الفارقة وتجنب الخيارات المضللة الشائعة في أسئلة السيناريو السريري.'
        : 'Identify the key discriminators and avoid classic distractors in clinical vignette cases.';
    }

    return {
      title: chTitle,
      timeFormatted,
      bullets,
      examPearl,
    };
  }, [activeChapterIndex, timestamps, lectureNotes, titleAr, titleEn, isAr]);

  // Web Speech API: Voice Narration for interactive slides
  const speakCurrentChapter = useCallback(
    (text: string, rate: number) => {
      if (isHtml5Video) return; // Don't speak over real video audio
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();

      if (!isAudioNarrating || !text) {
        setIsSpeakingNow(false);
        return;
      }

      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = Math.max(0.75, Math.min(2, rate));
        utterance.lang = isAr ? 'ar-EG' : 'en-US';

        const voices = window.speechSynthesis.getVoices();
        const selectedVoice = isAr
          ? voices.find((v) => v.lang.startsWith('ar'))
          : voices.find((v) => v.lang.startsWith('en'));
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }

        utterance.onstart = () => setIsSpeakingNow(true);
        utterance.onend = () => setIsSpeakingNow(false);
        utterance.onerror = () => setIsSpeakingNow(false);

        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.warn('Speech synthesis error:', e);
        setIsSpeakingNow(false);
      }
    },
    [isAudioNarrating, isHtml5Video, isAr]
  );

  // Trigger narration when slide changes
  useEffect(() => {
    if (!isHtml5Video && isAudioNarrating && isPlaying) {
      const speechText = isAr
        ? `الفصل ${activeChapterIndex + 1}: ${currentSlide.title}. ${currentSlide.bullets.join('. ')}. درة الامتحان السريري: ${currentSlide.examPearl}`
        : `Chapter ${activeChapterIndex + 1}: ${currentSlide.title}. ${currentSlide.bullets.join('. ')}. Clinical Exam Pearl: ${currentSlide.examPearl}`;
      speakCurrentChapter(speechText, playbackSpeed);
    } else {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeakingNow(false);
    }
  }, [activeChapterIndex, isAudioNarrating, isPlaying, currentSlide, playbackSpeed, speakCurrentChapter, isHtml5Video]);

  // HTML5 Video Events
  const handleHtml5TimeUpdate = () => {
    if (!videoRef.current) return;
    const vTime = videoRef.current.currentTime;
    setCurrentTime(vTime);

    if (Math.abs(vTime - lastRecordedTimeRef.current) >= 10) {
      if (onProgress) {
        const delta = Math.round(vTime - lastRecordedTimeRef.current);
        onProgress(vTime, vTime >= effectiveDuration * 0.9, delta);
      }
      lastRecordedTimeRef.current = vTime;
    }
  };

  const handleHtml5Ended = () => {
    setIsPlaying(false);
    setIsCompleted(true);
    if (onComplete) onComplete();
    if (onProgress) onProgress(effectiveDuration, true, Math.round(effectiveDuration - lastRecordedTimeRef.current));
  };

  const handleHtml5LoadedMetadata = () => {
    if (videoRef.current && videoRef.current.duration) {
      setVideoDuration(videoRef.current.duration);
    }
  };

  // Main Playback Timer Loop (Used for Interactive Slides only)
  useEffect(() => {
    if (isHtml5Video) return; // HTML5 video updates via onTimeUpdate event
    if (!isPlaying) return;

    const intervalMs = 250;
    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        const nextTime = prev + (intervalMs / 1000) * playbackSpeed;

        if (nextTime >= effectiveDuration) {
          setIsPlaying(false);
          setIsCompleted(true);
          if (onComplete) onComplete();
          if (onProgress) onProgress(effectiveDuration, true, Math.round(effectiveDuration - lastRecordedTimeRef.current));
          return effectiveDuration;
        }

        if (Math.abs(nextTime - lastRecordedTimeRef.current) >= 10) {
          if (onProgress) {
            const delta = Math.round(nextTime - lastRecordedTimeRef.current);
            onProgress(nextTime, nextTime >= effectiveDuration * 0.9, delta);
          }
          lastRecordedTimeRef.current = nextTime;
        }

        return nextTime;
      });
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, effectiveDuration, onComplete, onProgress, isHtml5Video]);

  // Play / Pause Toggle
  const togglePlay = () => {
    if (isHtml5Video && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeakingNow(false);
    } else {
      setIsPlaying(true);
    }
  };

  // Seek Relative (-10s / +10s)
  const seekRelative = (seconds: number) => {
    const next = Math.max(0, Math.min(effectiveDuration, currentTime + seconds));
    setCurrentTime(next);
    if (isHtml5Video && videoRef.current) {
      videoRef.current.currentTime = next;
    }
  };

  // Seek by clicking progress bar
  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const targetSeconds = ratio * effectiveDuration;
    setCurrentTime(targetSeconds);
    if (isHtml5Video && videoRef.current) {
      videoRef.current.currentTime = targetSeconds;
    }
  };

  // Change Speed
  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (isHtml5Video && videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  // Toggle Fullscreen
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Format seconds to MM:SS or HH:MM:SS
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

  const progressPercentage = effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full flex flex-col gap-3 font-sans select-none">
      {/* 1. Main 16:9 Cinematic Lecture Screen */}
      <div className="relative w-full aspect-video bg-gradient-to-br from-slate-950 via-slate-900 to-primary-950/70 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-slate-800 flex flex-col justify-between p-4 sm:p-7 text-white group">
        
        {/* Render Real HTML5 Video if available */}
        {isHtml5Video && resolvedVideoSrc ? (
          <video
            ref={videoRef}
            src={resolvedVideoSrc}
            className="absolute inset-0 w-full h-full object-contain bg-black z-0"
            onTimeUpdate={handleHtml5TimeUpdate}
            onEnded={handleHtml5Ended}
            onLoadedMetadata={handleHtml5LoadedMetadata}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            playsInline
          />
        ) : (
          /* Subtle decorative grid overlay for interactive slides */
          <div className="absolute inset-0 bg-[radial-gradient(#0d9488_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
        )}

        {/* Screen Top Header Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 pb-3 pointer-events-none">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-primary-600/90 backdrop-blur-md text-white shadow-sm flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 animate-pulse text-emerald-300" />
              <span>
                {isHtml5Video
                  ? (isAr ? 'مشغل الفيديو المباشر' : 'Direct Video Player')
                  : (isAr ? 'مشغل المحاضرات السريري المدمج' : 'Built-in Clinical Lecture Player')}
              </span>
            </span>

            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-black/50 backdrop-blur-md text-slate-200 border border-white/10 uppercase font-mono">
              {subjectId}
            </span>

            {isSpeakingNow && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/30 backdrop-blur-md text-emerald-300 border border-emerald-500/40 flex items-center gap-1 animate-pulse">
                <Volume2 className="w-3 h-3 text-emerald-400" />
                <span>{isAr ? 'شرح صوتي جارٍ...' : 'Audio Narration...'}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
            <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-primary-300 font-bold">
              {isAr ? `الفصل ${activeChapterIndex + 1} / ${timestamps.length || 1}` : `Chapter ${activeChapterIndex + 1} of ${timestamps.length || 1}`}
            </span>
          </div>
        </div>

        {/* Screen Middle: If interactive slide mode, show slide deck. If real video, only show overlay on pause */}
        {!isHtml5Video && (
          <div className="relative z-10 my-auto py-2 sm:py-4 space-y-3 sm:space-y-4 max-w-3xl mx-auto w-full">
            {/* Chapter Title Banner */}
            <div className="space-y-1 text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-950/80 border border-primary-500/30 text-primary-300 text-xs font-bold shadow-inner">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{isAr ? `الفصل الحالي (${currentSlide.timeFormatted})` : `Current Chapter (${currentSlide.timeFormatted})`}</span>
              </div>
              <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-white leading-snug tracking-tight">
                {currentSlide.title}
              </h2>
            </div>

            {/* Clinical Bullet Points Deck */}
            <div className={`grid grid-cols-1 gap-2 sm:gap-2.5 bg-black/40 backdrop-blur-md p-3 sm:p-5 rounded-2xl border border-white/10 ${isAr ? 'text-right' : 'text-left'}`}>
              {currentSlide.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                  <span className="w-5 h-5 rounded-full bg-primary-500/20 text-primary-300 border border-primary-500/30 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="flex-1 font-medium">{bullet}</span>
                </div>
              ))}
            </div>

            {/* High-Yield Exam Pearl Callout */}
            {currentSlide.examPearl && (
              <div className={`bg-gradient-to-r from-amber-500/15 via-amber-500/10 to-transparent ${isAr ? 'border-r-4' : 'border-l-4'} border-amber-400 p-2.5 sm:p-3 rounded-xl text-amber-200 text-xs sm:text-sm flex items-start gap-2 ${isAr ? 'text-right' : 'text-left'}`}>
                <span className="text-base flex-shrink-0">🎯</span>
                <div className="leading-snug">
                  <strong className="text-amber-300 font-bold ml-1">{isAr ? 'درة الامتحان (Exam Pearl):' : 'High-Yield Exam Pearl:'}</strong>
                  <span>{currentSlide.examPearl}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Screen Bottom Overlay Info */}
        <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400 border-t border-white/10 pt-2.5 bg-black/40 backdrop-blur-sm -mx-4 -mb-4 sm:-mx-7 sm:-mb-7 px-4 py-2 sm:px-7 pointer-events-none">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-primary-400" />
            <span>
              {studentEmailWatermark
                ? (isAr ? `مرخص للطالب (${studentEmailWatermark})` : `Licensed to student (${studentEmailWatermark})`)
                : (isAr ? 'جلسة تعليمية معتمدة' : 'Verified Clinical Session')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span>{isAr ? `السرعة: ${playbackSpeed}x` : `Speed: ${playbackSpeed}x`}</span>
            <span>•</span>
            <span>{isAr ? `المدة الإجمالية: ${formatTime(effectiveDuration)}` : `Duration: ${formatTime(effectiveDuration)}`}</span>
          </div>
        </div>

        {/* Center Play Overlay when paused */}
        {!isPlaying && (
          <div
            onClick={togglePlay}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex flex-col items-center justify-center cursor-pointer z-20 transition-all hover:bg-black/30"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary-600 hover:bg-primary-500 text-white flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 active:scale-95 border-2 border-white/20">
              <Play className="w-8 h-8 sm:w-10 sm:h-10 ml-1 fill-current" />
            </div>
            <p className="mt-3 text-xs sm:text-sm font-bold text-white tracking-wide bg-black/60 px-3 py-1 rounded-full border border-white/10">
              {isAr ? 'اضغط لبدء تشغيل المحاضرة ▶️' : 'Click to Play Lecture ▶️'}
            </p>
          </div>
        )}
      </div>

      {/* 2. Unified Single Player Controls Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3 sm:p-4 shadow-sm space-y-3">
        {/* Interactive Seek Bar */}
        <div className="space-y-1">
          <div
            ref={progressBarRef}
            onClick={handleProgressBarClick}
            className="relative w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full cursor-pointer group overflow-hidden"
          >
            {/* Progress Fill */}
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-600 to-indigo-600 transition-all duration-100 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />

            {/* Chapter Notch Marks along the track */}
            {timestamps && timestamps.map((ts, idx) => {
              const posPercent = effectiveDuration > 0 ? (ts.seconds / effectiveDuration) * 100 : 0;
              return (
                <div
                  key={idx}
                  className="absolute top-0 bottom-0 w-0.5 bg-white/60 dark:bg-white/40 pointer-events-none"
                  style={{ left: `${posPercent}%` }}
                  title={`${ts.title} (${ts.time})`}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 px-0.5">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(effectiveDuration)}</span>
          </div>
        </div>

        {/* Buttons and Settings Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* Left Controls: Play / Rewind / Forward */}
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="w-10 h-10 rounded-xl bg-primary-600 hover:bg-primary-500 text-white flex items-center justify-center transition-all shadow-md active:scale-95"
              title={isPlaying ? (isAr ? 'إيقاف مؤقت' : 'Pause') : (isAr ? 'تشغيل' : 'Play')}
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </button>

            <button
              onClick={() => seekRelative(-10)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all"
              title={isAr ? 'رجوع 10 ثوانٍ' : 'Rewind 10s'}
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={() => seekRelative(10)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all"
              title={isAr ? 'تقديم 10 ثوانٍ' : 'Forward 10s'}
            >
              <RotateCw className="w-4 h-4" />
            </button>

            {/* AI Voice Narration Toggle (Interactive mode only) */}
            {!isHtml5Video && (
              <button
                onClick={() => setIsAudioNarrating(!isAudioNarrating)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all border ${
                  isAudioNarrating
                    ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/40'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-transparent hover:bg-slate-200'
                }`}
                title={isAr ? 'تفعيل / إيقاف الشرح الصوتي الذكي' : 'Toggle AI Voice Narration'}
              >
                {isAudioNarrating ? <Volume2 className="w-3.5 h-3.5 animate-pulse" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{isAr ? 'الشرح الصوتي' : 'Voice Narration'}</span>
              </button>
            )}
          </div>

          {/* Right Controls: Single Speed Selector + Theater + Fullscreen */}
          <div className="flex items-center gap-2">
            {/* Speed Pills (Single bar) */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200/80 dark:border-slate-700/80 text-xs font-semibold">
              {SPEED_OPTIONS.map((speed) => (
                <button
                  key={speed}
                  onClick={() => handleSpeedChange(speed)}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    playbackSpeed === speed
                      ? 'bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-400 font-bold shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>

            {/* Theater Mode Toggle */}
            {onToggleTheater && (
              <button
                onClick={onToggleTheater}
                className={`p-2 rounded-xl border transition-all text-xs font-bold hidden md:flex items-center gap-1 ${
                  theaterMode
                    ? 'bg-primary-50 dark:bg-primary-950/60 border-primary-500/40 text-primary-600 dark:text-primary-400'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title={isAr ? 'وضع السينما (توسيع العرض)' : 'Theater Mode (Expand)'}
              >
                <Layers className="w-4 h-4" />
              </button>
            )}

            {/* Fullscreen Button */}
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all"
              title={isFullscreen ? (isAr ? 'تصغير' : 'Exit Fullscreen') : (isAr ? 'ملء الشاشة' : 'Fullscreen')}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
