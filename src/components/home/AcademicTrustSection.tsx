'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, BookOpen, GraduationCap, Building2, FileCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function AcademicTrustSection() {
  const { language } = useLanguage();
  // MUST default to false so server-rendered HTML never contains unverified claims
  const [isVisible, setIsVisible] = useState(false);

  // Check public settings toggle on server
  useEffect(() => {
    fetch('/api/settings/public')
      .then((res) => res.json())
      .then((data) => {
        // Only show if explicitly enabled by admin in site settings
        if (data.settings && data.settings.academicClaimsVisible === true && data.settings.sourcesSectionVisible === true) {
          setIsVisible(true);
        }
      })
      .catch(() => {
        setIsVisible(false);
      });
  }, []);

  if (!isVisible) return null;

  const sources = [
    {
      titleAr: 'امتحانات كليات الطب المصرية',
      titleEn: 'Egyptian Faculty Exam Papers',
      descAr: 'أسئلة تدريبية مستوحاة من امتحانات الكليات الطبية المصرية.',
      descEn: 'Practice questions inspired by Egyptian medical faculty examinations.',
      icon: Building2,
      badgeAr: 'كليات الطب',
      badgeEn: 'Medical Faculties',
    },
    {
      titleAr: 'المناهج الطبية المقررة',
      titleEn: 'Standard Medical Curricula',
      descAr: 'تغطية للموضوعات الأساسية المقررة في كليات الطب البشري بمصر.',
      descEn: 'Coverage of core subjects taught across Egyptian medical schools.',
      icon: BookOpen,
      badgeAr: 'مناهج الطب',
      badgeEn: 'Core Curricula',
    },
    {
      titleAr: 'منظومة المراجعة والتدقيق',
      titleEn: 'Academic Review',
      descAr: 'مراجعة دورية لأسئلة البنك وتصحيح الشروحات والملاحظات المرفوعة من الطلاب.',
      descEn: 'Continuous review of question bank items with student report verification.',
      icon: FileCheck,
      badgeAr: 'تدقيق دوري',
      badgeEn: 'Continuous Review',
    },
  ];

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200/80 dark:border-slate-800 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 text-xs font-bold mb-3">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>{language === 'ar' ? 'المصادر والمراجعة' : 'Sources & Review'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            {language === 'ar'
              ? 'مصادر الأسئلة ومنهجية المراجعة'
              : 'Question Sourcing & Review Methodology'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            {language === 'ar'
              ? 'أسئلة تدريبية مصممة لمساعدة الطالب على استيعاب المناهج الطبية المقررة في مصر.'
              : 'Practice questions tailored to assist medical students across Egyptian faculties.'}
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {sources.map((src, i) => {
            const Icon = src.icon;
            return (
              <div
                key={i}
                className="card p-6 md:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-950/50 text-primary-600 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-3">
                  {language === 'ar' ? src.badgeAr : src.badgeEn}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {language === 'ar' ? src.titleAr : src.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {language === 'ar' ? src.descAr : src.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
