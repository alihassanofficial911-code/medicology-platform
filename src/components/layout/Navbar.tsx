'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Sun,
  Moon,
  User,
  LogOut,
  Home,
  BookOpen,
  BarChart3,
  AlertCircle,
  Globe,
  CreditCard,
  Sparkles,
  Settings,
  Video as VideoIcon,
  Stethoscope,
  Brain,
  Search,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useSubscription } from '@/context/SubscriptionContext';
import GlobalSearchModal from './GlobalSearchModal';
import InstallAppPrompt from './InstallAppPrompt';

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { user, isLoggedIn, logout } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const { userSubscriptions, hasFullAccess } = useSubscription();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Minimal, uncluttered navigation links
  const navLinks = isLoggedIn
    ? [
        { label: language === 'ar' ? 'الرئيسية' : 'Home', href: '/', icon: Home },
        { label: language === 'ar' ? 'المواد الدراسية' : 'Subjects', href: '/subjects', icon: BookOpen },
        { label: language === 'ar' ? 'البطاقات الذكية' : 'Flashcards', href: '/flashcards', icon: Brain },
        { label: language === 'ar' ? 'الشروحات والملفات' : 'Lectures & Files', href: '/videos', icon: VideoIcon },
        { label: language === 'ar' ? 'الاشتراكات' : 'Pricing', href: '/pricing', icon: CreditCard },
        { label: language === 'ar' ? 'الإحصائيات' : 'Analytics', href: '/stats', icon: BarChart3 },
        { label: language === 'ar' ? 'سجل الأخطاء' : 'Mistakes', href: '/mistakes', icon: AlertCircle },
      ]
    : [
        { label: language === 'ar' ? 'الرئيسية' : 'Home', href: '/', icon: Home },
        { label: language === 'ar' ? 'المواد الدراسية' : 'Subjects', href: '/subjects', icon: BookOpen },
        { label: language === 'ar' ? 'البطاقات الذكية' : 'Flashcards', href: '/flashcards', icon: Brain },
        { label: language === 'ar' ? 'الشروحات والملفات' : 'Lectures & Files', href: '/videos', icon: VideoIcon },
        { label: language === 'ar' ? 'الاشتراكات' : 'Pricing', href: '/pricing', icon: CreditCard },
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
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 dark:bg-slate-900/90 shadow-sm shadow-slate-200/50 dark:shadow-slate-950/50 backdrop-blur-xl'
            : 'bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm'
        } border-b border-slate-200/60 dark:border-slate-800/60`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Sleek Medical Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-sm shadow-teal-600/20 group-hover:bg-teal-700 transition-colors">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg sm:text-xl tracking-tight bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent leading-none">
                  Medicology
                </span>
                <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 tracking-wider mt-0.5">
                  {language === 'ar' ? 'المنصة الطبية الذكية' : 'Smart Medical Platform'}
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      active
                        ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 font-semibold nav-link-active'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Desktop Right Side */}
            <div className="hidden md:flex items-center gap-2">
              {/* Install App Prompt Button */}
              <InstallAppPrompt variant="navbar" />

              {/* Global Search Button (AMBOSS-Style Ctrl+K) */}
              <button
                onClick={() => setSearchModalOpen(true)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all group"
                title={language === 'ar' ? 'بحث طبي شامل (Ctrl + K)' : 'Global Search (Ctrl + K)'}
              >
                <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors" />
                <span className="hidden lg:inline">{language === 'ar' ? 'بحث...' : 'Search...'}</span>
                <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-2xs">
                  <span className="text-[9px]">Ctrl</span> K
                </kbd>
              </button>

              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
                title={language === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
              >
                <Globe className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>{language === 'ar' ? 'English' : 'عربي'}</span>
              </button>

              {/* Dark / Light Mode Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={
                  theme === 'dark'
                    ? language === 'ar' ? 'تفعيل الوضع الفاتح' : 'Switch to Light Mode'
                    : language === 'ar' ? 'تفعيل الوضع الداكن' : 'Switch to Dark Mode'
                }
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-600" />
                )}
              </button>

              {/* Admin Panel Link - ONLY visible for authenticated admins */}
              {(user?.role === 'admin' || user?.email === 'alihassanofficial911@gmail.com') && (
                <Link
                  href="/admin"
                  className="px-3 py-1.5 rounded-lg text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-all flex items-center gap-1.5 font-bold text-xs"
                  title={language === 'ar' ? 'لوحة تحكم المسؤول (Admin)' : 'Admin Dashboard'}
                >
                  <Settings className="w-3.5 h-3.5 text-amber-600" />
                  <span>{language === 'ar' ? 'لوحة التحكم' : 'Admin'}</span>
                </Link>
              )}

              {/* User Subscription Badge if active or admin */}
              {isLoggedIn && (userSubscriptions.length > 0 || user?.role === 'admin' || user?.email === 'alihassanofficial911@gmail.com') && (
                <Link
                  href="/pricing"
                  className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                  title={language === 'ar' ? 'عرض تفاصيل الاشتراك' : 'View Subscription Details'}
                >
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  <span>
                    {hasFullAccess() || user?.role === 'admin' || user?.email === 'alihassanofficial911@gmail.com'
                      ? language === 'ar' ? 'باقة شاملة' : 'All-Access'
                      : language === 'ar'
                        ? userSubscriptions[0]?.planTitleAr
                        : 'Active Pass'}
                  </span>
                </Link>
              )}

              {/* User Avatar & Logout or Clean Login Button */}
              {isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                    <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold">
                      {userInitial}
                    </div>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 max-w-[120px] truncate">
                      {user?.name}
                    </span>
                  </div>
                  <button
                    onClick={logout}
                    className="p-2 rounded-lg text-slate-400 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600 transition-colors"
                    aria-label={language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                    title={language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-sm transition-all active:scale-95"
                >
                  {t('nav.login', 'تسجيل الدخول')}
                </Link>
              )}
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center gap-1.5">
              <InstallAppPrompt variant="navbar" className="px-2 py-1 text-[11px]" />
              <button
                onClick={() => setSearchModalOpen(true)}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title={language === 'ar' ? 'بحث طبي شامل (Ctrl + K)' : 'Search (Ctrl + K)'}
                aria-label={language === 'ar' ? 'بحث طبي شامل' : 'Search'}
              >
                <Search className="w-4 h-4 text-slate-600 dark:text-slate-300" />
              </button>
              <button
                onClick={toggleLanguage}
                className="px-2 py-1 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {language === 'ar' ? 'EN' : 'عربي'}
              </button>
              <button
                onClick={toggleTheme}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={
                  theme === 'dark'
                    ? language === 'ar' ? 'تفعيل الوضع الفاتح' : 'Switch to Light Mode'
                    : language === 'ar' ? 'تفعيل الوضع الداكن' : 'Switch to Dark Mode'
                }
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-600" />
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={language === 'ar' ? 'فتح القائمة' : 'Open Menu'}
              >
                <Menu className="w-5 h-5" />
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
          mobileMenuOpen ? 'translate-x-0' : language === 'ar' ? 'translate-x-full' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center shadow-sm">
                <Stethoscope className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-base text-slate-900 dark:text-white leading-none">
                  Medicology
                </span>
                <span className="text-[9px] font-semibold text-teal-600 dark:text-teal-400">
                  {language === 'ar' ? 'المنصة الطبية الذكية' : 'Smart Medical Platform'}
                </span>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={language === 'ar' ? 'إغلاق القائمة' : 'Close Menu'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Info in Drawer */}
          {isLoggedIn && user && (
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm font-bold">
                  {userInitial}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-slate-900 dark:text-white text-sm truncate">
                    {user.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {user.email || (language === 'ar' ? 'حساب مسجل' : 'Registered User')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Nav Links */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}

            {/* Admin Link */}
            {(user?.role === 'admin' || user?.email === 'alihassanofficial911@gmail.com') && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 mt-2"
              >
                <Settings className="w-4 h-4 text-amber-600" />
                <span>{language === 'ar' ? 'لوحة تحكم المسؤول (Admin)' : 'Admin Dashboard'}</span>
              </Link>
            )}

            {/* Install Mobile App Prompt */}
            <div className="pt-3 pb-1">
              <InstallAppPrompt variant="drawer" />
            </div>
          </nav>

          {/* Drawer Footer */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2.5 w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700"
            >
              <Globe className="w-4 h-4 text-teal-600" />
              <span>{language === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2.5 w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>{language === 'ar' ? 'الوضع الفاتح' : 'Light Mode'}</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-600" />
                  <span>{language === 'ar' ? 'الوضع الداكن' : 'Dark Mode'}</span>
                </>
              )}
            </button>

            {isLoggedIn ? (
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 w-full px-3.5 py-2.5 rounded-xl text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>{language === 'ar' ? 'تسجيل الخروج' : 'Logout'}</span>
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-sm transition-all"
              >
                <User className="w-4 h-4" />
                <span>{t('nav.login', 'تسجيل الدخول')}</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* AMBOSS-Style Global Search Modal */}
      <GlobalSearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </>
  );
}
