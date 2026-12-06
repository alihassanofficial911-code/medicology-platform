'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Clock,
  ShieldAlert,
  Upload,
  CheckCircle2,
  RefreshCw,
  CreditCard,
  Image as ImageIcon,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { getLotusDepartmentById, LOTUS_UNIVERSITY_NAME_AR } from '@/lib/data/lotusAppliedHealth';

interface LotusVerificationBannerProps {
  compact?: boolean;
  onVerified?: () => void;
}

export default function LotusVerificationBanner({
  compact = false,
}: LotusVerificationBannerProps) {
  const { user, refreshSession } = useAuth();
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [studentIdNumber, setStudentIdNumber] = useState(user?.studentIdNumber || '');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!user || user.facultyType !== 'applied_health_lotus') return null;

  const status = user.verificationStatus || 'pending';
  const dept = getLotusDepartmentById(user.departmentId);

  if (status === 'verified') {
    if (compact) return null;
    return (
      <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3">
        <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
        <div>
          <div className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
            {isAr
              ? 'حسابك موثّق ومعتمد كطالب في جامعة اللوتس بالمنيا (LUM) ✅'
              : 'Your Lotus University (LUM) Student ID is Verified ✅'}
          </div>
          <div className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5">
            {dept ? (isAr ? dept.nameAr : dept.nameEn) : ''} • {LOTUS_UNIVERSITY_NAME_AR}
          </div>
        </div>
      </div>
    );
  }

  const handleCheckStatus = async () => {
    setChecking(true);
    await refreshSession();
    setChecking(false);
  };

  const handleReupload = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setFeedback('');

    if (!studentIdNumber.trim()) {
      setErrorMsg(isAr ? 'يرجى إدخال الرقم الجامعي' : 'Please enter your university ID number');
      return;
    }
    if (!selectedFile) {
      setErrorMsg(isAr ? 'يرجى اختيار صورة الكارنيه الجديدة' : 'Please select an ID card image');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('studentIdNumber', studentIdNumber.trim());
      if (user.departmentId) formData.append('departmentId', user.departmentId);
      if (user.yearLevel) formData.append('yearLevel', String(user.yearLevel));
      formData.append('submitForReview', 'true');

      const res = await fetch('/api/student-id/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || (isAr ? 'فشل رفع الصورة' : 'Upload failed'));
        return;
      }

      setFeedback(
        isAr
          ? 'تم إعادة رفع الكارنيه بنجاح! حسابك الآن قيد المراجعة.'
          : 'ID card uploaded! Your account is now pending review.'
      );
      setSelectedFile(null);
      await refreshSession();
    } catch {
      setErrorMsg(isAr ? 'حدث خطأ أثناء الاتصال بالخادم' : 'Network error');
    } finally {
      setUploading(false);
    }
  };

  const isRejected = status === 'rejected';

  return (
    <div
      className={`rounded-3xl border p-6 sm:p-8 shadow-sm space-y-5 ${
        isRejected
          ? 'bg-red-50/80 dark:bg-red-950/25 border-red-200 dark:border-red-800/70'
          : 'bg-amber-50/80 dark:bg-amber-950/25 border-amber-200 dark:border-amber-800/70'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
              isRejected
                ? 'bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-300'
                : 'bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-300'
            }`}
          >
            {isRejected ? <ShieldAlert className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
          </div>
          <div>
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-1 ${
                isRejected
                  ? 'bg-red-600 text-white'
                  : 'bg-amber-500 text-white'
              }`}
            >
              {isRejected
                ? isAr
                  ? 'تم رفض الكارنيه — يتطلب إعادة الرفع'
                  : 'ID Rejected — Re-upload Required'
                : isAr
                ? 'حسابك في انتظار مراجعة الكارنيه الجامعي'
                : 'Account Pending ID Verification'}
            </span>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              {isRejected
                ? isAr
                  ? 'يرجى إعادة رفع صورة أوضح لكارنيه جامعة اللوتس'
                  : 'Please Re-upload a Clear Lotus University ID Card'
                : isAr
                ? 'مرحباً بك! جاري مراجعة كارنيه جامعة اللوتس الخاص بك'
                : 'Welcome! Your Lotus University ID Card is Under Review'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              {isRejected
                ? isAr
                  ? `سبب الرفض: ${user.verificationRejectionReason || 'الصورة غير واضحة أو الرقم الجامعي غير مطابق.'}`
                  : `Reason: ${user.verificationRejectionReason || 'Image unclear or student ID mismatch.'}`
                : isAr
                ? 'يتم مراجعة الكارنيه الجامعي من قِبل إدارة المنصة لضمان اقتصار المحتوى على طلاب كلية تكنولوجيا العلوم الصحية بجامعة اللوتس بالمنيا.'
                : 'Our team is verifying your student ID to keep Lotus Applied Health courses exclusive to LUM students.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCheckStatus}
          disabled={checking}
          className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`} />
          <span>{isAr ? 'تحديث الحالة' : 'Refresh Status'}</span>
        </button>
      </div>

      {/* Metadata Pills */}
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="px-3 py-1 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-300">
          🏛️ {LOTUS_UNIVERSITY_NAME_AR}
        </span>
        {dept && (
          <span className="px-3 py-1 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-300">
            {dept.icon} {isAr ? dept.nameAr : dept.nameEn}
          </span>
        )}
        <span className="px-3 py-1 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-300">
          🎓 {isAr ? `الفرقة ${user.yearLevel || 1}` : `Year ${user.yearLevel || 1}`}
        </span>
        {user.studentIdNumber && (
          <span className="px-3 py-1 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 font-mono font-bold text-indigo-700 dark:text-indigo-300">
            ID: {user.studentIdNumber}
          </span>
        )}
      </div>

      {/* Re-upload Form (especially helpful for rejected/unverified or updating unclear ID) */}
      {(isRejected || status === 'unverified' || !compact) && (
        <form
          onSubmit={handleReupload}
          className="p-4 rounded-2xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 space-y-3"
        >
          <div className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <ImageIcon className="w-4 h-4 text-indigo-600" />
            <span>
              {isRejected
                ? isAr
                  ? 'إعادة رفع الكارنيه الجامعي للمراجعة:'
                  : 'Re-submit Student ID Card:'
                : isAr
                ? 'رفع صورة جديدة / تحديث الكارنيه الجامعي:'
                : 'Update / Re-upload Student ID Card:'}
            </span>
          </div>

          {errorMsg && (
            <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs font-semibold">
              {errorMsg}
            </div>
          )}
          {feedback && (
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
              {feedback}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="relative">
              <div className={`absolute inset-y-0 ${isAr ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none`}>
                <CreditCard className="w-4 h-4 text-slate-400" />
              </div>
              <input
                type="text"
                value={studentIdNumber}
                onChange={(e) => setStudentIdNumber(e.target.value)}
                placeholder={isAr ? 'الرقم الجامعي' : 'Student ID Number'}
                dir="ltr"
                className={`w-full ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-mono`}
              />
            </div>

            <label className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-indigo-300 dark:border-indigo-700 bg-indigo-50/40 dark:bg-indigo-950/20 text-xs font-bold text-indigo-700 dark:text-indigo-300 cursor-pointer hover:bg-indigo-50">
              <Upload className="w-4 h-4 shrink-0" />
              <span className="truncate">
                {selectedFile
                  ? selectedFile.name
                  : isAr
                  ? 'اختر صورة الكارنيه (JPG/PNG/WEBP)'
                  : 'Choose ID Card Image'}
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="submit"
              disabled={uploading}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {uploading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              <span>{isAr ? 'إرسال للمراجعة' : 'Submit for Verification'}</span>
            </button>

            <Link
              href="/account"
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {isAr ? 'عرض تفاصيل الحساب ←' : 'View Account Details →'}
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
