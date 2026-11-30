'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Stethoscope } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function MedicalIntroSplash() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [mounted, setMounted] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
    if (typeof window === 'undefined') return;

    // Check if user has already seen the intro during this browser session
    try {
      const alreadySeen = sessionStorage.getItem('medicology_splash_v3');
      if (alreadySeen) {
        setShouldRender(false);
        return;
      }
      sessionStorage.setItem('medicology_splash_v3', 'true');
    } catch {
      // Fallback
    }

    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShouldRender(false);
      return;
    }

    setShouldRender(true);

    // Fast, calm progress bar (0 to 100% in 600ms)
    const startTime = performance.now();
    const duration = 600;
    let animId: number;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const p = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(p);
      if (p < 100) {
        animId = requestAnimationFrame(tick);
      }
    };
    animId = requestAnimationFrame(tick);

    // Fade out at 650ms
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 650);

    // Unmount completely at 900ms
    const doneTimer = setTimeout(() => {
      setShouldRender(false);
    }, 900);

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  const handleDismiss = () => {
    setIsFading(true);
    setTimeout(() => {
      setShouldRender(false);
    }, 200);
  };

  if (!shouldRender || !mounted || typeof document === 'undefined') {
    return null;
  }

  const splashContent = (
    <aside
      role="status"
      aria-label={isAr ? 'منصة Medicology الطبية' : 'Medicology Medical Platform'}
      onClick={handleDismiss}
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center select-none cursor-pointer bg-white dark:bg-slate-950 transition-opacity duration-250 ease-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center px-4">
        {/* Subtle, Calm Stethoscope Mark */}
        <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200/60 dark:border-teal-800/60 flex items-center justify-center text-teal-600 dark:text-teal-400 mb-4 shadow-xs">
          <Stethoscope className="w-6 h-6 stroke-[2]" />
        </div>

        {/* Clean, Editorial Brand Typography */}
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-sans mb-1">
          Medicology
        </h1>

        {/* Quiet Subtitle */}
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-5">
          {isAr ? 'المنصة الطبية السريرية' : 'Clinical Learning Platform'}
        </p>

        {/* Minimalist 2px Progress Bar */}
        <div className="w-24 h-[2px] rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-teal-600 dark:bg-teal-500 rounded-full transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </aside>
  );

  return createPortal(splashContent, document.body);
}
