'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, Zap, Brain, Trophy, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isAr = language === 'ar';
  const isAdmin = user?.role === 'admin';

  // Do not render before mount or on full-screen quiz session
  if (!mounted || typeof document === 'undefined' || pathname.startsWith('/quiz/session')) {
    return null;
  }

  const navItems = [
    {
      href: '/',
      labelAr: 'الرئيسية',
      labelEn: 'Home',
      icon: Home,
      isActive: pathname === '/',
    },
    {
      href: '/subjects',
      labelAr: 'المواد',
      labelEn: 'Subjects',
      icon: BookOpen,
      isActive: pathname.startsWith('/subjects'),
    },
    {
      href: '/quiz',
      labelAr: 'اختبر نفسك',
      labelEn: 'Quiz',
      icon: Zap,
      isActive: pathname.startsWith('/quiz'),
      isCenter: true,
    },
    {
      href: '/flashcards',
      labelAr: 'البطاقات',
      labelEn: 'Cards',
      icon: Brain,
      isActive: pathname.startsWith('/flashcards'),
    },
    isAdmin
      ? {
          href: '/admin',
          labelAr: 'الإدارة',
          labelEn: 'Admin',
          icon: ShieldCheck,
          isActive: pathname.startsWith('/admin'),
        }
      : {
          href: '/stats',
          labelAr: 'المتصدرين',
          labelEn: 'Leaderboard',
          icon: Trophy,
          isActive: pathname.startsWith('/stats'),
        },
  ];

  const content = (
    <nav
      className="md:hidden fixed bottom-3 inset-x-3 z-[999] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg rounded-2xl select-none py-1 px-1.5"
      aria-label={isAr ? 'شريط التنقل السريع للهاتف' : 'Mobile Bottom Navigation'}
    >
      <div className="grid grid-cols-5 items-center h-12 px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.isActive;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center py-1 px-1 transition-all duration-200 active:scale-90 ${
                active
                  ? '-translate-y-1 scale-105 bg-gradient-to-tr from-teal-600 to-emerald-500 text-white shadow-md shadow-teal-500/30 rounded-xl'
                  : 'text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-300'
              }`}
            >
              <Icon
                className={`w-4 h-4 transition-transform ${
                  active ? 'scale-105 drop-shadow-xs' : item.isCenter ? 'text-teal-600 dark:text-teal-400' : ''
                }`}
              />
              <span
                className={`text-[10px] tracking-tight mt-0.5 whitespace-nowrap ${
                  active ? 'text-white font-bold' : 'font-medium'
                }`}
              >
                {isAr ? item.labelAr : item.labelEn}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );

  return createPortal(content, document.body);
}
