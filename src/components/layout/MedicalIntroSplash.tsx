'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Stethoscope, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function MedicalIntroSplash() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [mounted, setMounted] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [phase, setPhase] = useState<'ecg' | 'reveal' | 'exit' | 'done'>('ecg');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setMounted(true);

    if (typeof window === 'undefined') return;

    // Check if user has already seen the intro during this browser session
    try {
      const alreadySeen = sessionStorage.getItem('medicology_intro_seen_v1');
      if (alreadySeen) {
        setShouldRender(false);
        return;
      }
    } catch {}

    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      try {
        sessionStorage.setItem('medicology_intro_seen_v1', 'true');
      } catch {}
      setShouldRender(false);
      return;
    }

    // Set flag in sessionStorage so it doesn't replay on route navigation or refresh in same session
    try {
      sessionStorage.setItem('medicology_intro_seen_v1', 'true');
    } catch {}

    setShouldRender(true);

    // ── Phase Timeline ──
    // 0.0s: Starts with ECG wave
    // 0.45s: Reveal logo & brand
    const tReveal = setTimeout(() => {
      setPhase('reveal');
    }, 450);

    // Smooth progress bar from 0% to 100% between 450ms and 1750ms
    const progressStart = performance.now() + 450;
    const progressDuration = 1300;
    let animId: number;

    const animateProgress = (now: number) => {
      const elapsed = Math.max(0, now - progressStart);
      const p = Math.min(100, Math.round((elapsed / progressDuration) * 100));
      setProgress(p);
      if (p < 100) {
        animId = requestAnimationFrame(animateProgress);
      }
    };
    animId = requestAnimationFrame(animateProgress);

    // 1.85s: Start smooth curtain exit fade
    const tExit = setTimeout(() => {
      setPhase('exit');
    }, 1850);

    // 2.35s: Fully unmount
    const tDone = setTimeout(() => {
      setPhase('done');
      setShouldRender(false);
    }, 2350);

    return () => {
      clearTimeout(tReveal);
      clearTimeout(tExit);
      clearTimeout(tDone);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleSkip = () => {
    setPhase('exit');
    setTimeout(() => {
      setPhase('done');
      setShouldRender(false);
    }, 250);
  };

  if (!shouldRender || !mounted || phase === 'done' || typeof document === 'undefined') {
    return null;
  }

  const splashContent = (
    <aside
      role="status"
      aria-label={isAr ? 'شاشة البداية والتحميل لمنصة Medicology' : 'Medicology Splash Screen'}
      aria-live="polite"
      onClick={handleSkip}
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center select-none overflow-hidden cursor-pointer transition-all duration-500 ease-out ${
        phase === 'exit'
          ? 'opacity-0 scale-105 blur-md pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
      style={{
        background: 'radial-gradient(circle at center, #042f2e 0%, #022020 35%, #020617 80%, #000000 100%)',
      }}
    >
      {/* Background Radial Glow Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-teal-500/15 blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-emerald-400/20 blur-[80px] pointer-events-none" />

      {/* Skip Button in Corner */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleSkip();
        }}
        className="absolute top-6 left-6 z-20 flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white backdrop-blur-md border border-white/15 text-xs font-semibold transition-all active:scale-95 cursor-pointer shadow-lg"
        title={isAr ? 'تخطي شاشة البداية' : 'Skip Intro'}
      >
        <span>{isAr ? 'تخطي' : 'Skip'}</span>
        <ChevronRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
      </button>

      {/* Central Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-lg w-full">
        {/* 1. Stethoscope Brand Badge (Spring Pop) */}
        <div
          className={`relative mb-6 transition-all duration-700 ease-out ${
            phase === 'ecg'
              ? 'opacity-0 scale-75 -translate-y-4'
              : 'opacity-100 scale-100 translate-y-0'
          }`}
        >
          {/* Animated Glow Halo */}
          <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-500 opacity-60 blur-lg animate-pulse" />

          {/* Glass Card Icon */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-slate-900/90 to-teal-950/90 border-2 border-teal-400/60 shadow-2xl shadow-teal-500/40 flex items-center justify-center text-white backdrop-blur-xl">
            <Stethoscope className="w-10 h-10 sm:w-12 sm:h-12 text-teal-300 drop-shadow-[0_0_12px_rgba(45,212,191,0.8)]" />
            <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-black shadow-md border-2 border-slate-950">
              ✓
            </div>
          </div>
        </div>

        {/* 2. Main Title "Medicology" */}
        <h1
          className={`text-4xl sm:text-6xl font-black tracking-tight mb-2 transition-all duration-700 delay-100 ${
            phase === 'ecg'
              ? 'opacity-0 translate-y-3'
              : 'opacity-100 translate-y-0'
          }`}
        >
          <span className="bg-gradient-to-r from-white via-teal-100 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_2px_20px_rgba(20,184,166,0.6)]">
            Medicology
          </span>
        </h1>

        {/* 3. Sub-slogan */}
        <p
          className={`text-xs sm:text-sm font-bold tracking-wide text-teal-300/90 mb-8 transition-all duration-700 delay-200 ${
            phase === 'ecg'
              ? 'opacity-0 translate-y-2'
              : 'opacity-100 translate-y-0'
          }`}
        >
          {isAr
            ? 'المنصة الطبية الذكية • USMLE & EMLE Clinical Bank'
            : 'Smart Medical Platform • USMLE & EMLE Clinical Bank'}
        </p>

        {/* 4. Animated Glowing Realistic ECG / EKG Wave SVG */}
        <div className="w-full max-w-xs sm:max-w-md h-16 sm:h-20 mb-6 relative flex items-center justify-center">
          <svg
            viewBox="0 0 600 120"
            className="w-full h-full overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Subtle Guide Line in Background */}
            <line
              x1="0"
              y1="60"
              x2="600"
              y2="60"
              stroke="rgba(20, 184, 166, 0.15)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Glowing Standard P-QRS-T Heartbeat Path */}
            <path
              d="M 0 60 L 110 60 Q 125 50 140 60 L 165 60 L 175 66 L 190 12 L 205 108 L 218 60 L 235 60 Q 255 36 280 60 L 400 60 Q 415 50 430 60 L 455 60 L 465 66 L 480 12 L 495 108 L 508 60 L 525 60 Q 545 36 570 60 L 600 60"
              stroke="url(#ecgGradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 900,
                strokeDashoffset: phase === 'ecg' ? 300 : 0,
                transition: 'stroke-dashoffset 1.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
                filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.95)) drop-shadow(0 0 20px rgba(45, 212, 191, 0.5))',
              }}
            />

            {/* Gradient definition for SVG */}
            <defs>
              <linearGradient id="ecgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#10b981" stopOpacity="1" />
                <stop offset="70%" stopColor="#34d399" stopOpacity="1" />
                <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.9" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* 5. Minimal Glowing Progress Bar & Stats Badge */}
        <div
          className={`w-full max-w-xs transition-all duration-700 delay-300 ${
            phase === 'ecg' ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
        >
          {/* Progress Track */}
          <div className="w-full h-1.5 rounded-full bg-slate-800/80 border border-teal-900/60 overflow-hidden mb-3 shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-teal-500 via-emerald-400 to-teal-300 rounded-full transition-all duration-150 ease-out shadow-[0_0_10px_rgba(52,211,153,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Stats Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-950/80 border border-teal-500/40 text-teal-200 text-[11px] font-bold shadow-md">
            <Sparkles className="w-3 h-3 text-emerald-400 animate-spin" />
            <span>
              {isAr
                ? '+4,800 حالة إكلينيكية معتمدة'
                : '+4,800 Verified Clinical Vignettes'}
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Hint */}
      <div className="absolute bottom-6 z-10 text-[11px] text-teal-500/60 font-medium">
        {isAr ? 'اضغط في أي مكان للدخول الفوري' : 'Tap anywhere to enter immediately'}
      </div>
    </aside>
  );

  return createPortal(splashContent, document.body);
}
