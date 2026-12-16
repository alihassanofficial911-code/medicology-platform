'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  RefreshCw,
  CreditCard,
  Eye,
  X,
  UserCheck,
  ShieldAlert,
} from 'lucide-react';

interface LotusVerificationRequestItem {
  id: string;
  name: string;
  email: string;
  facultyType: string;
  departmentId: string | null;
  departmentNameAr: string;
  departmentNameEn: string;
  yearLevel: number;
  university: string;
  studentIdNumber: string;
  studentIdCardPath: string | null;
  signedIdCardUrl: string | null;
  verificationStatus: 'unverified' | 'pending' | 'verified' | 'rejected';
  verificationRejectionReason: string | null;
  verifiedAt: string | null;
  createdAt: string;
  phone: string | null;
}

interface CountsSummary {
  pending: number;
  verified: number;
  rejected: number;
  unverified: number;
  total: number;
}

interface LotusVerificationsTabProps {
  isAr: boolean;
  onShowToast?: (msg: string) => void;
  onCountsChange?: (counts: CountsSummary) => void;
}

const PRESET_REJECTIONS_AR = [
  'صورة البطاقة الجامعية غير واضحة أو مقصوصة — يرجى تصوير البطاقة الجامعية كاملة بإضاءة واضحة.',
  'الرقم الجامعي المدخل غير مطابق للرقم المطبوع على البطاقة الجامعية.',
  'البطاقة الجامعية المرفقة لا تتبع كلية تكنولوجيا العلوم الصحية التطبيقية بجامعة اللوتس بالمنيا.',
];

export default function LotusVerificationsTab({
  isAr,
  onShowToast,
  onCountsChange,
}: LotusVerificationsTabProps) {
  const [statusFilter, setStatusFilter] = useState<'pending' | 'verified' | 'rejected' | 'all'>('pending');
  const [requests, setRequests] = useState<LotusVerificationRequestItem[]>([]);
  const [counts, setCounts] = useState<CountsSummary>({
    pending: 0,
    verified: 0,
    rejected: 0,
    unverified: 0,
    total: 0,
  });
  const [loading, setLoading] = useState(true);
  const [actingId, setActingId] = useState<string | null>(null);
  const [rejectModalStudent, setRejectModalStudent] = useState<LotusVerificationRequestItem | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [zoomedImageUrl, setZoomedImageUrl] = useState<{ url: string; name: string; idNum: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const getAuthHeaders = () => {
    const token =
      typeof window !== 'undefined'
        ? localStorage.getItem('med_token') || localStorage.getItem('sb-access-token') || ''
        : '';
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
  };

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch(
        `/api/admin/lotus-verifications?status=${encodeURIComponent(statusFilter)}`,
        {
          headers: getAuthHeaders(),
          cache: 'no-store',
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'تعذر تحميل طلبات التحقق');
        return;
      }
      setRequests(data.requests || []);
      if (data.counts) {
        setCounts(data.counts);
        onCountsChange?.(data.counts);
      }
    } catch {
      setErrorMsg('تعذر الاتصال بالخادم أثناء جلب الطلبات');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, onCountsChange]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleDecision = async (
    userId: string,
    action: 'approve' | 'reject',
    reason?: string
  ) => {
    setActingId(userId);
    setErrorMsg('');
    try {
      const res = await fetch('/api/admin/lotus-verifications', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          userId,
          action,
          rejectionReason: reason,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'فشل تحديث حالة توثيق الهوية الجامعية');
        return;
      }

      onShowToast?.(
        data.message ||
          (action === 'approve' ? 'تم اعتماد الحساب بنجاح ✅' : 'تم رفض الطلب مع إرسال السبب ❌')
      );
      setRejectModalStudent(null);
      setRejectionReason('');
      await fetchRequests();
    } catch {
      setErrorMsg('حدث خطأ أثناء تنفيذ القرار');
    } finally {
      setActingId(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="card p-6 bg-gradient-to-r from-indigo-900/5 via-white to-teal-900/5 dark:from-indigo-950/30 dark:via-slate-900 dark:to-slate-900 border border-indigo-200/70 dark:border-indigo-800/60">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold mb-1.5">
              <UserCheck className="w-3.5 h-3.5" />
              <span>{isAr ? 'مخزن خاص (Private Signed URLs)' : 'Private Bucket Signed URLs'}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              {isAr
                ? '🪪 توثيق الهوية الجامعية — جامعة اللوتس (العلوم الصحية التطبيقية)'
                : '🪪 Lotus University Applied Health ID Verifications'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {isAr
                ? 'راجع صور البطاقات الجامعية المرفوعة بأمان واعتمد الطلاب الموثقين لفتح مقرراتهم.'
                : 'Review private university ID uploads and approve verified LUM students.'}
            </p>
          </div>

          <button
            type="button"
            onClick={fetchRequests}
            disabled={loading}
            className="btn-secondary text-xs py-2 px-4 font-bold flex items-center gap-1.5 self-start sm:self-center cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>{isAr ? 'تحديث القائمة' : 'Refresh List'}</span>
          </button>
        </div>

        {/* Status Filter Pills */}
        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800">
          {(
            [
              { id: 'pending', labelAr: 'قيد المراجعة', labelEn: 'Pending', count: counts.pending, tone: 'amber' },
              { id: 'verified', labelAr: 'معتمد', labelEn: 'Verified', count: counts.verified, tone: 'emerald' },
              { id: 'rejected', labelAr: 'مرفوض', labelEn: 'Rejected', count: counts.rejected, tone: 'red' },
              { id: 'all', labelAr: 'الكل', labelEn: 'All Students', count: counts.total, tone: 'indigo' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>{isAr ? tab.labelAr : tab.labelEn}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                  statusFilter === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {errorMsg && (
        <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold text-center">
          {errorMsg}
        </div>
      )}

      {/* Requests List */}
      {loading ? (
        <div className="card p-12 text-center">
          <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-slate-500">{isAr ? 'جاري تحميل طلبات توثيق الهوية الجامعية...' : 'Loading verification requests...'}</p>
        </div>
      ) : requests.length === 0 ? (
        <div className="card p-12 text-center space-y-2">
          <div className="text-4xl">🪪</div>
          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">
            {isAr ? 'لا توجد طلبات في هذا التصنيف حالياً' : 'No verification requests in this filter'}
          </h3>
          <p className="text-xs text-slate-500">
            {isAr
              ? 'عند تسجيل أي طالب جديد من كلية تكنولوجيا العلوم الصحية بجامعة اللوتس سيظهر طلبه هنا فوراً.'
              : 'New Lotus University registrations will appear here automatically.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {requests.map((student) => (
            <div
              key={student.id}
              className="card p-5 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Private Signed URL Image Card */}
                <div className="w-full sm:w-44 h-36 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 overflow-hidden relative shrink-0 group">
                  {student.signedIdCardUrl ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={student.signedIdCardUrl}
                        alt={`ID ${student.name}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover cursor-pointer"
                        onClick={() =>
                          setZoomedImageUrl({
                            url: student.signedIdCardUrl!,
                            name: student.name,
                            idNum: student.studentIdNumber,
                          })
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setZoomedImageUrl({
                            url: student.signedIdCardUrl!,
                            name: student.name,
                            idNum: student.studentIdNumber,
                          })
                        }
                        className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-slate-900/80 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-slate-900 cursor-pointer"
                      >
                        <Eye className="w-3 h-3" />
                        <span>{isAr ? 'تكبير البطاقة الجامعية' : 'Zoom ID'}</span>
                      </button>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 text-xs p-3 text-center">
                      <ShieldAlert className="w-6 h-6 mb-1 opacity-60" />
                      <span>{isAr ? 'لم يتم رفع صورة البطاقة الجامعية' : 'No University ID uploaded'}</span>
                    </div>
                  )}
                </div>

                {/* Metadata */}
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                        {student.name}
                      </h3>
                      <p className="text-xs font-mono text-slate-500 truncate">{student.email}</p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        student.verificationStatus === 'verified'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : student.verificationStatus === 'rejected'
                          ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {student.verificationStatus === 'verified'
                        ? isAr ? '✅ معتمد' : 'Verified'
                        : student.verificationStatus === 'rejected'
                        ? isAr ? '❌ مرفوض' : 'Rejected'
                        : isAr ? '⏳ قيد المراجعة' : 'Pending'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-[11px] bg-slate-50 dark:bg-slate-800/70 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700/60">
                    <div>
                      <span className="text-slate-400 block">{isAr ? 'الرقم الجامعي:' : 'Student ID:'}</span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                        <CreditCard className="w-3 h-3" />
                        {student.studentIdNumber || '—'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">{isAr ? 'الفرقة:' : 'Year:'}</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {isAr ? `الفرقة ${student.yearLevel}` : `Year ${student.yearLevel}`}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-slate-400">{isAr ? 'القسم:' : 'Department:'} </span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {isAr ? student.departmentNameAr : student.departmentNameEn}
                      </span>
                    </div>
                  </div>

                  {student.verificationStatus === 'rejected' && student.verificationRejectionReason && (
                    <div className="p-2 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/60 text-[11px] text-red-700 dark:text-red-300">
                      <strong>{isAr ? 'سبب الرفض:' : 'Rejection reason:'}</strong>{' '}
                      {student.verificationRejectionReason}
                    </div>
                  )}

                  <div className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(student.createdAt).toLocaleString('ar-EG')}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                {student.verificationStatus !== 'verified' && (
                  <button
                    type="button"
                    disabled={actingId === student.id}
                    onClick={() => handleDecision(student.id, 'approve')}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-60 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isAr ? '✅ اعتماد وتفعيل الحساب' : '✅ Approve & Activate'}</span>
                  </button>
                )}

                {student.verificationStatus !== 'rejected' && (
                  <button
                    type="button"
                    disabled={actingId === student.id}
                    onClick={() => {
                      setRejectModalStudent(student);
                      setRejectionReason(student.verificationRejectionReason || '');
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-60 cursor-pointer"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>{isAr ? '❌ رفض مع ذكر السبب' : '❌ Reject with Reason'}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reject Reason Modal */}
      {rejectModalStudent && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {isAr
                  ? `رفض طلب التوثيق: ${rejectModalStudent.name}`
                  : `Reject ID: ${rejectModalStudent.name}`}
              </h3>
              <button
                type="button"
                onClick={() => setRejectModalStudent(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-bold text-slate-500">
                {isAr ? 'اختر سبباً سريعاً أو اكتب سبباً مخصصاً:' : 'Quick reasons or custom reason:'}
              </p>
              <div className="flex flex-col gap-1.5">
                {PRESET_REJECTIONS_AR.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setRejectionReason(preset)}
                    className="text-start text-[11px] p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 cursor-pointer"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                {isAr ? 'سبب الرفض (سيظهر للطالب لإعادة رفع البطاقة الجامعية):' : 'Rejection reason:'}
              </label>
              <textarea
                rows={3}
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder={isAr ? 'اكتب سبب الرفض بوضوح...' : 'Enter rejection reason...'}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={actingId === rejectModalStudent.id || rejectionReason.trim().length < 3}
                onClick={() =>
                  handleDecision(rejectModalStudent.id, 'reject', rejectionReason.trim())
                }
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
              >
                {actingId === rejectModalStudent.id
                  ? isAr ? 'جاري التنفيذ...' : 'Submitting...'
                  : isAr ? 'تأكيد الرفض وإرسال السبب' : 'Confirm Rejection'}
              </button>
              <button
                type="button"
                onClick={() => setRejectModalStudent(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image Zoom Lightbox */}
      {zoomedImageUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomedImageUrl(null)}
        >
          <div
            className="bg-slate-900 rounded-3xl border border-slate-700 max-w-2xl w-full p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <div>
                <div className="font-bold text-sm">{zoomedImageUrl.name}</div>
                <div className="text-xs font-mono text-indigo-300">
                  ID: {zoomedImageUrl.idNum || '—'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setZoomedImageUrl(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={zoomedImageUrl.url}
              alt={zoomedImageUrl.name}
              decoding="async"
              className="w-full max-h-[75vh] object-contain rounded-2xl bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}
