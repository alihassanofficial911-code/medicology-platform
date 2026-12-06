'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, CheckCircle2, Sparkles, Building2, Calendar } from 'lucide-react';
import {
  years,
  UNIVERSITY_CURRICULA,
  resolveUniversityCurriculum,
  getSubjectYearForUniversity,
  formatYearLevelLabel,
} from '@/lib/sample-data';
import { getFromStorage } from '@/lib/utils';
import ProgressBar from '@/components/ui/ProgressBar';
import TiltCard from '@/components/ui/TiltCard';
import SubjectIcon from '@/components/ui/SubjectIcon';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { useAuth } from '@/context/AuthContext';
import { YearLevel } from '@/lib/types';

function SubjectsContent() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const { subjects } = useContent();
  const { hasAccessToSubject } = useSubscription();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const yearParam = searchParams.get('year');

  const [selectedYear, setSelectedYear] = useState<number | null>(() => {
    if (yearParam) {
      const parsed = Number.parseInt(yearParam, 10);
      if (parsed >= 1 && parsed <= 6) return parsed;
    }
    return null;
  });

  const [selectedUnivId, setSelectedUnivId] = useState<string>(() => {
    return resolveUniversityCurriculum(user?.university).id;
  });

  // Sync automatically when logged-in student profile loads
  useEffect(() => {
    if (user?.university) {
      setSelectedUnivId(resolveUniversityCurriculum(user.university).id);
    }
    if (!yearParam && user?.yearLevel && user.yearLevel >= 1 && user.yearLevel <= 6) {
      setSelectedYear((prev) => (prev === null ? user.yearLevel : prev));
    }
  }, [user?.university, user?.yearLevel, yearParam]);

  const [searchQuery, setSearchQuery] = useState('');

  const activeCurriculum = useMemo(
    () => resolveUniversityCurriculum(selectedUnivId),
    [selectedUnivId]
  );

  // Build ordered list of subjects according to the active university's 5+2 curriculum
  const filteredSubjects = useMemo(() => {
    let result = [...subjects];

    if (selectedYear && selectedYear >= 1 && selectedYear <= 6) {
      const allowedIds = activeCurriculum.years[selectedYear as YearLevel]?.subjects || [];
      result = allowedIds
        .map((id) => subjects.find((s) => s.id === id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s));
    } else {
      // Order all 16 subjects according to university Year 1 -> Year 5 sequence
      const orderRank = new Map<string, number>();
      let idx = 0;
      for (const lvl of [1, 2, 3, 4, 5] as YearLevel[]) {
        for (const subId of activeCurriculum.years[lvl].subjects) {
          if (!orderRank.has(subId)) {
            orderRank.set(subId, idx++);
          }
        }
      }
      result.sort((a, b) => (orderRank.get(a.id) ?? 99) - (orderRank.get(b.id) ?? 99));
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
  }, [subjects, selectedYear, activeCurriculum, searchQuery]);

  const getSubjectProgress = (subjectId: string) => {
    const history = getFromStorage<any[]>('quiz-history', []);
    const subjectSessions = history.filter((h: any) => h.subjectId === subjectId);
    if (subjectSessions.length === 0) return 0;
    const totalCorrect = subjectSessions.reduce((sum: number, h: any) => sum + (h.score || 0), 0);
    return Math.round(totalCorrect / subjectSessions.length);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 md:py-8" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="text-center mb-6 animate-sleek-in">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-bold mb-2.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isAr ? activeCurriculum.badgeAr : activeCurriculum.badgeEn}</span>
        </div>
        <h1 className="text-xl sm:text-2xl md:text-4xl font-black mb-2 text-slate-900 dark:text-white">
          {isAr ? 'المواد والمقررات الدراسية (نظام 5+2)' : 'Medical Courses & Modules (5+2 System)'}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl mx-auto">
          {selectedYear
            ? isAr
              ? activeCurriculum.years[selectedYear as YearLevel]?.modulesSummaryAr
              : activeCurriculum.years[selectedYear as YearLevel]?.modulesSummaryEn
            : isAr
              ? 'مرتبة تلقائياً وفق لائحة كليتك المعتمدة بنظام 5+2 (5 سنوات دراسية + سنتين امتياز وEMLE)'
              : 'Automatically ordered according to your faculty 5+2 integrated curriculum & EMLE track'}
        </p>
      </div>

      {/* University Curriculum Selector & Search Bar */}
      <div className="max-w-3xl mx-auto mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="relative">
          <Building2 className={`absolute ${isAr ? 'right-3.5' : 'left-3.5'} top-1/2 -translate-y-1/2 w-4 h-4 text-teal-600 pointer-events-none`} />
          <select
            value={selectedUnivId}
            onChange={(e) => setSelectedUnivId(e.target.value)}
            aria-label={isAr ? 'اختر منهج الجامعة' : 'Select University Curriculum'}
            className={`w-full ${isAr ? 'pr-10 pl-3' : 'pl-10 pr-3'} py-3 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer`}
          >
            {UNIVERSITY_CURRICULA.map((u) => (
              <option key={u.id} value={u.id}>
                {isAr ? `منهج: ${u.nameAr}` : `Curriculum: ${u.nameEn}`}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <Search className={`absolute ${isAr ? 'right-3.5' : 'left-3.5'} top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400`} />
          <input
            type="text"
            placeholder={isAr ? 'ابحث عن مادة أو فرع طبي...' : 'Search subjects, topics...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full ${isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500 text-xs sm:text-sm`}
          />
        </div>
      </div>

      {/* Year Filter (Years 1..5 + Internship/EMLE) */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 justify-center flex-wrap no-scrollbar">
        <button
          onClick={() => setSelectedYear(null)}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 active:scale-[0.97] cursor-pointer ${
            selectedYear === null
              ? 'bg-teal-600 text-white shadow-xs shadow-teal-600/30'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          {isAr ? 'جميع المواد (16)' : 'All Courses (16)'}
        </button>
        {years.map((year) => (
          <button
            key={year.level}
            onClick={() => setSelectedYear(year.level)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 active:scale-[0.97] cursor-pointer ${
              selectedYear === year.level
                ? 'bg-teal-600 text-white shadow-xs shadow-teal-600/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isAr ? year.nameAr : (year.shortNameEn || `Year ${year.level}`)}
          </button>
        ))}
      </div>

      {/* Academic Schedule Info Strip */}
      <div className="mb-7 p-3 sm:px-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400">
        <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-teal-600 shrink-0" />
          <span>
            {isAr
              ? `${activeCurriculum.shortNameAr}: الترم الأول (${activeCurriculum.schedule.semester1Final.windowAr}) • الترم الثاني (${activeCurriculum.schedule.semester2Final.windowAr}) • أدوار EMLE (فبراير / مايو / نوفمبر)`
              : `${activeCurriculum.shortNameEn}: Sem 1 (${activeCurriculum.schedule.semester1Final.windowEn}) • Sem 2 (${activeCurriculum.schedule.semester2Final.windowEn}) • EMLE (Feb / May / Nov)`}
          </span>
        </span>
        <span className="text-[10px] text-slate-400">
          {isAr ? 'تُعتمد المواعيد النهائية وفق إعلان الكلية والمجلس الصحي المصري' : 'Final dates per Faculty & Egyptian Health Council'}
        </span>
      </div>

      {/* Subject Cards */}
      {filteredSubjects.length === 0 ? (
        <div className="text-center py-16">
          <Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">
            {isAr ? 'لا توجد نتائج' : 'No Results Found'}
          </h3>
          <p className="text-slate-500">
            {isAr ? 'جرّب تغيير الفلتر أو كلمة البحث' : 'Try adjusting your filter or search keywords'}
          </p>
        </div>
      ) : (
        <div
          key={`${selectedUnivId}-${selectedYear ?? 'all'}`}
          className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3"
        >
          {filteredSubjects.map((subject, idx) => {
            const isSubscribed = hasAccessToSubject(subject.id);
            const progress = getSubjectProgress(subject.id);
            const univYear = getSubjectYearForUniversity(
              subject.id,
              activeCurriculum.id,
              subject.yearLevel
            );

            return (
              <TiltCard
                key={subject.id}
                maxTilt={5}
                scale={1.02}
                className="rounded-xl md:rounded-2xl h-full"
              >
                <div
                  style={{ animationDelay: `${idx * 55}ms` }}
                  className="animate-sleek-in card-sleek bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl md:rounded-2xl overflow-hidden shadow-xs h-full flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="p-3 md:p-6">
                      <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-4">
                        <SubjectIcon subjectId={subject.id} size="sm" className="tilt-icon md:hidden shrink-0" />
                        <SubjectIcon subjectId={subject.id} size="lg" className="tilt-icon hidden md:inline-flex shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 md:gap-2 flex-wrap mb-0.5 md:mb-1">
                            <h3 className="font-extrabold text-xs sm:text-sm md:text-lg text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors line-clamp-1">
                              {isAr ? subject.nameAr : subject.nameEn}
                            </h3>
                            {isSubscribed ? (
                              <span className="inline-flex items-center gap-0.5 md:gap-1 text-[9px] md:text-[10px] bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300 px-1.5 md:px-2 py-0.5 rounded-full font-bold shrink-0">
                                <CheckCircle2 className="w-2.5 h-2.5 md:w-3 md:h-3" />
                                <span>{isAr ? 'مفعلة' : 'Active'}</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-0.5 md:gap-1 text-[9px] md:text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 px-1.5 md:px-2 py-0.5 rounded-full font-bold shrink-0">
                                <Sparkles className="w-2.5 h-2.5 md:w-3 md:h-3" />
                                <span>{isAr ? 'تجربة' : 'Trial'}</span>
                              </span>
                            )}
                          </div>
                          {isAr ? (
                            <p className="text-[10px] md:text-sm text-slate-500 dark:text-slate-400 line-clamp-1">
                              {subject.nameEn}
                            </p>
                          ) : (
                            <p className="text-[10px] md:text-sm text-slate-500 dark:text-slate-400 line-clamp-1">
                              {activeCurriculum.shortNameEn} · {selectedYear === 6 ? 'EMLE Track' : formatYearLevelLabel(univYear, 'en')}
                            </p>
                          )}
                        </div>
                        <span className="text-[9px] md:text-xs bg-slate-100 dark:bg-slate-700 px-1.5 md:px-2 py-0.5 md:py-1 rounded-full whitespace-nowrap font-bold">
                          {selectedYear === 6
                            ? (isAr ? 'امتياز/EMLE' : 'EMLE')
                            : formatYearLevelLabel(univYear, language, true)}
                        </span>
                      </div>

                      <p className="hidden md:line-clamp-3 text-sm text-slate-600 dark:text-slate-400 mb-4">
                        {isAr ? subject.description : (subject.descriptionEn || subject.description)}
                      </p>

                      <div className="flex justify-between items-center text-[10px] md:text-sm text-slate-500 dark:text-slate-400 mb-2 md:mb-3">
                        <span>
                          {isAr
                            ? `${subject.chapters.length} أبواب`
                            : `${subject.chapters.length} Chapters`}
                        </span>
                        <span className="font-bold text-teal-600 dark:text-teal-400">
                          {isAr ? '+300 سؤال' : '300+ Cases'}
                        </span>
                      </div>

                      <ProgressBar value={progress} showPercentage size="sm" />
                    </div>
                  </div>

                  <div className="px-3 pb-3 md:px-6 md:pb-6 pt-0">
                    <Link
                      href={`/subjects/${subject.id}`}
                      className="w-full text-center block text-xs md:text-sm py-1.5 md:py-2.5 rounded-lg md:rounded-xl font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-xs transition-all active:scale-[0.97] duration-200"
                    >
                      {isAr ? 'ابدأ المذاكرة' : 'Start Course'}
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
