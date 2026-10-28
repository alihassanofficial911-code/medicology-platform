'use client';

import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ClipboardCheck,
  BarChart3,
  AlertCircle,
  GraduationCap,
  Stethoscope,
  Brain,
  Target,
} from 'lucide-react';
import { subjects as defaultSubjects, years, universities } from '@/lib/sample-data';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import AcademicTrustSection from '@/components/home/AcademicTrustSection';

export default function HomePage() {
  const { language, t } = useLanguage();
  const { questions, subjects } = useContent();
  const totalQuestions = 4800;
  const totalSubjects = subjects.length;
  const totalYears = 6;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-slate-800">
        <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">
          <div className="absolute top-10 right-10 text-9xl">🏥</div>
          <div className="absolute bottom-10 left-10 text-8xl">🩺</div>
          <div className="absolute top-1/2 left-1/2 text-7xl transform -translate-x-1/2 -translate-y-1/2">💊</div>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-black mb-4 text-slate-900 dark:text-white tracking-tight">
              {language === 'ar' ? '🏥 بنك أسئلة الطب البشري الأقوى' : '🏥 Advanced Medical Question Bank'}
            </h1>
            <p className="text-xl md:text-2xl font-bold mb-3 text-teal-700 dark:text-teal-400">
              {language === 'ar'
                ? 'ذاكر بذكاء بطريقة الحالات الإكلينيكية (USMLE & EMLE Style) واضمن الامتياز'
                : 'Study Smart with Clinical Case Vignettes (USMLE & EMLE Style)'}
            </p>
            <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
              {language === 'ar'
                ? 'أكثر من 4,800+ سؤال وحالة إكلينيكية شاملة مع شروحات سريرية عميقة، تظليل العلامات المفتاحية (Key Clues)، ووسائل التذكر السريع (Mnemonics) لتتفوق في امتحانات البلوك والفاينال ومزاولة المهنة.'
                : 'Over 4,800+ high-yield clinical vignettes with differential diagnosis breakdowns, key clues highlighting, and mnemonics for semester blocks, finals, and licensing exams.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/subjects" className="bg-teal-600 hover:bg-teal-700 text-white text-lg px-8 py-4 rounded-xl inline-block text-center font-bold shadow-lg shadow-teal-600/25 transition-all">
                {t('home.hero.start', 'ابدأ التدريب الآن 🚀')}
              </Link>
              <Link
                href="/login"
                className="bg-teal-600/10 border-2 border-teal-600 text-teal-800 dark:text-teal-300 font-bold text-lg px-8 py-4 rounded-xl inline-block text-center transition-all shadow-sm hover:bg-teal-600/20"
              >
                {t('home.hero.login', 'سجّل حسابك')}
              </Link>
            </div>
          </div>

          {/* Stats Counters */}
          <div className="grid grid-cols-3 gap-4 mt-12 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-teal-700 dark:text-teal-300">+4,800</div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-bold">{language === 'ar' ? 'سؤال وحالة إكلينيكية' : 'Clinical Questions'}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-teal-700 dark:text-teal-300">16</div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-bold">{language === 'ar' ? 'مادة طبية شاملة' : 'Medical Subjects'}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-teal-700 dark:text-teal-300">94</div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-bold">{language === 'ar' ? 'فصلاً وباباً دراسياً' : 'Curriculum Chapters'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Year Selection */}
      <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
          {t('home.years.title', '🎓 اختر فرقتك الدراسية')}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-center mb-8">
          {t('home.years.subtitle', 'اختر السنة الدراسية عشان تشوف المواد المتاحة')}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {years.map((year) => (
            <Link
              key={year.level}
              href={`/subjects?year=${year.level}`}
              className="card-hover p-5 text-center group"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                {year.level <= 2 ? '📗' : year.level <= 4 ? '📘' : '📕'}
              </div>
              <h3 className="font-bold text-base mb-1 text-slate-900 dark:text-slate-100">
                {language === 'ar' ? year.nameAr : year.nameEn}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-300">
                {year.subjects.length} {language === 'ar' ? 'مواد' : 'Courses'}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
            {t('home.features.title', '✨ مميزات المنصة')}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-center mb-10">
            {t('home.features.subtitle', 'أدوات متكاملة تساعدك تذاكر بذكاء')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <BookOpen className="w-8 h-8" />,
                title: t('mode.practice', 'وضع التدريب'),
                desc: t('mode.practice.desc', 'اعرف الإجابة والشرح فوراً بعد كل سؤال'),
                color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/30',
              },
              {
                icon: <ClipboardCheck className="w-8 h-8" />,
                title: t('mode.exam', 'وضع الامتحان'),
                desc: t('mode.exam.desc', 'حاكي الامتحان الحقيقي بوقت محدد ونتيجة في الآخر'),
                color: 'text-green-500 bg-green-50 dark:bg-green-900/30',
              },
              {
                icon: <BarChart3 className="w-8 h-8" />,
                title: t('feature.stats', 'تتبع التقدم'),
                desc: t('feature.stats.desc', 'إحصائيات ورسوم بيانية لمستواك في كل مادة'),
                color: 'text-purple-500 bg-purple-50 dark:bg-purple-900/30',
              },
              {
                icon: <AlertCircle className="w-8 h-8" />,
                title: t('feature.mistakes', 'سجل الأخطاء'),
                desc: t('feature.mistakes.desc', 'راجع الأسئلة اللي غلطت فيها وحلها تاني'),
                color: 'text-red-500 bg-red-50 dark:bg-red-900/30',
              },
            ].map((feature, idx) => (
              <div key={idx} className="card p-6 text-center">
                <div
                  className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 ${feature.color}`}
                >
                  {feature.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscriptions & Pricing Showcase */}
      <section className="bg-gradient-to-b from-white via-primary-50/20 to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300">
              {language === 'ar' ? '💎 خطط واشتراكات تناسبك' : '💎 Plans Tailored to You'}
            </span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-3 mb-3">
              {language === 'ar' ? 'اختر باقة دراستك الطبية المناسبة' : 'Choose Your Medical Study Plan'}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
              {language === 'ar'
                ? 'اشتراك شهري شامل للمنصة كاملة، أو باقة للعام الدراسي الكامل، أو اشتراك في مادة واحدة فقط حسب اختيارك'
                : 'All-Access Monthly pass, Full Academic Year pass, or Single Course subscription tailored to your needs'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card p-6 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-slate-500">
                  {language === 'ar' ? 'كورس واحد 🎯' : 'Single Course 🎯'}
                </span>
                <h3 className="text-xl font-bold mt-1 mb-2">
                  {language === 'ar' ? 'اشتراك المادة الواحدة' : 'Single Subject Pass'}
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  {language === 'ar'
                    ? 'اختر أي مادة منفردة بالكامل مع أكثر من 300+ سؤال وحالة إكلينيكية وشروحات تفصيلية لمدة 90 يوم.'
                    : 'Full access to any single subject with 300+ clinical questions & rationales for 90 days.'}
                </p>
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  59 <span className="text-sm font-bold text-slate-500">{language === 'ar' ? 'ج.م / مادة' : 'EGP / subject'}</span>
                </div>
              </div>
              <Link href="/pricing?plan=single_subject" className="btn-secondary w-full text-center text-xs py-2.5 font-bold">
                {language === 'ar' ? 'اختر مادتك واشترك' : 'Select Subject & Subscribe'}
              </Link>
            </div>

            <div className="card p-6 border-2 border-primary-500 rounded-2xl bg-primary-50/30 dark:bg-primary-950/20 relative shadow-lg flex flex-col justify-between">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-[11px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap">
                {language === 'ar' ? 'الأكثر طلباً ⭐' : 'Most Popular ⭐'}
              </span>
              <div>
                <span className="text-xs font-bold text-primary-600">
                  {language === 'ar' ? 'كل المواد الـ 16 🌟' : 'All 16 Subjects 🌟'}
                </span>
                <h3 className="text-xl font-bold mt-1 mb-2">
                  {language === 'ar' ? 'الباقة الشهرية الشاملة' : 'All-Access Monthly Pass'}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
                  {language === 'ar'
                    ? 'وصول غير محدود لأكثر من 4,800+ سؤال وحالة إكلينيكية لجميع الفرق ومحاكاة كاملة للامتحانات.'
                    : 'Unlimited access to all 4,800+ clinical cases, all subjects, and exam simulations.'}
                </p>
                <div className="text-3xl font-black text-primary-600 dark:text-primary-400 mb-4">
                  149 <span className="text-sm font-bold text-slate-500">{language === 'ar' ? 'ج.م / شهر' : 'EGP / month'}</span>
                </div>
              </div>
              <Link href="/pricing?plan=monthly_all" className="btn-primary w-full text-center text-xs py-2.5 font-bold">
                {language === 'ar' ? 'اشترك في الباقة الشاملة' : 'Get All-Access Pass'}
              </Link>
            </div>

            <div className="card p-6 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-teal-600">
                  {language === 'ar' ? 'سنة كاملة 💰' : 'Full Year 💰'}
                </span>
                <h3 className="text-xl font-bold mt-1 mb-2">
                  {language === 'ar' ? 'باقة العام الدراسي الكامل' : 'Full Academic Year Pass'}
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  {language === 'ar'
                    ? 'جميع مواد فرقتك الدراسية مفعلة طوال 365 يوماً مع مراجعات الميدتيرم والفاينال والزمالة.'
                    : 'All courses in your academic year unlocked for 365 days with midterm, final, and board reviews.'}
                </p>
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  499 <span className="text-sm font-bold text-slate-500">{language === 'ar' ? 'ج.م / سنة' : 'EGP / year'}</span>
                </div>
              </div>
              <Link href="/pricing?plan=yearly_year" className="btn-secondary w-full text-center text-xs py-2.5 font-bold !border-teal-500 !text-teal-600">
                {language === 'ar' ? 'اشترك في باقة السنة' : 'Get Full Year Pass'}
              </Link>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-bold text-sm hover:underline"
            >
              <span>
                {language === 'ar'
                  ? 'استعرض كافة التفاصيل وطرق الدفع وأكواد التفعيل ←'
                  : 'View all pricing plans, payment methods & promo codes →'}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Available Subjects Preview */}
      <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
          {language === 'ar' ? '📚 جميع المواد الطبية المتاحة' : '📚 All Medical Subjects & Modules'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-center mb-8">
          {language === 'ar' ? '16 مادة شاملة من الفرقة الأولى إلى السادسة' : '16 Complete subjects across Pre-clinical & Clinical years'}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {subjects.map((subject) => {
            const qCount = questions.filter((q) => q.subjectId === subject.id).length;
            return (
              <Link
                key={subject.id}
                href={`/subjects/${subject.id}`}
                className="card-hover p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl">{subject.icon}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                      {language === 'ar' ? `الفرقة ${subject.yearLevel}` : `Year ${subject.yearLevel}`}
                    </span>
                  </div>
                  <h3 className="font-bold text-base mb-0.5 text-slate-900 dark:text-white">
                    {language === 'ar' ? subject.nameAr : subject.nameEn}
                  </h3>
                  {language === 'ar' ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                      {subject.nameEn}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                      Year {subject.yearLevel} Curriculum
                    </p>
                  )}
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">
                    {language === 'ar' ? subject.description : (subject.descriptionEn || subject.description)}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">
                    {qCount} {language === 'ar' ? 'سؤال' : 'Questions'}
                  </span>
                  <span className="text-slate-400">
                    {subject.chapters.length} {language === 'ar' ? 'أبواب' : 'Chapters'}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Academic Sources & Peer Review */}
      <AcademicTrustSection />

      {/* Student Testimonials */}
      <TestimonialsSection />
    </div>
  );
}
