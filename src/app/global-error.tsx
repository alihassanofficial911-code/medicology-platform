'use client';

import React, { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global Root Layout Error caught:', error);
  }, [error]);

  return (
    <html lang="ar" dir="rtl" className="dark">
      <body className="bg-slate-950 text-slate-100 font-sans min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6 bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-950/60 border border-rose-800/80 flex items-center justify-center text-rose-400">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              تعذر تحميل التطبيق
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              حدث خطأ أساسي أثناء تهيئة النظام. يرجى الضغط على زر التحديث أدناه لإعادة تشغيل المنصة.
            </p>
          </div>

          {error.digest && (
            <div className="text-[11px] font-mono text-slate-500 bg-slate-800/80 px-3 py-1.5 rounded-lg inline-block">
              رمز التتبع: {error.digest}
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={() => reset()}
              className="w-full px-5 py-3 rounded-xl text-sm font-bold bg-primary-600 hover:bg-primary-700 text-white shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <RefreshCw className="w-4 h-4" />
              <span>إعادة تحميل المنصة</span>
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
