'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Video as VideoIcon,
  Search,
  BookOpen,
  Clock,
  Sparkles,
  Lock,
  CheckCircle2,
  FileText,
  HelpCircle,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { PublicVideoInfo } from '@/lib/types';
import { useLanguage } from '@/context/LanguageContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { useAuth } from '@/context/AuthContext';
import { formatYearLevelLabel, resolveUniversityCurriculum, getSubjectYearForUniversity } from '@/lib/sample-data';
import TiltCard from '@/components/ui/TiltCard';

let videosCatalogCache: PublicVideoInfo[] | null = null;

interface SubjectMeta {
  id: string;
  nameAr: string;
  nameEn: string;
  yearLevel: number;
  icon: string;
}

const SUBJECT_METAS: SubjectMeta[] = [
  { id: 'anatomy', nameAr: 'التشريح البشري', nameEn: 'Anatomy', yearLevel: 1, icon: '🦴' },
  { id: 'biochemistry', nameAr: 'الكيمياء الحيوية', nameEn: 'Biochemistry', yearLevel: 1, icon: '🧬' },
  { id: 'histology', nameAr: 'علم الأنسجة', nameEn: 'Histology', yearLevel: 1, icon: '🔬' },
  { id: 'physiology', nameAr: 'علم وظائف الأعضاء', nameEn: 'Physiology', yearLevel: 1, icon: '🫀' },
  { id: 'microbiology', nameAr: 'الأحياء الدقيقة والمناعة', nameEn: 'Microbiology', yearLevel: 2, icon: '🧫' },
  { id: 'parasitology', nameAr: 'الطفيليات الطبية', nameEn: 'Parasitology', yearLevel: 2, icon: '🪱' },
  { id: 'pathology', nameAr: 'علم الأمراض', nameEn: 'Pathology', yearLevel: 2, icon: '🦠' },
  { id: 'pharmacology', nameAr: 'علم الأدوية', nameEn: 'Pharmacology', yearLevel: 2, icon: '💊' },
  { id: 'community-medicine', nameAr: 'طب المجتمع', nameEn: 'Community Medicine', yearLevel: 3, icon: '🌐' },
  { id: 'forensic-toxicology', nameAr: 'الطب الشرعي والسموم', nameEn: 'Forensic Medicine', yearLevel: 3, icon: '⚖️' },
  { id: 'ent', nameAr: 'الأنف والأذن والحنجرة', nameEn: 'ENT', yearLevel: 3, icon: '👂' },
  { id: 'ophthalmology', nameAr: 'طب العيون', nameEn: 'Ophthalmology', yearLevel: 3, icon: '👁️' },
  { id: 'obgyn', nameAr: 'التوليد والنساء', nameEn: 'OB/GYN', yearLevel: 4, icon: '🤰' },
  { id: 'pediatrics', nameAr: 'طب الأطفال', nameEn: 'Pediatrics', yearLevel: 4, icon: '👶' },
  { id: 'general-surgery', nameAr: 'الجراحة العامة', nameEn: 'General Surgery', yearLevel: 5, icon: '🔪' },
  { id: 'internal-medicine', nameAr: 'الباطنة العامة', nameEn: 'Internal Medicine', yearLevel: 5, icon: '🩺' },
];

export default function VideosHubPage() {
  const { language } = useLanguage();
  const { hasAccessToSubject, hasFullAccess } = useSubscription();
  const { user } = useAuth();

  const [videos, setVideos] = useState<PublicVideoInfo[]>(() => videosCatalogCache || []);
  const [loading, setLoading] = useState(!videosCatalogCache);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [onlyFreePreview, setOnlyFreePreview] = useState(false);

  const activeCurriculum = useMemo(
    () => (user?.university ? resolveUniversityCurriculum(user.university) : null),
    [user?.university]
  );

  useEffect(() => {
    let isCancelled = false;
    async function loadVideos() {
      try {
        setLoading(true);
        const res = await fetch('/api/videos');
        if (res.ok) {
          const data = await res.json();
          if (data.success && !isCancelled && Array.isArray(data.videos) && data.videos.length > 0) {
            videosCatalogCache = data.videos;
            setVideos(data.videos);
          }
        }
      } catch (err) {
        console.error('Error fetching videos catalog:', err);
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }
    loadVideos();
    return () => {
      isCancelled = true;
    };
  }, []);

  const subjectMap = useMemo(() => {
    const map = new Map<string, SubjectMeta>();
    SUBJECT_METAS.forEach((s) => map.set(s.id, s));
    return map;
  }, []);

  const filteredVideos = useMemo(() => {
    return videos.filter((v) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const titleAr = (v.titleAr || '').toLowerCase();
        const titleEn = (v.titleEn || '').toLowerCase();
        const descAr = (v.descriptionAr || '').toLowerCase();
        const descEn = (v.descriptionEn || '').toLowerCase();
        const subId = (v.subjectId || '').toLowerCase();
        const meta = subjectMap.get(v.subjectId);
        const subAr = (meta?.nameAr || '').toLowerCase();

        const match =
          titleAr.includes(q) ||
          titleEn.includes(q) ||
          descAr.includes(q) ||
          descEn.includes(q) ||
          subId.includes(q) ||
          subAr.includes(q);
        if (!match) return false;
      }

      if (selectedYear !== 'all') {
        const meta = subjectMap.get(v.subjectId);
        if (!meta) return false;
        if (activeCurriculum) {
          const allowed = activeCurriculum.years[selectedYear as 1 | 2 | 3 | 4 | 5 | 6]?.subjects || [];
          if (!allowed.includes(v.subjectId)) return false;
        } else if (selectedYear === 6) {
          if (meta.yearLevel < 3) return false;
        } else if (meta.yearLevel !== selectedYear) {
          return false;
        }
      }

      if (selectedSubject !== 'all' && v.subjectId !== selectedSubject) {
        return false;
      }

      if (onlyFreePreview && !v.isFreePreview) {
        return false;
      }

      return true;
    });
  }, [videos, searchQuery, selectedYear, selectedSubject, onlyFreePreview, subjectMap, activeCurriculum]);

  const isAr = language === 'ar';

  const formatMinutes = (seconds: number) => {
    const mins = Math.ceil(seconds / 60);
    return isAr ? `${mins} دقيقة` : `${mins} min`;
  };

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Section */}
        <div className="animate-sleek-in relative rounded-3xl bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-950 text-white p-6 sm:p-10 shadow-xl overflow-hidden border border-primary-700/50">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-400/10 via-transparent to-transparent pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-primary-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {isAr
                  ? 'مكتبة المحاضرات الإكلينيكية والملخصات المرفقة (نظام 5+2)'
                  : 'Clinical Lectures Library & Study Handouts (5+2 System)'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {isAr ? '🎬 منصة الشروحات الطبية التفاعلية' : '🎬 Interactive Medical Lectures Hub'}
            </h1>

            <p className="text-sm sm:text-base text-primary-100/90 leading-relaxed max-w-2xl">
              {isAr
                ? 'شروحات طبية عالية التركيز بأسلوب المنصات العالمية (Osmosis & Boards & Beyond)، تغطي الـ 16 مادة عبر السنوات الـ 5 ومسار الامتياز مع ملخصات سريرية مكتوبة، ملفات PDF للطباعة، وأسئلة استرجاع فوري.'
                : 'High-yield clinical lectures inspired by global medical platforms (Osmosis & Boards & Beyond), covering all 16 subjects across the 5+2 system with written notes, printable PDFs, and quick recall quizzes.'}
            </p>

            {/* Quick Stats Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                <span className="block text-xl sm:text-2xl font-black text-amber-300">+{videos.length}</span>
                <span className="text-[11px] text-primary-200 font-medium">
                  {isAr ? 'محاضرة تفاعلية' : 'Interactive Lectures'}
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                <span className="block text-xl sm:text-2xl font-black text-emerald-300">+{Math.max(videos.length, 56)}</span>
                <span className="text-[11px] text-primary-200 font-medium">
                  {isAr ? 'ملخص وخوارزمية سريرية' : 'Clinical Summaries & Algorithms'}
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                <span className="block text-xl sm:text-2xl font-black text-sky-300">16</span>
                <span className="text-[11px] text-primary-200 font-medium">
                  {isAr ? 'مادة طبية شاملة' : 'Medical Subjects'}
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
                <span className="block text-xl sm:text-2xl font-black text-purple-300">5+2</span>
                <span className="text-[11px] text-primary-200 font-medium">
                  {isAr ? 'النظام المصري المعتمد' : 'Egyptian Curriculum'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter and Search Bar Section */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 dark:border-slate-800 space-y-5">
          {/* Search Input */}
          <div className="relative">
            <Search className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'ابحث بالعنوان، المادة، أو اسم المرض (مثال: Brachial Plexus, اليرقان, Heart Failure, الصدمة)...'
                  : 'Search by title, subject, or disease (e.g. Brachial Plexus, Heart Failure, Shock)...'
              }
              className={`w-full ${isAr ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-slate-400`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className={`absolute ${isAr ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200`}
              >
                {isAr ? 'مسح' : 'Clear'}
              </button>
            )}
          </div>

          {/* Academic Year Filter Pills */}
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">
              <GraduationCap className="w-4 h-4 text-primary-600" />
              <span>{isAr ? 'الفرقة الدراسية (نظام 5+2):' : 'Academic Year (5+2 System):'}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedYear('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedYear === 'all'
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {isAr ? 'جميع الفرق (نظام 5+2)' : 'All Years (5+2 System)'}
              </button>
              {[1, 2, 3, 4, 5, 6].map((yr) => (
                <button
                  key={yr}
                  onClick={() => setSelectedYear(yr)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedYear === yr
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {formatYearLevelLabel(yr, isAr ? 'ar' : 'en', yr !== 6)}
                </button>
              ))}
            </div>
          </div>

          {/* Subject Horizontal Selector */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                <BookOpen className="w-4 h-4 text-primary-600" />
                <span>
                  {isAr
                    ? `المادة الدراسية (${selectedSubject === 'all' ? 'الكل' : selectedSubject}):`
                    : `Medical Subject (${selectedSubject === 'all' ? 'All' : selectedSubject}):`}
                </span>
              </div>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyFreePreview}
                  onChange={(e) => setOnlyFreePreview(e.target.checked)}
                  className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                />
                <span>{isAr ? 'معاينات مجانية فقط 🆓' : 'Free Previews Only 🆓'}</span>
              </label>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
              <button
                onClick={() => setSelectedSubject('all')}
                className={`flex-shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedSubject === 'all'
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {isAr ? '📚 جميع المواد (16)' : '📚 All Subjects (16)'}
              </button>
              {SUBJECT_METAS.filter((s) => {
                if (selectedYear === 'all') return true;
                if (activeCurriculum) {
                  return (activeCurriculum.years[selectedYear as 1 | 2 | 3 | 4 | 5 | 6]?.subjects || []).includes(s.id);
                }
                return selectedYear === 6 ? s.yearLevel >= 3 : s.yearLevel === selectedYear;
              }).map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubject(sub.id)}
                  className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    selectedSubject === sub.id
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span>{sub.icon}</span>
                  <span>{isAr ? sub.nameAr.split(' ')[0] : sub.nameEn}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Video Lectures Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <VideoIcon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              <span>{isAr ? 'المحاضرات المتاحة' : 'Available Lectures'}</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                {loading ? '...' : `${filteredVideos.length} ${isAr ? 'محاضرة' : 'Lectures'}`}
              </span>
            </h2>

            {(selectedSubject !== 'all' || selectedYear !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedSubject('all');
                  setSelectedYear('all');
                  setSearchQuery('');
                  setOnlyFreePreview(false);
                }}
                className="text-xs text-primary-600 hover:underline font-semibold"
              >
                {isAr ? 'إعادة ضبط الفلاتر ↺' : 'Reset Filters ↺'}
              </button>
            )}
          </div>

          {filteredVideos.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto text-2xl">
                🔍
              </div>
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                {isAr ? 'لم نجد محاضرات تطابق بحثك' : 'No lectures found matching your criteria'}
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                {isAr
                  ? 'جرب البحث بكلمة سريرية أخرى، أو قم بتغيير الفرقة الدراسية أو تصفير الفلاتر.'
                  : 'Try searching for another medical term, switch the academic year, or reset your filters.'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSubject('all');
                  setSelectedYear('all');
                  setOnlyFreePreview(false);
                }}
                className="btn-primary text-xs px-4 py-2 inline-flex items-center gap-1.5"
              >
                {isAr ? 'عرض كل المحاضرات' : 'Show All Lectures'}
              </button>
            </div>
          ) : (
            <div
              key={`${selectedYear}-${selectedSubject}`}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filteredVideos.map((vid, idx) => {
                const sub = subjectMap.get(vid.subjectId);
                const isSubscribedToSub = hasFullAccess() || hasAccessToSubject(vid.subjectId);
                const isAccessible = vid.isFreePreview || isSubscribedToSub;
                const displayYr = activeCurriculum
                  ? getSubjectYearForUniversity(vid.subjectId, user?.university, (sub?.yearLevel as any) || 1)
                  : sub?.yearLevel || 1;

                return (
                  <TiltCard
                    key={vid.id}
                    maxTilt={7}
                    scale={1.02}
                    className="rounded-2xl h-full"
                  >
                    <div
                      className="animate-sleek-in card-sleek bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col justify-between overflow-hidden group h-full cursor-pointer"
                      style={{ animationDelay: `${idx * 55}ms` }}
                    >
                      <div>
                        <div className="relative aspect-video w-full bg-gradient-to-tr from-slate-900 via-primary-950 to-slate-800 flex items-center justify-center overflow-hidden p-4">
                          <div className="absolute inset-0 bg-cover bg-center opacity-15" />
                          <div className="relative z-10 flex flex-col items-center text-center gap-2">
                            <span className="text-3xl">{sub?.icon || '🩺'}</span>
                            <span className="text-xs font-bold text-primary-200 bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/10">
                              {isAr ? (sub?.nameAr || vid.subjectId) : (sub?.nameEn || vid.subjectId)}
                            </span>
                          </div>

                          <div className={`absolute top-3 ${isAr ? 'right-3' : 'left-3'} flex items-center gap-1.5 z-20`}>
                            {vid.isFreePreview ? (
                              <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-500 text-white shadow-sm">
                                {isAr ? 'معاينة مجانية 🆓' : 'Free Preview 🆓'}
                              </span>
                            ) : isSubscribedToSub ? (
                              <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-primary-600 text-white shadow-sm flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> {isAr ? 'مشمول باشتراكك' : 'Included in Pass'}
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-500 text-slate-950 shadow-sm flex items-center gap-1">
                                <Lock className="w-3 h-3" /> {isAr ? 'للمشتركين' : 'Subscribers Only'}
                              </span>
                            )}
                          </div>

                          <div className={`absolute bottom-3 ${isAr ? 'left-3' : 'right-3'} bg-black/70 backdrop-blur-md text-white text-[11px] font-mono font-medium px-2 py-0.5 rounded-md flex items-center gap-1`}>
                            <Clock className="w-3 h-3 text-slate-300" />
                            <span>{formatMinutes(vid.durationSeconds)}</span>
                          </div>
                        </div>

                        <div className="p-4 sm:p-5 space-y-3">
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                            <span className="font-semibold text-primary-600 dark:text-primary-400">
                              {formatYearLevelLabel(displayYr, isAr ? 'ar' : 'en', true)}
                            </span>
                            <span>•</span>
                            <span className="truncate">
                              {vid.chapterId
                                ? vid.chapterId
                                    .split('-')
                                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                                    .join(' ')
                                : isAr
                                  ? sub?.nameAr
                                  : sub?.nameEn}
                            </span>
                          </div>

                          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-primary-600 transition-colors line-clamp-2">
                            {isAr ? vid.titleAr : (vid.titleEn || vid.titleAr)}
                          </h3>

                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {isAr ? vid.descriptionAr : (vid.descriptionEn || vid.descriptionAr)}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {vid.lectureNotes && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                                <FileText className="w-3 h-3 text-primary-500" />
                                {isAr ? 'ملخص سريري' : 'Clinical Notes'}
                              </span>
                            )}
                            {vid.attachments && vid.attachments.length > 0 && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                                <span className="text-emerald-500">📄</span>
                                {vid.attachments.length} {isAr ? 'ملفات مرفقة' : 'Files'}
                              </span>
                            )}
                            {vid.quickQuestions && vid.quickQuestions.length > 0 && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                                <HelpCircle className="w-3 h-3 text-amber-500" />
                                {vid.quickQuestions.length} {isAr ? 'أسئلة استرجاع' : 'Recall MCQs'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="p-4 pt-0">
                        <Link
                          href={`/videos/${vid.id}`}
                          className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                            isAccessible
                              ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-sm'
                              : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {isAccessible ? (
                            <>
                              <span>{isAr ? 'مشاهدة المحاضرة والملفات' : 'Watch Lecture & Study Files'}</span>
                              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                            </>
                          ) : (
                            <>
                              <Lock className="w-3.5 h-3.5 text-amber-500" />
                              <span>{isAr ? 'تصفح الملخص (مطلوب اشتراك)' : 'Preview Notes (Pass Required)'}</span>
                            </>
                          )}
                        </Link>
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
