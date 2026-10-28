'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sun, Moon, User, LogOut, Home, BookOpen, BarChart3, AlertCircle, Globe, CreditCard, Sparkles, Settings, Video as VideoIcon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useSubscription } from '@/context/SubscriptionContext';

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { user, isLoggedIn, logout } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const { userSubscriptions, hasFullAccess } = useSubscription();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { label: t('nav.home', 'الرئيسية'), href: '/', icon: Home },
    { label: t('nav.subjects', 'المواد'), href: '/subjects', icon: BookOpen },
    { label: language === 'ar' ? '🎬 الشروحات والملفات' : '🎬 Lectures & Files', href: '/videos', icon: VideoIcon },
    { label: language === 'ar' ? 'الاشتراكات والأسعار' : 'Pricing & Plans', href: '/pricing', icon: CreditCard },
    { label: t('nav.stats', 'الإحصائيات'), href: '/stats', icon: BarChart3 },
    { label: t('nav.mistakes', 'سجل الأخطاء'), href: '/mistakes', icon: AlertCircle },
  ];

  // Track scroll for shadow effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const userInitial = user?.name ? user.name.charAt(0) : '?';

  return (
    <>
      <nav
        className={`sticky top-0 z-50 transition-shadow duration-300 ${
          scrolled ? 'shadow-md' : 'shadow-sm'
        } glass border-b border-slate-200/50 dark:border-slate-700/50`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-lg text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <span className="text-2xl">🏥</span>
              <span className="hidden sm:inline">
                {language === 'ar' ? 'بنك أسئلة الطب' : 'Med Question Bank'}
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Right Side */}
            <div className="hidden md:flex items-center gap-2">
              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
                title={language === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
              >
                <Globe className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                <span>{language === 'ar' ? 'English' : 'عربي'}</span>
              </button>

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={theme === 'dark' ? (language === 'ar' ? 'تفعيل الوضع الفاتح' : 'Switch to Light Mode') : (language === 'ar' ? 'تفعيل الوضع الداكن' : 'Switch to Dark Mode')}
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>

              {/* Admin Panel Quick Link - ONLY visible for authenticated admins */}
              {(user?.role === 'admin' || user?.email === 'alihassanofficial911@gmail.com') && (
                <Link
                  href="/admin"
                  className="px-3 py-1.5 rounded-xl text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-all flex items-center gap-1.5 font-bold text-xs shadow-sm"
                  title={language === 'ar' ? 'لوحة تحكم المسؤول (Admin)' : 'Admin Dashboard'}
                >
                  <Settings className="w-4 h-4 text-amber-500 animate-spin-slow" />
                  <span>{language === 'ar' ? '⚙️ لوحة التحكم (Admin)' : '⚙️ Admin Panel'}</span>
                </Link>
              )}

              {/* Subscription Status or Upgrade CTA */}
              {userSubscriptions.length > 0 ? (
                <Link
                  href="/pricing"
                  className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800"
                  title={language === 'ar' ? 'عرض تفاصيل الاشتراك' : 'View Subscription Details'}
                >
                  <Sparkles className="w-3.5 h-3.5 text-green-600" />
                  <span>
                    {hasFullAccess()
                      ? language === 'ar' ? '💎 باقة شاملة' : '💎 All-Access Pass'
                      : language === 'ar'
                        ? userSubscriptions[0].planTitleAr
                        : userSubscriptions[0].planType === 'yearly_year'
                          ? `Year ${userSubscriptions[0].yearLevel} Pass`
                          : userSubscriptions[0].planType === 'single_subject'
                            ? `${userSubscriptions[0].subjectId?.toUpperCase()} Pass`
                            : 'Active Pass'}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/pricing"
                  className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-sm transition-all"
                >
                  <span>{language === 'ar' ? '⚡ اشترك الآن' : '⚡ Upgrade Now'}</span>
                </Link>
              )}

              {/* User / Login */}
              {isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                    <div className="w-7 h-7 rounded-full bg-primary-500 text-white flex items-center justify-center text-xs font-bold">
                      {userInitial}
                    </div>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      {user?.name}
                    </span>
                  </div>
                  <button
                    onClick={logout}
                    className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    aria-label={language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                    title={language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link href="/login" className="btn-primary text-xs px-3.5 py-2 font-bold">
                  {t('nav.login', 'تسجيل الدخول')}
                </Link>
              )}
            </div>

            {/* Mobile: language + dark mode + hamburger */}
            <div className="flex md:hidden items-center gap-1.5">
              <button
                onClick={toggleLanguage}
                className="px-2.5 py-1 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {language === 'ar' ? 'EN' : 'عربي'}
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={theme === 'dark' ? (language === 'ar' ? 'تفعيل الوضع الفاتح' : 'Switch to Light Mode') : (language === 'ar' ? 'تفعيل الوضع الداكن' : 'Switch to Dark Mode')}
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={language === 'ar' ? 'فتح القائمة' : 'Open Menu'}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 ${language === 'ar' ? 'right-0' : 'left-0'} z-50 h-full w-72 bg-white dark:bg-slate-900 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : (language === 'ar' ? 'translate-x-full' : '-translate-x-full')
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
            <span className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-xl">🏥</span>
              {language === 'ar' ? 'بنك أسئلة الطب' : 'Med Question Bank'}
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={language === 'ar' ? 'إغلاق القائمة' : 'Close Menu'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Info in Drawer */}
          {isLoggedIn && user && (
            <div className="p-4 border-b border-slate-200 dark:border-slate-700">
              <Link
                href="/profile"
                className="flex items-center gap-3"
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="w-10 h-10 rounded-full bg-primary-500 text-white flex items-center justify-center text-base font-bold">
                  {userInitial}
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white text-sm">
                    {user.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {user.email || (language === 'ar' ? 'حساب زائر' : 'Guest Account')}
                  </p>
                </div>
              </Link>
            </div>
          )}

          {/* Nav Links */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {link.label}
                </Link>
              );
            })}
            {/* Admin Link - ONLY visible for authenticated admins */}
            {(user?.role === 'admin' || user?.email === 'alihassanofficial911@gmail.com') && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800"
              >
                <Settings className="w-5 h-5 text-amber-500" />
                <span>{language === 'ar' ? '⚙️ لوحة التحكم (Admin)' : '⚙️ Admin Panel'}</span>
              </Link>
            )}
          </nav>

          {/* Drawer Footer */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-700 space-y-2">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Globe className="w-5 h-5 text-primary-600" />
              <span>{language === 'ar' ? 'English (التحويل للإنجليزية)' : 'العربية (Switch to Arabic)'}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-5 h-5" />
                  {language === 'ar' ? 'الوضع الفاتح' : 'Light Mode'}
                </>
              ) : (
                <>
                  <Moon className="w-5 h-5" />
                  {language === 'ar' ? 'الوضع الداكن' : 'Dark Mode'}
                </>
              )}
            </button>

            {isLoggedIn ? (
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                {language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-bold btn-primary"
              >
                <User className="w-5 h-5" />
                {t('nav.login', 'تسجيل الدخول')}
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
