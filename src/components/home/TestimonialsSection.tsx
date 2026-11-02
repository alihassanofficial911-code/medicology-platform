'use client';

import React, { useState, useEffect } from 'react';
import { Star, Quote, Award, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { StudentTestimonial } from '@/lib/types';

export default function TestimonialsSection() {
  const { language } = useLanguage();
  const [testimonials, setTestimonials] = useState<StudentTestimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (data.testimonials && Array.isArray(data.testimonials)) {
          // Strictly show only approved, non-generated real testimonials
          setTestimonials(data.testimonials);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading || testimonials.length === 0) return null;

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 border-t border-slate-200/60 dark:border-slate-800 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 text-xs font-bold mb-3">
            <Award className="w-4 h-4" />
            <span>{language === 'ar' ? 'قصص نجاح أطباء المستقبل' : 'Student Success Stories'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            {language === 'ar'
              ? 'ماذا يقول طلاب كليات الطب عن تجربتهم؟'
              : 'Real Feedback from Egyptian Medical Students'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            {language === 'ar'
              ? 'آراء حقيقية وموثقة من طلاب كليات الطب بعد تجربة بنك الأسئلة والتدريب على الامتحانات.'
              : 'Verified reviews from real medical students preparing for finals and licensing exams.'}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item) => {
            const isAr = language === 'ar';
            const studentName = isAr ? item.name : (item.nameEn || item.name);
            const studentUniversity = isAr ? item.university : (item.universityEn || item.university);
            const scoreBadge = isAr ? item.scoreHighlight : (item.scoreHighlightEn || item.scoreHighlight);
            const studentQuote = isAr ? item.quoteAr : (item.quoteEn || item.quoteAr);
            const avatarInitial = studentName.replace(/^(د\.|Dr\.)\s*/i, '').trim().charAt(0) || 'D';

            return (
              <div
                key={item.id}
                className="card p-6 flex flex-col justify-between relative overflow-hidden border border-slate-200/80 dark:border-slate-800 hover:shadow-xl transition-all group"
              >
                <div className="absolute top-4 left-4 text-slate-100 dark:text-slate-800/80 -z-0 pointer-events-none group-hover:text-primary-50 dark:group-hover:text-slate-800 transition-colors">
                  <Quote className="w-16 h-16" />
                </div>

                <div className="relative z-10">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  {/* Score highlight badge if present */}
                  {scoreBadge && (
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-50 dark:bg-green-950/60 text-green-700 dark:text-green-300 text-[11px] font-bold mb-3 border border-green-200 dark:border-green-800">
                      <CheckCircle className="w-3 h-3" />
                      <span>{scoreBadge}</span>
                    </div>
                  )}

                  {/* Quote */}
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic mb-6">
                    &ldquo;{studentQuote}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-600 to-teal-500 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                    {avatarInitial}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {studentName}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {studentUniversity}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
