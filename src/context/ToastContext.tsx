'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export type ToastVariant = 'success' | 'error' | 'info' | 'warning';

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
}

interface ToastItem extends ToastInput {
  id: string;
  variant: ToastVariant;
  durationMs: number;
}

interface ToastContextValue {
  showToast: (toast: ToastInput) => string;
  dismissToast: (id: string) => void;
  success: (title: string, description?: string) => string;
  error: (title: string, description?: string) => string;
  info: (title: string, description?: string) => string;
  warning: (title: string, description?: string) => string;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const MAX_VISIBLE_TOASTS = 3;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    setMounted(true);
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current.clear();
    };
  }, []);

  const dismissToast = useCallback((id: string) => {
    const existingTimer = timersRef.current.get(id);
    if (existingTimer) {
      clearTimeout(existingTimer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({ title, description, variant = 'info', durationMs = 3600 }: ToastInput): string => {
      const id = `toast_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      const nextItem: ToastItem = {
        id,
        title,
        description,
        variant,
        durationMs,
      };

      setToasts((prev) => {
        const trimmed = prev.slice(-(MAX_VISIBLE_TOASTS - 1));
        return [...trimmed, nextItem];
      });

      if (durationMs > 0) {
        const timer = setTimeout(() => {
          timersRef.current.delete(id);
          setToasts((prev) => prev.filter((item) => item.id !== id));
        }, durationMs);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    []
  );

  const success = useCallback(
    (title: string, description?: string) => showToast({ title, description, variant: 'success' }),
    [showToast]
  );
  const error = useCallback(
    (title: string, description?: string) =>
      showToast({ title, description, variant: 'error', durationMs: 4800 }),
    [showToast]
  );
  const info = useCallback(
    (title: string, description?: string) => showToast({ title, description, variant: 'info' }),
    [showToast]
  );
  const warning = useCallback(
    (title: string, description?: string) =>
      showToast({ title, description, variant: 'warning', durationMs: 4200 }),
    [showToast]
  );

  const renderIcon = (variant: ToastVariant) => {
    switch (variant) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />;
      default:
        return <Info className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />;
    }
  };

  const getVariantBorder = (variant: ToastVariant) => {
    switch (variant) {
      case 'success':
        return 'border-emerald-200 dark:border-emerald-800/80 bg-white/95 dark:bg-slate-900/95';
      case 'error':
        return 'border-rose-200 dark:border-rose-800/80 bg-white/95 dark:bg-slate-900/95';
      case 'warning':
        return 'border-amber-200 dark:border-amber-800/80 bg-white/95 dark:bg-slate-900/95';
      default:
        return 'border-teal-200 dark:border-teal-800/80 bg-white/95 dark:bg-slate-900/95';
    }
  };

  const viewport =
    mounted && typeof document !== 'undefined' && toasts.length > 0
      ? createPortal(
          <div
            dir={isAr ? 'rtl' : 'ltr'}
            aria-live="polite"
            aria-atomic="false"
            className={`fixed z-[10000] pointer-events-none bottom-20 md:bottom-6 inset-x-3 md:inset-x-auto ${
              isAr ? 'md:left-6' : 'md:right-6'
            } flex flex-col gap-2.5 items-stretch md:w-[360px]`}
          >
            {toasts.map((toast) => (
              <div
                key={toast.id}
                role={toast.variant === 'error' ? 'alert' : 'status'}
                className={`pointer-events-auto flex items-start gap-2.5 p-3.5 rounded-2xl border shadow-xl backdrop-blur-md animate-fade-in-up ${getVariantBorder(
                  toast.variant
                )}`}
              >
                {renderIcon(toast.variant)}
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {toast.title}
                  </p>
                  {toast.description && (
                    <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {toast.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
                  aria-label={isAr ? 'إغلاق الإشعار' : 'Dismiss notification'}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>,
          document.body
        )
      : null;

  return (
    <ToastContext.Provider value={{ showToast, dismissToast, success, error, info, warning }}>
      {children}
      {viewport}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    // Graceful no-op fallback if used outside provider during tests/SSR
    return {
      showToast: () => '',
      dismissToast: () => {},
      success: () => '',
      error: () => '',
      info: () => '',
      warning: () => '',
    };
  }
  return ctx;
}
