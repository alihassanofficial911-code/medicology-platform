'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, Zap, Brain, CreditCard } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  // We don't render on dedicated full-screen quiz session or admin page to maximize screen space
  if (pathname.startsWith('/quiz/session') || pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800/80 pb-[env(safe-area-inset-bottom,0px)] shadow-[0_-4px_20px_rgba(0,0,0,0.05)] transition-all"
      aria-label={isAr ? 'شريط التنقل السريع للهاتف' : 'Mobile Bottom Navigation'}
    >
      <div className="grid grid-cols-5 items-center h-16 max-w-lg mx-auto px-1">
        {/* 1. Home */}
        <Link
          href="/"
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            isActive('/') && pathname === '/'
              ? 'text-teal-600 dark:text-teal-400 font-bold'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-tight">{isAr ? 'الرئيسية' : 'Home'}</span>
        </Link>

        {/* 2. Subjects */}
        <Link
          href="/subjects"
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            isActive('/subjects')
              ? 'text-teal-600 dark:text-teal-400 font-bold'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-tight">{isAr ? 'المواد' : 'Subjects'}</span>
        </Link>

        {/* 3. Center Fast Quiz Action */}
        <Link
          href="/quiz"
          className="flex flex-col items-center justify-center -mt-5 group"
        >
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 ring-4 ring-white dark:ring-slate-900 ${
              isActive('/quiz')
                ? 'bg-gradient-to-tr from-teal-600 to-emerald-400 text-white shadow-teal-500/30'
                : 'bg-gradient-to-tr from-teal-700 to-teal-500 text-white shadow-teal-600/25 group-hover:scale-105'
            }`}
          >
            <Zap className="w-6 h-6 fill-white/20 animate-pulse" />
          </div>
          <span
            className={`text-[10px] mt-1 font-bold ${
              isActive('/quiz')
                ? 'text-teal-600 dark:text-teal-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {isAr ? 'اختبار سريع' : 'Fast Quiz'}
          </span>
        </Link>

        {/* 4. Flashcards */}
        <Link
          href="/flashcards"
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            isActive('/flashcards')
              ? 'text-teal-600 dark:text-teal-400 font-bold'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Brain className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-tight">{isAr ? 'البطاقات' : 'Cards'}</span>
        </Link>

        {/* 5. Pricing / Subscriptions */}
        <Link
          href="/pricing"
          className={`flex flex-col items-center justify-center py-1 transition-colors ${
            isActive('/pricing')
              ? 'text-teal-600 dark:text-teal-400 font-bold'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <CreditCard className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-tight">{isAr ? 'الاشتراكات' : 'Pricing'}</span>
        </Link>
      </div>
    </nav>
  );
}
