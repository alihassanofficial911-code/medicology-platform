'use client';

import { Shield, Lock, Eye, FileText } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function PrivacyPolicyPage() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="card p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-3 border-b border-slate-100 dark:border-slate-800 pb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-950 text-primary-600 flex items-center justify-center mx-auto shadow-inner">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {language === 'ar' ? 'سياسة الخصوصية وحماية البيانات' : 'Privacy Policy'}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'ar'
              ? 'آخر تحديث: أكتوبر 2026 — متوافقة مع قانون حماية البيانات الشخصية المصري'
              : 'Last Updated: October 2026 — In compliance with Egyptian Personal Data Protection Law'}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Eye className="w-5 h-5 text-primary-500" />
              {language === 'ar' ? '1. البيانات التي نجمعها' : '1. Data We Collect'}
            </h2>
            <p>
              {language === 'ar'
                ? 'نقوم بجمع البيانات الضرورية لتقديم الخدمة التعليمية وتخصيص تجربة التعلّم: الاسم، البريد الإلكتروني، الكلية والفرقة الدراسية، نتائج حل الأسئلة وسجل الأخطاء، ومعرّف الجهاز المستخدم للتحقق من أمان الجلسة.'
                : 'We collect data necessary to provide and customize your educational experience: name, email, medical school and year level, question attempts, mistakes log, and device identifiers to secure active sessions.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary-500" />
              {language === 'ar' ? '2. أمان الحساب والجلسات الفردية' : '2. Account Security & Sessions'}
            </h2>
            <p>
              {language === 'ar'
                ? 'لحماية محتوى بنك الأسئلة والاشتراكات، يُسمح بتشغيل الحساب على جهاز واحد نشط في نفس الوقت. تُشفَّر كلمات المرور بخوارزميات PBKDF2-SHA512 المتقدمة، وتُخزَّن رموز الجلسات في ملفات تعريف ارتباط آمنة ومشفرة (HTTP-Only Secure Cookies).'
                : 'To protect student accounts and question bank intellectual property, each account operates on a single active device at a time. Passwords are salted and hashed with PBKDF2-SHA512, and session tokens are strictly maintained via HTTP-Only Secure Cookies.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary-500" />
              {language === 'ar' ? '3. مدفوعات الطلاب' : '3. Payment Processing'}
            </h2>
            <p>
              {language === 'ar'
                ? 'تتم معالجة المدفوعات الإلكترونية عبر بوابات دفع مصرفية مرخصة ومعتمدة من البنك المركزي المصري (مثل Paymob)، ولا تقوم المنصة بتخزين أي أرقام بطاقات ائتمانية على خوادمها.'
                : 'Card payments are processed securely through Central Bank of Egypt certified gateways (e.g., Paymob). No credit card numbers or sensitive financial keys are ever stored on our servers.'}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
