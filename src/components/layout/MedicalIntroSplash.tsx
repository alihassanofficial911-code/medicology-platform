'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Stethoscope, Sparkles, Activity, ShieldCheck, Heart, Zap, ChevronRight, RefreshCw } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  type: 'circle' | 'hex';
}

export default function MedicalIntroSplash() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [mounted, setMounted] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [shockwaveActive, setShockwaveActive] = useState(false);

  // Live HUD Telemetry State
  const [bpm, setBpm] = useState(72);
  const [casesCount, setCasesCount] = useState(0);
  const [modulesCount, setModulesCount] = useState(0);
  const [progress, setProgress] = useState(0);

  // Interactive 3D Tilt Coordinates
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: -1000, y: -1000 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Setup / Check Session Storage & Event Listeners
  const startIntro = useCallback(() => {
    setIsExiting(false);
    setShockwaveActive(false);
    setCasesCount(0);
    setModulesCount(0);
    setProgress(0);
    setShouldRender(true);

    // Smooth counter animation
    const startTime = performance.now();
    const duration = 2200;

    let animId: number;
    const animateStats = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const ratio = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);

      setProgress(Math.round(eased * 100));
      setCasesCount(Math.round(eased * 4820));
      setModulesCount(Math.round(eased * 16));

      if (ratio < 1) {
        animId = requestAnimationFrame(animateStats);
      }
    };
    animId = requestAnimationFrame(animateStats);

    // Minor BPM fluctuation to simulate live cardiac monitor
    const bpmInterval = setInterval(() => {
      setBpm(70 + Math.floor(Math.random() * 6));
    }, 1200);

    // Auto exit shockwave at 2.7s if student didn't click
    const autoExitTimer = setTimeout(() => {
      handleExitPortal();
    }, 2700);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(bpmInterval);
      clearTimeout(autoExitTimer);
    };
  }, []);

  useEffect(() => {
    setMounted(true);

    if (typeof window === 'undefined') return;

    // Check if user has already seen the intro during this browser session
    try {
      const alreadySeen = sessionStorage.getItem('medicology_intro_seen_v2');
      if (alreadySeen) {
        setShouldRender(false);
      } else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        sessionStorage.setItem('medicology_intro_seen_v2', 'true');
        startIntro();
      }
    } catch {
      startIntro();
    }

    // Listen for custom trigger to replay intro anywhere in the app
    const handleReplay = () => {
      try {
        sessionStorage.removeItem('medicology_intro_seen_v2');
      } catch {}
      startIntro();
    };

    window.addEventListener('medicology:replay-intro', handleReplay);
    return () => window.removeEventListener('medicology:replay-intro', handleReplay);
  }, [startIntro]);

  // Interactive Canvas Particle System (Medical Nodes & Hexagons)
  useEffect(() => {
    if (!shouldRender) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Generate ~35 floating medical nodes
    const particleCount = Math.min(40, Math.floor(width / 35));
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2.5 + 1.2,
        alpha: Math.random() * 0.45 + 0.2,
        type: i % 4 === 0 ? 'hex' : 'circle',
      });
    }

    const drawHexagon = (x: number, y: number, r: number, alpha: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const hx = x + r * Math.cos(angle);
        const hy = y + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(45, 212, 191, ${alpha * 0.7})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Connect nearby nodes with subtle neural lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.22;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(20, 184, 166, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw and update each particle
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around boundaries
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        if (p.type === 'hex') {
          drawHexagon(p.x, p.y, p.radius * 3.5, p.alpha);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(52, 211, 153, ${p.alpha})`;
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [shouldRender]);

  // Handle Mouse / Touch movement for 3D perspective tilt & cursor light
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    setCursorPos({ x: clientX, y: clientY });

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const tiltX = ((clientY - centerY) / centerY) * -11; // -11 to +11 deg
    const tiltY = ((clientX - centerX) / centerX) * 11;
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      setCursorPos({ x: touch.clientX, y: touch.clientY });
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      setTilt({
        x: ((touch.clientY - centerY) / centerY) * -8,
        y: ((touch.clientX - centerX) / centerX) * 8,
      });
    }
  };

  // Exit Shockwave Portal Handler
  const handleExitPortal = () => {
    if (shockwaveActive || isExiting) return;
    setShockwaveActive(true);

    // Haptic feedback for tactile feel on mobile
    try {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate([15, 30, 25]);
      }
    } catch {}

    // Trigger expanding portal curtain
    setTimeout(() => {
      setIsExiting(true);
    }, 280);

    // Unmount after smooth transition
    setTimeout(() => {
      setShouldRender(false);
      setIsExiting(false);
      setShockwaveActive(false);
    }, 750);
  };

  if (!shouldRender || !mounted || typeof document === 'undefined') {
    return null;
  }

  const splashContent = (
    <aside
      role="status"
      aria-label={isAr ? 'بوابة Medicology الطبية التفاعلية' : 'Medicology Interactive Medical Portal'}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onClick={handleExitPortal}
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center select-none overflow-hidden cursor-pointer transition-all duration-700 ease-out ${
        isExiting
          ? 'opacity-0 scale-125 blur-xl pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
      style={{
        background: 'radial-gradient(circle at center, #052e2b 0%, #031e1c 40%, #020b14 80%, #000408 100%)',
      }}
    >
      {/* 1. Dynamic Cursor Light Follower */}
      <div
        className="absolute pointer-events-none rounded-full w-[550px] h-[550px] bg-teal-400/15 blur-[120px] transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2"
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
        }}
      />

      {/* 2. Interactive Canvas Particle Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-80"
      />

      {/* 3. Radial Cybernetic Grid Lines */}
      <div className="absolute inset-0 bg-medical-matrix opacity-40 pointer-events-none" />

      {/* 4. Top Telemetry HUD Bar (Live Cardiac & System Vitals) */}
      <div className="absolute top-5 inset-x-6 z-20 flex items-center justify-between pointer-events-none text-xs font-mono">
        {/* Left: Cardiac & Vitals Telemetry */}
        <div className="flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-teal-500/30 backdrop-blur-md shadow-lg shadow-teal-950/40">
          <div className="flex items-center gap-1.5 text-rose-400 font-bold">
            <Heart className="w-3.5 h-3.5 fill-rose-500 animate-pulse" />
            <span>{bpm} BPM</span>
          </div>
          <span className="text-teal-400/40">|</span>
          <span className="text-emerald-300 font-medium">SpO₂ 99%</span>
          <span className="text-teal-400/40">|</span>
          <span className="text-teal-200/80 hidden sm:inline">BP 120/80</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
        </div>

        {/* Right: Skip / Fast Enter Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleExitPortal();
          }}
          className="pointer-events-auto flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white border border-white/20 backdrop-blur-md text-xs font-bold transition-all active:scale-95 shadow-md"
        >
          <span>{isAr ? 'تخطي ودخول' : 'Skip & Enter'}</span>
          <ChevronRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* 5. Expanding Shockwave Ripple Waves when Triggered */}
      {shockwaveActive && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-40">
          <div className="absolute w-32 h-32 rounded-full border-4 border-teal-300 shadow-[0_0_50px_rgba(45,212,191,0.9)] animate-ping" />
          <div className="absolute w-64 h-64 rounded-full border-2 border-emerald-400 shadow-[0_0_80px_rgba(52,211,153,0.7)] animate-ping" style={{ animationDuration: '600ms' }} />
          <div className="absolute w-[500px] h-[500px] rounded-full bg-radial from-teal-400/30 to-transparent scale-150 transition-transform duration-500" />
        </div>
      )}

      {/* 6. Central Interactive 3D Holographic HUD Card */}
      <div
        ref={containerRef}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.12s ease-out',
        }}
        className="relative z-10 flex flex-col items-center text-center px-4 max-w-lg w-full transform-style-3d will-change-transform"
      >
        {/* Holographic Glowing Outer Ring */}
        <div className="relative mb-6 group">
          {/* Animated Multi-color Pulse Glow Ring */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-teal-500 via-emerald-400 to-cyan-400 opacity-60 blur-xl animate-pulse" />
          
          {/* Outer Cybernetic Rotating Border Ring */}
          <div className="absolute -inset-2 rounded-3xl border border-teal-400/40 animate-spin" style={{ animationDuration: '18s' }} />

          {/* Interactive Central Shield Button */}
          <div
            className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-slate-900/95 via-teal-950/95 to-slate-950/95 border-2 border-teal-400/80 shadow-2xl shadow-teal-500/50 flex flex-col items-center justify-center text-white backdrop-blur-2xl transition-all duration-300 hover:scale-105 active:scale-95 group-hover:border-emerald-300"
          >
            <Stethoscope className="w-12 h-12 sm:w-14 sm:h-14 text-teal-300 drop-shadow-[0_0_15px_rgba(45,212,191,0.9)] animate-pulse" />
            <div className="absolute -bottom-2 px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black tracking-wider uppercase shadow-md border border-emerald-300">
              Live HUD
            </div>
          </div>
        </div>

        {/* Brand Name "Medicology" with 3D Holographic Gradient */}
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-2">
          <span className="bg-gradient-to-r from-white via-teal-100 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_4px_25px_rgba(20,184,166,0.7)] font-sans">
            Medicology
          </span>
        </h1>

        {/* Sub-slogan */}
        <p className="text-xs sm:text-sm font-bold tracking-wide text-teal-200/90 mb-5 flex items-center justify-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>
            {isAr
              ? 'المنصة الطبية الذكية • بنك الحالات الإكلينيكية والـ USMLE & EMLE'
              : 'Smart Medical Platform • USMLE & EMLE Clinical Vignette Bank'}
          </span>
        </p>

        {/* Continuous Dual-Layer Dynamic ECG Wave */}
        <div className="w-full max-w-sm sm:max-w-md h-14 sm:h-16 mb-5 relative flex items-center justify-center overflow-hidden rounded-xl bg-slate-950/50 border border-teal-500/20 backdrop-blur-md shadow-inner">
          <svg
            viewBox="0 0 600 100"
            className="w-full h-full overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Grid Guideline */}
            <line x1="0" y1="50" x2="600" y2="50" stroke="rgba(20,184,166,0.15)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="0" y1="25" x2="600" y2="25" stroke="rgba(20,184,166,0.08)" strokeWidth="1" strokeDasharray="2 4" />
            <line x1="0" y1="75" x2="600" y2="75" stroke="rgba(20,184,166,0.08)" strokeWidth="1" strokeDasharray="2 4" />

            {/* Glowing Moving Wave Layer 1 */}
            <path
              d="M 0 50 L 90 50 Q 105 42 120 50 L 140 50 L 150 55 L 165 10 L 180 90 L 192 50 L 210 50 Q 225 32 245 50 L 330 50 Q 345 42 360 50 L 380 50 L 390 55 L 405 10 L 420 90 L 432 50 L 450 50 Q 465 32 485 50 L 600 50"
              stroke="#2dd4bf"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                filter: 'drop-shadow(0 0 10px rgba(45, 212, 191, 0.9))',
              }}
            />
          </svg>

          {/* Scanning Beam Highlight */}
          <div className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent animate-scan-fast pointer-events-none" />
        </div>

        {/* Live Counters & System Readiness Telemetry */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full max-w-sm sm:max-w-md mb-6">
          <div className="p-2.5 rounded-xl bg-slate-900/80 border border-teal-500/30 backdrop-blur-md">
            <span className="block text-base sm:text-lg font-black text-emerald-300 font-mono">
              +{casesCount.toLocaleString()}
            </span>
            <span className="text-[10px] text-teal-200/70 font-semibold">
              {isAr ? 'حالة إكلينيكية' : 'Clinical Cases'}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/80 border border-teal-500/30 backdrop-blur-md">
            <span className="block text-base sm:text-lg font-black text-cyan-300 font-mono">
              {modulesCount}/16
            </span>
            <span className="text-[10px] text-teal-200/70 font-semibold">
              {isAr ? 'موديول معتمد' : 'Modules Calibrated'}
            </span>
          </div>

          <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-slate-900/80 border border-teal-500/30 backdrop-blur-md">
            <span className="block text-base sm:text-lg font-black text-amber-300 font-mono">
              {progress}%
            </span>
            <span className="text-[10px] text-teal-200/70 font-semibold">
              {isAr ? 'جاهزية النظام' : 'Engine Ready'}
            </span>
          </div>
        </div>

        {/* Interactive Shockwave CTA Banner */}
        <div className="relative group/btn cursor-pointer">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-teal-400 to-emerald-400 opacity-60 blur-sm group-hover/btn:opacity-100 transition-opacity" />
          <div className="relative px-5 py-2.5 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-teal-900/50">
            <Sparkles className="w-4 h-4 text-amber-200 animate-spin" />
            <span>
              {isAr
                ? 'اضغط في أي مكان للدخول الفوري ⚡'
                : 'Click anywhere to Enter Immediately ⚡'}
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Hint */}
      <div className="absolute bottom-5 z-20 text-[11px] text-teal-400/50 font-mono">
        MEDICOLOGY SECURE CLINICAL PORTAL v2.6 • 2026
      </div>
    </aside>
  );

  return createPortal(splashContent, document.body);
}
