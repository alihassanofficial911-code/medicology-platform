'use client';

import { FileCheck, Shield, Smartphone, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function TermsOfServicePage() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="card p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-3 border-b border-slate-100 dark:border-slate-800 pb-8">
          <div className="w-16 h-16 rounded-2xl bg-teal-50 dark:bg-teal-950 text-teal-600 flex items-center justify-center mx-auto shadow-inner">
            <FileCheck className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {language === 'ar' ? 'شروط وأحكام الاستخدام' : 'Terms of Service'}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'ar'
              ? 'تحدد هذه الوثيقة التزامات الطالب وحقوق الاستخدام الأكاديمي لبنك الأسئلة'
              : 'This document defines student obligations and terms of platform access'}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-primary-500" />
              {language === 'ar'
                ? '1. حصر الاشتراك في جهاز نشط واحد (Single Device Policy)'
                : '1. Single Active Device Policy'}
            </h2>
            <p>
              {language === 'ar'
                ? 'الاشتراك الدراسي مخصص للاستخدام الفردي فقط. يُسمح بتسجيل الدخول من جهاز واحد فقط في نفس الوقت. يمكن استبدال الجهاز عند الانتقال لجهاز جديد بحد أقصى 3 مرات خلال 30 يوماً. مشاركة الحساب أو محاولة استخدامه المتزامن يعرض الحساب للقفل التلقائي لحماية البيانات.'
                : 'Student subscriptions are strictly personal and individual. Access is limited to one active device session at a time. Students may replace their active device up to 3 times per 30-day period. Shared access or automated simultaneous logins result in automatic session termination.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary-500" />
              {language === 'ar' ? '2. حقوق الملكية الفكرية للمحتوى' : '2. Intellectual Property & Content'}
            </h2>
            <p>
              {language === 'ar'
                ? 'جميع الأسئلة والشروحات والرسومات التوضيحية محمية بحقوق النشر. يُحظر تماماً كشط الأسئلة برمجياً (Scraping) أو إعادة نشرها أو توزيعها تجارياً دون إذن مسبق.'
                : 'All clinical vignettes, MCQs, and explanatory rationales are protected. Scraping, unauthorized copying, or redistributing questions outside the platform is strictly prohibited.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-primary-500" />
              {language === 'ar' ? '3. إخلاء المسؤولية الأكاديمية' : '3. Educational Disclaimer'}
            </h2>
            <p>
              {language === 'ar'
                ? 'المنصة أداة تدريبية ومراجعة مساعدة لطلاب كليات الطب، ولا تغني عن المراجع الطبية المعتمدة والمحاضرات الجامعية الرسمية لكل كلية.'
                : 'This platform is a preparatory study aid for medical examinations and does not replace official university curricula or primary clinical reference textbooks.'}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
