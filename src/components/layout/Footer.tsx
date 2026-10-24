'use client';

import Link from 'next/link';
import { Heart, BookOpen, GraduationCap } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { language, t } = useLanguage();

  const quickLinks = [
    { label: t('nav.home', 'الرئيسية'), href: '/' },
    { label: t('nav.subjects', 'المواد الدراسية'), href: '/subjects' },
    { label: t('nav.stats', 'الإحصائيات'), href: '/stats' },
    { label: t('nav.mistakes', 'سجل الأخطاء'), href: '/mistakes' },
  ];
  return (
    <footer className="bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Branding */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏥</span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {t('app.name', 'بنك أسئلة الطب')}
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {language === 'ar'
                ? 'بنك أسئلة تدريبية لمساعدة طلاب الطب في مصر على المذاكرة والاستعداد للامتحانات عبر أسئلة تفاعلية وتتبع مستمر للأداء.'
                : 'Interactive practice question bank for Egyptian medical students to prepare for exams with performance tracking.'}
            </p>
            <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
              <BookOpen className="w-5 h-5" />
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>

          {/* Quick Links & Legal */}
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
              {language === 'ar' ? 'روابط المنصة والسياسات' : 'Links & Policies'}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/pricing"
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {language === 'ar' ? 'الاشتراكات والأسعار' : 'Pricing'}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {language === 'ar' ? 'شروط الاستخدام' : 'Terms of Service'}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </Link>
              </li>
              <li>
                <Link
                  href="/refund"
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {language === 'ar' ? 'ضمان الاسترجاع (14 يوماً)' : 'Refund Policy'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">
              {language === 'ar' ? 'تنبيه أكاديمي' : 'Academic Disclaimer'}
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('common.disclaimer')}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {t('app.name', 'بنك أسئلة الطب')}. {language === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {language === 'ar' ? (
              <span>صُنع بكل ❤️ لطلاب كليات الطب في مصر</span>
            ) : (
              <span>Made with ❤️ for Egyptian Medical Students</span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
