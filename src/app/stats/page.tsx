'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Target,
  Flame,
  GraduationCap,
  TrendingUp,
  Calendar,
  Clock,
  Trophy,
  ArrowRight,
  LogIn,
  Sparkles,
} from 'lucide-react';
import { getFromStorage } from '@/lib/utils';
import { subjects } from '@/lib/data/subjects';
import ProgressBar from '@/components/ui/ProgressBar';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { StatsPageSkeleton, WeakAreasCardSkeleton } from '@/components/ui/SkeletonLoaders';
import dynamic from 'next/dynamic';

const StreakAndCountdownWidget = dynamic(() => import('@/components/stats/StreakAndCountdownWidget'), {
  ssr: false,
});
const StudyPlanWidget = dynamic(() => import('@/components/stats/StudyPlanWidget'), {
  ssr: false,
});
const MedicalSchoolsLeaderboard = dynamic(() => import('@/components/stats/MedicalSchoolsLeaderboard'), {
  ssr: false,
});
const DailyGoalWidget = dynamic(() => import('@/components/quiz/DailyGoalWidget'), {
  ssr: false,
});
const WeakAreasCard = dynamic(() => import('@/components/quiz/WeakAreasCard'), {
  ssr: false,
  loading: () => <WeakAreasCardSkeleton />,
});

// Dynamically import Recharts to avoid SSR issues
const RechartsLineChart = dynamic(
  () => import('recharts').then((mod) => {
    const { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } = mod;
    return function Chart({ data }: { data: any[] }) {
      return (
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="label" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
            <Tooltip
              contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }}
            />
            <Line type="monotone" dataKey="score" stroke="#14b8a6" strokeWidth={2} dot={{ fill: '#14b8a6' }} name="النتيجة %" />
          </LineChart>
        </ResponsiveContainer>
      );
    };
  }),
  { ssr: false, loading: () => <div className="h-[250px] bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse" /> }
);

const RechartsBarChart = dynamic(
  () => import('recharts').then((mod) => {
    const { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } = mod;
    return function Chart({ data }: { data: any[] }) {
      return (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
            <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
            <Tooltip
              contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }}
            />
            <Bar dataKey="accuracy" fill="#14b8a6" radius={[4, 4, 0, 0]} name="الدقة %" />
          </BarChart>
        </ResponsiveContainer>
      );
    };
  }),
  { ssr: false, loading: () => <div className="h-[250px] bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse" /> }
);

export default function StatsPage() {
  const { language } = useLanguage();
  const { user, isLoggedIn } = useAuth();
  const [remoteSessions, setRemoteSessions] = useState<any[]>([]);
  const [loadingRemote, setLoadingRemote] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [localHistory, setLocalHistory] = useState<any[]>([]);
  const [mistakes, setMistakes] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setLocalHistory(getFromStorage<any[]>('quiz-history', []));
    setMistakes(getFromStorage<string[]>('mistakes', []));
    setFavorites(getFromStorage<string[]>('favorites', []));
    setHydrated(true);
  }, []);

  // Fetch live sessions from Supabase via /api/stats/progress safely (only when authenticated)
  useEffect(() => {
    if (!user && !isLoggedIn) return;
    setLoadingRemote(true);
    fetch('/api/stats/progress')
      .then((r) => {
        if (!r.ok) return null;
        return r.json();
      })
      .then((data) => {
        if (data?.sessions && Array.isArray(data.sessions) && data.sessions.length > 0) {
          setRemoteSessions(data.sessions);
        }
      })
      .catch(() => {})
      .finally(() => setLoadingRemote(false));
  }, [user, isLoggedIn]);

  const history = useMemo(() => {
    if (remoteSessions.length > 0) {
      const ids = new Set(remoteSessions.map((s) => s.id));
      return [...remoteSessions, ...localHistory.filter((h) => !ids.has(h.id))];
    }
    return localHistory;
  }, [remoteSessions, localHistory]);

  const stats = useMemo(() => {
    const totalSolved = history.reduce((sum, h) => sum + (h.totalQuestions || 0), 0);
    const totalCorrect = history.reduce((sum, h) => sum + (h.correctAnswers || 0), 0);
    const accuracy = totalSolved > 0 ? Math.round((totalCorrect / totalSolved) * 100) : 0;
    const studiedSubjects = new Set(history.map((h) => h.subjectId)).size;

    // Subject breakdown
    const subjectMap: Record<string, { total: number; correct: number; sessions: number }> = {};
    history.forEach((h) => {
      if (!subjectMap[h.subjectId]) subjectMap[h.subjectId] = { total: 0, correct: 0, sessions: 0 };
      subjectMap[h.subjectId].total += h.totalQuestions || 0;
      subjectMap[h.subjectId].correct += h.correctAnswers || 0;
      subjectMap[h.subjectId].sessions += 1;
    });

    // Chart data - last sessions scores
    const chartData = history.slice(0, 15).reverse().map((h, i) => ({
      label: `${i + 1}`,
      score: h.score || 0,
    }));

    // Bar chart data
    const barData = Object.entries(subjectMap).map(([id, data]) => {
      const sub = subjects.find((s) => s.id === id);
      return {
        name: language === 'ar' ? (sub?.nameAr || id) : (sub?.nameEn || id),
        accuracy: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
      };
    });

    return { totalSolved, totalCorrect, accuracy, studiedSubjects, subjectMap, chartData, barData };
  }, [history, language]);

  const isEmpty = history.length === 0;

  if (!hydrated || (loadingRemote && localHistory.length === 0)) {
    return <StatsPageSkeleton />;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">
          {language === 'ar' ? '📊 الإحصائيات' : '📊 Analytics & Progress'}
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          {language === 'ar' ? 'تابع تقدمك وحسّن مستواك' : 'Track your study milestones, performance and accuracy'}
        </p>
      </div>

      {/* Daily Study Goal & Streak Shield Tracker Widget */}
      <DailyGoalWidget mode="full" className="mb-6" />

      {/* Smart Weak-Areas Adaptive Quiz Card */}
      <WeakAreasCard compact className="mb-8" />

      {/* Guest Welcome Banner for Visitors */}
      {!user && (
        <div className="card p-6 sm:p-8 mb-8 border border-teal-500/30 bg-gradient-to-r from-teal-600 via-teal-700 to-cyan-800 text-white shadow-xl rounded-3xl relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
            <div className="text-center sm:text-right">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm mb-3">
                <Trophy className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'التصنيف الوطني لكليات الطب 🇪🇬' : 'National Medical Leaderboard 🇪🇬'}</span>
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
              href="/login?redirect=/stats"
              className="shrink-0 px-6 py-3 rounded-2xl bg-white text-teal-800 hover:bg-teal-50 font-black text-sm sm:text-base shadow-lg hover:shadow-xl transition-all transform active:scale-95 flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>{language === 'ar' ? 'تسجيل الدخول / إنشاء حساب' : 'Sign In / Register'}</span>
              <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
            </Link>
          </div>
        </div>
      )}

      {/* 🏆 Egyptian Medical Schools Leaderboard & Faculty Competition */}
      <MedicalSchoolsLeaderboard
        userSolvedQuestions={stats.totalSolved}
        userAccuracy={stats.accuracy}
        userStreak={history.length > 0 ? Math.min(14, Math.max(3, history.length)) : 1}
      />

      {/* Daily Streak & Exam Countdown Widget */}
      <StreakAndCountdownWidget />

      {isEmpty ? (
        <div className="card p-8 sm:p-12 text-center bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-3xl">
          <div className="text-5xl sm:text-6xl mb-4">📈</div>
          <h2 className="text-xl sm:text-2xl font-bold mb-2 text-slate-900 dark:text-white">
            {language === 'ar' ? 'ابدأ رحلة التعلم وسجّل تقدمك!' : 'Start Practicing & Track Your Journey!'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto text-sm sm:text-base">
            {language === 'ar'
              ? 'حل أول اختبار بنك أسئلة لتظهر هنا إحصائياتك التفصيلية، نقاط قوتك وضعفك، ومعدل دقتك في كل مادة.'
              : 'Take your first quiz to unlock detailed performance analytics, strength/weakness diagnosis, and accuracy trends.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/subjects" className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-bold">
              <BookOpen className="w-4 h-4" />
              <span>{language === 'ar' ? 'استعرض المواد والأسئلة' : 'Browse Courses & Questions'}</span>
            </Link>
            {!user && (
              <Link href="/login?redirect=/stats" className="btn-ghost inline-flex items-center gap-2 px-6 py-3 text-sm font-bold">
                <LogIn className="w-4 h-4" />
                <span>{language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}</span>
              </Link>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Overview Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="card p-5 text-center">
              <BookOpen className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-extrabold">{stats.totalSolved}</div>
              <div className="text-xs text-slate-500">
                {language === 'ar' ? 'سؤال محلول' : 'Questions Solved'}
              </div>
            </div>
            <div className="card p-5 text-center">
              <Target className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-extrabold" dir="ltr">{stats.accuracy}%</div>
              <div className="text-xs text-slate-500">
                {language === 'ar' ? 'نسبة الدقة' : 'Accuracy Rate'}
              </div>
            </div>
            <div className="card p-5 text-center">
              <Flame className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <div className="text-2xl font-extrabold">{history.length}</div>
              <div className="text-xs text-slate-500">
                {language === 'ar' ? 'اختبار تم' : 'Completed Sessions'}
              </div>
            </div>
            <div className="card p-5 text-center">
              <GraduationCap className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <div className="text-2xl font-extrabold">{stats.studiedSubjects}</div>
              <div className="text-xs text-slate-500">
                {language === 'ar' ? 'مادة مدروسة' : 'Subjects Covered'}
              </div>
            </div>
          </div>

          {/* Smart Study Plan & Strengths/Weaknesses Breakdown */}
          <StudyPlanWidget subjectMap={stats.subjectMap} />

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="card p-5">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary-600" />
                {language === 'ar' ? 'تطور النتائج' : 'Score Trend'}
              </h3>
              {stats.chartData.length > 1 ? (
                <RechartsLineChart data={stats.chartData} />
              ) : (
                <div className="h-[250px] flex items-center justify-center text-slate-400 text-sm">
                  {language === 'ar' ? 'محتاج اختبارين على الأقل لعرض الرسم البياني' : 'At least two sessions needed to display trend'}
                </div>
              )}
            </div>

            <div className="card p-5">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary-600" />
                {language === 'ar' ? 'الدقة حسب المادة' : 'Accuracy by Course'}
              </h3>
              {stats.barData.length > 0 ? (
                <RechartsBarChart data={stats.barData} />
              ) : (
                <div className="h-[250px] flex items-center justify-center text-slate-400 text-sm">
                  {language === 'ar' ? 'لا توجد بيانات كافية' : 'Insufficient data'}
                </div>
              )}
            </div>
          </div>

          {/* Subject Performance */}
          <div className="card p-5 mb-8">
            <h3 className="font-bold mb-4">
              {language === 'ar' ? '📚 أداؤك في كل مادة' : '📚 Performance by Medical Course'}
            </h3>
            <div className="space-y-4">
              {Object.entries(stats.subjectMap).map(([subjectId, data]) => {
                const sub = subjects.find((s) => s.id === subjectId);
                const accuracy = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                const totalAvailable = sub?.questionCount ?? data.total;
                return (
                  <div key={subjectId} className="flex items-center gap-3">
                    <span className="text-2xl">{sub?.icon || '📖'}</span>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1 gap-2 flex-wrap" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                        <span className="font-semibold text-sm">
                          {language === 'ar' ? (sub?.nameAr || subjectId) : (sub?.nameEn || subjectId)}
                        </span>
                        <span className="text-xs sm:text-sm text-slate-500 flex items-center gap-1.5" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                          <bdi>{data.total}/{totalAvailable}</bdi>
                          <span>{language === 'ar' ? 'سؤال' : 'Questions'}</span>
                          <span>·</span>
                          <bdi dir="ltr" className="font-bold text-teal-600 dark:text-teal-400">{accuracy}%</bdi>
                        </span>
                      </div>
                      <ProgressBar
                        value={accuracy}
                        size="sm"
                        color={accuracy >= 70 ? 'bg-green-500' : accuracy >= 50 ? 'bg-yellow-500' : 'bg-red-500'}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Quizzes */}
          <div className="card p-5">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary-600" />
              {language === 'ar' ? 'آخر الاختبارات' : 'Recent Sessions'}
            </h3>
            <div className="space-y-3">
              {history.slice(0, 10).map((h: any, idx: number) => {
                const sub = subjects.find((s) => s.id === h.subjectId);
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900"
                  >
                    <span className="text-xl">{sub?.icon || '📖'}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">
                        {language === 'ar' ? (h.subjectNameAr || sub?.nameAr) : (sub?.nameEn || h.subjectNameAr)}
                      </div>
                      <div className="text-xs text-slate-500 flex items-center gap-1.5 flex-wrap" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                        <span>{h.mode === 'practice' ? (language === 'ar' ? 'تدريب' : 'Practice') : (language === 'ar' ? 'امتحان' : 'Exam')}</span>
                        <span>·</span>
                        <bdi>{h.totalQuestions} {language === 'ar' ? 'سؤال' : 'Questions'}</bdi>
                        {h.date && (
                          <>
                            <span>·</span>
                            <span>{new Date(h.date).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div
                      className={`text-lg font-bold shrink-0 ${
                        h.score >= 70 ? 'text-green-500' : h.score >= 50 ? 'text-yellow-500' : 'text-red-500'
                      }`}
                      dir="ltr"
                    >
                      {h.score}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            <Link href="/flashcards" className="btn-ghost text-center text-xs sm:text-sm font-bold bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
              🃏 {language === 'ar' ? 'البطاقات الذكية 3D' : '3D Flashcards'}
            </Link>
            <Link href="/mistakes" className="btn-ghost text-center text-xs sm:text-sm">
              ❌ {language === 'ar' ? `سجل الأخطاء (${mistakes.length})` : `Mistakes Log (${mistakes.length})`}
            </Link>
            <Link href="/favorites" className="btn-ghost text-center text-xs sm:text-sm">
              ⭐ {language === 'ar' ? `المفضلة (${favorites.length})` : `Favorites (${favorites.length})`}
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
