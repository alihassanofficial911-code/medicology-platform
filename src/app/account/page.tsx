'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  Smartphone,
  ShieldAlert,
  ShieldCheck,
  LogOut,
  Calendar,
  Building2,
  GraduationCap,
  Sparkles,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { DeviceSession } from '@/lib/types';

export default function AccountPage() {
  const router = useRouter();
  const { user, isLoggedIn, logout, currentDeviceId } = useAuth();
  const { language } = useLanguage();

  const [devices, setDevices] = useState<DeviceSession[]>([]);
  const [loadingDevices, setLoadingDevices] = useState(true);
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login?redirect=/account');
      return;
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
  }, [isLoggedIn, router]);

  const handleRevokeAll = async () => {
    try {
      const res = await fetch('/api/auth/revoke-all-devices', { method: 'POST' });
      if (res.ok) {
        setActionMessage(
          language === 'ar'
            ? 'تم تسجيل الخروج من جميع الأجهزة بنجاح.'
            : 'Signed out from all devices successfully.'
        );
        logout();
        router.push('/login');
      }
    } catch {
      setActionMessage(language === 'ar' ? 'فشل تنفيذ الطلب' : 'Failed to execute request');
    }
  };

  if (!isLoggedIn || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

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
                  {language === 'ar' ? 'مدير المنصة' : 'Administrator'}
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold border border-teal-500/30">
                  {language === 'ar' ? 'طالب معتمد' : 'Verified Student'}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-300 font-mono mb-4">{user.email}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary-400" />
                <span>{user.university || 'كلية الطب البشري'}</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-primary-400" />
                <span>
                  {language === 'ar' ? `الفرقة الدراسية: ${user.yearLevel || 1}` : `Year Level: ${user.yearLevel || 1}`}
                </span>
              </div>
            </div>
          </div>

          <div className="flex sm:flex-col gap-2">
            <button
              onClick={() => logout()}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-2 transition-all border border-white/10"
            >
              <LogOut className="w-4 h-4 text-red-400" />
              <span>{language === 'ar' ? 'تسجيل الخروج' : 'Log Out'}</span>
            </button>
            {user.role === 'admin' && (
              <Link
                href="/admin"
                className="px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-500 text-xs font-semibold flex items-center gap-2 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>{language === 'ar' ? 'لوحة الإدارة' : 'Admin'}</span>
              </Link>
            )}
          </div>
        </div>

        {/* Action Message Alert */}
        {actionMessage && (
          <div className="p-4 rounded-2xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 text-sm text-center">
            {actionMessage}
          </div>
        )}

        {/* Single Device Policy Notice (Phase C4) */}
        <div className="card p-6 rounded-3xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800/50 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="flex-1 text-center sm:text-start">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {language === 'ar' ? 'سياسة حماية الحساب والجهاز الواحد' : 'Single Active Device Policy'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              {language === 'ar'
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
                {language === 'ar' ? 'الجهاز النشط حالياً' : 'Current Active Device'}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'ar'
                  ? 'يمكنك مراجعة جلسة جهازك الحالية أو تسجيل الخروج من كافة الأجهزة'
                  : 'Manage your active session or log out from all devices'}
              </p>
            </div>

            <button
              onClick={handleRevokeAll}
              className="btn-secondary px-4 py-2.5 text-xs font-semibold text-red-600 dark:text-red-400 border-red-200 dark:border-red-900/40 hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              {language === 'ar' ? 'تسجيل الخروج من جميع الأجهزة' : 'Sign Out All Devices'}
            </button>
          </div>

          {loadingDevices ? (
            <div className="py-8 text-center text-xs text-slate-400">
              {language === 'ar' ? 'جاري تحميل الأجهزة...' : 'Loading devices...'}
            </div>
          ) : devices.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500">
              {language === 'ar'
                ? 'الجهاز الحالي مسجل ويعمل بنجاح.'
                : 'Current device session is active.'}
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
                          {language === 'ar' ? 'نشط الآن' : 'Active'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>
                          {language === 'ar' ? 'آخر نشاط:' : 'Last active:'}{' '}
                          {dev.lastActive
                            ? new Date(dev.lastActive).toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US')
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
