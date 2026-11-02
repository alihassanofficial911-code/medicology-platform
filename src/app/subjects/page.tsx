'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { years } from '@/lib/sample-data';
import { getFromStorage } from '@/lib/utils';
import ProgressBar from '@/components/ui/ProgressBar';
import ScrollReveal from '@/components/ui/ScrollReveal';
import TiltCard from '@/components/ui/TiltCard';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { useSubscription } from '@/context/SubscriptionContext';

function SubjectsContent() {
  const { language, t } = useLanguage();
  const { subjects, questions } = useContent();
  const { hasAccessToSubject } = useSubscription();
  const searchParams = useSearchParams();
  const yearParam = searchParams.get('year');
  const [selectedYear, setSelectedYear] = useState<number | null>(
    yearParam ? parseInt(yearParam) : null
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSubjects = useMemo(() => {
    let result = subjects;
    if (selectedYear) {
      result = result.filter((s) => s.yearLevel === selectedYear);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (s) =>
          s.nameAr.toLowerCase().includes(q) ||
          s.nameEn.toLowerCase().includes(q) ||
          (s.description || '').toLowerCase().includes(q) ||
          (s.descriptionEn || '').toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q)
      );
    }
    return result;
  }, [selectedYear, searchQuery]);

  const getSubjectProgress = (subjectId: string) => {
    const history = getFromStorage<any[]>('quiz-history', []);
    const subjectSessions = history.filter((h: any) => h.subjectId === subjectId);
    if (subjectSessions.length === 0) return 0;
    const totalCorrect = subjectSessions.reduce((sum: number, h: any) => sum + (h.score || 0), 0);
    return Math.round(totalCorrect / subjectSessions.length);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="text-center mb-8 animate-sleek-in">
        <h1 className="text-3xl md:text-4xl font-black mb-2 text-slate-900 dark:text-white">
          {language === 'ar' ? '📚 المواد والمقررات الدراسية' : '📚 Medical Courses & Modules'}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl mx-auto">
          {language === 'ar' ? 'اختر المادة وابدأ التدريب التفاعلي وحل الأسئلة السريرية وفقاً لأحدث معايير الامتحانات' : 'Select a course to start targeted practice and exam simulations'}
        </p>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto mb-6">
        <div className="relative">
          <Search className={`absolute ${language === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400`} />
          <input
            type="text"
            placeholder={language === 'ar' ? 'ابحث عن مادة أو فرع طبي...' : 'Search subjects, topics...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full ${language === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500 text-base`}
          />
        </div>
      </div>

      {/* Year Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-8 justify-center flex-wrap no-scrollbar">
        <button
          onClick={() => setSelectedYear(null)}
          className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-200 active:scale-[0.97] cursor-pointer ${
            selectedYear === null
              ? 'bg-teal-600 text-white shadow-xs shadow-teal-600/30'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          {language === 'ar' ? 'جميع الفرق' : 'All Years'}
        </button>
        {years.map((year) => (
          <button
            key={year.level}
            onClick={() => setSelectedYear(year.level)}
            className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-200 active:scale-[0.97] cursor-pointer ${
              selectedYear === year.level
                ? 'bg-teal-600 text-white shadow-xs shadow-teal-600/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {language === 'ar' ? year.nameAr : `Year ${year.level}`}
          </button>
        ))}
      </div>

      {/* Subject Cards */}
      {filteredSubjects.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold mb-2">
            {language === 'ar' ? 'لا توجد نتائج' : 'No Results Found'}
          </h3>
          <p className="text-slate-500">
            {language === 'ar' ? 'جرّب تغيير الفلتر أو كلمة البحث' : 'Try adjusting your filter or search keywords'}
          </p>
        </div>
      ) : (
        <div
          key={selectedYear ?? 'all'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredSubjects.map((subject, idx) => {
            const qCount = questions.filter((q) => q.subjectId === subject.id).length || 300;
            const isSubscribed = hasAccessToSubject(subject.id);
            const progress = getSubjectProgress(subject.id);
            return (
              <TiltCard
                key={subject.id}
                maxTilt={8}
                scale={1.02}
                className="rounded-2xl h-full"
              >
                <div
                  style={{ animationDelay: `${idx * 55}ms` }}
                  className="animate-sleek-in card-sleek bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs h-full flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className={`h-1.5 ${subject.color}`} />
                    <div className="p-6">
                      <div className="flex items-start gap-3 mb-4">
                        <span className="text-4xl inline-block">
                          {subject.icon}
                        </span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                              {language === 'ar' ? subject.nameAr : subject.nameEn}
                            </h3>
                            {isSubscribed ? (
                              <span className="text-[10px] bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300 px-2 py-0.5 rounded-full font-bold shrink-0">
                                {language === 'ar' ? 'مفعلة ✅' : 'Active ✅'}
                              </span>
                            ) : (
                              <span className="text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 px-2 py-0.5 rounded-full font-bold shrink-0">
                                {language === 'ar' ? 'تجربة مجانية ⭐' : 'Free Trial ⭐'}
                              </span>
                            )}
                          </div>
                          {language === 'ar' ? (
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                              {subject.nameEn}
                            </p>
                          ) : (
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                              Medical Course · Year {subject.yearLevel}
                            </p>
                          )}
                        </div>
                        <span className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-full whitespace-nowrap">
                          {language === 'ar' ? `الفرقة ${subject.yearLevel}` : `Year ${subject.yearLevel}`}
                        </span>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">
                        {language === 'ar' ? subject.description : (subject.descriptionEn || subject.description)}
                      </p>

                      <div className="flex justify-between items-center text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-3">
                        <span>
                          {language === 'ar'
                            ? `${subject.chapters.length} أبواب`
                            : `${subject.chapters.length} Chapters`}
                        </span>
                        <span className="font-bold text-teal-600 dark:text-teal-400">
                          {language === 'ar'
                            ? '+300 سؤال وحالة إكلينيكية'
                            : '300+ Clinical Vignettes'}
                        </span>
                      </div>

                      <ProgressBar value={progress} showPercentage size="sm" />
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0">
                    <Link
                      href={`/subjects/${subject.id}`}
                      className="w-full text-center block text-sm py-2.5 rounded-xl font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-xs transition-all active:scale-[0.97] duration-200"
                    >
                      {language === 'ar' ? 'ابدأ المذاكرة' : 'Start Course'}
                    </Link>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function SubjectsPage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto p-12 text-center text-slate-500">جاري التحميل...</div>}>
      <SubjectsContent />
    </Suspense>
  );
}
