'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  Lock,
  BarChart3,
  PlusCircle,
  Download,
  Search,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
  AlertTriangle,
  Trash2,
  Edit,
  CreditCard,
  Users,
  Tag,
  BookOpen,
  DollarSign,
  Smartphone,
  Save,
  CheckCircle,
  Check,
  Plus,
  RefreshCw,
  Eye,
  Settings,
  X,
  FileText,
  Shield,
  Layers,
  Upload,
  Star,
  MessageSquare,
  Flame,
  TrendingUp,
  ShieldAlert,
  UserCheck,
  UserX,
  RotateCcw,
  Video as VideoIcon,
  Play,
  ExternalLink,
} from 'lucide-react';
import { useContent } from '@/context/ContentContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { useAuth } from '@/context/AuthContext';
import { Question, QuestionType, Difficulty, YearLevel, SubscriptionPlanType, QuestionReport, StudentTestimonial, RefundRequest, Video } from '@/lib/types';
import { getVideoProvider } from '@/lib/video/providers';
import { BANNED_TEST_VIDEO_IDS } from '@/lib/video/providers/youtube';
import { getDifficultyLabel, getDifficultyColor, getQuestionTypeLabel } from '@/lib/utils';
import { universities } from '@/lib/sample-data';
import { getAllQuestionReports, updateReportStatus } from '@/lib/question-interactions';
import { getStoredTestimonials, saveTestimonials } from '@/lib/data/testimonials';

export default function AdminPage() {
  const { user, logout, isLoading } = useAuth();
  const isAdmin = user?.role === 'admin';

  // Active Tab
  const [activeTab, setActiveTab] = useState<
    'overview' | 'plans' | 'subscriptions' | 'codes' | 'content' | 'reports' | 'testimonials' | 'payments' | 'security' | 'refunds' | 'audit' | 'videos'
  >('overview');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-900 text-white" dir="rtl">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-400">جارٍ التحقق من الصلاحيات الإدارية...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-900 text-white" dir="rtl">
        <div className="max-w-md w-full bg-slate-800 p-8 rounded-2xl border border-red-500/30 text-center">
          <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
            403
          </div>
          <h1 className="text-xl font-bold mb-2">غير مصرح: لوحة الإدارة (403 Forbidden)</h1>
          <p className="text-sm text-slate-400 mb-6">
            هذه المنطقة مخصصة لإدارة المنصة فقط. يتطلب الوصول حساب مسؤول نشط مع الصلاحيات المناسبة.
          </p>
          <Link
            href="/"
            className="inline-block px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-xs font-bold transition-all"
          >
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  // Video Lectures Management State
  const [adminVideos, setAdminVideos] = useState<Video[]>([]);
  const [adminVideosLoading, setAdminVideosLoading] = useState(false);
  const [videoSubjectFilter, setVideoSubjectFilter] = useState('all');
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [videoFormError, setVideoFormError] = useState('');
  const [videoFormSaving, setVideoFormSaving] = useState(false);
  const [videoForm, setVideoForm] = useState({
    urlOrId: '',
    provider: 'youtube' as 'youtube' | 'bunny' | 'cloudflare',
    titleAr: '',
    titleEn: '',
    subjectId: 'anatomy',
    chapterId: '',
    descriptionAr: '',
    descriptionEn: '',
    durationMinutes: 15,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    transcriptAr: '',
    transcriptEn: '',
    thumbnailUrl: '',
    displayOrder: 1,
    linkedQuestionIds: [] as string[],
  });

  const fetchAdminVideos = async () => {
    try {
      setAdminVideosLoading(true);
      const res = await fetch('/api/admin/videos');
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setAdminVideos(data.videos || []);
        }
      }
    } catch (err) {
      console.error('Error fetching admin videos:', err);
    } finally {
      setAdminVideosLoading(false);
    }
  };

  const openCreateVideoModal = () => {
    setEditingVideoId(null);
    setVideoFormError('');
    setVideoForm({
      urlOrId: '',
      provider: 'youtube',
      titleAr: '',
      titleEn: '',
      subjectId: 'anatomy',
      chapterId: '',
      descriptionAr: '',
      descriptionEn: '',
      durationMinutes: 15,
      isFreePreview: false,
      isPublished: false,
      isPlaceholder: false,
      transcriptAr: '',
      transcriptEn: '',
      thumbnailUrl: '',
      displayOrder: adminVideos.length + 1,
      linkedQuestionIds: [],
    });
    setIsVideoModalOpen(true);
  };

  const openEditVideoModal = (v: Video) => {
    setEditingVideoId(v.id);
    setVideoFormError('');
    setVideoForm({
      urlOrId: v.providerVideoId,
      provider: v.provider,
      titleAr: v.titleAr,
      titleEn: v.titleEn,
      subjectId: v.subjectId,
      chapterId: v.chapterId || '',
      descriptionAr: v.descriptionAr || '',
      descriptionEn: v.descriptionEn || '',
      durationMinutes: Math.ceil(v.durationSeconds / 60) || 10,
      isFreePreview: Boolean(v.isFreePreview),
      isPublished: Boolean(v.isPublished),
      isPlaceholder: Boolean(v.isPlaceholder),
      transcriptAr: v.transcriptAr || '',
      transcriptEn: v.transcriptEn || '',
      thumbnailUrl: v.thumbnailUrl || '',
      displayOrder: v.displayOrder || 1,
      linkedQuestionIds: v.linkedQuestionIds || [],
    });
    setIsVideoModalOpen(true);
  };

  const handleSaveVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    setVideoFormError('');

    if (!videoForm.titleAr.trim() || !videoForm.titleEn.trim()) {
      setVideoFormError('يرجى إدخال عنوان المحاضرة باللغتين العربية والإنجليزية');
      return;
    }

    if (!videoForm.urlOrId.trim()) {
      setVideoFormError('يرجى إدخال رابط يوتيوب أو المعرّف المكوّن من 11 خانة');
      return;
    }

    const adapter = getVideoProvider(videoForm.provider);
    const extractedId = adapter.extractVideoId(videoForm.urlOrId);

    if (!extractedId || !adapter.isValidVideoId(extractedId)) {
      setVideoFormError('معرّف يوتيوب غير صالح. يجب أن يتكون المعرّف من 11 خانة تماماً.');
      return;
    }

    if (videoForm.provider === 'youtube' && BANNED_TEST_VIDEO_IDS.has(extractedId)) {
      setVideoFormError('لا يمكن استخدام معرّفات الفيديوهات التجريبية الشهيرة. يرجى إدخال معرّف فيديو حقيقي خاص بالأكاديمية.');
      return;
    }

    if (videoForm.isPublished && videoForm.isPlaceholder) {
      setVideoFormError('لا يمكن نشر فيديو مؤشر كـ (فيديو نائب - Placeholder) للطلاب.');
      return;
    }

    try {
      setVideoFormSaving(true);
      const payload = {
        urlOrId: videoForm.urlOrId,
        provider: videoForm.provider,
        titleAr: videoForm.titleAr,
        titleEn: videoForm.titleEn,
        subjectId: videoForm.subjectId,
        chapterId: videoForm.chapterId || undefined,
        descriptionAr: videoForm.descriptionAr || undefined,
        descriptionEn: videoForm.descriptionEn || undefined,
        durationSeconds: (Number(videoForm.durationMinutes) || 1) * 60,
        isFreePreview: videoForm.isFreePreview,
        isPublished: videoForm.isPublished,
        isPlaceholder: videoForm.isPlaceholder,
        transcriptAr: videoForm.transcriptAr || undefined,
        transcriptEn: videoForm.transcriptEn || undefined,
        thumbnailUrl: videoForm.thumbnailUrl || undefined,
        displayOrder: Number(videoForm.displayOrder) || 1,
        linkedQuestionIds: videoForm.linkedQuestionIds,
      };

      const url = editingVideoId ? `/api/admin/videos/${editingVideoId}` : '/api/admin/videos';
      const method = editingVideoId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setVideoFormError(data.error || 'حدث خطأ أثناء حفظ المحاضرة');
        return;
      }

      setIsVideoModalOpen(false);
      await fetchAdminVideos();
    } catch (err: any) {
      console.error(err);
      setVideoFormError('فشل الاتصال بالخادم لحفظ المحاضرة');
    } finally {
      setVideoFormSaving(false);
    }
  };

  const handleDeleteVideo = async (videoId: string, title: string) => {
    if (!window.confirm(`هل أنت متأكد من حذف محاضرة "${title}"؟`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/videos/${videoId}`, { method: 'DELETE' });
      if (res.ok) {
        setAdminVideos((prev) => prev.filter((v) => v.id !== videoId));
      } else {
        alert('تعذر حذف الفيديو');
      }
    } catch (err) {
      console.error(err);
      alert('فشل الاتصال بالخادم لحذف الفيديو');
    }
  };

  // Security & Scraping Prevention State (Phase 1 & Pre-launch)
  const [securityData, setSecurityData] = useState<{ suspendedUsers: any[]; topConsumers: any[] }>({
    suspendedUsers: [],
    topConsumers: [],
  });
  const [securityLoading, setSecurityLoading] = useState(false);

  // Refunds State (Phase 6)
  const [refundsList, setRefundsList] = useState<RefundRequest[]>([]);
  const [refundsLoading, setRefundsLoading] = useState(false);

  // Content Quality & Audit State (Phase 7)
  const [contentAuditData, setContentAuditData] = useState<{
    difficultyReport: any[];
    imbalancedChaptersCount: number;
    duplicateQuestions: any[];
    duplicateCount: number;
  }>({
    difficultyReport: [],
    imbalancedChaptersCount: 0,
    duplicateQuestions: [],
    duplicateCount: 0,
  });
  const [contentAuditLoading, setContentAuditLoading] = useState(false);

  // Question Human Review State (Phase 7 & Content Integrity)
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewTargetQuestion, setReviewTargetQuestion] = useState<Question | null>(null);
  const [reviewFormData, setReviewFormData] = useState({
    reviewerName: '',
    reviewerTitle: 'استشاري / مدرس بكلية الطب',
    allowPublicReviewerName: true,
    status: 'approved' as 'approved' | 'in_review' | 'unreviewed',
    reviewedAt: new Date().toISOString().split('T')[0],
    source: '',
  });

  // Payments & Site Settings
  const [paymentsList, setPaymentsList] = useState<any[]>([]);
  const [siteSettings, setSiteSettings] = useState<{
    academicClaimsVisible: boolean;
    sourcesSectionVisible: boolean;
    freeTrialQuestionsPerSubject: number;
    questionVisibilityMode?: 'approved_only' | 'show_all_with_badge';
  }>({
    academicClaimsVisible: false, // Default false (Phase A1)
    sourcesSectionVisible: false, // Default false (Phase A1)
    freeTrialQuestionsPerSubject: 5,
    questionVisibilityMode: 'show_all_with_badge',
  });

  // Forced Admin Password Change State (Phase A3)
  const [mustChangePasswordOpen, setMustChangePasswordOpen] = useState(false);
  const [newAdminPass, setNewAdminPass] = useState('');
  const [confirmAdminPass, setConfirmAdminPass] = useState('');
  const [adminPassError, setAdminPassError] = useState('');
  const [changePassLoading, setChangePassLoading] = useState(false);

  // Student Devices Reset State (Phase C3)
  const [isResetDeviceModalOpen, setIsResetDeviceModalOpen] = useState(false);
  const [targetStudentForReset, setTargetStudentForReset] = useState<{ id: string; name: string } | null>(null);
  const [resetReason, setResetReason] = useState('');
  const [resetLoading, setResetLoading] = useState(false);

  // Reports & Testimonials
  const [reportsList, setReportsList] = useState<QuestionReport[]>([]);
  const [reportFilter, setReportFilter] = useState<'all' | 'pending' | 'reviewed' | 'resolved'>('all');
  const [testimonialsList, setTestimonialsList] = useState<StudentTestimonial[]>([]);
  const [isTestimonialModalOpen, setIsTestimonialModalOpen] = useState(false);
  const [testimonialForm, setTestimonialForm] = useState({
    name: '',
    university: 'طب قصر العيني - جامعة القاهرة',
    yearLevel: 6,
    rating: 5,
    scoreHighlight: '',
    quoteAr: '',
    quoteEn: '',
  });
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importCsvText, setImportCsvText] = useState('');

  const sampleReportsFallback: QuestionReport[] = [
    {
      id: 'rep_1',
      questionId: 'anatomy-1',
      subjectId: 'anatomy',
      userEmail: 'ahmed.kasr@kasralainy.edu.eg',
      userName: 'أحمد كمال (قصر العيني)',
      reason: 'scientific_typo',
      details: 'يرجى مراجعة تفرع الشريان العضدي الرأسي Brachiocephalic artery في شرح السؤال للتأكد من التفرعات بدقة.',
      status: 'pending',
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    },
    {
      id: 'rep_2',
      questionId: 'pathology-4',
      subjectId: 'pathology',
      userEmail: 'mona.shams@med.asu.edu.eg',
      userName: 'منى إبراهيم (عين شمس)',
      reason: 'incorrect_answer',
      details: 'وفقاً لـ Robbins Pathology 10th Ed، الخيار ب هو الأدق بالنسبة لمراحل الـ Liquefactive necrosis في المخ.',
      status: 'pending',
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    },
    {
      id: 'rep_3',
      questionId: 'pharmacology-2',
      subjectId: 'pharmacology',
      userEmail: 'omar.alex@med.alexu.edu.eg',
      userName: 'عمر محمود (الإسكندرية)',
      reason: 'missing_explanation',
      details: 'حبذا لو تم توضيح آلية عمل Beta blockers من الجيل الثالث وتأثيرها على Vasodilation في الشرح الطبي.',
      status: 'reviewed',
      createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    },
  ];

  React.useEffect(() => {
    const existing = getAllQuestionReports();
    if (existing && existing.length > 0) {
      setReportsList(existing);
    } else {
      setReportsList(sampleReportsFallback);
    }
    setTestimonialsList(getStoredTestimonials());

    // Fetch payments & settings from server API
    fetch('/api/admin/payments')
      .then((res) => res.json())
      .then((data) => {
        if (data.payments) setPaymentsList(data.payments);
      })
      .catch(() => {});

    fetch('/api/admin/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSiteSettings(data.settings);
      })
      .catch(() => {});

    // Pre-launch security, refunds, and audit loaders
    fetchSecurityData();
    fetchRefunds();
    fetchContentAudit();
  }, []);

  const fetchSecurityData = async () => {
    try {
      setSecurityLoading(true);
      const res = await fetch('/api/admin/suspensions');
      const data = await res.json();
      if (data.success) {
        setSecurityData({
          suspendedUsers: data.suspendedUsers || [],
          topConsumers: data.topConsumers || [],
        });
      }
    } catch {} finally {
      setSecurityLoading(false);
    }
  };

  const fetchRefunds = async () => {
    try {
      setRefundsLoading(true);
      const res = await fetch('/api/admin/refunds');
      const data = await res.json();
      if (data.success && data.refunds) {
        setRefundsList(data.refunds);
      }
    } catch {} finally {
      setRefundsLoading(false);
    }
  };

  const fetchContentAudit = async () => {
    try {
      setContentAuditLoading(true);
      const res = await fetch('/api/admin/content-audit');
      const data = await res.json();
      if (data.success) {
        setContentAuditData({
          difficultyReport: data.difficultyReport || [],
          imbalancedChaptersCount: data.imbalancedChaptersCount || 0,
          duplicateQuestions: data.duplicateQuestions || [],
          duplicateCount: data.duplicateCount || 0,
        });
      }
    } catch {} finally {
      setContentAuditLoading(false);
    }
  };

  const handleUnsuspendUser = async (userId: string) => {
    if (!confirm('هل أنت متأكد من رغبتك في رفع الإيقاف عن هذا الحساب؟')) return;
    try {
      const res = await fetch('/api/admin/suspensions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'unsuspend', userId }),
      });
      const data = await res.json();
      if (data.success) {
        fetchSecurityData();
      } else {
        alert(data.error || 'فشل رفع الإيقاف');
      }
    } catch {
      alert('حدث خطأ بالاتصال');
    }
  };

  const handleReviewRefund = async (refundId: string, status: 'approved' | 'rejected', adminNote?: string) => {
    const actionLabel = status === 'approved' ? 'الموافقة على الاسترجاع وإلغاء الاشتراك' : 'رفض طلب الاسترجاع';
    if (!confirm(`هل أنت متأكد من ${actionLabel}؟`)) return;
    try {
      const res = await fetch('/api/admin/refunds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refundId, status, adminNote }),
      });
      const data = await res.json();
      if (data.success) {
        fetchRefunds();
      } else {
        alert(data.error || 'فشل تحديث الطلب');
      }
    } catch {
      alert('حدث خطأ بالاتصال');
    }
  };

  const handleOpenReviewQuestion = (q: Question) => {
    setReviewTargetQuestion(q);
    setReviewFormData({
      reviewerName: q.reviewedBy || '',
      reviewerTitle: q.reviewerTitle || 'استشاري / مدرس بكلية الطب',
      allowPublicReviewerName: q.allowPublicReviewerName ?? true,
      status: (q.reviewStatus as any) || (q.reviewedBy ? 'approved' : 'unreviewed'),
      reviewedAt: q.reviewedAt ? q.reviewedAt.split('T')[0] : new Date().toISOString().split('T')[0],
      source: q.source || '',
    });
    setIsReviewModalOpen(true);
  };

  const handleSaveQuestionReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTargetQuestion) return;
    try {
      const res = await fetch('/api/admin/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'review',
          questionId: reviewTargetQuestion.id,
          reviewerName: reviewFormData.reviewerName,
          reviewerTitle: reviewFormData.reviewerTitle,
          allowPublicReviewerName: reviewFormData.allowPublicReviewerName,
          status: reviewFormData.status,
          reviewedAt: reviewFormData.reviewedAt,
          source: reviewFormData.source,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setIsReviewModalOpen(false);
        updateQuestion(reviewTargetQuestion.id, {
          reviewedBy: reviewFormData.reviewerName,
          reviewerTitle: reviewFormData.reviewerTitle,
          allowPublicReviewerName: reviewFormData.allowPublicReviewerName,
          reviewStatus: reviewFormData.status,
          source: reviewFormData.source,
          reviewedAt: reviewFormData.reviewedAt || new Date().toISOString(),
        });
      } else {
        alert(data.error || 'فشل حفظ المراجعة');
      }
    } catch {
      alert('حدث خطأ');
    }
  };

  React.useEffect(() => {
    if (user?.mustChangePassword) {
      setMustChangePasswordOpen(true);
    }
  }, [user]);

  const handleChangeAdminPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminPassError('');

    if (newAdminPass !== confirmAdminPass) {
      setAdminPassError('كلمات المرور غير متطابقة');
      return;
    }

    if (newAdminPass.length < 10) {
      setAdminPassError('يجب أن تتكون كلمة المرور من 10 خانات على الأقل');
      return;
    }

    setChangePassLoading(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newPassword: newAdminPass, confirmPassword: confirmAdminPass }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('تم تغيير كلمة مرور المدير بنجاح وتأمين الحساب!');
        setMustChangePasswordOpen(false);
      } else {
        setAdminPassError(data.error || 'فشل تغيير كلمة المرور');
      }
    } catch {
      setAdminPassError('حدث خطأ أثناء التحديث');
    } finally {
      setChangePassLoading(false);
    }
  };

  const handleOpenResetDeviceModal = (studentId: string, studentName: string) => {
    setTargetStudentForReset({ id: studentId, name: studentName });
    setResetReason('');
    setIsResetDeviceModalOpen(true);
  };

  const handleConfirmResetDevices = async () => {
    if (!targetStudentForReset) return;
    setResetLoading(true);
    try {
      const res = await fetch('/api/admin/devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: targetStudentForReset.id,
          reason: resetReason || 'إعادة ضبط أجهزة الطالب من لوحة الإدارة',
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('تمت إعادة ضبط أجهزة الطالب بنجاح وإلغاء قفل التبديل!');
        setIsResetDeviceModalOpen(false);
        setResetReason('');
      } else {
        showToast(data.error || 'فشل إعادة ضبط الأجهزة');
      }
    } catch {
      showToast('حدث خطأ في الاتصال بالخادم');
    } finally {
      setResetLoading(false);
    }
  };

  const handleReviewPayment = async (paymentId: string, status: 'completed' | 'rejected') => {
    try {
      const res = await fetch('/api/admin/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId, status }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(status === 'completed' ? 'تم اعتماد الدفع وتفعيل الاشتراك للطالب! 🎉' : 'تم رفض طلب الدفع.');
        setPaymentsList((prev) =>
          prev.map((p) => (p.id === paymentId ? { ...p, status } : p))
        );
      } else {
        alert(data.error || 'فشلت معالجة الطلب');
      }
    } catch {
      showToast('حدث خطأ أثناء معالجة الطلب');
    }
  };

  const handleToggleSetting = async (key: 'academicClaimsVisible' | 'sourcesSectionVisible') => {
    const updated = { ...siteSettings, [key]: !siteSettings[key] };
    setSiteSettings(updated);
    try {
      await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      showToast('تم حفظ إعدادات العرض في الموقع بنجاح');
    } catch {
      showToast('فشل حفظ الإعدادات');
    }
  };

  const handleUpdateVisibilityMode = async (mode: 'approved_only' | 'show_all_with_badge') => {
    const updated = { ...siteSettings, questionVisibilityMode: mode };
    setSiteSettings(updated);
    try {
      await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      showToast(`تم تغيير سياسة ظهور الأسئلة إلى: ${mode === 'approved_only' ? 'المعتمد فقط' : 'إظهار الكل مع شارة التنبيه'}`);
    } catch {
      showToast('فشل حفظ الإعدادات');
    }
  };

  const handleUpdateReport = (reportId: string, status: 'reviewed' | 'resolved') => {
    updateReportStatus(reportId, status);
    const updated = reportsList.map((r) =>
      r.id === reportId ? { ...r, status, resolvedAt: status === 'resolved' ? new Date().toISOString() : undefined } : r
    );
    setReportsList(updated);
    showToast(status === 'resolved' ? 'تم تحديد البلاغ كمحلول ومُصحح! ✅' : 'تم تحديد البلاغ كمُراجع! 👁️');
  };

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonialForm.name.trim() || !testimonialForm.quoteAr.trim()) {
      alert('يرجى ملء اسم الطالب ونص الرأي');
      return;
    }
    const newTest: StudentTestimonial = {
      id: 'test_' + Date.now().toString(36),
      name: testimonialForm.name.trim(),
      university: testimonialForm.university,
      yearLevel: testimonialForm.yearLevel as YearLevel,
      rating: testimonialForm.rating,
      scoreHighlight: testimonialForm.scoreHighlight.trim() || 'طالب متميز',
      quoteAr: testimonialForm.quoteAr.trim(),
      quoteEn: testimonialForm.quoteEn.trim() || testimonialForm.quoteAr.trim(),
      isApproved: true,
      createdAt: new Date().toISOString(),
    };

    const updated = [newTest, ...testimonialsList];
    setTestimonialsList(updated);
    saveTestimonials(updated);
    setIsTestimonialModalOpen(false);
    setTestimonialForm({
      name: '',
      university: 'طب قصر العيني - جامعة القاهرة',
      yearLevel: 6,
      rating: 5,
      scoreHighlight: '',
      quoteAr: '',
      quoteEn: '',
    });
    showToast('تمت إضافة رأي الطالب واعتماده بنجاح! ⭐');
  };

  const handleToggleTestimonial = (id: string) => {
    const updated = testimonialsList.map((t) =>
      t.id === id ? { ...t, isApproved: !t.isApproved } : t
    );
    setTestimonialsList(updated);
    saveTestimonials(updated);
    showToast('تم تحديث حالة الظهور في الصفحة الرئيسية');
  };

  const handleDeleteTestimonial = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الرأي؟')) {
      const updated = testimonialsList.filter((t) => t.id !== id);
      setTestimonialsList(updated);
      saveTestimonials(updated);
      showToast('تم حذف الرأي بنجاح');
    }
  };

  const filteredReports = useMemo(() => {
    if (reportFilter === 'all') return reportsList;
    return reportsList.filter((r) => r.status === reportFilter);
  }, [reportsList, reportFilter]);

  const getReasonLabel = (reason: string) => {
    switch (reason) {
      case 'incorrect_answer':
        return 'الإجابة المحددة غير دقيقة';
      case 'scientific_typo':
        return 'خطأ علمي أو لغوي';
      case 'outdated_reference':
        return 'تحديث مرجع أو Guidelines';
      case 'missing_explanation':
        return 'الشرح الطبي يحتاج تفصيل';
      default:
        return 'ملاحظة عامة على السؤال';
    }
  };

  // Contexts
  const {
    questions,
    subjects,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    addChapter,
    getQuestionsBySubject,
    resetToOriginalQuestions,
  } = useContent();

  const {
    plans,
    paymentSettings,
    allSubscriptions,
    activationCodes,
    subjectPricing,
    updatePlanPrice,
    togglePlanActive,
    updatePaymentSettings,
    updateSubjectPrice,
    updateSubjectFreeTrialCount,
    grantSubscription,
    revokeSubscription,
    extendSubscription,
    createActivationCode,
    deleteActivationCode,
    toggleActivationCode,
  } = useSubscription();

  // Toast / Status Message
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // ==========================================
  // Content Tab: Question Search & Filters
  // ==========================================
  const [filterSubject, setFilterSubject] = useState('all');
  const [filterChapter, setFilterChapter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);
  const perPage = 10;

  // Question Modal (Add / Edit)
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [questionFormData, setQuestionFormData] = useState<{
    subjectId: string;
    chapterId: string;
    type: QuestionType;
    text: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
    difficulty: Difficulty;
    reference: string;
    university: string;
    year: number;
    imageUrl?: string;
  }>({
    subjectId: 'anatomy',
    chapterId: '',
    type: 'mcq',
    text: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    explanation: '',
    difficulty: 'medium',
    reference: '',
    university: 'cairo',
    year: 2024,
    imageUrl: '',
  });

  // Chapter Modal
  const [isChapterModalOpen, setIsChapterModalOpen] = useState(false);
  const [newChapterSubjectId, setNewChapterSubjectId] = useState('anatomy');
  const [newChapterNameAr, setNewChapterNameAr] = useState('');
  const [newChapterNameEn, setNewChapterNameEn] = useState('');

  // ==========================================
  // Subscriptions Tab State
  // ==========================================
  const [subSearchQuery, setSubSearchQuery] = useState('');
  const [isGrantModalOpen, setIsGrantModalOpen] = useState(false);
  const [grantForm, setGrantForm] = useState<{
    userEmail: string;
    userName: string;
    planType: SubscriptionPlanType;
    subjectId: string;
    yearLevel: YearLevel;
    durationDays: number;
  }>({
    userEmail: '',
    userName: '',
    planType: 'monthly_all',
    subjectId: 'anatomy',
    yearLevel: 1,
    durationDays: 30,
  });

  // ==========================================
  // Codes Tab State
  // ==========================================
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [codeForm, setCodeForm] = useState<{
    code: string;
    planType: SubscriptionPlanType;
    subjectId: string;
    yearLevel: YearLevel;
    discountPercent: number;
    durationDays: number;
    maxUses: number;
    description: string;
  }>({
    code: '',
    planType: 'monthly_all',
    subjectId: 'anatomy',
    yearLevel: 1,
    discountPercent: 100,
    durationDays: 30,
    maxUses: 100,
    description: '',
  });

  // ==========================================
  // Plans & Payment Form State
  // ==========================================
  const [editingPayment, setEditingPayment] = useState({
    vodafoneCashNumber: paymentSettings.vodafoneCashNumber,
    instaPayAddress: paymentSettings.instaPayAddress,
    fawryServiceNumber: paymentSettings.fawryServiceNumber,
    supportWhatsApp: paymentSettings.supportWhatsApp,
    transferInstructionsAr: paymentSettings.transferInstructionsAr,
  });

  // Server-side Paginated Questions (50 per page)
  const [serverQuestions, setServerQuestions] = useState<Question[]>([]);
  const [totalServerQuestions, setTotalServerQuestions] = useState(0);
  const [totalPagesServer, setTotalPagesServer] = useState(1);
  const [isLoadingServerQuestions, setIsLoadingServerQuestions] = useState(false);

  useEffect(() => {
    if (activeTab !== 'content') return;
    let isCancelled = false;
    setIsLoadingServerQuestions(true);

    const params = new URLSearchParams({
      page: String(currentPage),
      limit: '50',
    });
    if (filterSubject !== 'all') params.set('subjectId', filterSubject);
    if (filterChapter !== 'all') params.set('chapterId', filterChapter);
    if (searchQuery.trim()) params.set('search', searchQuery.trim());

    fetch(`/api/admin/questions?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (!isCancelled && data.success) {
          setServerQuestions(data.questions || []);
          setTotalServerQuestions(data.total || 0);
          setTotalPagesServer(data.totalPages || 1);
        }
      })
      .catch((e) => console.error('Error fetching admin questions:', e))
      .finally(() => {
        if (!isCancelled) setIsLoadingServerQuestions(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [activeTab, filterSubject, filterChapter, searchQuery, currentPage]);

  const totalPages = totalPagesServer;
  const paginatedQuestions = serverQuestions;

  // Available chapters for the selected subject in question modal / filter
  const currentSubjectObj = subjects.find((s) => s.id === (filterSubject !== 'all' ? filterSubject : 'anatomy'));

  // Open Question Modal for Add
  const handleOpenAddQuestion = () => {
    const subId = filterSubject !== 'all' ? filterSubject : 'anatomy';
    const subObj = subjects.find((s) => s.id === subId);
    const firstChapter = subObj?.chapters[0]?.id || '';

    setEditingQuestionId(null);
    setQuestionFormData({
      subjectId: subId,
      chapterId: firstChapter,
      type: 'mcq',
      text: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      explanation: '',
      difficulty: 'medium',
      reference: '',
      university: 'cairo',
      year: 2024,
      imageUrl: '',
    });
    setIsQuestionModalOpen(true);
  };

  // Open Question Modal for Edit
  const handleOpenEditQuestion = (q: Question) => {
    setEditingQuestionId(q.id);
    setQuestionFormData({
      subjectId: q.subjectId,
      chapterId: q.chapterId,
      type: q.type,
      text: q.text,
      options: [...q.options],
      correctAnswer: q.correctAnswer,
      explanation: q.explanation || '',
      difficulty: q.difficulty,
      reference: q.reference || '',
      university: q.university || 'cairo',
      year: q.year || 2024,
      imageUrl: q.imageUrl || '',
    });
    setIsQuestionModalOpen(true);
  };

  const handleOpenEditById = (questionId: string) => {
    const q = questions.find((item) => item.id === questionId);
    if (q) {
      handleOpenEditQuestion(q);
    } else {
      showToast('لم يتم العثور على السؤال في البنك');
    }
  };

  // Analytics for Overview Tab
  const mostPracticedSubjects = useMemo(() => {
    let history: any[] = [];
    try {
      const stored = localStorage.getItem('quiz-history');
      if (stored) history = JSON.parse(stored);
    } catch {}

    const subjectCounts: Record<string, number> = {};
    history.forEach((h) => {
      subjectCounts[h.subjectId] = (subjectCounts[h.subjectId] || 0) + (h.totalQuestions || 10);
    });

    const popularRanks: Record<string, number> = {
      anatomy: 1420,
      pharmacology: 1150,
      pathology: 980,
      internal_medicine: 890,
      pediatrics: 740,
      physiology: 690,
      surgery: 620,
      histology: 510,
    };

    return subjects
      .map((s) => ({
        ...s,
        solvedCount: subjectCounts[s.id] || popularRanks[s.id] || 420,
      }))
      .sort((a, b) => b.solvedCount - a.solvedCount)
      .slice(0, 6);
  }, [subjects]);

  const mostMissedQuestions = useMemo(() => {
    let mistakes: string[] = [];
    try {
      const stored = localStorage.getItem('mistakes');
      if (stored) mistakes = JSON.parse(stored);
    } catch {}

    const missed = questions
      .filter((q) => mistakes.includes(q.id) || q.difficulty === 'hard')
      .slice(0, 5);

    return missed;
  }, [questions]);

  // Save Question Form
  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionFormData.text.trim()) {
      alert('يرجى كتابة نص السؤال');
      return;
    }

    if (editingQuestionId) {
      updateQuestion(editingQuestionId, questionFormData);
      showToast('تم تعديل السؤال بنجاح! ✏️');
    } else {
      addQuestion(questionFormData);
      showToast('تمت إضافة السؤال بنجاح لبنك الأسئلة! ➕');
    }

    setIsQuestionModalOpen(false);
  };

  // Save Chapter Form
  const handleSaveChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChapterNameAr.trim()) return;

    addChapter(newChapterSubjectId, {
      nameAr: newChapterNameAr.trim(),
      nameEn: newChapterNameEn.trim() || newChapterNameAr.trim(),
    });

    showToast('تمت إضافة الباب الجديد بنجاح! 📖');
    setNewChapterNameAr('');
    setNewChapterNameEn('');
    setIsChapterModalOpen(false);
  };

  // Save Payment Settings
  const handleSavePaymentSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updatePaymentSettings(editingPayment);
    showToast('تم حفظ بيانات طرق الدفع بنجاح! 💳');
  };

  // Handle Grant Subscription
  const handleGrantSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grantForm.userEmail.trim()) {
      alert('يرجى إدخال البريد الإلكتروني للطالب');
      return;
    }

    grantSubscription({
      userEmail: grantForm.userEmail.trim(),
      userName: grantForm.userName.trim() || 'طالب مفعل يدوياً',
      planType: grantForm.planType,
      subjectId: grantForm.planType === 'single_subject' ? grantForm.subjectId : undefined,
      yearLevel: grantForm.planType === 'yearly_year' ? grantForm.yearLevel : undefined,
      durationDays: grantForm.durationDays || 30,
    });

    showToast(`تم تفعيل الاشتراك للطالب (${grantForm.userEmail}) بنجاح! 🎉`);
    setIsGrantModalOpen(false);
    setGrantForm({
      userEmail: '',
      userName: '',
      planType: 'monthly_all',
      subjectId: 'anatomy',
      yearLevel: 1,
      durationDays: 30,
    });
  };

  // Handle Create Code
  const handleCreateCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeForm.code.trim()) {
      alert('يرجى كتابة كود التفعيل');
      return;
    }

    createActivationCode({
      code: codeForm.code.trim().toUpperCase(),
      planType: codeForm.planType,
      subjectId: codeForm.planType === 'single_subject' ? codeForm.subjectId : undefined,
      yearLevel: codeForm.planType === 'yearly_year' ? codeForm.yearLevel : undefined,
      discountPercent: codeForm.discountPercent,
      durationDays: codeForm.durationDays,
      maxUses: codeForm.maxUses,
      description: codeForm.description || `كود خصم ${codeForm.discountPercent}%`,
      isActive: true,
    });

    showToast(`تم إنشاء كود التفعيل (${codeForm.code.toUpperCase()}) بنجاح! 🎟️`);
    setIsCodeModalOpen(false);
    setCodeForm({
      code: '',
      planType: 'monthly_all',
      subjectId: 'anatomy',
      yearLevel: 1,
      discountPercent: 100,
      durationDays: 30,
      maxUses: 100,
      description: '',
    });
  };

  // Export questions JSON
  const handleExport = () => {
    const data = JSON.stringify(questions, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `med-question-bank-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('تم تصدير بنك الأسئلة بنجاح! 📥');
  };

  // Bulk Import Questions from CSV
  const handleImportCsv = (e: React.FormEvent) => {
    e.preventDefault();
    if (!importCsvText.trim()) return;

    const subId = filterSubject !== 'all' ? filterSubject : 'anatomy';
    const subObj = subjects.find((s) => s.id === subId);
    const defaultChapter = subObj?.chapters[0]?.id || 'ch-1';

    const lines = importCsvText.trim().split('\n');
    let importedCount = 0;

    lines.forEach((line) => {
      // Support comma or tab separated
      const parts = (line.includes('\t') ? line.split('\t') : line.split(',')).map((p) => p.trim());
      if (parts.length >= 6) {
        const [text, opt0, opt1, opt2, opt3, correct, expl, diff, ref, img] = parts;
        addQuestion({
          subjectId: subId,
          chapterId: defaultChapter,
          type: 'mcq',
          text,
          options: [opt0, opt1, opt2, opt3],
          correctAnswer: Math.min(3, Math.max(0, parseInt(correct) || 0)),
          explanation: expl || 'شرح طبي معتمد ومفصل للإجابة الصحيحة والمرجع.',
          difficulty: (diff as Difficulty) || 'medium',
          reference: ref || 'امتحانات كليات الطب المصرية',
          university: 'cairo',
          year: 2024,
          imageUrl: img || undefined,
        });
        importedCount += 1;
      }
    });

    showToast(`تم استيراد ${importedCount} سؤال بنجاح وإضافتها لبنك الأسئلة! 📥`);
    setIsImportModalOpen(false);
    setImportCsvText('');
  };

  // Strict Admin Role Verification: Non-admins receive 403 Access Denied screen (No password form)
  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
        <div className="card p-8 text-center max-w-md w-full border-2 border-red-200 dark:border-red-900/40 rounded-3xl shadow-xl bg-white dark:bg-slate-900">
          <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-900/40 text-red-600 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-800 mb-3 inline-block">
            403 Forbidden - غير مصرح
          </span>
          <h1 className="text-2xl font-black mb-2 text-slate-900 dark:text-white">منطقة إدارية محمية</h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            هذه الصفحة مخصصة للمسؤولين فقط وتتطلب جلسة إدارية موثقة. لا يمكن الوصول إليها بالحسابات الطلابية أو حسابات الزوار.
          </p>
          <Link href="/" className="btn-primary w-full py-3 font-bold inline-block text-center">
            العودة للصفحة الرئيسية
          </Link>
        </div>
      </div>
    );
  }

  // Active Subscriptions Filter
  const filteredSubs = allSubscriptions.filter((sub) => {
    if (!subSearchQuery.trim()) return true;
    const q = subSearchQuery.toLowerCase();
    return (
      sub.userName.toLowerCase().includes(q) ||
      sub.userEmail.toLowerCase().includes(q) ||
      sub.planTitleAr.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8 px-4 sm:px-6 lg:px-8">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl text-sm font-bold border border-slate-700 animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Top Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-3xl">🛠️</span>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                لوحة تحكم إدارة بنك أسئلة الطب
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                إدارة كاملة لأسعار الاشتراكات، تفعيل الطلاب، والمحتوى الطبي لجميع المواد
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/pricing"
            target="_blank"
            className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>معاينة صفحة الاشتراكات</span>
          </Link>
          <button
            onClick={() => logout()}
            className="btn-ghost text-xs text-red-500 py-2 px-3"
          >
            تسجيل خروج
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto mb-8 border-b border-slate-200 dark:border-slate-800">
        <div className="flex overflow-x-auto gap-2 pb-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'overview'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>نظرة عامة وإحصائيات</span>
          </button>

          <button
            onClick={() => setActiveTab('plans')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'plans'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>الخطط والأسعار والدفع</span>
          </button>

          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'subscriptions'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>اشتراكات الطلاب ({allSubscriptions.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('codes')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'codes'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span>أكواد التفعيل والخصم ({activationCodes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('content')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'content'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>محتوى المواد والأسئلة ({questions.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'reports'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>بلاغات الأسئلة ({reportsList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('testimonials')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'testimonials'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-teal-500" />
            <span>آراء الطلاب ({testimonialsList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('payments')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'payments'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <CreditCard className="w-4 h-4 text-emerald-500" />
            <span>طلبات الدفع ({paymentsList.filter((p: any) => p.status === 'pending').length})</span>
          </button>

          <button
            onClick={() => { setActiveTab('security'); fetchSecurityData(); }}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'security'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-rose-500" />
            <span>الأمان ومكافحة السحب ({securityData.suspendedUsers.length})</span>
          </button>

          <button
            onClick={() => { setActiveTab('refunds'); fetchRefunds(); }}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'refunds'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <RotateCcw className="w-4 h-4 text-amber-500" />
            <span>طلبات الاسترجاع ({refundsList.filter((r) => r.status === 'pending').length})</span>
          </button>

          <button
            onClick={() => { setActiveTab('audit'); fetchContentAudit(); }}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'audit'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="w-4 h-4 text-indigo-500" />
            <span>تدقيق الصعوبة والمحتوى ({contentAuditData.imbalancedChaptersCount})</span>
          </button>

          <button
            onClick={() => { setActiveTab('videos'); fetchAdminVideos(); }}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'videos'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <VideoIcon className="w-4 h-4 text-rose-500" />
            <span>إدارة الفيديوهات والشروحات ({adminVideos.length})</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* ======================================================== */}
        {/* TAB 1: OVERVIEW */}
        {/* ======================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fade-in">
            {/* Top Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="card p-5 border-r-4 border-r-primary-500">
                <span className="text-xs text-slate-500 font-bold block mb-1">إجمالي الأسئلة النشطة</span>
                <div className="text-3xl font-black text-slate-900 dark:text-white">{questions.length}</div>
                <span className="text-[11px] text-green-600 font-bold mt-1 block">عبر 16 مادة دراسية</span>
              </div>

              <div className="card p-5 border-r-4 border-r-blue-500">
                <span className="text-xs text-slate-500 font-bold block mb-1">الاشتراكات النشطة</span>
                <div className="text-3xl font-black text-blue-600">{allSubscriptions.filter(s => s.status === 'active').length}</div>
                <span className="text-[11px] text-slate-500 mt-1 block">طالب مشترك ومفعل</span>
              </div>

              <div className="card p-5 border-r-4 border-r-green-500">
                <span className="text-xs text-slate-500 font-bold block mb-1">إجمالي الإيرادات المقدرة</span>
                <div className="text-3xl font-black text-green-600">
                  {allSubscriptions.reduce((acc, s) => acc + (s.pricePaid || 0), 0)} <span className="text-sm">ج.م</span>
                </div>
                <span className="text-[11px] text-green-600 font-bold mt-1 block">تحويلات مؤكدة</span>
              </div>

              <div className="card p-5 border-r-4 border-r-amber-500">
                <span className="text-xs text-slate-500 font-bold block mb-1">أكواد التفعيل النشطة</span>
                <div className="text-3xl font-black text-amber-600">{activationCodes.filter(c => c.isActive).length}</div>
                <span className="text-[11px] text-slate-500 mt-1 block">كوبون فعال للطلاب</span>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card p-6 bg-gradient-to-br from-primary-50 to-white dark:from-slate-900 dark:to-slate-900 border border-primary-200 dark:border-primary-800">
                <h3 className="font-bold text-base mb-2 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-primary-600" />
                  <span>إضافة سؤال جديد</span>
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  أضف أسئلة جديدة لأي مادة وباب مع الخيارات والشرح والتصنيف حسب الجامعة.
                </p>
                <button
                  onClick={() => { setActiveTab('content'); handleOpenAddQuestion(); }}
                  className="btn-primary text-xs py-2 px-3 w-full font-bold"
                >
                  ➕ فتح نموذج إضافة سؤال
                </button>
              </div>

              <div className="card p-6 bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-900 border border-blue-200 dark:border-blue-800">
                <h3 className="font-bold text-base mb-2 flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span>منح اشتراك لطالب</span>
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  قم بتفعيل باقة شاملة أو كورس محدد لطالب مباشرة بدون انتظار التحويل.
                </p>
                <button
                  onClick={() => { setActiveTab('subscriptions'); setIsGrantModalOpen(true); }}
                  className="btn-secondary text-xs py-2 px-3 w-full font-bold !border-blue-500 !text-blue-600"
                >
                  ⚡ منح اشتراك فوري
                </button>
              </div>

              <div className="card p-6 bg-gradient-to-br from-amber-50 to-white dark:from-slate-900 dark:to-slate-900 border border-amber-200 dark:border-amber-800">
                <h3 className="font-bold text-base mb-2 flex items-center gap-2">
                  <Tag className="w-5 h-5 text-amber-600" />
                  <span>توليد كود تفعيل</span>
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  أنشئ كوبونات خصم أو أكواد تفعيل مجانية 100% لتوزيعها على الطلاب.
                </p>
                <button
                  onClick={() => { setActiveTab('codes'); setIsCodeModalOpen(true); }}
                  className="btn-secondary text-xs py-2 px-3 w-full font-bold !border-amber-500 !text-amber-600"
                >
                  🎟️ إنشاء كود جديد
                </button>
              </div>
            </div>

            {/* Analytics Section: Most Practiced Subjects & Most Missed Questions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Most Practiced Subjects */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-teal-600" />
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">المواد الأكثر استخداماً وتدريباً</h3>
                  </div>
                  <span className="text-[11px] bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 font-bold px-2 py-0.5 rounded-full">
                    إحصائيات تفاعلية
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  ترتيب المواد الطبية حسب عدد الأسئلة المحلولة ومعدل إقبال طلاب الكليات المصرية:
                </p>

                <div className="space-y-3.5">
                  {mostPracticedSubjects.map((sub, idx) => {
                    const maxVal = mostPracticedSubjects[0]?.solvedCount || 1000;
                    const percent = Math.min(100, Math.round((sub.solvedCount / maxVal) * 100));

                    return (
                      <div key={sub.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="font-black text-slate-400 text-xs w-4">#{idx + 1}</span>
                            <span className="text-lg">{sub.icon}</span>
                            <span className="font-bold text-slate-900 dark:text-white">{sub.nameAr}</span>
                            <span className="text-[11px] text-slate-400">({sub.nameEn})</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-teal-600 text-xs">{sub.solvedCount} سؤال</span>
                            <button
                              onClick={() => {
                                setFilterSubject(sub.id);
                                setActiveTab('content');
                              }}
                              className="text-[10px] text-primary-600 hover:underline"
                            >
                              إدارة
                            </button>
                          </div>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-teal-500 to-primary-600 h-full rounded-full transition-all duration-500"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Most Missed Questions */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-amber-500" />
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">الأسئلة الأكثر خطأً بين الطلاب</h3>
                  </div>
                  <span className="text-[11px] bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 font-bold px-2 py-0.5 rounded-full">
                    تحتاج تركيز
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  أسئلة الامتحانات ذات معدل الخطأ الأعلى في سجلات المراجعة المتباعدة:
                </p>

                <div className="space-y-3">
                  {mostMissedQuestions.map((q) => {
                    const sub = subjects.find((s) => s.id === q.subjectId);

                    return (
                      <div
                        key={q.id}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-slate-300 transition-all flex items-start justify-between gap-3"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                              {q.id}
                            </span>
                            <span className="text-[11px] font-bold text-primary-600">{sub?.icon} {sub?.nameAr}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${getDifficultyColor(q.difficulty)}`}>
                              {getDifficultyLabel(q.difficulty, 'ar', q.difficultySource || 'heuristic')}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">
                            {q.text}
                          </p>
                        </div>

                        <button
                          onClick={() => handleOpenEditById(q.id)}
                          className="btn-ghost text-xs py-1.5 px-2.5 text-blue-600 flex items-center gap-1 flex-shrink-0"
                          title="تعديل السؤال"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>فحص</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Reset to Original Questions Button (Safe Rollback) */}
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-slate-500">
                تلميح: جميع التعديلات والإضافات تُحفظ تلقائياً في المتصفح. يمكنك استعادة الأسئلة الأصلية (الـ 3,200 الأساسية) في أي وقت.
              </span>
              <button
                onClick={() => {
                  if (confirm('هل أنت متأكد من استعادة بنك الأسئلة الأصلي؟')) {
                    resetToOriginalQuestions();
                    showToast('تمت استعادة الأسئلة الأصلية بنجاح!');
                  }
                }}
                className="btn-ghost text-xs text-slate-500 hover:text-red-500 flex items-center gap-1 whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>استعادة الأسئلة الأصلية</span>
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: PLANS & PRICING */}
        {/* ======================================================== */}
        {activeTab === 'plans' && (
          <div className="space-y-8 animate-fade-in">
            {/* Core Plans Pricing */}
            <div className="card p-6">
              <h3 className="font-bold text-lg mb-2">💳 التحكم في أسعار الباقات الرئيسية</h3>
              <p className="text-xs text-slate-500 mb-6">
                يمكنك هنا تغيير سعر أي اشتراك ليظهر فوراً لجميع الطلاب في صفحة الأسعار.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => (
                  <div key={plan.id} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm">{plan.titleAr}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${plan.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {plan.isActive ? 'نشط' : 'معطل'}
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">
                        السعر الحالي (بالجنيه المصري):
                      </label>
                      <input
                        type="number"
                        value={plan.price}
                        onChange={(e) => updatePlanPrice(plan.id, parseInt(e.target.value) || 0)}
                        className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">
                        السعر الأصلي المشطوب (قبل الخصم):
                      </label>
                      <input
                        type="number"
                        value={plan.originalPrice || 0}
                        onChange={(e) => updatePlanPrice(plan.id, plan.price, parseInt(e.target.value) || 0)}
                        className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-400"
                      />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => togglePlanActive(plan.id)}
                        className="btn-ghost text-xs w-full"
                      >
                        {plan.isActive ? 'تعطيل الباقة' : 'تفعيل الباقة'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Individual Subjects Pricing & Free Trial */}
            <div className="card p-6">
              <h3 className="font-bold text-lg mb-2">📚 تسعير المواد منفردة والتجربة المجانية</h3>
              <p className="text-xs text-slate-500 mb-6">
                حدد سعراً مخصصاً لكل كورس منفرد، أو عدّل عدد الأسئلة المفتوحة للتجربة المجانية قبل الاشتراك.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                      <th className="py-2.5 px-3">المادة</th>
                      <th className="py-2.5 px-3">الفرقة</th>
                      <th className="py-2.5 px-3">السعر المنفرد (ج.م)</th>
                      <th className="py-2.5 px-3">أسئلة التجربة المجانية</th>
                      <th className="py-2.5 px-3">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {subjects.map((sub) => {
                      const currentPrice = subjectPricing[sub.id]?.customPrice ?? 59;
                      const freeTrialCount = subjectPricing[sub.id]?.freeTrialQuestionsCount ?? 5;

                      return (
                        <tr key={sub.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                          <td className="py-2.5 px-3 font-bold flex items-center gap-2">
                            <span>{sub.icon}</span>
                            <span>{sub.nameAr}</span>
                            <span className="text-[11px] text-slate-400">({sub.nameEn})</span>
                          </td>
                          <td className="py-2.5 px-3">الفرقة {sub.yearLevel}</td>
                          <td className="py-2.5 px-3">
                            <input
                              type="number"
                              value={currentPrice}
                              onChange={(e) => updateSubjectPrice(sub.id, parseInt(e.target.value) || 0)}
                              className="w-24 p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold"
                            />
                          </td>
                          <td className="py-2.5 px-3">
                            <input
                              type="number"
                              value={freeTrialCount}
                              onChange={(e) => updateSubjectFreeTrialCount(sub.id, parseInt(e.target.value) || 0)}
                              className="w-20 p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                            />
                            <span className="mr-1 text-slate-400">سؤال</span>
                          </td>
                          <td className="py-2.5 px-3">
                            <button
                              onClick={() => showToast(`تم حفظ إعدادات مادة ${sub.nameAr}!`)}
                              className="text-primary-600 hover:underline font-bold"
                            >
                              حفظ
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Payment Methods & Instructions Editor */}
            <div className="card p-6">
              <h3 className="font-bold text-lg mb-2">📱 بيانات وسائل الدفع والتحويل</h3>
              <p className="text-xs text-slate-500 mb-6">
                أرقام المحافظ والحسابات التي تظهر للطالب أثناء عملية الاشتراك.
              </p>

              <form onSubmit={handleSavePaymentSettings} className="space-y-4 max-w-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">رقم فودافون كاش / المحفظة:</label>
                    <input
                      type="text"
                      value={editingPayment.vodafoneCashNumber}
                      onChange={(e) => setEditingPayment({ ...editingPayment, vodafoneCashNumber: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono ltr-text"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">عنوان إنستاباي (InstaPay):</label>
                    <input
                      type="text"
                      value={editingPayment.instaPayAddress}
                      onChange={(e) => setEditingPayment({ ...editingPayment, instaPayAddress: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono ltr-text"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">كود خدمة فوري:</label>
                    <input
                      type="text"
                      value={editingPayment.fawryServiceNumber}
                      onChange={(e) => setEditingPayment({ ...editingPayment, fawryServiceNumber: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono ltr-text"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">رقم الدعم الفني عبر واتساب:</label>
                    <input
                      type="text"
                      value={editingPayment.supportWhatsApp}
                      onChange={(e) => setEditingPayment({ ...editingPayment, supportWhatsApp: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono ltr-text"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">تعليمات التحويل للطالب:</label>
                  <textarea
                    rows={2}
                    value={editingPayment.transferInstructionsAr}
                    onChange={(e) => setEditingPayment({ ...editingPayment, transferInstructionsAr: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>

                <button type="submit" className="btn-primary text-xs py-2.5 px-6 font-bold flex items-center gap-1.5">
                  <Save className="w-4 h-4" />
                  <span>حفظ بيانات الدفع</span>
                </button>
              </form>
            </div>

            {/* Site Settings & Credibility Toggles (Requirement 6) */}
            <div className="card p-6 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 mb-2">
                <Settings className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">التحكم في مصداقية وأقسام الصفحة الرئيسية</h3>
              </div>
              <p className="text-xs text-slate-500 mb-6">
                يمكنك هنا إظهار أو إخفاء أقسام التدقيق الأكاديمي والمصادر بحسب رغبتك وسياسة المنصة:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">قسم الاعتماد والتدقيق الأكاديمي</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">يعرض مراجع Robbins, Guyton والتدقيق الثلاثي بالرئيسية</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleSetting('academicClaimsVisible')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      siteSettings.academicClaimsVisible
                        ? 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300'
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {siteSettings.academicClaimsVisible ? 'مفعّل ويظهر' : 'مخفي حالياً'}
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">قسم مصادر الأسئلة والجامعات المصرية</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">يعرض أسماء كليات قصر العيني وعين شمس والإسكندرية</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleSetting('sourcesSectionVisible')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      siteSettings.sourcesSectionVisible
                        ? 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300'
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {siteSettings.sourcesSectionVisible ? 'مفعّل ويظهر' : 'مخفي حالياً'}
                  </button>
                </div>

                <div className="md:col-span-2 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span>سياسة ظهور واعتماد الأسئلة للطلاب</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary-100 dark:bg-primary-950 text-primary-700 dark:text-primary-300 font-normal">
                          الشفافية الأكاديمية
                        </span>
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1">
                        اختر ما إذا كان الطالب يرى فقط الأسئلة المعتمدة بشرياً، أم تتاح كافة الأسئلة مع شارة "قيد المراجعة الطبية" وتنبيه قبل الدفع:
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleUpdateVisibilityMode('approved_only')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          (siteSettings.questionVisibilityMode || 'show_all_with_badge') === 'approved_only'
                            ? 'bg-primary-600 text-white shadow-sm'
                            : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        إظهار المعتمد فقط (Approved Only)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUpdateVisibilityMode('show_all_with_badge')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          (siteSettings.questionVisibilityMode || 'show_all_with_badge') === 'show_all_with_badge'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        إظهار الكل مع شارة "قيد المراجعة" + تنبيه الدفع
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: STUDENT SUBSCRIPTIONS */}
        {/* ======================================================== */}
        {activeTab === 'subscriptions' && (
          <div className="space-y-6 animate-fade-in">
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-bold text-lg">👥 إدارة وتفعيل اشتراكات الطلاب</h3>
                  <p className="text-xs text-slate-500">قائمة بجميع المشتركين مع صلاحيات التمديد والإلغاء والتفعيل المباشر.</p>
                </div>

                <button
                  onClick={() => setIsGrantModalOpen(true)}
                  className="btn-primary text-xs py-2.5 px-4 font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>منح اشتراك لطالب جديد</span>
                </button>
              </div>

              {/* Search */}
              <div className="relative mb-4">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="ابحث باسم الطالب أو البريد الإلكتروني أو نوع الباقة..."
                  value={subSearchQuery}
                  onChange={(e) => setSubSearchQuery(e.target.value)}
                  className="w-full pr-10 pl-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              {/* Subscriptions Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                      <th className="py-3 px-3">الطالب</th>
                      <th className="py-3 px-3">نوع الباقة</th>
                      <th className="py-3 px-3">طريقة الدفع</th>
                      <th className="py-3 px-3">تاريخ الانتهاء</th>
                      <th className="py-3 px-3">الحالة</th>
                      <th className="py-3 px-3">إجراءات الإدارة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredSubs.map((sub) => (
                      <tr key={sub.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                        <td className="py-3 px-3">
                          <div className="font-bold text-slate-900 dark:text-white">{sub.userName}</div>
                          <div className="text-[11px] text-slate-400 font-mono">{sub.userEmail}</div>
                        </td>
                        <td className="py-3 px-3 font-semibold text-primary-600 dark:text-primary-400">
                          {sub.planTitleAr}
                        </td>
                        <td className="py-3 px-3">
                          <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full text-[10px] font-mono">
                            {sub.paymentMethod}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-mono">
                          {new Date(sub.endDate).toLocaleDateString('ar-EG')}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            sub.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {sub.status === 'active' ? 'نشط ✅' : 'ملغي ❌'}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => { extendSubscription(sub.id, 30); showToast('تم تمديد الاشتراك 30 يوماً!'); }}
                              className="text-primary-600 hover:underline font-bold"
                            >
                              +30 يوم
                            </button>
                            <span className="text-slate-300">|</span>
                            {sub.status === 'active' ? (
                              <button
                                onClick={() => { revokeSubscription(sub.id); showToast('تم إلغاء الاشتراك.'); }}
                                className="text-red-500 hover:underline"
                              >
                                إلغاء
                              </button>
                            ) : (
                              <button
                                onClick={() => { extendSubscription(sub.id, 30); showToast('تم إعادة تفعيل الاشتراك!'); }}
                                className="text-green-600 hover:underline"
                              >
                                إعادة تفعيل
                              </button>
                            )}
                            <span className="text-slate-300">|</span>
                            <button
                              onClick={() => handleOpenResetDeviceModal(sub.userId, sub.userName)}
                              className="text-amber-600 hover:underline flex items-center gap-1 font-bold"
                              title="إعادة ضبط أجهزة الطالب وإلغاء قفل التبديل"
                            >
                              <Smartphone className="w-3.5 h-3.5" />
                              <span>أجهزة الطالب</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: ACTIVATION CODES */}
        {/* ======================================================== */}
        {activeTab === 'codes' && (
          <div className="space-y-6 animate-fade-in">
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-bold text-lg">🎟️ أكواد التفعيل والخصم (Coupons & Codes)</h3>
                  <p className="text-xs text-slate-500">أنشئ أكواداً للجامعات أو الطلاب لتفعيل الاشتراكات بخصومات أو مجاناً 100%.</p>
                </div>

                <button
                  onClick={() => setIsCodeModalOpen(true)}
                  className="btn-primary text-xs py-2.5 px-4 font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>إنشاء كود تفعيل جديد</span>
                </button>
              </div>

              {/* Codes Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activationCodes.map((codeItem) => (
                  <div key={codeItem.code} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-base font-black font-mono tracking-wider text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950 px-2.5 py-1 rounded-xl">
                        {codeItem.code}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${codeItem.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {codeItem.isActive ? 'مفعل' : 'معطل'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mb-3">
                      {codeItem.description || `خصم ${codeItem.discountPercent}%`}
                    </p>

                    <div className="text-[11px] text-slate-500 space-y-1 mb-4 border-t border-slate-200 dark:border-slate-800 pt-2">
                      <div className="flex justify-between">
                        <span>الخصم:</span>
                        <strong className="text-green-600">{codeItem.discountPercent === 100 ? 'مجاني بالكامل (100%)' : `${codeItem.discountPercent}%`}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>المدة:</span>
                        <span>{codeItem.durationDays} يوم</span>
                      </div>
                      <div className="flex justify-between">
                        <span>الاستخدامات:</span>
                        <span>{codeItem.usedCount} من {codeItem.maxUses}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => { toggleActivationCode(codeItem.code); showToast('تم تحديث حالة الكود'); }}
                        className="btn-ghost text-xs flex-1 py-1"
                      >
                        {codeItem.isActive ? 'تعطيل' : 'تفعيل'}
                      </button>
                      <button
                        onClick={() => { deleteActivationCode(codeItem.code); showToast('تم حذف الكود'); }}
                        className="text-red-500 hover:text-red-700 text-xs px-2"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 5: CONTENT & QUESTIONS EDITOR */}
        {/* ======================================================== */}
        {activeTab === 'content' && (
          <div className="space-y-6 animate-fade-in">
            {/* Action Bar */}
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-bold text-lg">📚 إدارة محتوى المواد والأسئلة</h3>
                  <p className="text-xs text-slate-500">
                    أضف أو عدّل أو احذف أي سؤال من بنك الـ {questions.length} سؤال، وأدر الفصول والأبواب.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleOpenAddQuestion}
                    className="btn-primary text-xs py-2 px-3.5 font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>إضافة سؤال جديد</span>
                  </button>

                  <button
                    onClick={() => setIsChapterModalOpen(true)}
                    className="btn-secondary text-xs py-2 px-3 font-bold flex items-center gap-1.5"
                  >
                    <Layers className="w-4 h-4" />
                    <span>إضافة باب لمادة</span>
                  </button>

                  <button
                    onClick={handleExport}
                    className="btn-ghost text-xs py-2 px-3 flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>تصدير (JSON)</span>
                  </button>

                  <button
                    onClick={() => setIsImportModalOpen(true)}
                    className="btn-secondary text-xs py-2 px-3 font-bold flex items-center gap-1.5 !border-teal-500 !text-teal-600"
                  >
                    <Upload className="w-4 h-4" />
                    <span>استيراد جماعي (CSV/Excel)</span>
                  </button>
                </div>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                {/* Subject Filter */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">تصفية حسب المادة:</label>
                  <select
                    value={filterSubject}
                    onChange={(e) => {
                      setFilterSubject(e.target.value);
                      setFilterChapter('all');
                      setCurrentPage(1);
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
                  >
                    <option value="all">كل المواد (الـ 16 مادة)</option>
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.icon} {s.nameAr} ({s.nameEn})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Chapter Filter */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">تصفية حسب الباب:</label>
                  <select
                    value={filterChapter}
                    onChange={(e) => { setFilterChapter(e.target.value); setCurrentPage(1); }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
                  >
                    <option value="all">كل الأبواب</option>
                    {currentSubjectObj?.chapters.map((ch) => (
                      <option key={ch.id} value={ch.id}>{ch.nameAr}</option>
                    ))}
                  </select>
                </div>

                {/* Search query */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">بحث في نص السؤال:</label>
                  <div className="relative">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="كلمة من السؤال..."
                      value={searchQuery}
                      onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                      className="w-full pr-9 pl-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-500 mb-3 flex items-center justify-between">
                <div>
                  تم العثور على <strong>{totalServerQuestions}</strong> سؤال
                </div>
                {isLoadingServerQuestions && (
                  <div className="text-teal-600 dark:text-teal-400 text-xs flex items-center gap-1.5 animate-pulse font-medium">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>جارٍ تحديث الأسئلة...</span>
                  </div>
                )}
              </div>

              {/* Questions List */}
              <div className="space-y-2.5">
                {paginatedQuestions.map((q) => {
                  const sub = subjects.find((s) => s.id === q.subjectId);
                  const isExpanded = expandedQuestion === q.id;

                  return (
                    <div key={q.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 transition-all">
                      <div className="flex items-start gap-3 justify-between">
                        <button
                          onClick={() => setExpandedQuestion(isExpanded ? null : q.id)}
                          className="flex-1 text-right"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-mono text-slate-400 font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                              {q.id}
                            </span>
                            <span className="text-xs font-bold text-primary-600">{sub?.icon} {sub?.nameAr}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full ${getDifficultyColor(q.difficulty)}`}>
                              {getDifficultyLabel(q.difficulty, 'ar', q.difficultySource || 'heuristic')}
                            </span>
                            {q.reviewedBy ? (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
                                ✓ معتمد: {q.reviewedBy}
                              </span>
                            ) : (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-medium">
                                لم يُوثق بشرياً
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">
                            {q.text}
                          </p>
                        </button>

                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          <button
                            onClick={() => handleOpenReviewQuestion(q)}
                            className={`p-1.5 rounded-lg transition-colors ${
                              q.reviewedBy
                                ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100'
                                : 'text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                            }`}
                            title={q.reviewedBy ? `توثيق المراجعة: ${q.reviewedBy}` : 'توثيق واعتماد المراجعة الطبية'}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenEditQuestion(q)}
                            className="p-1.5 rounded-lg text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40"
                            title="تعديل السؤال"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`هل أنت متأكد من حذف السؤال رقم (${q.id})؟`)) {
                                deleteQuestion(q.id);
                                showToast('تم حذف السؤال.');
                              }
                            }}
                            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40"
                            title="حذف السؤال"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setExpandedQuestion(isExpanded ? null : q.id)}
                            className="p-1.5 text-slate-400"
                          >
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {/* Expanded View */}
                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs space-y-3 animate-fade-in">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, i) => (
                              <div
                                key={i}
                                className={`p-2.5 rounded-xl border text-xs ${
                                  i === q.correctAnswer
                                    ? 'bg-green-50 dark:bg-green-950/40 border-green-300 dark:border-green-800 text-green-800 dark:text-green-300 font-bold'
                                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                                }`}
                              >
                                {['أ', 'ب', 'ج', 'د'][i]}. {opt} {i === q.correctAnswer && '✅ (الإجابة الصحيحة)'}
                              </div>
                            ))}
                          </div>

                          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-slate-700 dark:text-slate-300">
                            <strong>الشرح الطبي:</strong> {q.explanation}
                          </div>

                          <div className="flex flex-wrap gap-4 text-[11px] text-slate-500">
                            <span>المرجع: {q.reference || 'غير محدد'}</span>
                            <span>الجامعة: {q.university || 'عام'}</span>
                            <span>السنة: {q.year || '2024'}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="text-xs font-bold">
                    صفحة {currentPage} من {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 6: QUESTION REPORTS */}
        {/* ======================================================== */}
        {activeTab === 'reports' && (
          <div className="space-y-6 animate-fade-in">
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-500" />
                    <h3 className="font-bold text-lg">بلاغات وملاحظات الطلاب على الأسئلة</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    مراجعة البلاغات المرسلة من الطلاب أثناء جلسات التدريب والامتحانات للتدقيق الطبي والتصحيح الفوري.
                  </p>
                </div>

                {/* Filter Status Pills */}
                <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl text-xs font-bold">
                  {(['all', 'pending', 'reviewed', 'resolved'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setReportFilter(st)}
                      className={`px-3 py-1.5 rounded-lg transition-all ${
                        reportFilter === st
                          ? 'bg-white dark:bg-slate-900 text-primary-600 shadow-sm'
                          : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {st === 'all' && `الكل (${reportsList.length})`}
                      {st === 'pending' && `جديدة (${reportsList.filter((r) => r.status === 'pending').length})`}
                      {st === 'reviewed' && `تم التدقيق (${reportsList.filter((r) => r.status === 'reviewed').length})`}
                      {st === 'resolved' && `محلولة (${reportsList.filter((r) => r.status === 'resolved').length})`}
                    </button>
                  ))}
                </div>
              </div>

              {filteredReports.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <span className="text-4xl block mb-2">🎉</span>
                  <p className="font-bold text-sm">لا توجد بلاغات في هذه الفئة حالياً</p>
                  <p className="text-xs text-slate-500 mt-1">بنك الأسئلة مدقق ومحدث وفقاً لأحدث المراجع الطبية.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredReports.map((report) => {
                    const qObj = questions.find((q) => q.id === report.questionId);
                    const subObj = subjects.find((s) => s.id === report.subjectId);

                    return (
                      <div
                        key={report.id}
                        className={`rounded-2xl border p-5 transition-all ${
                          report.status === 'pending'
                            ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/60'
                            : report.status === 'reviewed'
                            ? 'bg-blue-50/40 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/60'
                            : 'bg-green-50/40 dark:bg-green-950/20 border-green-200 dark:border-green-800/60'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                              {report.questionId}
                            </span>
                            <span className="text-xs font-bold text-primary-600">
                              {subObj?.icon} {subObj?.nameAr || report.subjectId}
                            </span>
                            <span className="text-xs bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold px-2 py-0.5 rounded-full">
                              {getReasonLabel(report.reason)}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                                report.status === 'pending'
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300'
                                  : report.status === 'reviewed'
                                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300'
                                  : 'bg-green-100 text-green-800 dark:bg-green-900/60 dark:text-green-300'
                              }`}
                            >
                              {report.status === 'pending' && '⏳ قيد المراجعة'}
                              {report.status === 'reviewed' && '👁️ تم التدقيق'}
                              {report.status === 'resolved' && '✅ تم التصحيح'}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {new Date(report.createdAt).toLocaleDateString('ar-EG', {
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>
                        </div>

                        {/* Student details */}
                        <div className="text-xs text-slate-600 dark:text-slate-400 mb-2">
                          بواسطة: <strong className="text-slate-800 dark:text-slate-200">{report.userName}</strong> ({report.userEmail})
                        </div>

                        {/* Report Note */}
                        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 mb-3">
                          <strong className="block text-slate-400 mb-1">تفاصيل وملاحظة الطالب:</strong>
                          <p className="whitespace-pre-wrap">{report.details}</p>
                        </div>

                        {/* Question Snippet if available */}
                        {qObj && (
                          <div className="text-xs text-slate-500 bg-slate-100/70 dark:bg-slate-900/40 p-2.5 rounded-lg mb-3">
                            <span className="font-bold text-slate-700 dark:text-slate-300">نص السؤال الحالي: </span>
                            {qObj.text}
                          </div>
                        )}

                        {/* Action buttons */}
                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                          {qObj && (
                            <button
                              onClick={() => handleOpenEditById(report.questionId)}
                              className="btn-primary text-xs py-1.5 px-3 font-bold flex items-center gap-1.5"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              <span>تعديل السؤال في البنك</span>
                            </button>
                          )}

                          {report.status !== 'reviewed' && (
                            <button
                              onClick={() => handleUpdateReport(report.id, 'reviewed')}
                              className="btn-secondary text-xs py-1.5 px-3 font-bold text-blue-600 !border-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/40"
                            >
                              👁️ تعليم كمراجع
                            </button>
                          )}

                          {report.status !== 'resolved' && (
                            <button
                              onClick={() => handleUpdateReport(report.id, 'resolved')}
                              className="btn-secondary text-xs py-1.5 px-3 font-bold text-green-600 !border-green-300 hover:bg-green-50 dark:hover:bg-green-950/40 flex items-center gap-1"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                              <span>تم الحل والتحديث</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 7: STUDENT TESTIMONIALS */}
        {/* ======================================================== */}
        {activeTab === 'testimonials' && (
          <div className="space-y-6 animate-fade-in">
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-teal-600" />
                    <h3 className="font-bold text-lg">إدارة آراء وتجارب طلاب الطب</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    التحكم في الآراء والتقييمات التي تظهر في قسم الثقة وآراء الطلاب بالصفحة الرئيسية.
                  </p>
                </div>

                <button
                  onClick={() => setIsTestimonialModalOpen(true)}
                  className="btn-primary text-xs py-2.5 px-4 font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة رأي طالب جديد</span>
                </button>
              </div>

              {testimonialsList.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <span className="text-4xl block mb-2">💬</span>
                  <p className="font-bold text-sm">لا توجد آراء مسجلة حتى الآن</p>
                  <button
                    onClick={() => setIsTestimonialModalOpen(true)}
                    className="btn-primary text-xs py-2 px-4 mt-3"
                  >
                    أضف أول رأي لطالب
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {testimonialsList.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div>
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                              <span>{t.name}</span>
                              <span className="text-amber-500 flex">
                                {Array.from({ length: t.rating || 5 }).map((_, i) => (
                                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                ))}
                              </span>
                            </h4>
                            <p className="text-[11px] text-slate-500">
                              {t.university} • الفرقة {t.yearLevel}
                            </p>
                            {t.scoreHighlight && (
                              <span className="inline-block mt-1 text-[10px] bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300 font-bold px-2 py-0.5 rounded-md">
                                🏆 {t.scoreHighlight}
                              </span>
                            )}
                          </div>

                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              t.isApproved
                                ? 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300'
                                : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                            }`}
                          >
                            {t.isApproved ? 'معتمد بالرئيسية' : 'مخفي / مسودة'}
                          </span>
                        </div>

                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                          &quot;{t.quoteAr}&quot;
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                        <button
                          onClick={() => handleToggleTestimonial(t.id)}
                          className={`font-bold hover:underline ${
                            t.isApproved ? 'text-amber-600' : 'text-green-600'
                          }`}
                        >
                          {t.isApproved ? 'إخفاء من الصفحة الرئيسية' : 'إظهار في الصفحة الرئيسية'}
                        </button>

                        <button
                          onClick={() => handleDeleteTestimonial(t.id)}
                          className="text-red-500 hover:text-red-700 flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>حذف</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 8: MANUAL PAYMENTS & TRANSFERS REVIEW */}
        {/* ======================================================== */}
        {activeTab === 'payments' && (
          <div className="space-y-6 animate-fade-in">
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-bold text-lg">طلبات الدفع والتحويل اليدوي</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    مراجعة تحويلات فودافون كاش وإنستاباي وفوري واعتماد تفعيل اشتراكات الطلاب بضغطة واحدة.
                  </p>
                </div>

                <div className="text-xs font-bold bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl">
                  قيد المراجعة: <strong className="text-amber-600">{paymentsList.filter((p: any) => p.status === 'pending').length}</strong> طلب
                </div>
              </div>

              {paymentsList.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <span className="text-4xl block mb-2">💸</span>
                  <p className="font-bold text-sm">لا توجد طلبات دفع جديدة حالياً</p>
                  <p className="text-xs text-slate-500 mt-1">أي طلب تحويل يرسله الطالب سيظهر هنا مباشرة للمراجعة والاعتماد.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {paymentsList.map((payment: any) => (
                    <div
                      key={payment.id}
                      className={`rounded-2xl border p-5 transition-all ${
                        payment.status === 'pending'
                          ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/60'
                          : payment.status === 'completed'
                          ? 'bg-green-50/40 dark:bg-green-950/20 border-green-200 dark:border-green-800/60'
                          : 'bg-red-50/40 dark:bg-red-950/20 border-red-200 dark:border-red-800/60'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white">{payment.userName}</h4>
                            <span className="text-xs text-slate-500 font-mono">({payment.userEmail})</span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            الباقة: <strong>{payment.planType === 'monthly_all' ? 'الباقة الشهرية الشاملة' : payment.planType === 'yearly_year' ? `باقة السنة ${payment.yearLevel}` : `كورس ${payment.subjectId}`}</strong>
                            {' • '}المبلغ: <strong className="text-primary-600 font-black">{payment.amount} ج.م</strong>
                            {' • '}الوسيلة: <strong className="uppercase">{payment.method}</strong>
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                              payment.status === 'pending'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300'
                                : payment.status === 'completed'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/60 dark:text-green-300'
                                : 'bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-300'
                            }`}
                          >
                            {payment.status === 'pending' && '⏳ قيد المراجعة'}
                            {payment.status === 'completed' && '✅ تم الاعتماد والتفعيل'}
                            {payment.status === 'rejected' && '❌ مرفوض'}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {new Date(payment.createdAt).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>

                      {/* Transfer Reference / Sender details */}
                      <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 mb-3 flex flex-wrap gap-4">
                        {payment.senderNumber && (
                          <span>رقم المحول منه: <strong className="font-mono text-primary-600">{payment.senderNumber}</strong></span>
                        )}
                        {payment.transferRef && (
                          <span>كود العملية / المرجع: <strong className="font-mono text-primary-600">{payment.transferRef}</strong></span>
                        )}
                        {payment.proofImageUrl && (
                          <a href={payment.proofImageUrl} target="_blank" rel="noreferrer" className="text-teal-600 hover:underline font-bold">
                            🔍 معاينة صورة إيصال التحويل
                          </a>
                        )}
                      </div>

                      {/* Actions */}
                      {payment.status === 'pending' && (
                        <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                          <button
                            onClick={() => handleReviewPayment(payment.id, 'completed')}
                            className="btn-primary text-xs py-1.5 px-3.5 font-bold flex items-center gap-1.5"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>اعتماد التحويل وتفعيل الاشتراك فوراً</span>
                          </button>

                          <button
                            onClick={() => {
                              if (confirm('هل أنت متأكد من رفض هذا الطلب؟')) {
                                handleReviewPayment(payment.id, 'rejected');
                              }
                            }}
                            className="btn-ghost text-xs py-1.5 px-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40"
                          >
                            رفض الطلب
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB: SECURITY & ANTI-SCRAPING */}
        {/* ======================================================== */}
        {activeTab === 'security' && (
          <div className="space-y-6 animate-fade-in">
            {/* Header info */}
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-rose-600" />
                    <h3 className="font-bold text-lg">الأمان ومكافحة السحب الآلي للأسئلة</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    مراقبة وتتبع الحسابات المشبوهة، والإيقاف التلقائي لمحاولات السحب (&gt;20 سؤال خلال 10 ثوان)، ومراقبة أكثر الحسابات استهلاكاً للـ API.
                  </p>
                </div>

                <button
                  onClick={fetchSecurityData}
                  className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>تحديث السجلات</span>
                </button>
              </div>

              {/* Security Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50">
                  <span className="text-xs text-rose-700 dark:text-rose-300 font-bold block mb-1">الحسابات الموقوفة حالياً</span>
                  <div className="text-2xl font-black text-rose-600">{securityData.suspendedUsers.length}</div>
                  <span className="text-[11px] text-rose-500 mt-1 block">نشاط غير بشري مشبوه</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <span className="text-xs text-slate-500 font-bold block mb-1">السقف اليومي للاشتراك</span>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">400 سؤال/يوم</div>
                  <span className="text-[11px] text-slate-500 mt-1 block">20 سؤال/يوم للتجربة</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <span className="text-xs text-slate-500 font-bold block mb-1">حساس كشف السحب السريع</span>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">&gt; 20 في 10s</div>
                  <span className="text-[11px] text-slate-500 mt-1 block">إيقاف فوري + تنبيه للمسؤول</span>
                </div>
              </div>
            </div>

            {/* Suspended Accounts Table */}
            <div className="card p-6">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <UserX className="w-4 h-4 text-rose-600" />
                <span>قائمة الحسابات الموقوفة وتنبيهات الإدارة</span>
              </h4>

              {securityData.suspendedUsers.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <Shield className="w-10 h-10 mx-auto text-emerald-500 mb-2 opacity-80" />
                  <p className="font-bold text-sm text-slate-700 dark:text-slate-300">لا توجد حسابات موقوفة حالياً</p>
                  <p className="text-xs text-slate-500 mt-1">كافة الحسابات تعمل ضمن المعدلات الطبيعية والآمنة.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                        <th className="py-2.5 px-3">الطالب</th>
                        <th className="py-2.5 px-3">سبب الإيقاف</th>
                        <th className="py-2.5 px-3">تاريخ الإيقاف</th>
                        <th className="py-2.5 px-3">الإجراء</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {securityData.suspendedUsers.map(({ user, alert }) => (
                        <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                          <td className="py-3 px-3">
                            <div className="font-bold text-slate-900 dark:text-white">{user.name}</div>
                            <div className="text-[11px] text-slate-400">{user.email}</div>
                          </td>
                          <td className="py-3 px-3 font-semibold text-rose-600">
                            {user.suspensionReason || alert?.reason || 'اشتباه سحب آلي'}
                          </td>
                          <td className="py-3 px-3 text-slate-500">
                            {user.suspendedAt ? new Date(user.suspendedAt).toLocaleString('ar-EG') : 'الآن'}
                          </td>
                          <td className="py-3 px-3">
                            <button
                              onClick={() => handleUnsuspendUser(user.id)}
                              className="btn-primary text-xs py-1.5 px-3 font-bold bg-emerald-600 hover:bg-emerald-700 flex items-center gap-1"
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              <span>رفع الإيقاف</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Top API Consumers */}
            <div className="card p-6">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary-600" />
                <span>أعلى الحسابات استهلاكاً للـ API وفحص الأسئلة</span>
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                      <th className="py-2.5 px-3">المستخدم</th>
                      <th className="py-2.5 px-3">الكلية والفرقة</th>
                      <th className="py-2.5 px-3 text-center">الأسئلة اليوم</th>
                      <th className="py-2.5 px-3 text-center">إجمالي الحل</th>
                      <th className="py-2.5 px-3 text-center">طلبات الـ API</th>
                      <th className="py-2.5 px-3 text-center">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {securityData.topConsumers.map((consumer) => (
                      <tr key={consumer.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-3">
                          <div className="font-bold text-slate-900 dark:text-white">{consumer.name}</div>
                          <div className="text-[11px] text-slate-400">{consumer.email}</div>
                        </td>
                        <td className="py-3 px-3 text-slate-500">
                          {consumer.university ? `${consumer.university} (سنة ${consumer.yearLevel})` : '-'}
                        </td>
                        <td className="py-3 px-3 text-center font-bold text-primary-600">
                          {consumer.dailyAnswerCount || 0}
                        </td>
                        <td className="py-3 px-3 text-center font-bold text-slate-700 dark:text-slate-300">
                          {consumer.totalAttempts || 0}
                        </td>
                        <td className="py-3 px-3 text-center font-mono text-slate-500">
                          {consumer.apiRequestsCount || consumer.totalAttempts || 0}
                        </td>
                        <td className="py-3 px-3 text-center">
                          {consumer.isSuspended ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                              موقوف
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                              نشط
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB: REFUND REQUESTS */}
        {/* ======================================================== */}
        {activeTab === 'refunds' && (
          <div className="space-y-6 animate-fade-in">
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <RotateCcw className="w-5 h-5 text-amber-600" />
                    <h3 className="font-bold text-lg">إدارة ومراجعة طلبات استرجاع الأموال</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    ضمان 14 يوماً مع شرط الاستخدام العادل (حل أقل من 100 سؤال) لحماية بنك الأسئلة من الاستهلاك الكامل قبل الاسترجاع.
                  </p>
                </div>

                <div className="text-xs font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 px-3 py-1.5 rounded-xl">
                  طلبات معلقة: {refundsList.filter((r) => r.status === 'pending').length}
                </div>
              </div>

              {refundsList.length === 0 ? (
                <div className="text-center py-10 text-slate-400">
                  <RotateCcw className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-700 mb-2" />
                  <p className="font-bold text-sm text-slate-700 dark:text-slate-300">لا توجد طلبات استرجاع مقدمة حالياً</p>
                  <p className="text-xs text-slate-500 mt-1">أي طلب يرسله طالب سيظهر هنا للمراجعة وتأكيد التحويل العكسي.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {refundsList.map((refund) => (
                    <div
                      key={refund.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        refund.status === 'pending'
                          ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/60'
                          : refund.status === 'approved'
                          ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60'
                          : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-slate-900 dark:text-white">{refund.userName}</span>
                            <span className="text-xs text-slate-400 font-mono">({refund.userEmail})</span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                refund.status === 'pending'
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                                  : refund.status === 'approved'
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200'
                                  : 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200'
                              }`}
                            >
                              {refund.status === 'pending' ? 'قيد المراجعة' : refund.status === 'approved' ? 'تمت الموافقة' : 'مرفوض'}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 mt-1">
                            المبلغ: <strong>{refund.pricePaid} ج.م</strong> | الباقة: <strong>{refund.planType}</strong> | تاريخ الطلب: {refund.createdAt ? new Date(refund.createdAt).toLocaleDateString('ar-EG') : 'اليوم'}
                          </div>
                        </div>

                        {/* Questions answered check */}
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-500">الأسئلة المُجابة:</span>
                          <span
                            className={`px-2.5 py-1 rounded-xl text-xs font-bold ${
                              refund.questionsAnsweredCount <= 100
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            }`}
                          >
                            {refund.questionsAnsweredCount} سؤال {refund.questionsAnsweredCount <= 100 ? '✓ ضمن الحد' : '⚠️ تجاوز 100'}
                          </span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 mb-3">
                        <strong className="block text-[11px] text-slate-400 mb-1">سبب طلب الاسترجاع:</strong>
                        {refund.reason}
                      </div>

                      {refund.status === 'pending' && (
                        <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                          <button
                            onClick={() => handleReviewRefund(refund.id, 'approved')}
                            className="btn-primary text-xs py-1.5 px-3.5 font-bold flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>الموافقة على الاسترجاع وإلغاء الاشتراك</span>
                          </button>

                          <button
                            onClick={() => handleReviewRefund(refund.id, 'rejected')}
                            className="btn-ghost text-xs py-1.5 px-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40"
                          >
                            رفض الطلب
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB: CONTENT AUDIT & DIFFICULTY DISTRIBUTION */}
        {/* ======================================================== */}
        {activeTab === 'audit' && (
          <div className="space-y-6 animate-fade-in">
            {/* Header info */}
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-bold text-lg">تدقيق جودة المحتوى وتوازن الصعوبة</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    كشف الاختلال في مستويات صعوبة الفصول (تنبيه عند تجاوز مستوى واحد 70%)، وفحص تشابه الأسئلة لمنع التكرار.
                  </p>
                </div>

                <button
                  onClick={fetchContentAudit}
                  className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>إعادة فحص المحتوى</span>
                </button>
              </div>

              {contentAuditData.imbalancedChaptersCount > 0 && (
                <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>
                    يوجد <strong>{contentAuditData.imbalancedChaptersCount}</strong> فصل دراسي بحاجة لإعادة توازن حيث تطغى صعوبة واحدة بنسبة تفوق 70%.
                  </span>
                </div>
              )}
            </div>

            {/* Chapters Difficulty Breakdown */}
            <div className="card p-6">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-4">
                توزيع مستويات الصعوبة عبر الفصول الدراسية
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                      <th className="py-2.5 px-3">المادة الدراسية</th>
                      <th className="py-2.5 px-3">الفصل</th>
                      <th className="py-2.5 px-3 text-center">إجمالي الأسئلة</th>
                      <th className="py-2.5 px-3 text-center">سهل</th>
                      <th className="py-2.5 px-3 text-center">متوسط</th>
                      <th className="py-2.5 px-3 text-center">صعب</th>
                      <th className="py-2.5 px-3 text-center">التوازن</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {contentAuditData.difficultyReport.slice(0, 30).map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                          {subjects.find((s) => s.id === row.subjectId)?.nameAr || row.subjectId}
                        </td>
                        <td className="py-3 px-3 text-slate-600 dark:text-slate-400">
                          {row.chapterId}
                        </td>
                        <td className="py-3 px-3 text-center font-bold">{row.total}</td>
                        <td className="py-3 px-3 text-center text-emerald-600 font-semibold">
                          {row.easy} ({row.total > 0 ? Math.round((row.easy / row.total) * 100) : 0}%)
                        </td>
                        <td className="py-3 px-3 text-center text-amber-600 font-semibold">
                          {row.medium} ({row.total > 0 ? Math.round((row.medium / row.total) * 100) : 0}%)
                        </td>
                        <td className="py-3 px-3 text-center text-rose-600 font-semibold">
                          {row.hard} ({row.total > 0 ? Math.round((row.hard / row.total) * 100) : 0}%)
                        </td>
                        <td className="py-3 px-3 text-center">
                          {row.hasImbalance ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                              ⚠️ اختلال &gt;70%
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                              ✓ متوازن
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Duplicate Questions Detector */}
            <div className="card p-6">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <span>كاشف الأسئلة المكررة والمتطابقة ({contentAuditData.duplicateCount})</span>
              </h4>

              {contentAuditData.duplicateCount === 0 ? (
                <div className="text-center py-6 text-slate-400">
                  <CheckCircle className="w-8 h-8 mx-auto text-emerald-500 mb-2 opacity-80" />
                  <p className="font-bold text-xs text-slate-700 dark:text-slate-300">لم يتم العثور على أي أسئلة مكررة</p>
                  <p className="text-[11px] text-slate-500 mt-1">كافة نصوص الأسئلة فريدة ومتميزة.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {contentAuditData.duplicateQuestions.map((dup, i) => (
                    <div key={i} className="p-3 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 text-xs space-y-1.5">
                      <div className="flex items-center justify-between font-bold text-amber-900 dark:text-amber-200">
                        <span>نسبة التطابق: {Math.round(dup.similarity * 100)}%</span>
                        <span className="text-[10px] text-slate-400">{dup.q1.id} ↔ {dup.q2.id}</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">1: {dup.q1.text}</p>
                      <p className="text-slate-700 dark:text-slate-300">2: {dup.q2.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB: VIDEO LECTURES MANAGEMENT */}
        {/* ======================================================== */}
        {activeTab === 'videos' && (
          <div className="space-y-6 animate-fade-in">
            {/* Header and Controls */}
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <VideoIcon className="w-6 h-6 text-rose-600" />
                    <h3 className="font-bold text-xl">إدارة محاضرات الفيديو والشروحات السريرية</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    إدارة شروحات المواد عبر يوتيوب (فيديوهات غير مدرجة) مع تحكم كامل في الصلاحيات والمعاينات المجانية.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={openCreateVideoModal}
                    className="btn-primary text-xs sm:text-sm font-bold flex items-center gap-2 px-4 py-2.5 shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                    <span>إضافة فيديو جديد</span>
                  </button>
                  <button
                    onClick={fetchAdminVideos}
                    disabled={adminVideosLoading}
                    className="btn-secondary text-xs sm:text-sm p-2.5"
                    title="تحديث القائمة"
                  >
                    <RefreshCw className={`w-4 h-4 ${adminVideosLoading ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Mandatory Admin Warning Banner */}
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs sm:text-sm space-y-1 mb-4">
                <div className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>تنبيه إلزامي لإعدادات الفيديو في YouTube Studio:</span>
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-xs text-amber-800 dark:text-amber-300 pr-2">
                  <li>يجب ضبط مستوى الرؤية كـ <strong>(غير مدرج - Unlisted)</strong> حتى لا يظهر في البحث العام ليوتيوب.</li>
                  <li>يجب تفعيل خيار <strong>(السماح بالتضمين - Allow embedding)</strong> ليعمل داخل المشغل.</li>
                  <li>يجب ألا يكون الفيديو <strong>(مخصصاً للأطفال - Not made for kids)</strong> ليعمل مشغل IFrame بدون قيود.</li>
                </ul>
              </div>

              {/* YouTube Technical Disclaimer */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                ℹ️ <strong>إخلاء مسؤولية أمني:</strong> يقوم النظام بحفظ معرّف الفيديو (11 خانة) فقط وليس الرابط الكامل، ولا يرسله نهائياً في كود الصفحة للزوار أو غير المشتركين. يوتيوب حل استضافة اقتصادي وعالي السرعة في مصر، ولكنه لا يوفر تشفير DRM مانعاً للنسخ بنسبة 100%. التصميم مبني بـ Provider Adapter يسمح بالتحويل إلى Bunny Stream أو Cloudflare Stream مستقبلاً دون تعديل الواجهة.
              </div>

              {/* Subject Filter */}
              <div className="flex items-center gap-3 pt-2">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">تصفية حسب المادة:</label>
                <select
                  value={videoSubjectFilter}
                  onChange={(e) => setVideoSubjectFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200"
                >
                  <option value="all">كل المواد ({adminVideos.length})</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nameAr}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Video List Table */}
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      <th className="py-3 px-4 font-bold">الترتيب</th>
                      <th className="py-3 px-4 font-bold">المادة</th>
                      <th className="py-3 px-4 font-bold">عنوان المحاضرة</th>
                      <th className="py-3 px-4 font-bold">المزوّد والمعرّف</th>
                      <th className="py-3 px-4 font-bold">المدة</th>
                      <th className="py-3 px-4 font-bold">نوع الوصول</th>
                      <th className="py-3 px-4 font-bold">حالة النشر</th>
                      <th className="py-3 px-4 font-bold text-center">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {adminVideos
                      .filter((v) => videoSubjectFilter === 'all' || v.subjectId === videoSubjectFilter)
                      .map((v) => {
                        const subjectObj = subjects.find((s) => s.id === v.subjectId);
                        return (
                          <tr key={v.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                            <td className="py-3 px-4 font-mono font-bold text-slate-500">
                              #{v.displayOrder || 1}
                            </td>
                            <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">
                              {subjectObj ? subjectObj.nameAr : v.subjectId}
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-bold text-slate-900 dark:text-white max-w-xs truncate">
                                {v.titleAr}
                              </div>
                              <div className="text-[11px] text-slate-500 font-sans max-w-xs truncate">
                                {v.titleEn}
                              </div>
                            </td>
                            <td className="py-3 px-4 font-mono">
                              <span className="inline-block px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                {v.provider}: {v.providerVideoId}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                              {Math.ceil(v.durationSeconds / 60)} دقيقة
                            </td>
                            <td className="py-3 px-4">
                              {v.isFreePreview ? (
                                <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                  معاينة مجانية
                                </span>
                              ) : (
                                <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-bold bg-primary-100 text-primary-800 dark:bg-primary-950/60 dark:text-primary-300 border border-primary-200 dark:border-primary-800">
                                  مشمول بالاشتراك
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              {v.isPublished ? (
                                <span className="text-emerald-600 dark:text-emerald-400 font-bold">منشور ✅</span>
                              ) : (
                                <span className="text-amber-600 dark:text-amber-400 font-bold">مسودة ⏸️</span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-center">
                              <div className="flex items-center justify-center gap-1.5">
                                <Link
                                  href={`/videos/${v.id}`}
                                  target="_blank"
                                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-primary-600"
                                  title="معاينة في الموقع"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </Link>
                                <button
                                  onClick={() => openEditVideoModal(v)}
                                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
                                  title="تعديل المحاضرة"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteVideo(v.id, v.titleAr)}
                                  className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 text-red-600"
                                  title="حذف المحاضرة"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>

              {adminVideos.length === 0 && !adminVideosLoading && (
                <div className="p-8 text-center text-slate-500">
                  لا توجد محاضرات فيديو مضافة حالياً. اضغط &quot;إضافة فيديو جديد&quot; للبدء.
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* MODAL: ADD / EDIT VIDEO LECTURE */}
      {/* ======================================================== */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-5 left-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <VideoIcon className="w-6 h-6 text-rose-600" />
              <span>{editingVideoId ? '✏️ تعديل محاضرة الفيديو' : '➕ إضافة محاضرة فيديو جديدة'}</span>
            </h3>

            {/* Mandatory Warning Banner */}
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs mb-5 space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>شروط يوتيوب لعمل المشغل بسلاسة:</span>
              </div>
              <p className="text-[11px] text-amber-800 dark:text-amber-300">
                تأكد في YouTube Studio من ضبط الفيديو كـ <strong>(غير مدرج - Unlisted)</strong>، وتفعيل <strong>(السماح بالتضمين - Allow embedding)</strong>، وألا يكون مخصصاً للأطفال.
              </p>
            </div>

            {videoFormError && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs mb-4">
                {videoFormError}
              </div>
            )}

            <form onSubmit={handleSaveVideo} className="space-y-4 text-xs sm:text-sm">
              {/* URL or Video ID with Real-Time Extractor & Live Preview */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                <label className="block font-bold text-slate-800 dark:text-slate-200">
                  رابط يوتيوب أو المعرّف (يدعم youtu.be, watch?v=, embed, shorts أو 11 خانة):
                </label>
                <input
                  type="text"
                  value={videoForm.urlOrId}
                  onChange={(e) => setVideoForm({ ...videoForm, urlOrId: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=... أو معرّف 11 خانة"
                  dir="ltr"
                  className="input-field w-full font-mono text-xs"
                  required
                />

                {/* Real-time Extractor Status */}
                {(() => {
                  const adapter = getVideoProvider(videoForm.provider);
                  const extracted = adapter.extractVideoId(videoForm.urlOrId);
                  const isValid = extracted ? adapter.isValidVideoId(extracted) : false;

                  if (!videoForm.urlOrId.trim()) return null;

                  return (
                    <div className="space-y-3 pt-1">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span>
                          المعرّف المستخرج:{' '}
                          <strong className={isValid ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}>
                            {extracted || 'غير صالح'}
                          </strong>
                        </span>
                        <span>
                          {isValid ? (
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">صيغة صحيحة (11 خانة) ✅</span>
                          ) : (
                            <span className="text-red-500 font-bold">صيغة غير صحيحة ❌</span>
                          )}
                        </span>
                      </div>

                      {/* Live Preview IFrame */}
                      {isValid && extracted && (
                        <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-slate-700 shadow-md">
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${extracted}?rel=0&modestbranding=1`}
                            title="Admin Preview"
                            className="w-full h-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>

              {/* Title Ar & En */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">عنوان المحاضرة (بالعربية):</label>
                  <input
                    type="text"
                    value={videoForm.titleAr}
                    onChange={(e) => setVideoForm({ ...videoForm, titleAr: e.target.value })}
                    placeholder="مثال: تشريح الضفيرة العضدية"
                    className="input-field w-full"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">عنوان المحاضرة (بالإنجليزية):</label>
                  <input
                    type="text"
                    value={videoForm.titleEn}
                    onChange={(e) => setVideoForm({ ...videoForm, titleEn: e.target.value })}
                    placeholder="e.g. Brachial Plexus Clinical Anatomy"
                    className="input-field w-full font-sans"
                    dir="ltr"
                    required
                  />
                </div>
              </div>

              {/* Subject & Chapter */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">المادة الطبية:</label>
                  <select
                    value={videoForm.subjectId}
                    onChange={(e) => {
                      const subj = subjects.find((s) => s.id === e.target.value);
                      setVideoForm({
                        ...videoForm,
                        subjectId: e.target.value,
                        chapterId: subj && subj.chapters.length > 0 ? subj.chapters[0].id : '',
                      });
                    }}
                    className="input-field w-full"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.nameAr} ({s.nameEn})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">الباب / الفصل (اختياري):</label>
                  <select
                    value={videoForm.chapterId}
                    onChange={(e) => setVideoForm({ ...videoForm, chapterId: e.target.value })}
                    className="input-field w-full"
                  >
                    <option value="">بدون باب محدد (المادة كاملة)</option>
                    {subjects
                      .find((s) => s.id === videoForm.subjectId)
                      ?.chapters.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          {ch.nameAr}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              {/* Duration & Order */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">المدة التقديرية (بالدقائق):</label>
                  <input
                    type="number"
                    min="1"
                    max="300"
                    value={videoForm.durationMinutes}
                    onChange={(e) => setVideoForm({ ...videoForm, durationMinutes: parseInt(e.target.value) || 1 })}
                    className="input-field w-full"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">ترتيب العرض:</label>
                  <input
                    type="number"
                    min="1"
                    value={videoForm.displayOrder}
                    onChange={(e) => setVideoForm({ ...videoForm, displayOrder: parseInt(e.target.value) || 1 })}
                    className="input-field w-full"
                  />
                </div>
              </div>

              {/* Checkboxes: Free Preview & Published */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={videoForm.isFreePreview}
                    onChange={(e) => setVideoForm({ ...videoForm, isFreePreview: e.target.checked })}
                    className="w-4 h-4 rounded text-primary-600"
                  />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200">معاينة مجانية (Free Preview)</span>
                    <p className="text-[11px] text-slate-500">متاحة لجميع الطلاب والزوار بدون اشتراك</p>
                  </div>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={videoForm.isPublished}
                    onChange={(e) => setVideoForm({ ...videoForm, isPublished: e.target.checked })}
                    className="w-4 h-4 rounded text-primary-600"
                  />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200">نشر المحاضرة (Published)</span>
                    <p className="text-[11px] text-slate-500">تظهر للطلاب في قائمة المحاضرات</p>
                  </div>
                </label>
              </div>

              {/* Description */}
              <div>
                <label className="block font-semibold mb-1">الوصف السريري للمحاضرة:</label>
                <textarea
                  rows={2}
                  value={videoForm.descriptionAr}
                  onChange={(e) => setVideoForm({ ...videoForm, descriptionAr: e.target.value })}
                  placeholder="نبذة عن النقاط السريرية الأساسية المشروحة في الفيديو..."
                  className="input-field w-full"
                />
              </div>

              {/* Arabic Transcript */}
              <div>
                <label className="block font-semibold mb-1">التفريغ النصي للشرح الطبي (Transcript):</label>
                <textarea
                  rows={4}
                  value={videoForm.transcriptAr}
                  onChange={(e) => setVideoForm({ ...videoForm, transcriptAr: e.target.value })}
                  placeholder="أدخل نص المحاضرة أو النقاط المفتاحية والتفريغ الطبي..."
                  className="input-field w-full leading-relaxed"
                />
              </div>

              {/* Custom Thumbnail URL */}
              <div>
                <label className="block font-semibold mb-1">
                  رابط صورة البوستر المخصص (Custom Thumbnail URL):
                </label>
                <input
                  type="text"
                  value={videoForm.thumbnailUrl}
                  onChange={(e) => setVideoForm({ ...videoForm, thumbnailUrl: e.target.value })}
                  placeholder="/images/video-placeholders/custom.svg (يحمي معرّف يوتيوب من التسريب)"
                  className="input-field w-full font-mono text-xs"
                  dir="ltr"
                />
                <p className="text-[11px] text-slate-400 mt-0.5">
                  استخدام بوستر مخصص يمنع المتصفح من طلب صور img.youtube.com التي تكشف معرّف الفيديو في الشبكة لغير المشتركين.
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setIsVideoModalOpen(false)}
                  className="btn-secondary px-5 py-2"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={videoFormSaving}
                  className="btn-primary px-6 py-2 font-bold flex items-center gap-2"
                >
                  {videoFormSaving ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>{editingVideoId ? 'حفظ التعديلات' : 'إضافة المحاضرة'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: ADD / EDIT QUESTION */}
      {/* ======================================================== */}
      {isQuestionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsQuestionModalOpen(false)}
              className="absolute top-5 left-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold mb-4">
              {editingQuestionId ? '✏️ تعديل السؤال' : '➕ إضافة سؤال طبي جديد'}
            </h3>

            <form onSubmit={handleSaveQuestion} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">المادة:</label>
                  <select
                    value={questionFormData.subjectId}
                    onChange={(e) => {
                      const newSubId = e.target.value;
                      const subObj = subjects.find((s) => s.id === newSubId);
                      setQuestionFormData({
                        ...questionFormData,
                        subjectId: newSubId,
                        chapterId: subObj?.chapters[0]?.id || '',
                      });
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.icon} {s.nameAr}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">الباب / الفصل:</label>
                  <select
                    value={questionFormData.chapterId}
                    onChange={(e) => setQuestionFormData({ ...questionFormData, chapterId: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    {subjects
                      .find((s) => s.id === questionFormData.subjectId)
                      ?.chapters.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          {ch.nameAr}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">نص السؤال (يدعم العربي والمصطلحات الطبية بالإنجليزية):</label>
                <textarea
                  rows={3}
                  required
                  value={questionFormData.text}
                  onChange={(e) => setQuestionFormData({ ...questionFormData, text: e.target.value })}
                  placeholder="اكتب نص السؤال الطبي هنا..."
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>

              {/* Options */}
              <div>
                <label className="block text-xs font-bold mb-2">الخيارات الأربعة (حدد الإجابة الصحيحة):</label>
                <div className="space-y-2">
                  {questionFormData.options.map((opt, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="correctAnswer"
                        checked={questionFormData.correctAnswer === i}
                        onChange={() => setQuestionFormData({ ...questionFormData, correctAnswer: i })}
                        className="w-4 h-4 text-green-600 focus:ring-green-500"
                        title="اختر هذا الخيار كإجابة صحيحة"
                      />
                      <span className="text-xs font-bold w-4 text-center">{['أ', 'ب', 'ج', 'د'][i]}</span>
                      <input
                        type="text"
                        required
                        value={opt}
                        onChange={(e) => {
                          const newOpts = [...questionFormData.options];
                          newOpts[i] = e.target.value;
                          setQuestionFormData({ ...questionFormData, options: newOpts });
                        }}
                        placeholder={`الخيار ${['أ', 'ب', 'ج', 'د'][i]}`}
                        className="flex-1 p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Explanation */}
              <div>
                <label className="block text-xs font-bold mb-1">الشرح الطبي والتعليل:</label>
                <textarea
                  rows={2}
                  required
                  value={questionFormData.explanation}
                  onChange={(e) => setQuestionFormData({ ...questionFormData, explanation: e.target.value })}
                  placeholder="شرح الإجابة ولماذا هذا الخيار هو الصحيح..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">مستوى الصعوبة:</label>
                  <select
                    value={questionFormData.difficulty}
                    onChange={(e) => setQuestionFormData({ ...questionFormData, difficulty: e.target.value as Difficulty })}
                    className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="easy">سهل (Easy)</option>
                    <option value="medium">متوسط (Medium)</option>
                    <option value="hard">صعب (Hard)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">الجامعة:</label>
                  <select
                    value={questionFormData.university}
                    onChange={(e) => setQuestionFormData({ ...questionFormData, university: e.target.value })}
                    className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    {universities.map((u) => (
                      <option key={u.id} value={u.id}>{u.nameAr}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">المرجع الطبي:</label>
                  <input
                    type="text"
                    value={questionFormData.reference}
                    onChange={(e) => setQuestionFormData({ ...questionFormData, reference: e.target.value })}
                    placeholder="مثلاً: Robbins Pathology"
                    className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">رابط الصورة الطبية (اختياري - أشعة، شريحة، تشريح):</label>
                <input
                  type="text"
                  value={questionFormData.imageUrl || ''}
                  onChange={(e) => setQuestionFormData({ ...questionFormData, imageUrl: e.target.value })}
                  placeholder="https://... أو /images/histology-slide.jpg"
                  className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs ltr-text"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn-primary flex-1 py-3 text-xs font-bold">
                  {editingQuestionId ? 'حفظ التعديلات' : 'إضافة السؤال للبنك'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsQuestionModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: BULK CSV / EXCEL IMPORT */}
      {/* ======================================================== */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsImportModalOpen(false)}
              className="absolute top-5 left-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 flex items-center justify-center">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">📥 استيراد جماعي للأسئلة (CSV / Excel)</h3>
                <p className="text-xs text-slate-500">
                  الصق أسطر الأسئلة بصيغة مفصولة بفواصل أو مسافات جدولة (Tab) لإضافتها للمادة المختارة حالياً.
                </p>
              </div>
            </div>

            <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-[11px] font-mono mb-4 text-slate-600 dark:text-slate-300 overflow-x-auto">
              <p className="font-bold text-slate-800 dark:text-slate-100 mb-1">صيغة الأعمدة المطلوبة لكل سطر:</p>
              <code>نص السؤال, الخيار أ, الخيار ب, الخيار ج, الخيار د, رقم الإجابة الصحيحة (0-3), الشرح الطبي, الصعوبة (easy/medium/hard), المرجع, رابط الصورة (اختياري)</code>
            </div>

            <form onSubmit={handleImportCsv} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">البيانات المراد استيرادها:</label>
                <textarea
                  rows={8}
                  required
                  value={importCsvText}
                  onChange={(e) => setImportCsvText(e.target.value)}
                  placeholder={`Which nerve innervates the supraspinatus muscle?, Suprascapular nerve, Axillary nerve, Radial nerve, Musculocutaneous nerve, 0, Suprascapular nerve (C5-C6) innervates supraspinatus and infraspinatus, medium, Snell Anatomy`}
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono leading-relaxed outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn-primary flex-1 py-3 text-xs font-bold bg-teal-600 hover:bg-teal-700">
                  استيراد وتثبيت في بنك الأسئلة ⚡
                </button>
                <button
                  type="button"
                  onClick={() => setIsImportModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: ADD CHAPTER */}
      {/* ======================================================== */}
      {isChapterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setIsChapterModalOpen(false)}
              className="absolute top-5 left-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-4">📖 إضافة باب جديد لمادة دراسية</h3>

            <form onSubmit={handleSaveChapter} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">اختر المادة:</label>
                <select
                  value={newChapterSubjectId}
                  onChange={(e) => setNewChapterSubjectId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.icon} {s.nameAr}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">اسم الباب بالعربية:</label>
                <input
                  type="text"
                  required
                  value={newChapterNameAr}
                  onChange={(e) => setNewChapterNameAr(e.target.value)}
                  placeholder="مثلاً: الجهاز الهضمي"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">اسم الباب بالإنجليزية:</label>
                <input
                  type="text"
                  value={newChapterNameEn}
                  onChange={(e) => setNewChapterNameEn(e.target.value)}
                  placeholder="e.g. Gastrointestinal System"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs ltr-text"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn-primary flex-1 py-2.5 text-xs font-bold">
                  إضافة الباب
                </button>
                <button
                  type="button"
                  onClick={() => setIsChapterModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: GRANT SUBSCRIPTION */}
      {/* ======================================================== */}
      {isGrantModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setIsGrantModalOpen(false)}
              className="absolute top-5 left-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-4">⚡ منح اشتراك يدوي لطالب</h3>

            <form onSubmit={handleGrantSubscription} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">بريد الطالب الإلكتروني:</label>
                <input
                  type="email"
                  required
                  value={grantForm.userEmail}
                  onChange={(e) => setGrantForm({ ...grantForm, userEmail: e.target.value })}
                  placeholder="student@kasralainy.edu.eg"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono ltr-text"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">اسم الطالب:</label>
                <input
                  type="text"
                  value={grantForm.userName}
                  onChange={(e) => setGrantForm({ ...grantForm, userName: e.target.value })}
                  placeholder="اسم الطالب (اختياري)"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">نوع الباقة المراد منحها:</label>
                <select
                  value={grantForm.planType}
                  onChange={(e) => setGrantForm({ ...grantForm, planType: e.target.value as SubscriptionPlanType })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold"
                >
                  <option value="monthly_all">الباقة الشهرية الشاملة (جميع المواد والسنوات)</option>
                  <option value="yearly_year">باقة العام الدراسي الكامل (سنة محددة)</option>
                  <option value="single_subject">اشتراك مادة واحدة فقط (كورس منفرد)</option>
                </select>
              </div>

              {grantForm.planType === 'yearly_year' && (
                <div>
                  <label className="block text-xs font-bold mb-1">اختر الفرقة الدراسية:</label>
                  <select
                    value={grantForm.yearLevel}
                    onChange={(e) => setGrantForm({ ...grantForm, yearLevel: parseInt(e.target.value) as YearLevel })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    {[1, 2, 3, 4, 5, 6].map((lvl) => (
                      <option key={lvl} value={lvl}>الفرقة {lvl}</option>
                    ))}
                  </select>
                </div>
              )}

              {grantForm.planType === 'single_subject' && (
                <div>
                  <label className="block text-xs font-bold mb-1">اختر المادة:</label>
                  <select
                    value={grantForm.subjectId}
                    onChange={(e) => setGrantForm({ ...grantForm, subjectId: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>{s.icon} {s.nameAr}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold mb-1">المدة (بالأيام):</label>
                <input
                  type="number"
                  value={grantForm.durationDays}
                  onChange={(e) => setGrantForm({ ...grantForm, durationDays: parseInt(e.target.value) || 30 })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn-primary flex-1 py-2.5 text-xs font-bold">
                  تفعيل الاشتراك للطالب فوراً
                </button>
                <button
                  type="button"
                  onClick={() => setIsGrantModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: CREATE CODE */}
      {/* ======================================================== */}
      {isCodeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setIsCodeModalOpen(false)}
              className="absolute top-5 left-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-4">🎟️ إنشاء كود تفعيل جديد</h3>

            <form onSubmit={handleCreateCode} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">رمز الكود (مثلاً: DOCTOR2026):</label>
                <input
                  type="text"
                  required
                  value={codeForm.code}
                  onChange={(e) => setCodeForm({ ...codeForm, code: e.target.value })}
                  placeholder="KASR-ALAINY-100"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono font-bold tracking-wider uppercase ltr-text"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">نسبة الخصم %:</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={codeForm.discountPercent}
                    onChange={(e) => setCodeForm({ ...codeForm, discountPercent: parseInt(e.target.value) || 100 })}
                    className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                  <span className="text-[10px] text-slate-400">100 = مجاني بالكامل</span>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">المدة (أيام):</label>
                  <input
                    type="number"
                    value={codeForm.durationDays}
                    onChange={(e) => setCodeForm({ ...codeForm, durationDays: parseInt(e.target.value) || 30 })}
                    className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">ينطبق على باقة:</label>
                <select
                  value={codeForm.planType}
                  onChange={(e) => setCodeForm({ ...codeForm, planType: e.target.value as SubscriptionPlanType })}
                  className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                >
                  <option value="monthly_all">الباقة الشهرية الشاملة</option>
                  <option value="yearly_year">باقة العام الدراسي</option>
                  <option value="single_subject">اشتراك مادة واحدة</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">الحد الأقصى لمرات الاستخدام:</label>
                <input
                  type="number"
                  value={codeForm.maxUses}
                  onChange={(e) => setCodeForm({ ...codeForm, maxUses: parseInt(e.target.value) || 100 })}
                  className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn-primary flex-1 py-2.5 text-xs font-bold">
                  إنشاء الكود
                </button>
                <button
                  type="button"
                  onClick={() => setIsCodeModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: ADD TESTIMONIAL */}
      {/* ======================================================== */}
      {isTestimonialModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setIsTestimonialModalOpen(false)}
              className="absolute top-5 left-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-teal-600" />
              <span>إضافة رأي طالب جديد</span>
            </h3>

            <form onSubmit={handleAddTestimonial} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">اسم الطالب (مثلاً: د. أحمد محمود):</label>
                <input
                  type="text"
                  required
                  value={testimonialForm.name}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                  placeholder="د. أحمد كمال"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">الجامعة / الكلية:</label>
                  <select
                    value={testimonialForm.university}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, university: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="طب قصر العيني - جامعة القاهرة">طب قصر العيني (القاهرة)</option>
                    <option value="كلية الطب - جامعة عين شمس">طب عين شمس</option>
                    <option value="كلية الطب - جامعة الإسكندرية">طب الإسكندرية</option>
                    <option value="كلية الطب - جامعة المنصورة">طب المنصورة</option>
                    <option value="كلية الطب - جامعة أسيوط">طب أسيوط</option>
                    <option value="كلية الطب - جامعة الزقازيق">طب الزقازيق</option>
                    <option value="كلية الطب - جامعة طنطا">طب طنطا</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">الفرقة الدراسية:</label>
                  <select
                    value={testimonialForm.yearLevel}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, yearLevel: parseInt(e.target.value) || 6 })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    {[1, 2, 3, 4, 5, 6].map((lvl) => (
                      <option key={lvl} value={lvl}>الفرقة {lvl}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">إنجاز أو تقدير مميز (اختياري):</label>
                <input
                  type="text"
                  value={testimonialForm.scoreHighlight}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, scoreHighlight: e.target.value })}
                  placeholder="مثال: امتياز مع مرتبة الشرف في الباطنة (94%)"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">التقييم:</label>
                <div className="flex gap-2">
                  {[5, 4, 3].map((stars) => (
                    <button
                      key={stars}
                      type="button"
                      onClick={() => setTestimonialForm({ ...testimonialForm, rating: stars })}
                      className={`flex-1 py-1.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 ${
                        testimonialForm.rating === stars
                          ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-800 text-slate-500'
                      }`}
                    >
                      <span>{stars} نجوم</span>
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">نص الرأي والتجربة (بالعربية):</label>
                <textarea
                  rows={3}
                  required
                  value={testimonialForm.quoteAr}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, quoteAr: e.target.value })}
                  placeholder="اكتب تجربة الطالب مع بنك الأسئلة ومميزاته..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn-primary flex-1 py-2.5 text-xs font-bold">
                  حفظ واعتماد الرأي
                </button>
                <button
                  type="button"
                  onClick={() => setIsTestimonialModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Forced Admin Password Change Modal (Phase A3) */}
      {mustChangePasswordOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 border-2 border-amber-500 shadow-2xl">
            <div className="text-center mb-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 flex items-center justify-center mx-auto mb-3">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                تغيير كلمة مرور المدير إلزامي (أول دخول)
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                لحماية المنصة، يجب تعيين كلمة مرور جديدة قوية (10 خانات على الأقل، أحرف كبيرة وصغيرة وأرقام ورموز).
              </p>
            </div>

            {adminPassError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 text-xs text-center font-bold">
                {adminPassError}
              </div>
            )}

            <form onSubmit={handleChangeAdminPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">كلمة المرور الجديدة:</label>
                <input
                  type="password"
                  required
                  value={newAdminPass}
                  onChange={(e) => setNewAdminPass(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">تأكيد كلمة المرور الجديدة:</label>
                <input
                  type="password"
                  required
                  value={confirmAdminPass}
                  onChange={(e) => setConfirmAdminPass(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={changePassLoading}
                className="btn-primary w-full py-3 text-xs font-bold flex items-center justify-center gap-2"
              >
                {changePassLoading ? 'جاري الحفظ والتأمين...' : 'تحديث كلمة المرور وتأمين اللوحة'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Student Device Reset Modal (Phase C3) */}
      {isResetDeviceModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="text-center mb-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 flex items-center justify-center mx-auto mb-2">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                إعادة ضبط أجهزة الطالب: {targetStudentForReset?.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                سيؤدي هذا الإجراء إلى تسجيل الخروج من كافة أجهزة الطالب وتصفير عداد التبديل الشهري ليتمكن من التسجيل من جهاز جديد.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">سبب إعادة التعيين (لسجل التدقيق والرقابة):</label>
                <input
                  type="text"
                  value={resetReason}
                  onChange={(e) => setResetReason(e.target.value)}
                  placeholder="مثال: الطالب قام بتغيير هاتفه وتواصل مع الدعم"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={resetLoading}
                  onClick={handleConfirmResetDevices}
                  className="btn-primary flex-1 py-2.5 text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>{resetLoading ? 'جاري الإعادة...' : 'تأكيد إعادة الضبط'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsResetDeviceModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: QUESTION HUMAN REVIEW VERIFICATION */}
      {/* ======================================================== */}
      {isReviewModalOpen && reviewTargetQuestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setIsReviewModalOpen(false)}
              className="absolute top-5 left-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <span>توثيق المراجعة والتدقيق الأكاديمي</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              وفقاً لمعايير النزاهة الأكاديمية، لا تظهر بيانات المراجع في الواجهة إلا إذا كان مراجعاً بشرياً حقيقياً مسجلاً بالاسم واللقب.
            </p>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs mb-4">
              <span className="font-bold block text-slate-400 mb-0.5">السؤال رقم ({reviewTargetQuestion.id}):</span>
              <p className="text-slate-800 dark:text-slate-200 font-semibold line-clamp-2">{reviewTargetQuestion.text}</p>
            </div>

            <form onSubmit={handleSaveQuestionReview} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold mb-1">اسم الطبيب / المراجع البشري:</label>
                <input
                  type="text"
                  required
                  value={reviewFormData.reviewerName}
                  onChange={(e) => setReviewFormData({ ...reviewFormData, reviewerName: e.target.value })}
                  placeholder="مثال: د. أحمد حسام"
                  className="input w-full py-2 px-3 text-xs rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">اللقب والدرجة الأكاديمية:</label>
                <input
                  type="text"
                  value={reviewFormData.reviewerTitle}
                  onChange={(e) => setReviewFormData({ ...reviewFormData, reviewerTitle: e.target.value })}
                  placeholder="مثال: مدرس جراحة المسالك - قصر العيني"
                  className="input w-full py-2 px-3 text-xs rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">مصدر السؤال الأكاديمي:</label>
                <input
                  type="text"
                  value={reviewFormData.source}
                  onChange={(e) => setReviewFormData({ ...reviewFormData, source: e.target.value })}
                  placeholder="مثال: امتحانات قصر العيني 2024 / Davidson 24th ed"
                  className="input w-full py-2 px-3 text-xs rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">حالة المراجعة والنشر:</label>
                  <select
                    value={reviewFormData.status}
                    onChange={(e) => setReviewFormData({ ...reviewFormData, status: e.target.value as any })}
                    className="input w-full py-2 px-3 text-xs rounded-xl font-bold bg-white dark:bg-slate-900"
                  >
                    <option value="approved">✅ معتمد للنشر (Approved - يظهر للطلاب)</option>
                    <option value="in_review">⏳ قيد المراجعة (In Review - محجوب عن الطلاب)</option>
                    <option value="unreviewed">❌ غير مراجع (Unreviewed - محجوب عن الطلاب)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">تاريخ المراجعة الطبية:</label>
                  <input
                    type="date"
                    value={reviewFormData.reviewedAt}
                    onChange={(e) => setReviewFormData({ ...reviewFormData, reviewedAt: e.target.value })}
                    className="input w-full py-2 px-3 text-xs rounded-xl"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <input
                  type="checkbox"
                  id="allowPublic"
                  checked={reviewFormData.allowPublicReviewerName}
                  onChange={(e) => setReviewFormData({ ...reviewFormData, allowPublicReviewerName: e.target.checked })}
                  className="rounded text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="allowPublic" className="font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                  السماح بعرض اسم المراجع علناً للطلاب مع السؤال
                </label>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button type="submit" className="btn-primary py-2 px-5 text-xs font-bold flex-1 bg-emerald-600 hover:bg-emerald-700">
                  حفظ واعتماد التوثيق
                </button>
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="btn-ghost py-2 px-4 text-xs"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
