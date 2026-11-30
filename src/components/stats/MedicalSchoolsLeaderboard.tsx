'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Trophy, Award, School, Flame, Users, CheckCircle2, ChevronDown, Share2, Check, ArrowRight, Loader2 } from 'lucide-react';

export interface FacultyItem {
  id: string;
  nameEn: string;
  nameAr: string;
  cityEn: string;
  cityAr: string;
  totalQuestions: number;
  activeStudents: number;
  accuracy: number;
  icon: string;
}

export const INITIAL_FACULTIES: FacultyItem[] = [
  { id: 'cairo', nameEn: 'Kasr Al-Ainy — Cairo University', nameAr: 'طب قصر العيني — جامعة القاهرة', cityEn: 'Cairo', cityAr: 'القاهرة', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🏛️' },
  { id: 'ain-shams', nameEn: 'Faculty of Medicine — Ain Shams University', nameAr: 'كلية الطب — جامعة عين شمس', cityEn: 'Cairo', cityAr: 'القاهرة', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '☀️' },
  { id: 'mansoura', nameEn: 'Faculty of Medicine — Mansoura University', nameAr: 'كلية الطب — جامعة المنصورة', cityEn: 'Mansoura', cityAr: 'المنصورة', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🌿' },
  { id: 'alexandria', nameEn: 'Faculty of Medicine — Alexandria University', nameAr: 'كلية الطب — جامعة الإسكندرية', cityEn: 'Alexandria', cityAr: 'الإسكندرية', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🌊' },
  { id: 'azhar', nameEn: 'Faculty of Medicine — Al-Azhar University', nameAr: 'كلية الطب — جامعة الأزهر', cityEn: 'Cairo / Assiut / Damietta', cityAr: 'القاهرة / أسيوط / دمياط', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🌙' },
  { id: 'assiut', nameEn: 'Faculty of Medicine — Assiut University', nameAr: 'كلية الطب — جامعة أسيوط', cityEn: 'Assiut', cityAr: 'أسيوط', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🦅' },
  { id: 'tanta', nameEn: 'Faculty of Medicine — Tanta University', nameAr: 'كلية الطب — جامعة طنطا', cityEn: 'Tanta', cityAr: 'طنطا', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🌾' },
  { id: 'zagazig', nameEn: 'Faculty of Medicine — Zagazig University', nameAr: 'كلية الطب — جامعة الزقازيق', cityEn: 'Zagazig', cityAr: 'الزقازيق', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🐎' },
  { id: 'minia', nameEn: 'Faculty of Medicine — Minia University', nameAr: 'كلية الطب — جامعة المنيا', cityEn: 'Minia', cityAr: 'المنيا', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🌄' },
  { id: 'menoufia', nameEn: 'Faculty of Medicine — Menoufia University', nameAr: 'كلية الطب — جامعة المنوفية', cityEn: 'Shebin El-Kom', cityAr: 'شبين الكوم', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🌟' },
  { id: 'benha', nameEn: 'Faculty of Medicine — Benha University', nameAr: 'كلية الطب — جامعة بنها', cityEn: 'Benha', cityAr: 'بنها', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🏢' },
  { id: 'suez', nameEn: 'Faculty of Medicine — Suez Canal University', nameAr: 'كلية الطب — جامعة قناة السويس', cityEn: 'Ismailia', cityAr: 'الإسماعيلية', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '⚓' },
  { id: 'beni-suef', nameEn: 'Faculty of Medicine — Beni-Suef University', nameAr: 'كلية الطب — جامعة بني سويف', cityEn: 'Beni Suef', cityAr: 'بني سويف', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '⭐' },
  { id: 'fayoum', nameEn: 'Faculty of Medicine — Fayoum University', nameAr: 'كلية الطب — جامعة الفيوم', cityEn: 'Fayoum', cityAr: 'الفيوم', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '💧' },
  { id: 'sohag', nameEn: 'Faculty of Medicine — Sohag University', nameAr: 'كلية الطب — جامعة سوهاج', cityEn: 'Sohag', cityAr: 'سوهاج', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🌴' },
  { id: 'kafr-el-sheikh', nameEn: 'Faculty of Medicine — Kafr El-Sheikh University', nameAr: 'كلية الطب — جامعة كفر الشيخ', cityEn: 'Kafr El-Sheikh', cityAr: 'كفر الشيخ', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🐟' },
  { id: 'aswan', nameEn: 'Faculty of Medicine — Aswan University', nameAr: 'كلية الطب — جامعة أسوان', cityEn: 'Aswan', cityAr: 'أسوان', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '☀️' },
  { id: 'port-said', nameEn: 'Faculty of Medicine — Port Said University', nameAr: 'كلية الطب — جامعة بورسعيد', cityEn: 'Port Said', cityAr: 'بورسعيد', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🚢' },
  { id: 'helwan', nameEn: 'Faculty of Medicine — Helwan University', nameAr: 'كلية الطب — جامعة حلوان', cityEn: 'Cairo', cityAr: 'القاهرة', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🏛️' },
  { id: 'afcm', nameEn: 'Armed Forces College of Medicine (AFCM)', nameAr: 'كلية الطب بالقوات المسلحة', cityEn: 'Cairo', cityAr: 'القاهرة', totalQuestions: 0, activeStudents: 0, accuracy: 0, icon: '🎖️' },
];

export interface TopStudent {
  rank: number;
  id: string;
  nameEn: string;
  nameAr: string;
  facultyId: string;
  facultyNameEn: string;
  facultyNameAr: string;
  questionsSolved: number;
  accuracy: number;
  streak: number;
}

export const PREVIEW_STUDENTS: TopStudent[] = [
  { rank: 1, id: 'prev-1', nameAr: 'د. عمر الشناوي', nameEn: 'Dr. Omar El-Shennawy', facultyId: 'cairo', facultyNameAr: 'طب قصر العيني — جامعة القاهرة', facultyNameEn: 'Kasr Al-Ainy — Cairo University', questionsSolved: 342, accuracy: 94, streak: 12 },
  { rank: 2, id: 'prev-2', nameAr: 'د. سارة محمود', nameEn: 'Dr. Sarah Mahmoud', facultyId: 'ain-shams', facultyNameAr: 'كلية الطب — جامعة عين شمس', facultyNameEn: 'Ain Shams University', questionsSolved: 285, accuracy: 91, streak: 9 },
  { rank: 3, id: 'prev-3', nameAr: 'د. يوسف النجار', nameEn: 'Dr. Youssef El-Naggar', facultyId: 'mansoura', facultyNameAr: 'كلية الطب — جامعة المنصورة', facultyNameEn: 'Mansoura University', questionsSolved: 240, accuracy: 89, streak: 8 },
  { rank: 4, id: 'prev-4', nameAr: 'د. مريم البدري', nameEn: 'Dr. Mariam El-Badry', facultyId: 'alexandria', facultyNameAr: 'كلية الطب — جامعة الإسكندرية', facultyNameEn: 'Alexandria University', questionsSolved: 198, accuracy: 88, streak: 6 },
  { rank: 5, id: 'prev-5', nameAr: 'د. أحمد رضوان', nameEn: 'Dr. Ahmed Radwan', facultyId: 'azhar', facultyNameAr: 'كلية الطب — جامعة الأزهر', facultyNameEn: 'Al-Azhar University', questionsSolved: 175, accuracy: 86, streak: 5 },
];

export default function MedicalSchoolsLeaderboard({
  userSolvedQuestions = 0,
  userAccuracy = 0,
  userStreak = 3,
}: {
  userSolvedQuestions?: number;
  userAccuracy?: number;
  userStreak?: number;
}) {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'faculties' | 'students'>('faculties');
  const [selectedFaculty, setSelectedFaculty] = useState<string>('cairo');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [facultiesList, setFacultiesList] = useState<FacultyItem[]>(INITIAL_FACULTIES);
  const [rankedStudents, setRankedStudents] = useState<TopStudent[]>([]);

  // Load live leaderboard data from API
  useEffect(() => {
    let isMounted = true;
    async function loadLeaderboard() {
      try {
        const res = await fetch('/api/leaderboard', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (isMounted && data.success) {
            if (Array.isArray(data.faculties) && data.faculties.length > 0) {
              setFacultiesList(data.faculties);
            }
            if (Array.isArray(data.students)) {
              setRankedStudents(data.students);
            }
          }
        }
      } catch (err) {
        console.error('Failed to load live leaderboard:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadLeaderboard();
    return () => {
      isMounted = false;
    };
  }, []);

  // Load saved faculty from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('med_user_faculty');
      if (saved && INITIAL_FACULTIES.some((f) => f.id === saved)) {
        setSelectedFaculty(saved);
      }
    } catch {}
  }, []);

  const handleSelectFaculty = (id: string) => {
    setSelectedFaculty(id);
    try {
      localStorage.setItem('med_user_faculty', id);
    } catch {}
  };

  const currentFaculty = facultiesList.find((f) => f.id === selectedFaculty) || facultiesList[0] || INITIAL_FACULTIES[0];

  // Dynamic calculation including user's live session contribution
  const facultiesWithUserBonus = facultiesList.map((fac) => {
    const isUserFaculty = fac.id === selectedFaculty;
    const totalQuestions = fac.totalQuestions + (isUserFaculty ? userSolvedQuestions : 0);
    return {
      ...fac,
      totalQuestions,
      isUserFaculty,
    };
  }).sort((a, b) => {
    if (b.totalQuestions !== a.totalQuestions) {
      return b.totalQuestions - a.totalQuestions;
    }
    return b.activeStudents - a.activeStudents;
  });

  const maxQuestions = Math.max(1, facultiesWithUserBonus[0]?.totalQuestions || 0);

  const handleShare = () => {
    const facultyName = language === 'ar' ? currentFaculty.nameAr : currentFaculty.nameEn;
    const text = language === 'ar'
      ? `🏆 أشارك في تحدي كليات الطب على منصة Medicology ممثلاً لـ (${facultyName})!\nحليت ${userSolvedQuestions} سؤالاً بدقة ${userAccuracy}% 🔥\nانضم لكليتك وتنافس معنا: https://medicology-eg.vercel.app/stats`
      : `🏆 Competing in the Egyptian Medical Schools Leaderboard on Medicology representing (${facultyName})!\nSolved ${userSolvedQuestions} questions with ${userAccuracy}% accuracy 🔥\nJoin your faculty and compete: https://medicology-eg.vercel.app/stats`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const userName = user?.name
    ? user.name
    : language === 'ar'
    ? 'د. أنت (طالب طب)'
    : 'Dr. You (Medical Student)';

  return (
    <div className="card p-6 md:p-8 mb-8 border border-teal-500/20 shadow-xl bg-gradient-to-b from-white via-slate-50 to-teal-50/20 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 mb-2">
            <Trophy className="w-3.5 h-3.5" />
            {language === 'ar' ? 'التنافس الأكاديمي الوطني 🇪🇬' : 'National Academic Competition 🇪🇬'}
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            {language === 'ar' ? '🏆 لوحة شرف وتنافس كليات الطب المصرية' : '🏆 Egyptian Medical Schools Leaderboard'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {language === 'ar'
              ? 'تنافس حقيقي بين كليات الطب المصرية — رصيدك من الأسئلة المحلولة يُضاف فوراً لرصيد كليتك!'
              : 'Live performance ranking across Egypt’s medical faculties — your solved questions boost your faculty score!'}
          </p>
        </div>

        {/* Faculty Selector Pill */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <School className="w-4 h-4 text-teal-600 dark:text-teal-400 ml-2" />
          <div className="text-xs">
            <span className="text-slate-500 dark:text-slate-400 block text-[11px]">
              {language === 'ar' ? 'كليتك المسجلة:' : 'Your Medical School:'}
            </span>
            <div className="relative inline-block">
              <select
                value={selectedFaculty}
                onChange={(e) => handleSelectFaculty(e.target.value)}
                aria-label={language === 'ar' ? 'اختر كليتك الطبية' : 'Select your medical school'}
                className="bg-transparent font-bold text-slate-900 dark:text-white text-xs pr-5 focus:outline-none cursor-pointer"
              >
                {INITIAL_FACULTIES.map((fac) => (
                  <option key={fac.id} value={fac.id} className="text-slate-900 bg-white dark:bg-slate-900 dark:text-white">
                    {language === 'ar' ? fac.nameAr : fac.nameEn}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6 p-1 bg-slate-100 dark:bg-slate-800/60 rounded-xl w-full sm:w-max">
        <button
          onClick={() => setActiveTab('faculties')}
          className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'faculties'
              ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <span>🏛️</span>
          <span>{language === 'ar' ? 'ترتيب الكليات' : 'Medical Faculties Ranking'}</span>
        </button>
        <button
          onClick={() => setActiveTab('students')}
          className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'students'
              ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <span>🥇</span>
          <span>{language === 'ar' ? 'أوائل الطلاب هذا الأسبوع' : 'Top Students This Week'}</span>
          {rankedStudents.length > 0 && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 font-mono">
              {rankedStudents.length}
            </span>
          )}
        </button>
      </div>

      {/* Content based on Active Tab */}
      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-400">
          <Loader2 className="w-6 h-6 animate-spin text-teal-600" />
          <span className="text-xs font-semibold">
            {language === 'ar' ? 'جاري تحديث لوحة المتصدرين من قاعدة البيانات...' : 'Syncing live leaderboard...'}
          </span>
        </div>
      ) : activeTab === 'faculties' ? (
        <div className="space-y-3">
          {facultiesWithUserBonus.map((faculty, index) => {
            const rank = index + 1;
            const rankBadge =
              rank === 1
                ? '🥇 1st'
                : rank === 2
                ? '🥈 2nd'
                : rank === 3
                ? '🥉 3rd'
                : `#${rank}`;
            const percentage = maxQuestions > 0 && faculty.totalQuestions > 0
              ? Math.round((faculty.totalQuestions / maxQuestions) * 100)
              : 0;

            return (
              <div
                key={faculty.id}
                className={`p-4 rounded-2xl transition-all border ${
                  faculty.isUserFaculty
                    ? 'border-teal-500 bg-teal-50/40 dark:bg-teal-950/30 ring-2 ring-teal-500/20'
                    : 'border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  {/* Left: Rank & Faculty info */}
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-11 h-11 flex items-center justify-center rounded-xl font-black text-sm shrink-0 ${
                        rank === 1 && faculty.totalQuestions > 0
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-300/50'
                          : rank === 2 && faculty.totalQuestions > 0
                          ? 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                          : rank === 3 && faculty.totalQuestions > 0
                          ? 'bg-orange-100 text-orange-800 dark:bg-orange-950/70 dark:text-orange-300'
                          : 'bg-slate-100 dark:bg-slate-800/80 text-slate-500'
                      }`}
                    >
                      {rankBadge}
                    </span>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xl">{faculty.icon}</span>
                        <h3 className="font-extrabold text-sm md:text-base text-slate-900 dark:text-white">
                          {language === 'ar' ? faculty.nameAr : faculty.nameEn}
                        </h3>
                        {faculty.isUserFaculty && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-600 text-white shadow-sm">
                            {language === 'ar' ? 'كليتك 🌟' : 'Your Faculty 🌟'}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          {faculty.activeStudents.toLocaleString()} {language === 'ar' ? 'طالب مسجل' : 'registered students'}
                        </span>
                        {faculty.totalQuestions > 0 && faculty.accuracy > 0 && (
                          <>
                            <span>•</span>
                            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                              {faculty.accuracy}% {language === 'ar' ? 'متوسط الدقة' : 'avg accuracy'}
                            </span>
                          </>
                        )}
                        {faculty.isUserFaculty && userSolvedQuestions > 0 && (
                          <>
                            <span>•</span>
                            <span className="text-teal-700 dark:text-teal-300 font-bold">
                              {language === 'ar'
                                ? `+${userSolvedQuestions} سؤالاً منك`
                                : `+${userSolvedQuestions} from you`}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Solved count & bar */}
                  <div className="sm:text-right shrink-0">
                    <div className="text-base md:text-lg font-black text-slate-900 dark:text-white">
                      {faculty.totalQuestions.toLocaleString()}{' '}
                      <span className="text-xs font-normal text-slate-500">
                        {language === 'ar' ? 'سؤال محلول' : 'questions solved'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      faculty.totalQuestions === 0
                        ? 'bg-transparent'
                        : rank === 1
                        ? 'bg-gradient-to-r from-amber-500 to-teal-500'
                        : rank === 2
                        ? 'bg-gradient-to-r from-cyan-500 to-teal-500'
                        : faculty.isUserFaculty
                        ? 'bg-teal-500'
                        : 'bg-slate-400 dark:bg-slate-600'
                    }`}
                    style={{ width: faculty.totalQuestions > 0 ? `${Math.max(8, percentage)}%` : '0%' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {rankedStudents.length === 0 && (
            <div className="p-3 mb-3 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300 flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-medium">
                <span>💡</span>
                <span>
                  {language === 'ar'
                    ? 'معاينة شرفية لأوائل الطلاب هذا الأسبوع — حل اختبارك الآن لتتصدر الترتيب الحقيقي!'
                    : 'Preview champion student ranks — complete your quiz now to rank officially!'}
                </span>
              </span>
              <Link
                href="/quiz"
                className="font-bold underline text-amber-900 dark:text-amber-200 shrink-0 hover:text-amber-700"
              >
                {language === 'ar' ? 'ابدأ الآن 🚀' : 'Start Now 🚀'}
              </Link>
            </div>
          )}

          {(rankedStudents.length > 0 ? rankedStudents : PREVIEW_STUDENTS).map((student) => {
            const isFirst = student.rank === 1;
            const isSecond = student.rank === 2;
            const isThird = student.rank === 3;

            return (
              <div
                key={student.id || student.rank}
                className={`p-4 rounded-2xl transition-all border flex items-center justify-between gap-3 ${
                  isFirst
                    ? 'border-amber-400/60 bg-amber-50/30 dark:bg-amber-950/20'
                    : 'border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-10 h-10 flex items-center justify-center rounded-xl font-black text-sm shrink-0 ${
                      isFirst
                        ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                        : isSecond
                        ? 'bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-100'
                        : isThird
                        ? 'bg-orange-300 dark:bg-orange-900 text-orange-950 dark:text-orange-200'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {isFirst ? '🥇' : isSecond ? '🥈' : isThird ? '🥉' : `#${student.rank}`}
                  </span>

                  <div>
                    <h3 className="font-extrabold text-sm md:text-base text-slate-900 dark:text-white">
                      {language === 'ar' ? student.nameAr : student.nameEn}
                    </h3>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                      <span className="font-medium text-teal-600 dark:text-teal-400">
                        {language === 'ar' ? student.facultyNameAr : student.facultyNameEn}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5 text-orange-500 font-bold">
                        <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
                        {student.streak} {language === 'ar' ? 'يوم' : 'd streak'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-sm md:text-base font-black text-slate-900 dark:text-white">
                    {student.questionsSolved}{' '}
                    <span className="text-xs font-normal text-slate-500">
                      {language === 'ar' ? 'سؤال' : 'Q'}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {student.accuracy}% {language === 'ar' ? 'دقة' : 'acc'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pinned Current User Standing & Share Card */}
      <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-teal-600 via-teal-700 to-cyan-700 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-xl shrink-0">
            👨‍⚕️
          </div>
          <div>
            <div className="text-xs text-teal-100 font-medium">
              {language === 'ar' ? 'موقعك وإحصائياتك هذا الأسبوع' : 'Your Weekly Standing & Faculty Impact'}
            </div>
            <div className="text-base font-black flex items-center gap-2">
              <span>{userName}</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20">
                {language === 'ar' ? currentFaculty.nameAr : currentFaculty.nameEn}
              </span>
            </div>
            <div className="text-xs text-teal-100/90 flex items-center gap-3 mt-1">
              <span>🎯 {userSolvedQuestions} {language === 'ar' ? 'سؤال محلول' : 'Questions'}</span>
              <span>•</span>
              <span>⭐ {userAccuracy}% {language === 'ar' ? 'الدقة' : 'Accuracy'}</span>
              <span>•</span>
              <span className="flex items-center gap-1 font-bold text-amber-300">
                <Flame className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                {userStreak} {language === 'ar' ? 'أيام متتالية' : 'Days Streak'}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleShare}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white text-teal-800 hover:bg-teal-50 font-extrabold text-xs md:text-sm transition-all shadow flex items-center justify-center gap-2 shrink-0 active:scale-95"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span>{language === 'ar' ? 'تم نسخ التحدي!' : 'Ranking Copied!'}</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4 text-teal-700" />
              <span>{language === 'ar' ? 'شارك ترتيب كليتك 📢' : 'Share Faculty Rank 📢'}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
