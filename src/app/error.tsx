'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home, ShieldAlert } from 'lucide-react';

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected runtime client error
    console.error('App-level React Error Boundary caught error:', error);
  }, [error]);

  const handleRecover = () => {
    try {
      localStorage.removeItem('med_active_quiz_session');
      if (typeof window !== 'undefined' && 'caches' in window) {
        caches.keys().then((names) => {
          names.forEach((name) => caches.delete(name));
        });
      }
    } catch {}
    window.location.href = '/';
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-md w-full text-center space-y-6 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center text-amber-500 shadow-inner">
          <AlertTriangle className="w-8 h-8 animate-pulse" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            حدث خطأ غير متوقع في الواجهة
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            تعذر إكمال تحميل هذه الصفحة بالشكل المعتاد. يمكنك إعادة المحاولة أو العودة للصفحة الرئيسية لمواصلة التدريب الطبي.
          </p>
        </div>

        {error.digest && (
          <div className="text-[11px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-3 py-1.5 rounded-lg inline-block">
            رمز الخطأ: {error.digest}
          </div>
        )}

        {error.message && (
          <p className="text-[11px] font-mono text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-2 rounded-lg max-w-sm mx-auto truncate" title={error.message}>
            {error.message}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={handleRecover}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-primary-600 hover:bg-primary-700 text-white shadow-md flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <RefreshCw className="w-4 h-4" />
            <span>إعادة تشغيل المنصة (Restart)</span>
          </button>
          <Link
            href="/"
            onClick={handleRecover}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 flex items-center justify-center gap-2 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>الصفحة الرئيسية</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
