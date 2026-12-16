'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Coffee,
  Flame,
  ChevronDown,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';

type PomodoroPreset = '25_5' | '50_10';
type PomodoroPhase = 'focus' | 'break';

interface StoredPomodoroState {
  preset: PomodoroPreset;
  phase: PomodoroPhase;
  isRunning: boolean;
  remainingSec: number;
  targetEndAt: number | null;
  muted: boolean;
  completedFocusSessions: number;
}

const STORAGE_KEY = 'med_pomodoro_state_v1';

const PRESET_DURATIONS: Record<PomodoroPreset, { focus: number; break: number; label: string }> = {
  '25_5': { focus: 25 * 60, break: 5 * 60, label: '25 / 5' },
  '50_10': { focus: 50 * 60, break: 10 * 60, label: '50 / 10' },
};

function getInitialState(): StoredPomodoroState {
  const fallback: StoredPomodoroState = {
    preset: '25_5',
    phase: 'focus',
    isRunning: false,
    remainingSec: PRESET_DURATIONS['25_5'].focus,
    targetEndAt: null,
    muted: false,
    completedFocusSessions: 0,
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StoredPomodoroState>;
    const preset: PomodoroPreset = parsed.preset === '50_10' ? '50_10' : '25_5';
    const phase: PomodoroPhase = parsed.phase === 'break' ? 'break' : 'focus';
    const muted = Boolean(parsed.muted);
    const completedFocusSessions = Number(parsed.completedFocusSessions || 0);
    const defaultDur = PRESET_DURATIONS[preset][phase];

    if (parsed.isRunning && typeof parsed.targetEndAt === 'number') {
      const diff = Math.max(0, Math.ceil((parsed.targetEndAt - Date.now()) / 1000));
      if (diff > 0) {
        return {
          preset,
          phase,
          isRunning: true,
          remainingSec: diff,
          targetEndAt: parsed.targetEndAt,
          muted,
          completedFocusSessions,
        };
      }
      // Timer already completed while away -> reset cleanly to next phase paused
      const nextPhase: PomodoroPhase = phase === 'focus' ? 'break' : 'focus';
      return {
        preset,
        phase: nextPhase,
        isRunning: false,
        remainingSec: PRESET_DURATIONS[preset][nextPhase],
        targetEndAt: null,
        muted,
        completedFocusSessions:
          phase === 'focus' ? completedFocusSessions + 1 : completedFocusSessions,
      };
    }

    const rem =
      typeof parsed.remainingSec === 'number' && parsed.remainingSec > 0
        ? Math.min(parsed.remainingSec, defaultDur)
        : defaultDur;

    return {
      preset,
      phase,
      isRunning: false,
      remainingSec: rem,
      targetEndAt: null,
      muted,
      completedFocusSessions,
    };
  } catch {
    return fallback;
  }
}

function playGentleChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5 soft medical chime
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.09, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Ignore autoplay/audio restriction errors cleanly
  }
}

function formatMMSS(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface PomodoroTimerProps {
  variant?: 'desktop' | 'drawer';
}

export default function PomodoroTimer({ variant = 'desktop' }: PomodoroTimerProps) {
  const { language } = useLanguage();
  const toast = useToast();
  const isAr = language === 'ar';

  const [state, setState] = useState<StoredPomodoroState>(() => ({
    preset: '25_5',
    phase: 'focus',
    isRunning: false,
    remainingSec: PRESET_DURATIONS['25_5'].focus,
    targetEndAt: null,
    muted: false,
    completedFocusSessions: 0,
  }));
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Hydrate from localStorage on mount + sync across desktop/drawer instances via custom event
  useEffect(() => {
    setState(getInitialState());
    setHydrated(true);

    const handleSync = (e: Event) => {
      const custom = e as CustomEvent<StoredPomodoroState>;
      if (custom.detail) {
        setState(custom.detail);
      }
    };
    window.addEventListener('med-pomodoro-sync', handleSync);
    return () => window.removeEventListener('med-pomodoro-sync', handleSync);
  }, []);

  const persistAndBroadcast = useCallback((next: StoredPomodoroState) => {
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent('med-pomodoro-sync', { detail: next }));
    } catch {}
  }, []);

  // Tick interval (only run ticker on desktop instance OR when visible to avoid duplicate toasts)
  // Deduplicate completion notification across mounted instances using a shared timestamp guard
  useEffect(() => {
    if (!hydrated || !state.isRunning || !state.targetEndAt) return;

    const timer = setInterval(() => {
      const now = Date.now();
      const diff = Math.max(0, Math.ceil((state.targetEndAt! - now) / 1000));

      if (diff <= 0) {
        const nextPhase: PomodoroPhase = state.phase === 'focus' ? 'break' : 'focus';
        const nextDur = PRESET_DURATIONS[state.preset][nextPhase];
        const nextCompleted =
          state.phase === 'focus'
            ? state.completedFocusSessions + 1
            : state.completedFocusSessions;

        const completionGuardKey = `med_pomo_done_${state.targetEndAt}`;
        let shouldNotify = false;
        try {
          if (!sessionStorage.getItem(completionGuardKey)) {
            sessionStorage.setItem(completionGuardKey, '1');
            shouldNotify = true;
          }
        } catch {
          shouldNotify = variant === 'desktop';
        }

        if (shouldNotify) {
          if (!state.muted) {
            playGentleChime();
          }
          if (state.phase === 'focus') {
            toast.success(
              isAr ? 'انتهت جلسة التركيز! أحسنت 🎉' : 'Focus session complete! Great job 🎉',
              isAr
                ? `خذ استراحة ${PRESET_DURATIONS[state.preset].break / 60} دقائق قبل الجلسة القادمة.`
                : `Take a ${PRESET_DURATIONS[state.preset].break / 60}-minute break before your next round.`
            );
          } else {
            toast.info(
              isAr ? 'انتهت فترة الراحة ⏱️' : 'Break time is over ⏱️',
              isAr ? 'مستعد للعودة إلى المذاكرة؟' : 'Ready to jump back into focus mode?'
            );
          }
        }

        persistAndBroadcast({
          ...state,
          phase: nextPhase,
          isRunning: false,
          remainingSec: nextDur,
          targetEndAt: null,
          completedFocusSessions: nextCompleted,
        });
      } else {
        setState((prev) => (prev.remainingSec === diff ? prev : { ...prev, remainingSec: diff }));
      }
    }, 500);

    return () => clearInterval(timer);
  }, [hydrated, state, isAr, toast, persistAndBroadcast, variant]);

  // Outside click closes desktop popover
  useEffect(() => {
    if (!open || variant !== 'desktop') return;
    const handleOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open, variant]);

  const handleToggleRun = () => {
    if (state.isRunning) {
      persistAndBroadcast({
        ...state,
        isRunning: false,
        targetEndAt: null,
      });
    } else {
      const rem = state.remainingSec > 0 ? state.remainingSec : PRESET_DURATIONS[state.preset][state.phase];
      persistAndBroadcast({
        ...state,
        isRunning: true,
        remainingSec: rem,
        targetEndAt: Date.now() + rem * 1000,
      });
    }
  };

  const handleReset = () => {
    persistAndBroadcast({
      ...state,
      isRunning: false,
      remainingSec: PRESET_DURATIONS[state.preset][state.phase],
      targetEndAt: null,
    });
  };

  const handleSelectPreset = (preset: PomodoroPreset) => {
    persistAndBroadcast({
      ...state,
      preset,
      isRunning: false,
      remainingSec: PRESET_DURATIONS[preset][state.phase],
      targetEndAt: null,
    });
  };

  const handleSelectPhase = (phase: PomodoroPhase) => {
    persistAndBroadcast({
      ...state,
      phase,
      isRunning: false,
      remainingSec: PRESET_DURATIONS[state.preset][phase],
      targetEndAt: null,
    });
  };

  const handleToggleMute = () => {
    persistAndBroadcast({
      ...state,
      muted: !state.muted,
    });
  };

  const totalPhaseSec = PRESET_DURATIONS[state.preset][state.phase];
  const progressPct = Math.min(
    100,
    Math.max(0, Math.round(((totalPhaseSec - state.remainingSec) / totalPhaseSec) * 100))
  );

  const panelBody = (
    <div dir={isAr ? 'rtl' : 'ltr'} className="space-y-3">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {state.phase === 'focus' ? (
            <Flame className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          ) : (
            <Coffee className="w-4 h-4 text-amber-500" />
          )}
          <span className="text-xs font-extrabold text-slate-900 dark:text-white">
            {isAr ? 'مؤقت بومودورو للمذاكرة' : 'Study Pomodoro'}
          </span>
        </div>
        <button
          type="button"
          onClick={handleToggleMute}
          className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={
            state.muted
              ? isAr
                ? 'تشغيل صوت التنبيه'
                : 'Unmute chime'
              : isAr
              ? 'كتم صوت التنبيه'
              : 'Mute chime'
          }
          aria-label={state.muted ? 'Unmute timer' : 'Mute timer'}
        >
          {state.muted ? <VolumeX className="w-3.5 h-3.5 text-slate-400" /> : <Volume2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />}
        </button>
      </div>

      {/* Phase Toggle (Focus / Break) */}
      <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
        <button
          type="button"
          onClick={() => handleSelectPhase('focus')}
          className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
            state.phase === 'focus'
              ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {isAr ? 'تركيز' : 'Focus'}
        </button>
        <button
          type="button"
          onClick={() => handleSelectPhase('break')}
          className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
            state.phase === 'break'
              ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-300 shadow-xs'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {isAr ? 'استراحة' : 'Break'}
        </button>
      </div>

      {/* Clock Display + Progress Bar */}
      <div className="text-center py-2 px-3 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/70 dark:border-slate-800">
        <div
          dir="ltr"
          className={`font-mono text-3xl font-black tracking-tight ${
            state.phase === 'focus'
              ? 'text-slate-900 dark:text-white'
              : 'text-amber-600 dark:text-amber-400'
          }`}
        >
          {formatMMSS(state.remainingSec)}
        </div>
        <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mt-2">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              state.phase === 'focus' ? 'bg-teal-500' : 'bg-amber-500'
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
        {state.completedFocusSessions > 0 && (
          <div className="text-[10px] font-bold text-slate-400 mt-1.5">
            {isAr
              ? `جلسات تركيز مكتملة اليوم: ${state.completedFocusSessions}`
              : `Completed focus rounds: ${state.completedFocusSessions}`}
          </div>
        )}
      </div>

      {/* Presets (25/5 & 50/10) */}
      <div className="grid grid-cols-2 gap-1.5">
        {(['25_5', '50_10'] as PomodoroPreset[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => handleSelectPreset(p)}
            className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
              state.preset === p
                ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border-teal-300 dark:border-teal-700'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {PRESET_DURATIONS[p].label} {isAr ? 'د' : 'min'}
          </button>
        ))}
      </div>

      {/* Controls: Start / Pause & Reset */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggleRun}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer ${
            state.isRunning
              ? 'bg-amber-500 hover:bg-amber-600'
              : 'bg-teal-600 hover:bg-teal-700'
          }`}
        >
          {state.isRunning ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              <span>{isAr ? 'إيقاف مؤقت' : 'Pause'}</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isAr ? 'ابدأ المؤقت' : 'Start'}</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          title={isAr ? 'إعادة ضبط المؤقت' : 'Reset timer'}
          aria-label={isAr ? 'إعادة ضبط' : 'Reset'}
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  // Mobile Drawer Compact Collapsible Variant
  if (variant === 'drawer') {
    return (
      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
        >
          <span className="flex items-center gap-2">
            <Timer
              className={`w-4 h-4 ${
                state.isRunning ? 'text-teal-600 dark:text-teal-400 animate-pulse' : 'text-teal-600 dark:text-teal-400'
              }`}
            />
            <span>{isAr ? 'مؤقت بومودورو (25/5)' : 'Pomodoro Timer'}</span>
          </span>
          <span className="flex items-center gap-1.5">
            {hydrated && (
              <span
                dir="ltr"
                className={`font-mono text-[11px] px-2 py-0.5 rounded-md font-bold ${
                  state.isRunning
                    ? 'bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {formatMMSS(state.remainingSec)}
              </span>
            )}
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
            />
          </span>
        </button>
        {open && (
          <div className="p-3 border-t border-slate-100 dark:border-slate-800">{panelBody}</div>
        )}
      </div>
    );
  }

  // Desktop Navbar Trigger + Popover Variant
  return (
    <div ref={popoverRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex items-center justify-center gap-1.5 px-2 xl:px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all shrink-0 whitespace-nowrap cursor-pointer ${
          state.isRunning
            ? state.phase === 'focus'
              ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border-teal-300 dark:border-teal-700'
              : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700'
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700'
        }`}
        title={isAr ? 'مؤقت بومودورو للمذاكرة (25/5 أو 50/10)' : 'Study Pomodoro Timer (25/5 or 50/10)'}
        aria-expanded={open}
        aria-label={isAr ? 'مؤقت بومودورو' : 'Pomodoro Timer'}
      >
        <Timer className={`w-3.5 h-3.5 shrink-0 ${state.isRunning ? 'animate-pulse' : ''}`} />
        {hydrated && state.isRunning ? (
          <span dir="ltr" className="font-mono font-extrabold">
            {formatMMSS(state.remainingSec)}
          </span>
        ) : (
          <span className="hidden xl:inline">{isAr ? 'بومودورو' : 'Focus'}</span>
        )}
      </button>

      {open && (
        <div
          className={`absolute top-full mt-2 ${
            isAr ? 'left-0 origin-top-left' : 'right-0 origin-top-right'
          } w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-3.5 z-50 animate-sleek-in`}
        >
          {panelBody}
        </div>
      )}
    </div>
  );
}
