'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  CheckCircle2,
  Sparkles,
  Building2,
  Calendar,
  FileText,
  Lock,
} from 'lucide-react';
import {
  years,
  UNIVERSITY_CURRICULA,
  resolveUniversityCurriculum,
  getSubjectYearForUniversity,
  formatYearLevelLabel,
  ACTIVE_LOTUS_DEPARTMENTS,
  DEFAULT_LOTUS_DEPARTMENT_ID,
  isActiveLotusDepartment,
  LOTUS_YEARS,
  LOTUS_UNIVERSITY_NAME_AR,
  LOTUS_UNIVERSITY_NAME_EN,
  getLotusDepartmentById,
} from '@/lib/sample-data';
import { getFromStorage } from '@/lib/utils';
import ProgressBar from '@/components/ui/ProgressBar';
import TiltCard from '@/components/ui/TiltCard';
import SubjectIcon from '@/components/ui/SubjectIcon';
import LotusVerificationBanner from '@/components/lotus/LotusVerificationBanner';
import { SubjectsPageSkeleton } from '@/components/ui/SkeletonLoaders';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { useAuth } from '@/context/AuthContext';
import { FacultyType, LotusDepartmentId, YearLevel } from '@/lib/types';

function SubjectsContent() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const { subjects, countsBySubject } = useContent();
  const { hasAccessToSubject } = useSubscription();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const yearParam = searchParams.get('year');
  const facultyParam = searchParams.get('faculty');

  const [facultyTrack, setFacultyTrack] = useState<FacultyType>(() => {
    if (facultyParam === 'applied_health_lotus') return 'applied_health_lotus';
    if (facultyParam === 'medicine') return 'medicine';
    return 'medicine';
  });

  const [selectedYear, setSelectedYear] = useState<number | null>(() => {
    if (yearParam) {
      const parsed = Number.parseInt(yearParam, 10);
      if (parsed >= 1 && parsed <= 6) return parsed;
    }
    return null;
  });

  const [selectedLotusDept, setSelectedLotusDept] = useState<LotusDepartmentId | 'all'>(DEFAULT_LOTUS_DEPARTMENT_ID);
  const [selectedUnivId, setSelectedUnivId] = useState<string>(() => {
    return resolveUniversityCurriculum(user?.university).id;
  });
  const [searchQuery, setSearchQuery] = useState('');

  // Auto-sync student faculty, department, university, and year on auth load
  useEffect(() => {
    if (!user) return;
    if (!facultyParam && user.facultyType === 'applied_health_lotus') {
      setFacultyTrack('applied_health_lotus');
      if (isActiveLotusDepartment(user.departmentId)) {
        setSelectedLotusDept(user.departmentId);
      } else {
        setSelectedLotusDept(DEFAULT_LOTUS_DEPARTMENT_ID);
      }
      if (!yearParam && user.yearLevel >= 1 && user.yearLevel <= 4) {
        setSelectedYear((prev) => (prev === null ? user.yearLevel : prev));
      }
    } else if (!facultyParam && user.university) {
      setSelectedUnivId(resolveUniversityCurriculum(user.university).id);
      if (!yearParam && user.yearLevel >= 1 && user.yearLevel <= 6) {
        setSelectedYear((prev) => (prev === null ? user.yearLevel : prev));
      }
    }
  }, [user, yearParam, facultyParam]);

  const activeCurriculum = useMemo(
    () => resolveUniversityCurriculum(selectedUnivId),
    [selectedUnivId]
  );

  const isLotusStudent = user?.facultyType === 'applied_health_lotus';
  const isAdmin = user?.role === 'admin';
  const isVerifiedLotus =
    isAdmin || (isLotusStudent && user?.verificationStatus === 'verified');

  const filteredSubjects = useMemo(() => {
    if (facultyTrack === 'applied_health_lotus') {
      let lotusList = subjects.filter(
        (s) =>
          s.facultyType === 'applied_health_lotus' &&
          (s.departmentId === 'shared' ||
            !s.departmentId ||
            isActiveLotusDepartment(s.departmentId))
      );

      if (selectedYear && selectedYear >= 1 && selectedYear <= 4) {
        lotusList = lotusList.filter((s) => s.yearLevel === selectedYear);
      }

      if (selectedLotusDept !== 'all') {
        lotusList = lotusList.filter(
          (s) =>
            s.departmentId === 'shared' ||
            !s.departmentId ||
            s.departmentId === selectedLotusDept
        );
      }

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        lotusList = lotusList.filter(
          (s) =>
            s.nameAr.toLowerCase().includes(q) ||
            s.nameEn.toLowerCase().includes(q) ||
            (s.description || '').toLowerCase().includes(q) ||
            s.id.toLowerCase().includes(q)
        );
      }

      return lotusList;
    }

    // Medicine 5+2 track
    let result = subjects.filter((s) => (s.facultyType || 'medicine') === 'medicine');

    if (selectedYear && selectedYear >= 1 && selectedYear <= 6) {
      const allowedIds = activeCurriculum.years[selectedYear as YearLevel]?.subjects || [];
      result = allowedIds
        .map((id) => result.find((s) => s.id === id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s));
    } else {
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
  }, [subjects, facultyTrack, selectedYear, selectedLotusDept, activeCurriculum, searchQuery]);

  const getSubjectProgress = (subjectId: string) => {
    const history = getFromStorage<any[]>('quiz-history', []);
    const subjectSessions = history.filter((h: any) => h.subjectId === subjectId);
    if (subjectSessions.length === 0) return 0;
    const totalCorrect = subjectSessions.reduce((sum: number, h: any) => sum + (h.score || 0), 0);
    return Math.round(totalCorrect / subjectSessions.length);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 md:py-8" dir={isAr ? 'rtl' : 'ltr'}>
      {/* Pending / Rejected Lotus Verification Banner */}
      {isLotusStudent && user?.verificationStatus !== 'verified' && !isAdmin && (
        <div className="mb-6">
          <LotusVerificationBanner />
        </div>
      )}

      {/* Faculty Track Tabs */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 gap-1.5">
          <button
            type="button"
            onClick={() => {
              setFacultyTrack('medicine');
              setSelectedYear(null);
            }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
              facultyTrack === 'medicine'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700'
            }`}
          >
            <span>🩺</span>
            <span>{isAr ? 'الطب البشري (5+2)' : 'Human Medicine (5+2)'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setFacultyTrack('applied_health_lotus');
              if (selectedYear && selectedYear > 4) setSelectedYear(1);
            }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
              facultyTrack === 'applied_health_lotus'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700'
            }`}
          >
            <span>🔬</span>
            <span>
              {isAr
                ? 'العلوم الصحية التطبيقية — جامعة اللوتس'
                : 'Applied Health — Lotus Univ (LUM)'}
            </span>
          </button>
        </div>
      </div>

      {/* Page Heading */}
      <div className="text-center mb-6 animate-sleek-in">
        {facultyTrack === 'applied_health_lotus' ? (
          <>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? 'حصري لطلاب جامعة اللوتس بالمنيا (LUM) — نظام الساعات المعتمدة'
                  : 'Exclusive to Lotus University in Minya (LUM) • Credit Hours'}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl md:text-4xl font-black mb-2 text-slate-900 dark:text-white">
              {isAr
                ? 'مقررات كلية تكنولوجيا العلوم الصحية التطبيقية'
                : 'Applied Health Sciences Technology Courses'}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl mx-auto">
              {ACTIVE_LOTUS_DEPARTMENTS.length === 1
                ? isAr
                  ? `المقررات الدراسية المخصصة لقسم ${ACTIVE_LOTUS_DEPARTMENTS[0].nameAr} (الفرقة الأولى ← الرابعة بنظام الساعات المعتمدة).`
                  : `${ACTIVE_LOTUS_DEPARTMENTS[0].nameEn} curriculum (Academic Years 1 to 4 — Credit Hours).`
                : isAr
                ? 'الأقسام المفعّلة بجامعة اللوتس للفرق من الأولى إلى الرابعة بنظام الساعات المعتمدة.'
                : 'Enabled departments at Lotus University (Minya) across Academic Years 1 to 4.'}
            </p>
          </>
        ) : (
          <>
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
          </>
        )}
      </div>

      {/* Selectors & Search Bar */}
      <div className="max-w-3xl mx-auto mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {facultyTrack === 'applied_health_lotus' ? (
          <div className="relative">
            <Building2 className={`absolute ${isAr ? 'right-3.5' : 'left-3.5'} top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-600 pointer-events-none`} />
            <select
              value={selectedLotusDept}
              onChange={(e) => setSelectedLotusDept(e.target.value as any)}
              aria-label={isAr ? 'اختر القسم العلمي بجامعة اللوتس' : 'Select Lotus Department'}
              className={`w-full ${isAr ? 'pr-10 pl-3' : 'pl-10 pr-3'} py-3 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer`}
            >
              {ACTIVE_LOTUS_DEPARTMENTS.length > 1 && (
                <option value="all">
                  {isAr ? 'كل الأقسام المفعّلة بجامعة اللوتس' : 'All Active Lotus Departments'}
                </option>
              )}
              {ACTIVE_LOTUS_DEPARTMENTS.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.icon} {isAr ? dept.nameAr : dept.nameEn}
                </option>
              ))}
            </select>
          </div>
        ) : (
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
        )}

        <div className="relative">
          <Search className={`absolute ${isAr ? 'right-3.5' : 'left-3.5'} top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400`} />
          <input
            type="text"
            placeholder={isAr ? 'ابحث عن مادة أو مقرر...' : 'Search subjects, topics...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full ${isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500 text-xs sm:text-sm`}
          />
        </div>
      </div>

      {/* Year Filter */}
      {facultyTrack === 'applied_health_lotus' ? (
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 justify-center flex-wrap no-scrollbar">
          <button
            onClick={() => setSelectedYear(null)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedYear === null
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isAr ? 'جميع فرق اللوتس' : 'All Years (1–4)'}
          </button>
          {LOTUS_YEARS.map((yr) => (
            <button
              key={yr.year}
              onClick={() => setSelectedYear(yr.year)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedYear === yr.year
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {isAr ? yr.titleAr : yr.titleEn}
            </button>
          ))}
        </div>
      ) : (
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
      )}

      {/* Academic Schedule Strip */}
      <div className="mb-7 p-3 sm:px-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400">
        <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-teal-600 shrink-0" />
          <span>
            {facultyTrack === 'applied_health_lotus'
              ? isAr
                ? `${LOTUS_UNIVERSITY_NAME_AR} — نظام الساعات المعتمدة (الفصل الأول: يناير • الفصل الثاني: مايو–يونيو)`
                : `${LOTUS_UNIVERSITY_NAME_EN} — Credit Hours (Sem 1: Jan • Sem 2: May–Jun)`
              : isAr
              ? `${activeCurriculum.shortNameAr}: الترم الأول (${activeCurriculum.schedule.semester1Final.windowAr}) • الترم الثاني (${activeCurriculum.schedule.semester2Final.windowAr}) • أدوار EMLE (فبراير / مايو / نوفمبر)`
              : `${activeCurriculum.shortNameEn}: Sem 1 (${activeCurriculum.schedule.semester1Final.windowEn}) • Sem 2 (${activeCurriculum.schedule.semester2Final.windowEn}) • EMLE (Feb / May / Nov)`}
          </span>
        </span>
        <span className="text-[10px] text-slate-400">
          {facultyTrack === 'applied_health_lotus'
            ? isAr
              ? 'حصري للطلاب المعتمدين بكارنيه جامعة اللوتس'
              : 'Verified LUM ID required'
            : isAr
            ? 'تُعتمد المواعيد النهائية وفق إعلان الكلية والمجلس الصحي المصري'
            : 'Final dates per Faculty & Egyptian Health Council'}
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
          key={`${facultyTrack}-${selectedUnivId}-${selectedLotusDept}-${selectedYear ?? 'all'}`}
          className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3"
        >
          {filteredSubjects.map((subject, idx) => {
            const isLotusSub = subject.facultyType === 'applied_health_lotus';
            const isSubscribed = hasAccessToSubject(subject.id);
            const progress = getSubjectProgress(subject.id);
            const univYear = isLotusSub
              ? subject.yearLevel
              : getSubjectYearForUniversity(subject.id, activeCurriculum.id, subject.yearLevel);
            const liveQCount = countsBySubject[subject.id] ?? subject.questionCount ?? 0;
            const liveAttCount =
              subject.attachmentsCount ??
              ((subject.attachments?.length || 0) +
                (subject.chapters || []).reduce((acc, c) => acc + (c.attachments?.length || 0), 0));
            const deptInfo =
              isLotusSub && subject.departmentId && subject.departmentId !== 'shared'
                ? getLotusDepartmentById(subject.departmentId)
                : null;
            const isLockedLotusCard = isLotusSub && !isVerifiedLotus;

            return (
              <TiltCard
                key={subject.id}
                maxTilt={5}
                scale={1.02}
                className="rounded-xl md:rounded-2xl h-full"
              >
                <div
                  style={{ animationDelay: `${idx * 45}ms` }}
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
                            {isLotusSub ? (
                              isVerifiedLotus ? (
                                <span className="inline-flex items-center gap-0.5 md:gap-1 text-[9px] md:text-[10px] bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 px-1.5 md:px-2 py-0.5 rounded-full font-bold shrink-0">
                                  <CheckCircle2 className="w-2.5 h-2.5 md:w-3 md:h-3" />
                                  <span>{isAr ? 'معتمد' : 'Verified'}</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-0.5 md:gap-1 text-[9px] md:text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 px-1.5 md:px-2 py-0.5 rounded-full font-bold shrink-0">
                                  <Lock className="w-2.5 h-2.5 md:w-3 md:h-3" />
                                  <span>{isAr ? 'يتطلب اعتماد' : 'ID Required'}</span>
                                </span>
                              )
                            ) : isSubscribed ? (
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
                          <p className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                            {isLotusSub
                              ? deptInfo
                                ? `${deptInfo.icon} ${isAr ? deptInfo.shortNameAr : deptInfo.shortNameEn}`
                                : isAr
                                ? 'تأسيسي مشترك — اللوتس'
                                : 'Foundational Shared — LUM'
                              : isAr
                              ? subject.nameEn
                              : `${activeCurriculum.shortNameEn} · ${selectedYear === 6 ? 'EMLE Track' : formatYearLevelLabel(univYear, 'en')}`}
                          </p>
                        </div>
                        <span className="text-[9px] md:text-xs bg-slate-100 dark:bg-slate-700 px-1.5 md:px-2 py-0.5 md:py-1 rounded-full whitespace-nowrap font-bold">
                          {isLotusSub
                            ? isAr
                              ? `الفرقة ${subject.yearLevel}`
                              : `Year ${subject.yearLevel}`
                            : selectedYear === 6
                            ? (isAr ? 'امتياز/EMLE' : 'EMLE')
                            : formatYearLevelLabel(univYear, language, true)}
                        </span>
                      </div>

                      <p className="hidden md:line-clamp-3 text-sm text-slate-600 dark:text-slate-400 mb-4">
                        {isAr
                          ? subject.description
                          : subject.descriptionEn || subject.description}
                      </p>

                      {isLotusSub ? (
                        <div className="space-y-1.5 mb-2 md:mb-3 text-[10px] md:text-xs">
                          <div className="flex justify-between items-center text-slate-500 dark:text-slate-400">
                            <span>
                              {isAr
                                ? `${subject.chapters.length} وحدات`
                                : `${subject.chapters.length} Units`}
                            </span>
                            <span className="inline-flex items-center gap-1 font-bold text-slate-600 dark:text-slate-300">
                              <FileText className="w-3 h-3 text-indigo-500" />
                              {isAr ? `${liveAttCount} مذكرات` : `${liveAttCount} Handouts`}
                            </span>
                          </div>
                          <div
                            className={`text-[10px] md:text-xs font-bold px-2 py-1 rounded-lg ${
                              liveQCount > 0
                                ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {liveQCount > 0
                              ? isAr
                                ? `${liveQCount} سؤالاً متاحاً`
                                : `${liveQCount} Questions Ready`
                              : isAr
                              ? '0 أسئلة — قريباً / بانتظار إضافة الأسئلة'
                              : '0 Questions — Coming Soon'}
                          </div>
                        </div>
                      ) : (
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
                      )}

                      <ProgressBar value={progress} showPercentage size="sm" />
                    </div>
                  </div>

                  <div className="px-3 pb-3 md:px-6 md:pb-6 pt-0">
                    {isLockedLotusCard ? (
                      <Link
                        href={user ? '/verification-pending' : '/register'}
                        className="w-full text-center block text-xs md:text-sm py-1.5 md:py-2.5 rounded-lg md:rounded-xl font-bold bg-amber-500 hover:bg-amber-600 text-white shadow-xs transition-all"
                      >
                        {user
                          ? isAr
                            ? 'يتطلب اعتماد الكارنيه'
                            : 'Verification Pending'
                          : isAr
                          ? 'سجّل بكارنيه جامعة اللوتس'
                          : 'Register with LUM ID'}
                      </Link>
                    ) : (
                      <Link
                        href={`/subjects/${subject.id}`}
                        className={`w-full text-center block text-xs md:text-sm py-1.5 md:py-2.5 rounded-lg md:rounded-xl font-bold text-white shadow-xs transition-all active:scale-[0.97] duration-200 ${
                          isLotusSub
                            ? 'bg-indigo-600 hover:bg-indigo-700'
                            : 'bg-teal-600 hover:bg-teal-700'
                        }`}
                      >
                        {isLotusSub
                          ? isAr
                            ? 'عرض المقرر والمذكرات'
                            : 'Open Course & Notes'
                          : isAr
                          ? 'ابدأ المذاكرة'
                          : 'Start Course'}
                      </Link>
                    )}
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
    <Suspense fallback={<SubjectsPageSkeleton />}>
      <SubjectsContent />
    </Suspense>
  );
}
