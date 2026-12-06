'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Smartphone,
  ShieldCheck,
  LogOut,
  Calendar,
  Building2,
  GraduationCap,
  ExternalLink,
  CheckCircle2,
  Edit3,
  Save,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { DeviceSession, YearLevel } from '@/lib/types';
import {
  subjects,
  UNIVERSITY_CURRICULA,
  resolveUniversityCurriculum,
  formatYearLevelLabel,
} from '@/lib/sample-data';

export default function AccountPage() {
  const router = useRouter();
  const { user, isLoggedIn, logout, updateProfile } = useAuth();
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [devices, setDevices] = useState<DeviceSession[]>([]);
  const [loadingDevices, setLoadingDevices] = useState(true);
  const [actionMessage, setActionMessage] = useState('');

  // Editable Academic Profile (University + 5+2 Year Level)
  const [isEditingAcademic, setIsEditingAcademic] = useState(false);
  const [editUniversity, setEditUniversity] = useState('');
  const [editYearLevel, setEditYearLevel] = useState<YearLevel>(1);
  const [savingAcademic, setSavingAcademic] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login?redirect=/account');
      return;
    }

    if (user) {
      const matched = resolveUniversityCurriculum(user.university);
      setEditUniversity(matched.id === 'other' && user.university ? user.university : matched.nameAr);
      setEditYearLevel((user.yearLevel as YearLevel) || 1);
    }

    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.user?.activeDevices) {
          setDevices(data.user.activeDevices);
        }
      })
      .catch(() => {})
      .finally(() => setLoadingDevices(false));
  }, [isLoggedIn, router, user]);

  const activeCurriculum = useMemo(
    () => resolveUniversityCurriculum(isEditingAcademic ? editUniversity : user?.university),
    [isEditingAcademic, editUniversity, user?.university]
  );

  const handleSaveAcademicProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAcademic(true);
    try {
      const res = await fetch('/api/auth/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          university: editUniversity,
          yearLevel: editYearLevel,
          phone: user?.phone || '',
          studyGoal: user?.studyGoal || 'college_exams',
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        updateProfile({
          university: editUniversity,
          yearLevel: editYearLevel,
          onboardingCompleted: true,
        });
        setIsEditingAcademic(false);
        setActionMessage(
          isAr
            ? `تم تحديث ملفك الأكاديمي إلى (${activeCurriculum.badgeAr} — ${formatYearLevelLabel(editYearLevel, 'ar')}) بنجاح!`
            : `Updated academic profile to (${activeCurriculum.badgeEn} — ${formatYearLevelLabel(editYearLevel, 'en')})!`
        );
      }
    } catch {
      setActionMessage(isAr ? 'تعذر حفظ التعديلات حالياً' : 'Failed to save changes');
    } finally {
      setSavingAcademic(false);
    }
  };

  const handleRevokeAll = async () => {
    try {
      const res = await fetch('/api/auth/revoke-all-devices', { method: 'POST' });
      if (res.ok) {
        setActionMessage(
          isAr
            ? 'تم تسجيل الخروج من جميع الأجهزة بنجاح.'
            : 'Signed out from all devices successfully.'
        );
        logout();
        router.push('/login');
      }
    } catch {
      setActionMessage(isAr ? 'فشل تنفيذ الطلب' : 'Failed to execute request');
    }
  };

  if (!isLoggedIn || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const currentYearCurriculum = activeCurriculum.years[(isEditingAcademic ? editYearLevel : (user.yearLevel as YearLevel)) || 1];

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="space-y-6">
        {/* Header Profile Card */}
        <div className="card p-6 sm:p-8 bg-gradient-to-r from-primary-900 to-slate-900 text-white rounded-3xl shadow-xl flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-3xl flex-shrink-0 shadow-inner">
            👨‍⚕️
          </div>
          <div className="flex-1 text-center sm:text-start">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
              <h1 className="text-2xl font-bold">{user.name}</h1>
              {user.role === 'admin' ? (
                <span className="px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-300 text-xs font-bold border border-red-500/30">
                  {isAr ? 'مدير المنصة' : 'Administrator'}
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold border border-teal-500/30">
                  {isAr ? activeCurriculum.badgeAr : activeCurriculum.badgeEn}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-300 font-mono mb-4">{user.email}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <Building2 className="w-4 h-4 text-primary-400 shrink-0" />
                <span>{user.university || activeCurriculum.nameAr}</span>
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <GraduationCap className="w-4 h-4 text-primary-400 shrink-0" />
                <span>
                  {isAr
                    ? `السنة / المسار: ${formatYearLevelLabel(user.yearLevel || 1, 'ar')}`
                    : `Track: ${formatYearLevelLabel(user.yearLevel || 1, 'en')}`}
                </span>
              </div>
            </div>
          </div>

          <div className="flex sm:flex-col gap-2">
            <button
              onClick={() => setIsEditingAcademic((v) => !v)}
              className="px-4 py-2 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 text-teal-200 text-xs font-bold flex items-center gap-2 transition-all border border-teal-400/30 cursor-pointer"
            >
              <Edit3 className="w-4 h-4" />
              <span>{isAr ? 'تعديل الكلية / الفرقة' : 'Edit Faculty / Year'}</span>
            </button>
            <button
              onClick={() => logout()}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-2 transition-all border border-white/10 cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-red-400" />
              <span>{isAr ? 'تسجيل الخروج' : 'Log Out'}</span>
            </button>
            {user.role === 'admin' && (
              <Link
                href="/admin"
                className="px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-xs font-semibold flex items-center gap-2 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>{isAr ? 'لوحة الإدارة' : 'Admin'}</span>
              </Link>
            )}
          </div>
        </div>

        {/* Action Message Alert */}
        {actionMessage && (
          <div className="p-4 rounded-2xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 text-sm text-center font-semibold">
            {actionMessage}
          </div>
        )}

        {/* Academic Curriculum & University Settings Card (5+2 System) */}
        <div className="card p-6 rounded-3xl border border-teal-200 dark:border-teal-800/60 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-teal-600" />
                <span>
                  {isAr ? 'منهج جامعتك المخصص (نظام 5+2)' : 'Your Personalized 5+2 University Curriculum'}
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isAr ? activeCurriculum.bylawNameAr : activeCurriculum.bylawNameEn}
              </p>
            </div>
            {!isEditingAcademic && (
              <Link
                href={`/subjects?year=${user.yearLevel || 1}`}
                className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline"
              >
                {isAr ? 'استعراض مواد فرقتي ←' : 'Browse My Courses →'}
              </Link>
            )}
          </div>

          {isEditingAcademic ? (
            <form onSubmit={handleSaveAcademicProfile} className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isAr ? '1. اختر الجامعة / كلية الطب:' : '1. Select University / Medical Faculty:'}
                </label>
                <select
                  value={editUniversity}
                  onChange={(e) => setEditUniversity(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-bold"
                >
                  {UNIVERSITY_CURRICULA.map((u) => (
                    <option key={u.id} value={u.nameAr}>
                      {isAr ? u.nameAr : u.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isAr ? '2. اختر الفرقة الدراسية أو الامتياز (5+2):' : '2. Select Academic Year or Internship (5+2):'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {([1, 2, 3, 4, 5, 6] as YearLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setEditYearLevel(lvl)}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-between cursor-pointer transition-all ${
                        editYearLevel === lvl
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-200 ring-1 ring-teal-500'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{formatYearLevelLabel(lvl, language)}</span>
                      {editYearLevel === lvl && <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs">
                <div className="font-bold text-slate-800 dark:text-slate-200 mb-1">
                  {isAr
                    ? `المقررات المعتمدة لهذه السنة في ${activeCurriculum.shortNameAr}:`
                    : `Courses for this year at ${activeCurriculum.shortNameEn}:`}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-2">
                  {isAr ? currentYearCurriculum.modulesSummaryAr : currentYearCurriculum.modulesSummaryEn}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {currentYearCurriculum.subjects.map((subId) => {
                    const s = subjects.find((item) => item.id === subId);
                    if (!s) return null;
                    return (
                      <span
                        key={s.id}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold"
                      >
                        <span>{s.icon}</span>
                        <span>{isAr ? s.nameAr : s.nameEn}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={savingAcademic}
                  className="btn-primary py-2.5 px-5 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingAcademic ? (isAr ? 'جاري الحفظ...' : 'Saving...') : (isAr ? 'حفظ التعديلات' : 'Save Changes')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingAcademic(false)}
                  className="btn-ghost py-2.5 px-4 text-xs font-semibold cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          ) : (
            <div className="p-4 rounded-2xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-100 dark:border-teal-900/50 space-y-2.5">
              <div className="text-xs font-bold text-teal-900 dark:text-teal-200">
                {isAr ? currentYearCurriculum.modulesSummaryAr : currentYearCurriculum.modulesSummaryEn}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {currentYearCurriculum.subjects.map((subId) => {
                  const s = subjects.find((item) => item.id === subId);
                  if (!s) return null;
                  return (
                    <Link
                      key={s.id}
                      href={`/subjects/${s.id}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-teal-500 transition-colors"
                    >
                      <span>{s.icon}</span>
                      <span>{isAr ? s.nameAr : s.nameEn}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Single Device Policy Notice */}
        <div className="card p-6 rounded-3xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800/50 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="flex-1 text-center sm:text-start">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {isAr ? 'سياسة حماية الحساب والجهاز الواحد' : 'Single Active Device Policy'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              {isAr
                ? 'الاشتراك مخصص للاستخدام الشخصي ويعمل على جهاز واحد فقط في نفس الوقت. عند تسجيل الدخول من جهاز آخر، يُطلب منك تأكيد استبدال الجهاز السابق لمنع مشاركة الحساب.'
                : 'Your pass is strictly for personal use and works on one device at a time. Signing in from another device prompts replacement of the active session.'}
            </p>
          </div>
        </div>

        {/* Devices Section */}
        <div className="card p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-primary-600" />
                {isAr ? 'الجهاز النشط حالياً' : 'Current Active Device'}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {isAr
                  ? 'يمكنك مراجعة جلسة جهازك الحالية أو تسجيل الخروج من كافة الأجهزة'
                  : 'Manage your active session or log out from all devices'}
              </p>
            </div>

            <button
              onClick={handleRevokeAll}
              className="btn-secondary px-4 py-2.5 text-xs font-semibold text-red-600 dark:text-red-400 border-red-200 dark:border-red-900/40 hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              {isAr ? 'تسجيل الخروج من جميع الأجهزة' : 'Sign Out All Devices'}
            </button>
          </div>

          {loadingDevices ? (
            <div className="py-8 text-center text-xs text-slate-400">
              {isAr ? 'جاري تحميل الأجهزة...' : 'Loading devices...'}
            </div>
          ) : devices.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500">
              {isAr ? 'الجهاز الحالي مسجل ويعمل بنجاح.' : 'Current device session is active.'}
            </div>
          ) : (
            <div className="space-y-3">
              {devices.map((dev, idx) => (
                <div
                  key={dev.deviceId || idx}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-950 text-primary-600 flex items-center justify-center">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          {dev.deviceName || 'جهاز المتصفح الحالي'}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 text-[10px] font-bold">
                          {isAr ? 'نشط الآن' : 'Active'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>
                          {isAr ? 'آخر نشاط:' : 'Last active:'}{' '}
                          {dev.lastActive
                            ? new Date(dev.lastActive).toLocaleString(isAr ? 'ar-EG' : 'en-US')
                            : 'الآن'}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
