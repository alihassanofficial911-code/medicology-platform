'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, Zap, Brain, BarChart3, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const { user } = useAuth();
  const isAr = language === 'ar';
  const isAdmin = user?.role === 'admin';

  // Do not render on full-screen quiz session to keep maximum examination focus
  if (pathname.startsWith('/quiz/session')) {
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
          labelAr: 'الإحصائيات',
          labelEn: 'Stats',
          icon: BarChart3,
          isActive: pathname.startsWith('/stats'),
        },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-3 inset-x-3 z-40 backdrop-blur-2xl bg-white/85 dark:bg-slate-900/85 border border-white/60 dark:border-slate-700/70 shadow-[0_12px_32px_-8px_rgba(13,148,136,0.28)] rounded-2xl select-none transition-all duration-300"
      aria-label={isAr ? 'شريط التنقل السريع للهاتف' : 'Mobile Bottom Navigation'}
    >
      <div className="grid grid-cols-5 items-center h-16 px-1.5 py-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.isActive;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center py-1 px-1 transition-all duration-200 active:scale-90 ${
                active
                  ? '-translate-y-1.5 scale-105 bg-gradient-to-tr from-teal-600 to-emerald-500 text-white shadow-lg shadow-teal-500/30 rounded-xl'
                  : 'text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-300'
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-transform ${
                  active ? 'scale-110 drop-shadow-xs' : item.isCenter ? 'text-teal-600 dark:text-teal-400' : ''
                }`}
              />
              <span
                className={`text-[10px] tracking-tight mt-0.5 whitespace-nowrap font-bold ${
                  active ? 'text-white' : ''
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
}
