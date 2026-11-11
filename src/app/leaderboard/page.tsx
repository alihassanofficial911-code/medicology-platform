'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Trophy,
  Flame,
  School,
  Award,
  Users,
  ArrowRight,
  LogIn,
  Sparkles,
  BookOpen,
  Target,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import MedicalSchoolsLeaderboard, {
  INITIAL_FACULTIES,
  TopStudent,
} from '@/components/stats/MedicalSchoolsLeaderboard';

const PREVIEW_TOP_STUDENTS: TopStudent[] = [
  {
    rank: 1,
    id: 'champ-1',
    nameAr: 'د. عمر الشناوي',
    nameEn: 'Dr. Omar El-Shennawy',
    facultyId: 'cairo',
    facultyNameAr: 'طب قصر العيني — جامعة القاهرة',
    facultyNameEn: 'Kasr Al-Ainy — Cairo University',
    questionsSolved: 342,
    accuracy: 94,
    streak: 12,
  },
  {
    rank: 2,
    id: 'champ-2',
    nameAr: 'د. سارة محمود',
    nameEn: 'Dr. Sarah Mahmoud',
    facultyId: 'ain-shams',
    facultyNameAr: 'كلية الطب — جامعة عين شمس',
    facultyNameEn: 'Ain Shams University',
    questionsSolved: 285,
    accuracy: 91,
    streak: 9,
  },
  {
    rank: 3,
    id: 'champ-3',
    nameAr: 'د. يوسف النجار',
    nameEn: 'Dr. Youssef El-Naggar',
    facultyId: 'mansoura',
    facultyNameAr: 'كلية الطب — جامعة المنصورة',
    facultyNameEn: 'Mansoura University',
    questionsSolved: 240,
    accuracy: 89,
    streak: 8,
  },
  {
    rank: 4,
    id: 'champ-4',
    nameAr: 'د. مريم البدري',
    nameEn: 'Dr. Mariam El-Badry',
    facultyId: 'alexandria',
    facultyNameAr: 'كلية الطب — جامعة الإسكندرية',
    facultyNameEn: 'Alexandria University',
    questionsSolved: 198,
    accuracy: 88,
    streak: 6,
  },
  {
    rank: 5,
    id: 'champ-5',
    nameAr: 'د. أحمد رضوان',
    nameEn: 'Dr. Ahmed Radwan',
    facultyId: 'azhar',
    facultyNameAr: 'كلية الطب — جامعة الأزهر',
    facultyNameEn: 'Al-Azhar University',
    questionsSolved: 175,
    accuracy: 86,
    streak: 5,
  },
];

export default function LeaderboardPage() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [liveStudents, setLiveStudents] = useState<TopStudent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetch('/api/leaderboard', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isMounted && data?.success && Array.isArray(data.students)) {
          setLiveStudents(data.students);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const topChampions = liveStudents.length > 0 ? liveStudents.slice(0, 5) : PREVIEW_TOP_STUDENTS;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Page Title */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 mb-3">
          <Trophy className="w-4 h-4 text-amber-500" />
          <span>{language === 'ar' ? 'التنافس الأكاديمي الوطني 🇪🇬' : 'National Medical Competition 🇪🇬'}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
          {language === 'ar' ? '🏆 لوحة شرف وتصنيف المتصدرين' : '🏆 Medical Students Leaderboard'}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
          {language === 'ar'
            ? 'تصنيف كليات الطب المصرية وترتيب أوائل الطلاب حسب عدد الأسئلة المحلولة ومعدل الدقة'
            : 'Performance ranking across Egyptian medical faculties and top student champions'}
        </p>
      </div>

      {/* Guest Welcome Banner */}
      {!user && (
        <div className="card p-6 sm:p-8 mb-8 border border-teal-500/30 bg-gradient-to-r from-teal-600 via-teal-700 to-cyan-800 text-white shadow-xl rounded-3xl relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
            <div className="text-center sm:text-right">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm mb-3">
                <Trophy className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'انضم إلى التحدي' : 'Join the Competition'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mb-2 tracking-tight">
                {language === 'ar' ? 'لوحة شرف وتصنيف المتصدرين 🏆' : 'Medical Students Leaderboard 🏆'}
              </h2>
              <p className="text-sm sm:text-base text-teal-100 max-w-xl leading-relaxed">
                {language === 'ar'
                  ? 'سجّل دخولك الآن لمعرفة ترتيبك بين زملائك، ومتابعة إحصائياتك وسلسلة أيام مذاكرتك'
                  : 'Sign in now to see your ranking among peers, track your stats, and monitor your study streak!'}
              </p>
            </div>
            <Link
              href="/login?redirect=/leaderboard"
              className="shrink-0 px-6 py-3 rounded-2xl bg-white text-teal-800 hover:bg-teal-50 font-black text-sm sm:text-base shadow-lg hover:shadow-xl transition-all transform active:scale-95 flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>{language === 'ar' ? 'تسجيل الدخول / إنشاء حساب' : 'Sign In / Register'}</span>
              <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
            </Link>
          </div>
        </div>
      )}

      {/* Top 5 Student Champions Spotlight */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <span>{language === 'ar' ? '🥇 أوائل الطلبة والمتصدرين (Top 5 Champions)' : '🥇 Top 5 Student Champions'}</span>
          </h2>
          {liveStudents.length === 0 && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              {language === 'ar' ? 'نموذج المتصدرين الأسبوعي' : 'Weekly Spotlight'}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {topChampions.map((student, idx) => {
            const isFirst = student.rank === 1;
            const isSecond = student.rank === 2;
            const isThird = student.rank === 3;
            const rankBadge = isFirst ? '🥇 1st' : isSecond ? '🥈 2nd' : isThird ? '🥉 3rd' : `#${student.rank}`;

            return (
              <div
                key={student.id || idx}
                className={`p-4 rounded-2xl border transition-all ${
                  isFirst
                    ? 'border-amber-400/80 bg-gradient-to-br from-amber-500/10 via-amber-50/50 to-white dark:from-amber-950/30 dark:via-slate-900 dark:to-slate-900 shadow-md ring-1 ring-amber-400/30'
                    : isSecond
                    ? 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs'
                    : isThird
                    ? 'border-orange-300 dark:border-orange-900/60 bg-white dark:bg-slate-900 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs shrink-0 ${
                        isFirst
                          ? 'bg-amber-500 text-white shadow-md shadow-amber-500/30'
                          : isSecond
                          ? 'bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-100'
                          : isThird
                          ? 'bg-orange-300 dark:bg-orange-900 text-orange-950 dark:text-orange-200'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {rankBadge}
                    </span>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {language === 'ar' ? student.nameAr : student.nameEn}
                      </h3>
                      <div className="text-[11px] text-teal-600 dark:text-teal-400 font-medium truncate max-w-[180px]">
                        {language === 'ar' ? student.facultyNameAr : student.facultyNameEn}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {student.questionsSolved} <span className="font-normal text-[11px] text-slate-500">{language === 'ar' ? 'سؤال' : 'Q'}</span>
                  </span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {student.accuracy}% {language === 'ar' ? 'دقة' : 'acc'}
                  </span>
                  <span className="flex items-center gap-1 font-bold text-orange-500">
                    <Flame className="w-3.5 h-3.5 fill-orange-500" />
                    <span>{student.streak}d</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Medical Schools & Students Leaderboard */}
      <MedicalSchoolsLeaderboard />

      {/* Bottom CTA Card */}
      <div className="card p-6 sm:p-8 mt-8 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl border border-slate-800 text-center flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-right">
          <h3 className="text-xl font-black mb-1.5 flex items-center justify-center sm:justify-start gap-2">
            <span>🚀</span>
            <span>{language === 'ar' ? 'جاهز لرفع اسم كليتك وتصدر الترتيب؟' : 'Ready to Boost Your Faculty Rank?'}</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg">
            {language === 'ar'
              ? 'كل سؤال تجيب عليه بشكل صحيح يُضاف تلقائياً لرصيدك ولرصيد كليتك في التنافس الأكاديمي!'
              : 'Every correct question you solve is instantly added to your personal standing and your faculty total!'}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/quiz"
            className="btn-primary px-6 py-3 text-sm font-black shadow-lg shadow-teal-500/20 active:scale-95"
          >
            {language === 'ar' ? 'ابدأ اختباراً الآن ⚡' : 'Start a Quiz Now ⚡'}
          </Link>
          <Link
            href="/stats"
            className="btn-ghost px-5 py-3 text-xs sm:text-sm font-bold border border-slate-700 hover:bg-slate-800 text-white"
          >
            {language === 'ar' ? 'إحصائياتي' : 'My Stats'}
          </Link>
        </div>
      </div>
    </div>
  );
}
