'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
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
  Trophy,
  AlertCircle,
  Globe,
  CreditCard,
  Sparkles,
  Settings,
  Video as VideoIcon,
  Stethoscope,
  Brain,
  Search,
  ChevronDown,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useSubscription } from '@/context/SubscriptionContext';
import InstallAppPrompt from './InstallAppPrompt';
import PomodoroTimer from './PomodoroTimer';

const preloadGlobalSearchModal = () => {
  void import('./GlobalSearchModal');
};

const GlobalSearchModal = dynamic(() => import('./GlobalSearchModal'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-10 sm:pt-16 px-3 sm:px-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="w-full max-w-4xl h-72 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl animate-pulse" />
    </div>
  ),
});

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { user, isLoggedIn, logout } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const { userSubscriptions, hasFullAccess } = useSubscription();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [hasOpenedSearch, setHasOpenedSearch] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const openSearchModal = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setUserDropdownOpen(false);
    setHasOpenedSearch(true);
    setSearchModalOpen(true);
  };

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setHasOpenedSearch(true);
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    if (userDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [userDropdownOpen]);

  // Primary core links for desktop navbar
  const primaryNavLinks = [
    { label: language === 'ar' ? 'الرئيسية' : 'Home', href: '/', icon: Home },
    { label: language === 'ar' ? 'المواد' : 'Subjects', href: '/subjects', icon: BookOpen },
    { label: language === 'ar' ? 'المتصدرون' : 'Leaderboard', href: '/leaderboard', icon: Trophy },
    { label: language === 'ar' ? 'البطاقات' : 'Flashcards', href: '/flashcards', icon: Brain },
    { label: language === 'ar' ? 'الاشتراكات' : 'Pricing', href: '/pricing', icon: CreditCard },
  ];

  // Mobile drawer links (includes stats & mistakes when logged in)
  const mobileNavLinks = isLoggedIn
    ? [
        { label: language === 'ar' ? 'الرئيسية' : 'Home', href: '/', icon: Home },
        { label: language === 'ar' ? 'المواد الدراسية' : 'Subjects', href: '/subjects', icon: BookOpen },
        { label: language === 'ar' ? 'لوحة المتصدرين' : 'Leaderboard', href: '/leaderboard', icon: Trophy },
        { label: language === 'ar' ? 'البطاقات الذكية' : 'Flashcards', href: '/flashcards', icon: Brain },
        { label: language === 'ar' ? 'الاشتراكات والأسعار' : 'Pricing', href: '/pricing', icon: CreditCard },
        { label: language === 'ar' ? 'إحصائيات التقدم' : 'Analytics & Stats', href: '/stats', icon: BarChart3 },
        { label: language === 'ar' ? 'سجل الأخطاء' : 'Mistakes Notebook', href: '/mistakes', icon: AlertCircle },
      ]
    : [
        { label: language === 'ar' ? 'الرئيسية' : 'Home', href: '/', icon: Home },
        { label: language === 'ar' ? 'المواد الدراسية' : 'Subjects', href: '/subjects', icon: BookOpen },
        { label: language === 'ar' ? 'لوحة المتصدرين' : 'Leaderboard', href: '/leaderboard', icon: Trophy },
        { label: language === 'ar' ? 'البطاقات الذكية' : 'Flashcards', href: '/flashcards', icon: Brain },
        { label: language === 'ar' ? 'الاشتراكات والأسعار' : 'Pricing', href: '/pricing', icon: CreditCard },
      ];

  // Track scroll for shadow effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu and dropdown on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const displayedUserName = useMemo(() => {
    if (!user) return '';
    if (user.role === 'admin' || (user as any).isAdmin) {
      return user.name || (language === 'en' ? 'Administrator' : 'مدير المنصة');
    }
    return user.name;
  }, [user, language]);

  const userInitial = displayedUserName
    ? displayedUserName.charAt(0)
    : (user?.name ? user.name.charAt(0) : '?');

  return (
    <>
      <nav
        data-quiz-focus-hide="true"
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 dark:bg-slate-900/95 shadow-xs shadow-slate-200/50 dark:shadow-slate-950/50 backdrop-blur-xl'
            : 'bg-white/85 dark:bg-slate-900/85 backdrop-blur-md'
        } border-b border-slate-200/70 dark:border-slate-800/70 max-w-[100vw]`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 xl:px-8">
          <div className="flex items-center justify-between gap-2 h-14 md:h-16 min-w-0">
            {/* Sleek Medical Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group transition-colors shrink-0"
            >
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs shadow-teal-600/20 group-hover:bg-teal-700 transition-colors shrink-0">
                <Stethoscope className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-black text-base xl:text-xl tracking-tight bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent leading-none">
                  Medicology
                </span>
                <span className="text-[9px] xl:text-[10px] font-semibold text-slate-500 dark:text-slate-400 tracking-wider mt-0.5 hidden sm:block lg:hidden xl:block">
                  {language === 'ar' ? 'المنصة الطبية الذكية' : 'Smart Medical Platform'}
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links (Exactly 5 core links, centered, responsive spacing) */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
              {primaryNavLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative flex items-center gap-1 xl:gap-1.5 px-2 xl:px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 nav-link-active'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0 ${active ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Desktop Right Side (Search, Pomodoro, Language, Theme, User Dropdown) */}
            <div className="hidden lg:flex items-center gap-1 lg:gap-1.5 xl:gap-2 shrink-0 min-w-0">
              {/* Global Search Button (AMBOSS-Style Ctrl+K) */}
              <button
                type="button"
                onMouseEnter={preloadGlobalSearchModal}
                onFocus={preloadGlobalSearchModal}
                onClick={openSearchModal}
                className="flex items-center justify-center gap-1.5 xl:gap-2 p-2 xl:px-2.5 xl:py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all group shrink-0 whitespace-nowrap cursor-pointer"
                title={language === 'ar' ? 'بحث طبي شامل (Ctrl + K)' : 'Global Search (Ctrl + K)'}
                aria-label={language === 'ar' ? 'بحث طبي شامل (Ctrl + K)' : 'Global Search (Ctrl + K)'}
              >
                <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors shrink-0" />
                <span className="hidden xl:inline">{language === 'ar' ? 'بحث...' : 'Search...'}</span>
                <kbd
                  dir="ltr"
                  className="hidden xl:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-2xs"
                >
                  <span className="text-[9px]">Ctrl</span> K
                </kbd>
              </button>

              {/* Optional Study Pomodoro Timer (25/5 & 50/10) */}
              <PomodoroTimer variant="desktop" />

              {/* Language Switcher */}
              <button
                type="button"
                onClick={toggleLanguage}
                className="flex items-center gap-1 xl:gap-1.5 px-2 xl:px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                title={language === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
              >
                <Globe className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                <span className="xl:hidden font-bold">{language === 'ar' ? 'EN' : 'ع'}</span>
                <span className="hidden xl:inline">{language === 'ar' ? 'English' : 'العربية'}</span>
              </button>

              {/* Dark / Light Mode Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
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

              {/* User Dropdown or Login Button */}
              {isLoggedIn ? (
                <div ref={userMenuRef} className="relative shrink-0 min-w-0">
                  <button
                    type="button"
                    onClick={() => setUserDropdownOpen((prev) => !prev)}
                    className="flex items-center gap-1.5 xl:gap-2 px-2 xl:px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700 transition-all cursor-pointer shrink-0 max-w-full"
                    aria-expanded={userDropdownOpen}
                    aria-label={displayedUserName || 'User Menu'}
                  >
                    <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {userInitial}
                    </div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 max-w-[90px] xl:max-w-[140px] truncate whitespace-nowrap">
                      {displayedUserName}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${userDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu (Smooth Apple-style zoom-in-95) */}
                  {userDropdownOpen && (
                    <div
                      className={`absolute top-full mt-2 ${
                        language === 'ar' ? 'left-0 origin-top-left' : 'right-0 origin-top-right'
                      } w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-50 animate-in fade-in zoom-in-95 duration-200`}
                    >
                      {/* User Info Header */}
                      <div className="p-3 border-b border-slate-100 dark:border-slate-800">
                        <div className="font-bold text-sm text-slate-900 dark:text-white truncate">
                          {displayedUserName}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {user?.email}
                        </div>
                        <div className="mt-2">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            <Sparkles className="w-3 h-3 text-emerald-600 shrink-0" />
                            <span className="truncate">
                              {hasFullAccess() || user?.role === 'admin' || Boolean((user as any)?.isAdmin)
                                ? language === 'ar' ? 'باقة شاملة (All-Access)' : 'All-Access Pass'
                                : userSubscriptions[0]?.planTitleAr || (language === 'ar' ? 'حساب تجريبي' : 'Free Trial')}
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* Dropdown Navigation Links */}
                      <div className="py-1 space-y-0.5">
                        <Link
                          href="/account"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <User className="w-4 h-4 text-primary-600 shrink-0" />
                          <span>{language === 'ar' ? 'حسابي وملفي الأكاديمي' : 'Account & Profile'}</span>
                        </Link>

                        <Link
                          href="/stats"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <BarChart3 className="w-4 h-4 text-teal-600 shrink-0" />
                          <span>{language === 'ar' ? 'إحصائيات التقدم والتحليل' : 'Analytics & Stats'}</span>
                        </Link>

                        <Link
                          href="/mistakes"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                          <span>{language === 'ar' ? 'سجل ومراجعة الأخطاء' : 'Mistakes Notebook'}</span>
                        </Link>

                        {/* Admin Link if Admin */}
                        {(user?.role === 'admin' || Boolean((user as any)?.isAdmin)) && (
                          <Link
                            href="/admin"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors mt-1"
                          >
                            <Settings className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>{language === 'ar' ? 'لوحة تحكم الإدارة (Admin)' : 'Admin Dashboard'}</span>
                          </Link>
                        )}
                      </div>

                      {/* Logout */}
                      <div className="pt-1 mt-1 border-t border-slate-100 dark:border-slate-800">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            logout();
                          }}
                          className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer text-right"
                        >
                          <LogOut className="w-4 h-4 shrink-0" />
                          <span>{language === 'ar' ? 'تسجيل الخروج' : 'Logout'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-xs transition-colors shrink-0 whitespace-nowrap"
                >
                  {t('nav.login', 'تسجيل الدخول')}
                </Link>
              )}
            </div>

            {/* Mobile Controls: circular buttons for Search, Language, Theme, Menu */}
            <div className="flex lg:hidden items-center gap-1.5 shrink-0">
              <button
                type="button"
                onTouchStart={preloadGlobalSearchModal}
                onMouseEnter={preloadGlobalSearchModal}
                onClick={openSearchModal}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title={language === 'ar' ? 'بحث طبي شامل (Ctrl + K)' : 'Search (Ctrl + K)'}
                aria-label={language === 'ar' ? 'بحث طبي شامل' : 'Search'}
              >
                <Search className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
              </button>
              <button
                onClick={toggleLanguage}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={language === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
                title={language === 'ar' ? 'English' : 'العربية'}
              >
                <Globe className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              </button>
              <button
                onClick={toggleTheme}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={
                  theme === 'dark'
                    ? language === 'ar' ? 'تفعيل الوضع الفاتح' : 'Switch to Light Mode'
                    : language === 'ar' ? 'تفعيل الوضع الداكن' : 'Switch to Dark Mode'
                }
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-slate-600" />
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={language === 'ar' ? 'فتح القائمة' : 'Open Menu'}
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer (Smooth ease-[cubic-bezier(0.16,1,0.3,1)]) */}
      <div
        className={`fixed top-0 ${language === 'ar' ? 'right-0' : 'left-0'} z-50 h-full w-72 sm:w-80 bg-white dark:bg-slate-900 shadow-2xl transform transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : language === 'ar' ? 'translate-x-full' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs">
                <Stethoscope className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-base text-slate-900 dark:text-white leading-none">
                  Medicology
                </span>
                <span className="text-[9px] font-semibold text-teal-600 dark:text-teal-400 mt-0.5">
                  {language === 'ar' ? 'المنصة الطبية الذكية' : 'Smart Medical Platform'}
                </span>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={language === 'ar' ? 'إغلاق القائمة' : 'Close Menu'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Top Drawer Actions: Install App, Pomodoro & Language */}
          <div className="p-3 border-b border-slate-100 dark:border-slate-800 space-y-2 bg-slate-50/60 dark:bg-slate-950/60">
            {/* Install App Prompt */}
            <InstallAppPrompt variant="drawer" />

            {/* Compact Study Pomodoro Timer */}
            <PomodoroTimer variant="drawer" />

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shadow-2xs"
            >
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>{language === 'ar' ? 'لغة الواجهة (Language)' : 'Platform Language'}</span>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-teal-700 dark:text-teal-300">
                {language === 'ar' ? 'English' : 'العربية'}
              </span>
            </button>
          </div>

          {/* User Info in Drawer */}
          {isLoggedIn && user && (
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm font-bold shrink-0">
                  {userInitial}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-slate-900 dark:text-white text-sm truncate">
                    {displayedUserName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {user.email || (language === 'ar' ? 'حساب مسجل' : 'Registered User')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Nav Links */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto no-scrollbar">
            {mobileNavLinks.map((link) => {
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
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}

            {/* Admin Link in Drawer */}
            {(user?.role === 'admin' || Boolean((user as any)?.isAdmin)) && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 mt-2"
              >
                <Settings className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{language === 'ar' ? 'لوحة تحكم الإدارة (Admin)' : 'Admin Dashboard'}</span>
              </Link>
            )}
          </nav>

          {/* Drawer Footer */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800">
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
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-xs transition-colors"
              >
                <User className="w-4 h-4" />
                <span>{t('nav.login', 'تسجيل الدخول')}</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Lazy-Loaded Command Palette (kept mounted after first open so clicks are instantaneous) */}
      {(searchModalOpen || hasOpenedSearch) && (
        <GlobalSearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
      )}
    </>
  );
}
