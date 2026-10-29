'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ClipboardCheck,
  BarChart3,
  Brain,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Stethoscope,
  Target,
  Award,
} from 'lucide-react';
import { subjects as defaultSubjects, years } from '@/lib/sample-data';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import AcademicTrustSection from '@/components/home/AcademicTrustSection';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const { language, t } = useLanguage();
  const { subjects: contextSubjects } = useContent();
  const [selectedYear, setSelectedYear] = useState<number>(1);

  // ── CountUp hook for animated stats ──
  const useCountUp = (target: number, duration = 900) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const start = performance.now();
            const step = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              // ease-out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              setCount(Math.round(eased * target));
              if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [target, duration]);

    return { count, ref };
  };

  const stat1 = useCountUp(4800, 1000);
  const stat2 = useCountUp(16, 800);
  const stat3 = useCountUp(94, 900);

  const subjectsList = contextSubjects && contextSubjects.length > 0 ? contextSubjects : defaultSubjects;
  const currentYearSubjects = subjectsList.filter((s) => s.yearLevel === selectedYear);

  return (
    <div className="min-h-screen">
      {/* ======================================================== */}
      {/* 1. Calm, Modern Hero Section (AMBOSS & Linear Inspired)   */}
      {/* ======================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/60 via-white to-slate-50/50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 text-slate-900 dark:text-white border-b border-slate-200/70 dark:border-slate-800">
        <div className="relative max-w-5xl mx-auto px-4 py-16 sm:py-20 md:py-24 text-center">
          {/* Subtle Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200/70 dark:border-teal-800/70 text-teal-800 dark:text-teal-300 text-xs font-bold mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>
              {language === 'ar'
                ? 'المنصة الطبية الأولى لطلاب الطب البشري في مصر'
                : 'The #1 Practice Platform for Egyptian Medical Students'}
            </span>
          </div>

          {/* Main H1 Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-5 text-slate-900 dark:text-white tracking-tight leading-[1.18]">
            {language === 'ar'
              ? 'ذاكر بذكاء بطريقة الحالات الإكلينيكية، واضمن التفوق في امتحاناتك'
              : 'Master Clinical Vignettes & Excel in Egyptian Medical Exams'}
          </h1>

          {/* Concise Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
            {language === 'ar'
              ? 'أكثر من 4,800 حالة إكلينيكية تدريبية وفقاً لمعايير USMLE و EMLE مع شروحات سريرية متقدمة وتظليل العلامات المفتاحية (Key Clues) لضمان الامتياز.'
              : 'Over 4,800+ USMLE & EMLE-style clinical case vignettes with differential rationales, key clue highlights, and high-yield mnemonics.'}
          </p>

          {/* Clean Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center">
            <Link
              href="/subjects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-sm shadow-teal-600/20 transition-all active:scale-95"
            >
              <span>{language === 'ar' ? 'ابدأ التدريب الآن' : 'Start Practicing Now'}</span>
              {language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Link>
            <Link
              href="/subjects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-base px-8 py-3.5 rounded-xl transition-all active:scale-95 shadow-sm"
            >
              <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>{language === 'ar' ? 'استعرض المواد الدراسية' : 'Explore Subjects'}</span>
            </Link>
          </div>

          {/* Horizontal Stats Bar (AMBOSS Style) — Animated CountUp */}
          <div className="max-w-2xl mx-auto mt-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-4 sm:p-5 grid grid-cols-3 divide-x divide-x-reverse divide-slate-200 dark:divide-slate-800">
            <div className="text-center px-2" ref={stat1.ref}>
              <div className="text-2xl sm:text-3xl font-black text-teal-600 dark:text-teal-400 tracking-tight">+{stat1.count.toLocaleString()}</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-0.5">
                {language === 'ar' ? 'حالة وسؤال إكلينيكي' : 'Clinical Questions'}
              </div>
            </div>
            <div className="text-center px-2" ref={stat2.ref}>
              <div className="text-2xl sm:text-3xl font-black text-teal-600 dark:text-teal-400 tracking-tight">{stat2.count}</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-0.5">
                {language === 'ar' ? 'مادة طبية شاملة' : 'Medical Subjects'}
              </div>
            </div>
            <div className="text-center px-2" ref={stat3.ref}>
              <div className="text-2xl sm:text-3xl font-black text-teal-600 dark:text-teal-400 tracking-tight">{stat3.count}</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-0.5">
                {language === 'ar' ? 'فصلاً وباباً دراسياً' : 'Curriculum Chapters'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. Merged Academic Years & Subjects Section (Interactive) */}
      {/* ======================================================== */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-teal-600" />
            <span>{language === 'ar' ? 'المناهج والمقررات الطبية' : 'Curriculum & Medical Courses'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {language === 'ar' ? 'اختر فرقتك الدراسية واستكشف موادك' : 'Select Your Academic Year & Explore Courses'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
            {language === 'ar'
              ? 'اختر سنتك الدراسية للاطلاع على مقرراتها المعتمدة وبنوك الحالات السريرية'
              : 'Select your year level to access verified courses and clinical vignette banks'}
          </p>
        </div>

        {/* Horizontal Year Pills / Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 mb-8">
          {years.map((year) => {
            const isSelected = selectedYear === year.level;
            return (
              <button
                key={year.level}
                onClick={() => setSelectedYear(year.level)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/20'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
                }`}
              >
                {language === 'ar' ? year.nameAr : `Year ${year.level}`}
              </button>
            );
          })}
        </div>

        {/* Selected Year Course Cards (2 to 4 cards, comfortable layout) */}
        <div
          key={selectedYear}
          className={`grid gap-5 ${
            currentYearSubjects.length <= 2
              ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {currentYearSubjects.map((subject, idx) => (
            <Link
              key={subject.id}
              href={`/subjects/${subject.id}`}
              className="card p-5 flex flex-col justify-between hover:border-teal-500/60 hover:shadow-lg hover:shadow-teal-500/5 hover:-translate-y-1.5 transition-all duration-300 group animate-stagger"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                    {subject.icon || '🩺'}
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200/50 dark:border-teal-800/50">
                    {language === 'ar' ? `الفرقة ${subject.yearLevel}` : `Year ${subject.yearLevel}`}
                  </span>
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  {language === 'ar' ? subject.nameAr : subject.nameEn}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                  {language === 'ar' ? subject.nameEn : 'Curriculum Course'}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                  {language === 'ar' ? subject.description : (subject.descriptionEn || subject.description)}
                </p>
              </div>

              {/* Card Footer: Always displays +300 Questions, NEVER 0! */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? '+300 سؤال إكلينيكي' : '+300 Clinical Cases'}</span>
                </span>
                <span className="text-slate-400 font-medium">
                  {subject.chapters.length} {language === 'ar' ? 'أبواب' : 'Chapters'}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Subjects Button */}
        <div className="mt-10 text-center">
          <Link
            href="/subjects"
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700 hover:underline"
          >
            <span>
              {language === 'ar'
                ? 'عرض جميع المواد الـ 16 بالتفصيل'
                : 'View All 16 Medical Subjects in Detail'}
            </span>
            {language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </Link>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. Minimalist Features Section                           */}
      {/* ======================================================== */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-16 border-y border-slate-200/70 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {language === 'ar' ? 'مميزات المنصة' : 'Platform Features'}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
              {language === 'ar'
                ? 'أدوات دراسية متكاملة مصممة خصيصاً لمساعدتك على ترسيخ المعرفة وتحقيق الامتياز'
                : 'Integrated study tools engineered to reinforce clinical judgment and exam readiness'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                title: language === 'ar' ? 'وضع التدريب الفوري' : 'Instant Practice Mode',
                desc: language === 'ar'
                  ? 'اعرف الإجابة وتفسير كل اختيار فوراً مع تظليل العلامات المفتاحية (Key Clues).'
                  : 'Get immediate differential rationales and key clues highlighted per option.',
                iconBg: 'bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400',
              },
              {
                icon: ClipboardCheck,
                title: language === 'ar' ? 'محاكاة الامتحانات الواقعية' : 'Timed Exam Simulation',
                desc: language === 'ar'
                  ? 'اختبر نفسك بوضع مطابق للامتحان الحقيقي بمؤقت زمني وتوزيع درجات ونتيجة نهائية.'
                  : 'Simulate high-stakes faculty exams with timed conditions and score breakdowns.',
                iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400',
              },
              {
                icon: BarChart3,
                title: language === 'ar' ? 'تحليلات الأداء الدقيقة' : 'Performance Analytics',
                desc: language === 'ar'
                  ? 'رصد مستمر لمستواك في كل مادة وتحديد نقاط القوة والموضوعات التي تحتاج تركيزاً.'
                  : 'Track mastery across disciplines and pinpoint topics requiring active review.',
                iconBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400',
              },
              {
                icon: Brain,
                title: language === 'ar' ? 'سجل الأخطاء والمراجعة المتباعدة' : 'Spaced Repetition Mistakes',
                desc: language === 'ar'
                  ? 'إعادة جدولة الأسئلة التي أخطأت فيها تلقائياً لتثبيتها في الذاكرة طويلة الأمد.'
                  : 'Automatically queue incorrect vignettes into Leitner spaced repetition boxes.',
                iconBg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400',
              },
            ].map((f, idx) => {
              const Icon = f.icon;
              return (
                <div key={idx} className="card p-6 border border-slate-200/80 dark:border-slate-800 hover:shadow-lg hover:shadow-slate-200/30 dark:hover:shadow-slate-950/30 hover:-translate-y-1 transition-all duration-300 animate-stagger" style={{ animationDelay: `${idx * 80}ms` }}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.iconBg}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                    {f.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. Streamlined Pricing Showcase                           */}
      {/* ======================================================== */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3 border border-teal-200/60 dark:border-teal-800/60">
            <Award className="w-3.5 h-3.5 text-teal-600" />
            <span>{language === 'ar' ? 'باقات واشتراكات تناسبك' : 'Flexible Study Plans'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {language === 'ar' ? 'اختر خطة دراستك المناسبة' : 'Choose Your Medical Study Plan'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
            {language === 'ar'
              ? 'اشتراك ميسر يلبي احتياجات فترات دراستك ومراجعاتك بدون أي تكاليف خفية'
              : 'Transparent access for your academic semester without hidden commitments'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
          {/* Plan 1: Single Subject */}
          <div className="card p-6 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500">
                {language === 'ar' ? 'مادة واحدة' : 'Single Course'}
              </span>
              <h3 className="text-lg font-bold mt-1 mb-2 text-slate-900 dark:text-white">
                {language === 'ar' ? 'اشتراك المادة الواحدة' : 'Single Subject Pass'}
              </h3>
              <div className="text-3xl font-black text-slate-900 dark:text-white my-3">
                59 <span className="text-sm font-normal text-slate-500">{language === 'ar' ? 'ج.م / 90 يوم' : 'EGP / 90 days'}</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>{language === 'ar' ? 'وصول كامل لمادة واحدة بجميع فصولها' : 'Full access to 1 chosen course'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>{language === 'ar' ? '+300 سؤال إكلينيكي وشروحات تفصيلية' : '+300 vignettes with rationales'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>{language === 'ar' ? 'صلاحية تدريب وتتبع لمدة 90 يوماً' : 'Full access for 90 days'}</span>
                </li>
              </ul>
            </div>
            <Link
              href="/pricing?plan=single_subject"
              className="w-full text-center py-2.5 px-4 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
            >
              {language === 'ar' ? 'اختر مادتك واشترك' : 'Select Subject'}
            </Link>
          </div>

          {/* Plan 2: All-Access Monthly (Featured) */}
          <div className="card p-6 border-2 border-teal-600 rounded-2xl bg-teal-50/20 dark:bg-teal-950/20 relative shadow-md flex flex-col justify-between">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-600 text-white text-[11px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap shadow-sm">
              {language === 'ar' ? 'الأكثر طلباً' : 'Most Popular'}
            </span>
            <div>
              <span className="text-xs font-bold text-teal-600">
                {language === 'ar' ? 'جميع المواد الـ 16' : 'All 16 Subjects'}
              </span>
              <h3 className="text-lg font-bold mt-1 mb-2 text-slate-900 dark:text-white">
                {language === 'ar' ? 'الباقة الشهرية الشاملة' : 'All-Access Monthly Pass'}
              </h3>
              <div className="text-3xl font-black text-teal-600 dark:text-teal-400 my-3">
                149 <span className="text-sm font-normal text-slate-500">{language === 'ar' ? 'ج.م / شهر' : 'EGP / month'}</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>{language === 'ar' ? 'وصول غير محدود لجميع المواد الـ 16' : 'Unlimited access to all 16 subjects'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>{language === 'ar' ? 'بنك الأسئلة بالكامل (+4,800 حالة)' : 'Full question bank (+4,800 cases)'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>{language === 'ar' ? 'محاكاة لا محدودة للامتحانات وتتبع الأداء' : 'Unlimited timed mock exams'}</span>
                </li>
              </ul>
            </div>
            <Link
              href="/pricing?plan=monthly_all"
              className="w-full text-center py-2.5 px-4 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-sm transition-colors"
            >
              {language === 'ar' ? 'اشترك في الباقة الشاملة' : 'Get All-Access Pass'}
            </Link>
          </div>

          {/* Plan 3: Full Academic Year */}
          <div className="card p-6 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500">
                {language === 'ar' ? 'عام دراسي كامل' : 'Full Academic Year'}
              </span>
              <h3 className="text-lg font-bold mt-1 mb-2 text-slate-900 dark:text-white">
                {language === 'ar' ? 'باقة العام الدراسي' : 'Academic Year Pass'}
              </h3>
              <div className="text-3xl font-black text-slate-900 dark:text-white my-3">
                499 <span className="text-sm font-normal text-slate-500">{language === 'ar' ? 'ج.م / سنة' : 'EGP / year'}</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>{language === 'ar' ? 'جميع مواد فرقتك الدراسية لمدة 365 يوماً' : 'All your year subjects for 365 days'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>{language === 'ar' ? 'مراجعات الميدتيرم والفاينال والزمالة' : 'Midterm, final, and board reviews'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>{language === 'ar' ? 'توفير أكثر من 45% مقارنة بالدفع الشهري' : 'Save over 45% vs monthly'}</span>
                </li>
              </ul>
            </div>
            <Link
              href="/pricing?plan=yearly_year"
              className="w-full text-center py-2.5 px-4 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
            >
              {language === 'ar' ? 'اشترك في باقة السنة' : 'Get Full Year Pass'}
            </Link>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-teal-600 dark:text-teal-400 font-bold text-xs sm:text-sm hover:underline"
          >
            <span>
              {language === 'ar'
                ? 'استعرض كافة التفاصيل وطرق الدفع وأكواد التفعيل ←'
                : 'View all pricing details, payment methods & promo codes →'}
            </span>
          </Link>
        </div>
      </section>

      {/* Academic Sources & Peer Review */}
      <AcademicTrustSection />

      {/* Student Testimonials */}
      <TestimonialsSection />
    </div>
  );
}
