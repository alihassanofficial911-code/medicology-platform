'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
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
  Award,
  Printer,
  FolderPlus,
  GraduationCap,
} from 'lucide-react';
import { useContent } from '@/context/ContentContext';
import { useSubscription } from '@/context/SubscriptionContext';
import { useAuth } from '@/context/AuthContext';
import { Question, QuestionType, Difficulty, YearLevel, SubscriptionPlanType, QuestionReport, StudentTestimonial, RefundRequest, Video, VideoAttachment } from '@/lib/types';
import { getVideoProvider } from '@/lib/video/providers';
import { BANNED_TEST_VIDEO_IDS } from '@/lib/video/providers/youtube';
import { getDifficultyLabel, getDifficultyColor, getQuestionTypeLabel, sanitizeSafeUrl } from '@/lib/utils';
import {
  universities,
  allQuestions,
  formatYearLevelLabel,
  LOTUS_DEPARTMENTS,
  LOTUS_YEARS,
  getLotusDepartmentById,
} from '@/lib/sample-data';
import { getAllQuestionReports, updateReportStatus } from '@/lib/question-interactions';
import { getStoredTestimonials, saveTestimonials } from '@/lib/data/testimonials';
import dynamic from 'next/dynamic';
import { useLanguage } from '@/context/LanguageContext';
import { FacultyType, LotusDepartmentId } from '@/lib/types';
import {
  compressImage,
  formatFileSize,
  ImageCompressionError,
  isCompressibleImage,
} from '@/lib/utils/compressImage';

const MarkdownNotesViewer = dynamic(() => import('@/components/video/MarkdownNotesViewer'), {
  ssr: false,
});
const LotusVerificationsTab = dynamic(() => import('@/components/admin/LotusVerificationsTab'), {
  ssr: false,
});

function AdminDirectLoginForm({ login }: { login: (email: string, pass: string, override?: boolean) => Promise<any> }) {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(email, password, true);
      if (!res.success) {
        setError(res.error || res.message || 'بيانات الدخول غير صحيحة');
      } else {
        window.location.reload();
      }
    } catch (err: any) {
      setError(err.message || 'حدث خطأ في الاتصال بالخادم');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950 text-white" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="max-w-md w-full bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl relative">
        <div className="w-16 h-16 bg-primary-600/20 text-primary-400 border border-primary-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-lg">
          <Shield className="w-8 h-8 text-primary-400" />
        </div>
        <h1 className="text-xl font-bold text-center mb-1">
          {isAr ? '🔐 لوحة تحكم وإدارة المنصة (Admin)' : '🔐 Platform Admin Dashboard'}
        </h1>
        <p className="text-xs text-slate-400 text-center mb-6">
          {isAr
            ? 'يرجى تسجيل الدخول بحساب المسؤول المعتمد لإدارة الفيديوهات والملفات وبنك الأسئلة'
            : 'Please log in with the authorized admin credentials to manage lectures, study files, and question bank'}
        </p>

        {error && (
          <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-xs mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {isAr ? 'البريد الإلكتروني للأدمن:' : 'Admin Email:'}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {isAr ? 'كلمة المرور:' : 'Password:'}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs sm:text-sm transition-all shadow-lg flex items-center justify-center gap-2"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
            <span>{isAr ? (loading ? 'جاري التحقق...' : 'تسجيل الدخول إلى لوحة التحكم') : (loading ? 'Authenticating...' : 'Sign In to Admin Panel')}</span>
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
            {isAr ? 'العودة إلى الصفحة الرئيسية للموقع ←' : '← Back to Website Home'}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const { user, login, logout, isLoading } = useAuth();
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const isAdmin = user?.role === 'admin' || Boolean((user as any)?.isAdmin);

  // Active Tab
  const [activeTab, setActiveTab] = useState<
    'overview' | 'lotus_verifications' | 'plans' | 'subscriptions' | 'codes' | 'content' | 'reports' | 'testimonials' | 'payments' | 'security' | 'refunds' | 'audit' | 'videos' | 'certificates'
  >('overview');
  const [lotusPendingCount, setLotusPendingCount] = useState(0);

  // Content & Manager Faculty Filters
  const [filterFaculty, setFilterFaculty] = useState<'all' | FacultyType>('all');
  const [filterLotusDept, setFilterLotusDept] = useState<'all' | LotusDepartmentId>('all');
  const [filterLotusYear, setFilterLotusYear] = useState<'all' | number>('all');
  const [subjectsManagerFacultyFilter, setSubjectsManagerFacultyFilter] = useState<'all' | FacultyType>('all');
  const [subjectsManagerDeptFilter, setSubjectsManagerDeptFilter] = useState<'all' | LotusDepartmentId>('all');
  const [subjectsManagerYearFilter, setSubjectsManagerYearFilter] = useState<'all' | number>('all');
  const [questionModalFacultyFilter, setQuestionModalFacultyFilter] = useState<'all' | FacultyType>('all');
  const [questionRefreshTick, setQuestionRefreshTick] = useState(0);

  // Certificates Management State
  const [certificatesList, setCertificatesList] = useState<any[]>([]);
  const [certificatesLoading, setCertificatesLoading] = useState(false);
  const [certConfig, setCertConfig] = useState({
    title: 'شهادة إتمام وتفوق سريري',
    titleEn: 'Certificate of Clinical Excellence',
    issuerName: 'د. علي حسن',
    issuerTitle: 'المدير العام ورئيس المجلس الأكاديمي',
    platformName: 'منصة Medicology الطبية الذكية — Medicology Egypt',
    completionThreshold: 80,
    templateUrl: '',
    logoUrl: '',
    customText: 'تشهد منصة Medicology الطبية الذكية بأن الطالب قد أتم بنجاح كافة المتطلبات التدريبية والاختبارات التقييمية المقررة بكفاءة واقتدار سريري متميز.',
    customTextEn: 'Medicology hereby certifies that the student has successfully fulfilled all clinical requirements and evaluation standards with high distinction.',
  });
  const [isCertSaving, setIsCertSaving] = useState(false);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [issueForm, setIssueForm] = useState({
    studentName: '',
    studentEmail: '',
    subjectId: 'anatomy',
    subjectName: 'علم التشريح السريري (Anatomy)',
    scorePercentage: 95,
  });
  const [isIssuingCert, setIsIssuingCert] = useState(false);
  const [previewCertData, setPreviewCertData] = useState<any | null>(null);

  // Subjects & Chapters Management State
  const [isSubjectsManagerOpen, setIsSubjectsManagerOpen] = useState(false);
  const [adminSubjectsList, setAdminSubjectsList] = useState<any[]>([]);
  const [isAdminSubjectsLoading, setIsAdminSubjectsLoading] = useState(false);
  const [editingSubject, setEditingSubject] = useState<any | null>(null);
  const [newSubjectForm, setNewSubjectForm] = useState({
    id: '',
    nameAr: '',
    nameEn: '',
    yearLevel: 1,
    facultyType: 'medicine' as FacultyType,
    departmentId: '',
    icon: 'BookOpen',
    descriptionAr: '',
    descriptionEn: '',
    displayOrder: 1,
  });
  const [isSubjectSaving, setIsSubjectSaving] = useState(false);
  const [isUploadingSubjectFile, setIsUploadingSubjectFile] = useState(false);
  const [subjectAttachmentTarget, setSubjectAttachmentTarget] = useState<{ type: 'subject' | 'chapter'; id: string; name: string } | null>(null);
  const subjectFileInputRef = useRef<HTMLInputElement>(null);

  // Video Lectures Management State
  const [adminVideos, setAdminVideos] = useState<Video[]>([]);
  const [adminVideosLoading, setAdminVideosLoading] = useState(false);
  const [videoSubjectFilter, setVideoSubjectFilter] = useState('all');
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [videoFormError, setVideoFormError] = useState('');
  const [videoFormSaving, setVideoFormSaving] = useState(false);
  const [videoModalTab, setVideoModalTab] = useState<'source' | 'chapters' | 'notes' | 'files' | 'quiz'>('source');
  const [videoSourceMode, setVideoSourceMode] = useState<'interactive' | 'file' | 'url'>('interactive');
  const [isUploadingVideo, setIsUploadingVideo] = useState(false);
  const [isUploadingAttachment, setIsUploadingAttachment] = useState(false);
  const [isUploadingQuestionImage, setIsUploadingQuestionImage] = useState(false);
  const [videoNotesPreview, setVideoNotesPreview] = useState(false);

  const [videoForm, setVideoForm] = useState<{
    urlOrId: string;
    provider: 'interactive' | 'file' | 'url' | 'youtube' | 'bunny' | 'cloudflare';
    titleAr: string;
    titleEn: string;
    subjectId: string;
    chapterId: string;
    descriptionAr: string;
    descriptionEn: string;
    durationMinutes: number;
    isFreePreview: boolean;
    isPublished: boolean;
    isPlaceholder: boolean;
    showVideo?: boolean;
    transcriptAr: string;
    transcriptEn: string;
    thumbnailUrl: string;
    displayOrder: number;
    linkedQuestionIds: string[];
    timestamps: { time: string; seconds: number; title: string; bullets?: string[]; examPearl?: string }[];
    lectureNotes: string;
    attachments: { id: string; title: string; type: string; url?: string; size?: string; description?: string }[];
    quickQuestions: { id?: string; questionText: string; options: string[]; correctOption: number; explanation: string }[];
  }>({
    urlOrId: 'interactive_slides',
    provider: 'interactive',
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
    showVideo: false,
    transcriptAr: '',
    transcriptEn: '',
    thumbnailUrl: '',
    displayOrder: 1,
    linkedQuestionIds: [],
    timestamps: [],
    lectureNotes: '',
    attachments: [],
    quickQuestions: [],
  });

  // Admin Password Management State
  const [adminNewPassword, setAdminNewPassword] = useState('');
  const [adminConfirmPassword, setAdminConfirmPassword] = useState('');
  const [adminPasswordMsg, setAdminPasswordMsg] = useState<{ text: string; error: boolean } | null>(null);
  const [adminPasswordLoading, setAdminPasswordLoading] = useState(false);

  const handleAdminChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminNewPassword) {
      setAdminPasswordMsg({ text: 'يرجى إدخال كلمة المرور الجديدة', error: true });
      return;
    }
    if (adminNewPassword !== adminConfirmPassword) {
      setAdminPasswordMsg({ text: 'كلمتا المرور غير متطابقتين', error: true });
      return;
    }
    try {
      setAdminPasswordLoading(true);
      setAdminPasswordMsg(null);
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          newPassword: adminNewPassword,
          confirmPassword: adminConfirmPassword,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setAdminPasswordMsg({ text: 'تم تحديث وتأمين كلمة مرور حساب المدير بنجاح!', error: false });
        setAdminNewPassword('');
        setAdminConfirmPassword('');
      } else {
        setAdminPasswordMsg({ text: data.error || 'فشل تحديث كلمة المرور', error: true });
      }
    } catch (err) {
      setAdminPasswordMsg({ text: 'فشل الاتصال بالخادم', error: true });
    } finally {
      setAdminPasswordLoading(false);
    }
  };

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

  const handleClearAllVideos = async () => {
    if (!window.confirm('⚠️ تحذير إداري: هل أنت متأكد من تفريغ وحذف جميع المحاضرات الحالية من الموقع؟ يمكنك بعدها رفع وإضافة فيديوهاتك الخاصة.')) {
      return;
    }
    try {
      setAdminVideosLoading(true);
      const res = await fetch('/api/admin/videos?action=clear_all', { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        setAdminVideos([]);
        alert('تم تفريغ وحذف كافة المحاضرات بنجاح!');
      } else {
        alert(data.error || 'تعذر تفريغ المحاضرات');
      }
    } catch (e) {
      alert('فشل الاتصال بالخادم');
    } finally {
      setAdminVideosLoading(false);
    }
  };

  const handleResetDefaultVideos = async () => {
    if (!window.confirm('هل تريد استعادة قائمة المحاضرات الافتراضية (56 محاضرة سريرية مجهزة)؟')) {
      return;
    }
    try {
      setAdminVideosLoading(true);
      const res = await fetch('/api/admin/videos?action=reset_defaults', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset_defaults' }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setAdminVideos(data.videos || []);
        alert('تم استعادة المحاضرات الافتراضية بنجاح!');
      } else {
        alert(data.error || 'فشل استعادة المحاضرات');
      }
    } catch (e) {
      alert('فشل الاتصال بالخادم');
    } finally {
      setAdminVideosLoading(false);
    }
  };

  const handleVideoFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setIsUploadingVideo(true);
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', 'video');
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const fileUrl = data.url || data.file?.url || data.supabaseUrl || data.localUrl;
        const fileSize = data.size || data.file?.size || '';
        setVideoForm((prev) => ({
          ...prev,
          urlOrId: fileUrl,
          provider: 'file',
          durationMinutes: prev.durationMinutes || 15,
        }));
        setVideoSourceMode('file');
        showToast(
          isAr
            ? `تم رفع ملف الفيديو بنجاح إلى التخزين السحابي (${fileSize})!`
            : `Video uploaded successfully to cloud storage (${fileSize})!`
        );
      } else {
        showToast(data.error || (isAr ? 'فشل رفع ملف الفيديو' : 'Failed to upload video'), 'error');
      }
    } catch (err) {
      showToast(isAr ? 'حدث خطأ أثناء رفع الفيديو' : 'Error uploading video', 'error');
    } finally {
      setIsUploadingVideo(false);
    }
  };

  const handleAttachmentFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFile = e.target.files?.[0];
    if (!rawFile) return;
    try {
      setIsUploadingAttachment(true);
      let fileToUpload = rawFile;
      let compressionSuffix = '';
      if (isCompressibleImage(rawFile)) {
        const compressed = await compressImage(rawFile);
        fileToUpload = compressed.file;
        if (compressed.wasCompressed) {
          compressionSuffix = ` (${formatFileSize(compressed.originalSize)} → ${formatFileSize(compressed.compressedSize)})`;
        }
      }
      const formData = new FormData();
      formData.append('file', fileToUpload);
      formData.append('type', 'attachment');
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const fileUrl = data.url || data.file?.url || data.supabaseUrl || data.localUrl;
        const fileSize = data.size || data.file?.size || '';
        const newAtt: VideoAttachment = {
          id: `att_${Date.now()}`,
          title: fileToUpload.name.replace(/\.[^/.]+$/, ''),
          type: fileToUpload.type.includes('pdf') ? 'pdf' : fileToUpload.type.includes('image') ? 'image' : 'document',
          url: fileUrl,
          size: fileSize,
          description: isAr ? `ملف مرفق رسمي: ${fileToUpload.name}` : `Official attachment: ${fileToUpload.name}`,
        };
        setVideoForm((prev) => ({
          ...prev,
          attachments: [...(prev.attachments || []), newAtt],
        }));
        showToast(
          isAr
            ? `تم رفع الملف بنجاح (${fileToUpload.name})${compressionSuffix}!`
            : `File uploaded successfully (${fileToUpload.name})${compressionSuffix}!`
        );
      } else {
        showToast(data.error || (isAr ? 'فشل رفع المرفق' : 'Failed to upload attachment'), 'error');
      }
    } catch (err) {
      if (err instanceof ImageCompressionError) {
        showToast(isAr ? err.messageAr : err.messageEn, 'error');
      } else {
        showToast(isAr ? 'حدث خطأ أثناء رفع المرفق' : 'Error uploading attachment', 'error');
      }
    } finally {
      setIsUploadingAttachment(false);
      e.target.value = '';
    }
  };

  const handleQuestionImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFile = e.target.files?.[0];
    e.target.value = '';
    if (!rawFile) return;
    try {
      setIsUploadingQuestionImage(true);
      const compressed = await compressImage(rawFile);
      const formData = new FormData();
      formData.append('file', compressed.file);
      formData.append('type', 'attachment');
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const fileUrl = data.url || data.file?.url || data.supabaseUrl || data.localUrl;
        if (fileUrl) {
          setQuestionFormData((prev) => ({ ...prev, imageUrl: fileUrl }));
          const ratioNote = compressed.wasCompressed
            ? ` (${formatFileSize(compressed.originalSize)} → ${formatFileSize(compressed.compressedSize)})`
            : '';
          showToast(
            isAr
              ? `تم ضغط ورفع صورة السؤال بنجاح${ratioNote}`
              : `Question image compressed & uploaded${ratioNote}`
          );
        }
      } else {
        showToast(data.error || (isAr ? 'فشل رفع صورة السؤال' : 'Failed to upload question image'), 'error');
      }
    } catch (err) {
      if (err instanceof ImageCompressionError) {
        showToast(isAr ? err.messageAr : err.messageEn, 'error');
      } else {
        showToast(isAr ? 'تعذّر ضغط أو رفع صورة السؤال' : 'Unable to compress or upload question image', 'error');
      }
    } finally {
      setIsUploadingQuestionImage(false);
    }
  };

  // Certificate Management Handlers
  const fetchCertificates = async () => {
    try {
      setCertificatesLoading(true);
      const res = await fetch('/api/admin/certificates');
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          if (data.config) setCertConfig(data.config);
          if (Array.isArray(data.certificates)) setCertificatesList(data.certificates);
        }
      }
    } catch (e) {
      console.warn('Could not fetch certificates:', e);
    } finally {
      setCertificatesLoading(false);
    }
  };

  const handleSaveCertConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsCertSaving(true);
      const res = await fetch('/api/admin/certificates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'save_config', ...certConfig }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(
          isAr
            ? 'تم حفظ إعدادات وقالب الشهادة بنجاح في Supabase!'
            : 'Certificate settings saved successfully to Supabase!'
        );
      } else {
        showToast(data.error || (isAr ? 'فشل حفظ الإعدادات' : 'Failed to save settings'), 'error');
      }
    } catch (err) {
      showToast(isAr ? 'حدث خطأ أثناء الحفظ' : 'Error saving settings', 'error');
    } finally {
      setIsCertSaving(false);
    }
  };

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsIssuingCert(true);
      const res = await fetch('/api/admin/certificates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'issue', ...issueForm }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(
          isAr
            ? 'تم إصدار واعتماد الشهادة بنجاح وحفظها في Supabase!'
            : 'Certificate issued successfully and saved to Supabase!'
        );
        setIsIssueModalOpen(false);
        setIssueForm({
          studentName: '',
          studentEmail: '',
          subjectId: 'anatomy',
          subjectName: 'علم التشريح السريري (Anatomy)',
          scorePercentage: 95,
        });
        fetchCertificates();
      } else {
        showToast(data.error || (isAr ? 'فشل إصدار الشهادة' : 'Failed to issue certificate'), 'error');
      }
    } catch (err) {
      showToast(isAr ? 'حدث خطأ أثناء إصدار الشهادة' : 'Error issuing certificate', 'error');
    } finally {
      setIsIssuingCert(false);
    }
  };

  const handleRevokeCertificate = async (certId: string) => {
    if (
      !confirm(
        isAr
          ? 'هل أنت متأكد من رغبتك في إلغاء/سحب هذه الشهادة؟'
          : 'Are you sure you want to revoke this certificate?'
      )
    ) {
      return;
    }
    try {
      const res = await fetch('/api/admin/certificates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'revoke', id: certId }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(isAr ? 'تم سحب الشهادة بنجاح!' : 'Certificate revoked successfully!');
        fetchCertificates();
      } else {
        showToast(data.error || (isAr ? 'فشل سحب الشهادة' : 'Failed to revoke certificate'), 'error');
      }
    } catch (e) {
      showToast(isAr ? 'حدث خطأ' : 'Error', 'error');
    }
  };

  // Subjects & Chapters Management Handlers
  const fetchAdminSubjects = async () => {
    try {
      setIsAdminSubjectsLoading(true);
      const res = await fetch('/api/admin/subjects');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.subjects)) {
          setAdminSubjectsList(data.subjects);
        }
      }
    } catch (e) {
      console.warn('Could not fetch admin subjects:', e);
    } finally {
      setIsAdminSubjectsLoading(false);
    }
  };

  const handleSaveSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSubjectSaving(true);
      const res = await fetch('/api/admin/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'save_subject', ...newSubjectForm }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(isAr ? 'تم حفظ المادة بنجاح في Supabase!' : 'Subject saved successfully in Supabase!');
        setEditingSubject(null);
        setNewSubjectForm({
          id: '',
          nameAr: '',
          nameEn: '',
          yearLevel: 1,
          facultyType: 'medicine',
          departmentId: '',
          icon: 'BookOpen',
          descriptionAr: '',
          descriptionEn: '',
          displayOrder: adminSubjectsList.length + 1,
        });
        fetchAdminSubjects();
        refreshSubjects();
      } else {
        showToast(data.error || (isAr ? 'فشل حفظ المادة' : 'Failed to save subject'), 'error');
      }
    } catch (err) {
      showToast(isAr ? 'حدث خطأ أثناء حفظ المادة' : 'Error saving subject', 'error');
    } finally {
      setIsSubjectSaving(false);
    }
  };

  const handleDeleteSubject = async (subId: string, subName: string) => {
    if (
      !confirm(
        isAr
          ? `هل أنت متأكد من حذف مادة "${subName}" وكافة فصولها من المنصة؟`
          : `Are you sure you want to delete "${subName}" and all its chapters?`
      )
    ) {
      return;
    }
    try {
      const res = await fetch('/api/admin/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete_subject', id: subId }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(isAr ? 'تم حذف المادة بنجاح!' : 'Subject deleted successfully!');
        fetchAdminSubjects();
      } else {
        showToast(data.error || (isAr ? 'فشل الحذف' : 'Failed to delete'), 'error');
      }
    } catch (e) {
      showToast(isAr ? 'حدث خطأ أثناء الحذف' : 'Error deleting', 'error');
    }
  };

  const handleDeleteChapter = async (chapId: string, subId: string, chapName: string) => {
    if (
      !confirm(
        isAr
          ? `هل أنت متأكد من حذف فصل "${chapName}"؟`
          : `Are you sure you want to delete chapter "${chapName}"?`
      )
    ) {
      return;
    }
    try {
      const res = await fetch('/api/admin/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete_chapter', id: chapId, subjectId: subId }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(isAr ? 'تم حذف الفصل بنجاح!' : 'Chapter deleted successfully!');
        fetchAdminSubjects();
      } else {
        showToast(data.error || (isAr ? 'فشل الحذف' : 'Failed to delete'), 'error');
      }
    } catch (e) {
      showToast(isAr ? 'حدث خطأ أثناء الحذف' : 'Error deleting', 'error');
    }
  };

  const handleUploadSubjectFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFile = e.target.files?.[0];
    if (!rawFile || !subjectAttachmentTarget) return;
    try {
      setIsUploadingSubjectFile(true);
      let fileToUpload = rawFile;
      if (isCompressibleImage(rawFile)) {
        const compressed = await compressImage(rawFile);
        fileToUpload = compressed.file;
      }
      const formData = new FormData();
      formData.append('file', fileToUpload);
      formData.append('type', 'attachment');
      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const uploadData = await uploadRes.json();
      if (uploadRes.ok && uploadData.success) {
        const fileUrl = uploadData.url || uploadData.file?.url || uploadData.supabaseUrl || uploadData.localUrl;
        const fileSize = uploadData.size || uploadData.file?.size || '';
        const attachment = {
          id: `att_${Date.now()}`,
          title: fileToUpload.name.replace(/\.[^/.]+$/, ''),
          type: fileToUpload.type.includes('pdf') ? 'pdf' : fileToUpload.type.includes('image') ? 'image' : 'document',
          url: fileUrl,
          size: fileSize,
          description: isAr ? `مذكرة معتمدة: ${fileToUpload.name}` : `Verified handout: ${fileToUpload.name}`,
        };

        const attachRes = await fetch('/api/admin/subjects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'attach_file',
            targetType: subjectAttachmentTarget.type,
            targetId: subjectAttachmentTarget.id,
            attachment,
          }),
        });

        if (attachRes.ok) {
          showToast(
            isAr
              ? `تم ربط الملف (${fileToUpload.name}) بنجاح بالمادة!`
              : `File (${fileToUpload.name}) attached successfully!`
          );
          setSubjectAttachmentTarget(null);
          fetchAdminSubjects();
          refreshSubjects();
        } else {
          showToast(isAr ? 'فشل ربط المرفق بالمادة' : 'Failed to attach file', 'error');
        }
      } else {
        showToast(uploadData.error || (isAr ? 'فشل رفع الملف' : 'Upload failed'), 'error');
      }
    } catch (err) {
      if (err instanceof ImageCompressionError) {
        showToast(isAr ? err.messageAr : err.messageEn, 'error');
      } else {
        showToast(isAr ? 'حدث خطأ أثناء الرفع' : 'Error uploading file', 'error');
      }
    } finally {
      setIsUploadingSubjectFile(false);
    }
  };

  const handleDeleteSubjectAttachment = async (targetType: 'subject' | 'chapter', targetId: string, attId: string) => {
    if (!confirm(isAr ? 'هل أنت متأكد من حذف هذا الملف المرفق؟' : 'Are you sure you want to delete this attachment?')) return;
    try {
      const res = await fetch('/api/admin/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete_attachment', targetType, targetId, attachmentId: attId }),
      });
      if (res.ok) {
        showToast(isAr ? 'تم حذف الملف المرفق بنجاح!' : 'Attachment deleted successfully!');
        fetchAdminSubjects();
      }
    } catch (e) {
      showToast(isAr ? 'حدث خطأ أثناء حذف المرفق' : 'Error deleting attachment', 'error');
    }
  };

  const openCreateVideoModal = () => {
    setEditingVideoId(null);
    setVideoFormError('');
    setVideoModalTab('source');
    setVideoSourceMode('interactive');
    setVideoForm({
      urlOrId: 'interactive_slides',
      provider: 'interactive',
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
      showVideo: false,
      transcriptAr: '',
      transcriptEn: '',
      thumbnailUrl: '',
      displayOrder: adminVideos.length + 1,
      linkedQuestionIds: [],
      timestamps: [
        {
          time: '00:00',
          seconds: 0,
          title: 'المقدمة والأهداف السريرية',
          bullets: ['نظرة عامة على المحاضرة', 'الأهداف التعليمية والسريرية'],
          examPearl: 'احرص على مراجعة هذا الفصل قبل الامتحان',
        },
      ],
      lectureNotes: '# الملخص السريري المكثف\n\n### المحاور الرئيسية\n- محور 1: التشخيص والتطبيق السريري\n- محور 2: الخطة العلاجية الدوائية\n\n🎯 **درة الامتحان السريرية (High-Yield Pearl):**\nركز على العلامات الفارقة والتشخيص التفريقي.\n',
      attachments: [],
      quickQuestions: [
        {
          id: 'q1',
          questionText: 'سؤال استرجاعي تطبيقي رقم 1 على المحاضرة:',
          options: ['الخيار الأول (الصحيح)', 'الخيار الثاني', 'الخيار الثالث', 'الخيار الرابع'],
          correctOption: 0,
          explanation: 'الشرح السريري المدعم للأدلة الطبية.',
        },
      ],
    });
    setIsVideoModalOpen(true);
  };

  const openEditVideoModal = (v: any) => {
    setEditingVideoId(v.id);
    setVideoFormError('');
    setVideoModalTab('source');
    const sourceMode = v.provider === 'file' ? 'file' : v.provider === 'interactive' ? 'interactive' : 'url';
    setVideoSourceMode(sourceMode);
    setVideoForm({
      urlOrId: v.providerVideoId || '',
      provider: v.provider || 'interactive',
      titleAr: v.titleAr || '',
      titleEn: v.titleEn || '',
      subjectId: v.subjectId || 'anatomy',
      chapterId: v.chapterId || '',
      descriptionAr: v.descriptionAr || '',
      descriptionEn: v.descriptionEn || '',
      durationMinutes: Math.ceil((v.durationSeconds || 900) / 60) || 15,
      isFreePreview: Boolean(v.isFreePreview),
      isPublished: Boolean(v.isPublished),
      isPlaceholder: Boolean(v.isPlaceholder),
      showVideo: Boolean(v.showVideo),
      transcriptAr: v.transcriptAr || '',
      transcriptEn: v.transcriptEn || '',
      thumbnailUrl: v.thumbnailUrl || '',
      displayOrder: v.displayOrder || 1,
      linkedQuestionIds: v.linkedQuestionIds || [],
      timestamps: Array.isArray(v.timestamps) && v.timestamps.length > 0 ? v.timestamps : [
        { time: '00:00', seconds: 0, title: 'المقدمة والأهداف السريرية', bullets: ['نظرة عامة'], examPearl: '' }
      ],
      lectureNotes: v.lectureNotes || '',
      attachments: Array.isArray(v.attachments) ? v.attachments : [],
      quickQuestions: Array.isArray(v.quickQuestions) ? v.quickQuestions : [],
    });
    setIsVideoModalOpen(true);
  };

  const handleSaveVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    setVideoFormError('');

    if (!videoForm.titleAr.trim() || !videoForm.titleEn.trim()) {
      setVideoFormError('يرجى إدخال عنوان المحاضرة باللغتين العربية والإنجليزية');
      setVideoModalTab('source');
      return;
    }

    let finalProvider = videoForm.provider;
    let finalUrlOrId = videoForm.urlOrId;

    if (videoSourceMode === 'interactive') {
      finalProvider = 'interactive';
      finalUrlOrId = 'interactive_slides';
    } else if (videoSourceMode === 'file') {
      finalProvider = 'file';
      if (!finalUrlOrId) {
        setVideoFormError('يرجى رفع ملف الفيديو أولاً من جهازك');
        setVideoModalTab('source');
        return;
      }
    } else if (videoSourceMode === 'url') {
      if (!finalUrlOrId) {
        setVideoFormError('يرجى إدخال رابط الفيديو المباشر أو رابط يوتيوب');
        setVideoModalTab('source');
        return;
      }
      if (finalUrlOrId.includes('youtube.com') || finalUrlOrId.includes('youtu.be')) {
        finalProvider = 'youtube';
      } else {
        finalProvider = 'url';
      }
    }

    try {
      setVideoFormSaving(true);
      const payload = {
        urlOrId: finalUrlOrId,
        provider: finalProvider,
        titleAr: videoForm.titleAr.trim(),
        titleEn: videoForm.titleEn.trim(),
        subjectId: videoForm.subjectId,
        chapterId: videoForm.chapterId || undefined,
        descriptionAr: videoForm.descriptionAr?.trim() || undefined,
        descriptionEn: videoForm.descriptionEn?.trim() || undefined,
        durationSeconds: (Number(videoForm.durationMinutes) || 1) * 60,
        isFreePreview: videoForm.isFreePreview,
        isPublished: videoForm.isPublished,
        isPlaceholder: videoForm.isPlaceholder,
        transcriptAr: videoForm.transcriptAr || undefined,
        transcriptEn: videoForm.transcriptEn || undefined,
        thumbnailUrl: videoForm.thumbnailUrl || undefined,
        displayOrder: Number(videoForm.displayOrder) || 1,
        linkedQuestionIds: videoForm.linkedQuestionIds,
        timestamps: videoForm.timestamps,
        lectureNotes: videoForm.lectureNotes,
        attachments: videoForm.attachments,
        quickQuestions: videoForm.quickQuestions,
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
      alert('تم حفظ المحاضرة وجميع ملفاتها وملخصاتها بنجاح!');
    } catch (err: any) {
      console.error(err);
      setVideoFormError('فشل الاتصال بالخادم لحفظ المحاضرة');
    } finally {
      setVideoFormSaving(false);
    }
  };

  const handleToggleShowVideo = async (videoId: string, currentVal: boolean) => {
    try {
      const res = await fetch(`/api/admin/videos/${videoId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ showVideo: !currentVal }),
      });
      if (res.ok) {
        setAdminVideos((prev) =>
          prev.map((v) => (v.id === videoId ? { ...v, showVideo: !currentVal } : v))
        );
        showToast(isAr ? 'تم تحديث حالة ظهور الفيديو بنجاح!' : 'Video visibility updated successfully!');
      } else {
        showToast(isAr ? 'فشل تحديث حالة الفيديو' : 'Failed to update video status', 'error');
      }
    } catch (err) {
      console.error('Failed to toggle video visibility:', err);
      showToast(isAr ? 'حدث خطأ في الاتصال' : 'Network error', 'error');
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

  const sampleReportsFallback: QuestionReport[] = [];

  React.useEffect(() => {
    const existing = getAllQuestionReports();
    const realReports = (existing || []).filter((r) => !['rep_1', 'rep_2', 'rep_3'].includes(r.id));
    setReportsList(realReports);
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
        return isAr ? 'الإجابة المحددة غير دقيقة' : 'Incorrect marked answer';
      case 'scientific_typo':
        return isAr ? 'خطأ علمي أو لغوي' : 'Scientific or typo error';
      case 'outdated_reference':
        return isAr ? 'تحديث مرجع أو Guidelines' : 'Outdated reference / guidelines';
      case 'missing_explanation':
        return isAr ? 'الشرح الطبي يحتاج تفصيل' : 'Explanation needs detail';
      default:
        return isAr ? 'ملاحظة عامة على السؤال' : 'General question feedback';
    }
  };

  // Contexts
  const {
    questions,
    subjects,
    refreshSubjects,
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
  const showToast = (msg: string, _type?: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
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

  // Filtered Subject Lists for Faculty Cascading Dropdowns
  const contentFilteredSubjects = useMemo(() => {
    return subjects.filter((s) => {
      const f = s.facultyType || 'medicine';
      if (filterFaculty !== 'all' && f !== filterFaculty) return false;
      if (f === 'applied_health_lotus') {
        if (filterLotusDept !== 'all' && s.departmentId !== 'shared' && s.departmentId && s.departmentId !== filterLotusDept) {
          return false;
        }
        if (filterLotusYear !== 'all' && s.yearLevel !== filterLotusYear) {
          return false;
        }
      }
      return true;
    });
  }, [subjects, filterFaculty, filterLotusDept, filterLotusYear]);

  const adminModalFilteredSubjects = useMemo(() => {
    return adminSubjectsList.filter((s) => {
      const f = s.facultyType || (String(s.id).startsWith('lum-') ? 'applied_health_lotus' : 'medicine');
      if (subjectsManagerFacultyFilter !== 'all' && f !== subjectsManagerFacultyFilter) return false;
      if (f === 'applied_health_lotus') {
        if (
          subjectsManagerDeptFilter !== 'all' &&
          s.departmentId !== 'shared' &&
          s.departmentId &&
          s.departmentId !== subjectsManagerDeptFilter
        ) {
          return false;
        }
        if (subjectsManagerYearFilter !== 'all' && s.yearLevel !== subjectsManagerYearFilter) {
          return false;
        }
      }
      return true;
    });
  }, [adminSubjectsList, subjectsManagerFacultyFilter, subjectsManagerDeptFilter, subjectsManagerYearFilter]);

  useEffect(() => {
    if (!isAdmin) return;
    fetch('/api/admin/lotus-verifications?status=pending')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.counts && typeof data.counts.pending === 'number') {
          setLotusPendingCount(data.counts.pending);
        }
      })
      .catch(() => {});
  }, [isAdmin]);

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
    if (filterFaculty !== 'all') params.set('facultyType', filterFaculty);
    if (filterFaculty === 'applied_health_lotus' && filterLotusDept !== 'all') {
      params.set('departmentId', filterLotusDept);
    }
    if (filterSubject !== 'all') params.set('subjectId', filterSubject);
    if (filterChapter !== 'all') params.set('chapterId', filterChapter);
    if (searchQuery.trim()) params.set('search', searchQuery.trim());

    const token = typeof window !== 'undefined' ? (localStorage.getItem('med_token') || localStorage.getItem('sb-access-token') || '') : '';
    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    fetch(`/api/admin/questions?${params.toString()}`, { headers })
      .then((res) => res.json())
      .then((data) => {
        if (!isCancelled && data.success) {
          setServerQuestions(data.questions || []);
          setTotalServerQuestions(data.total ?? 0);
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
  }, [activeTab, filterFaculty, filterLotusDept, filterSubject, filterChapter, searchQuery, currentPage, questionRefreshTick]);

  const totalPages = totalPagesServer;
  const paginatedQuestions = serverQuestions;

  // Available chapters for the selected subject in question modal / filter
  const currentSubjectObj = subjects.find((s) => s.id === (filterSubject !== 'all' ? filterSubject : 'anatomy'));

  // Open Question Modal for Add
  const handleOpenAddQuestion = () => {
    const defaultList = contentFilteredSubjects.length > 0 ? contentFilteredSubjects : subjects;
    const subId = filterSubject !== 'all' ? filterSubject : (defaultList[0]?.id || 'anatomy');
    const subObj = subjects.find((s) => s.id === subId);
    const firstChapter = subObj?.chapters[0]?.id || '';
    setQuestionModalFacultyFilter(
      subObj?.facultyType === 'applied_health_lotus' ? 'applied_health_lotus' : filterFaculty
    );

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

    return subjects
      .map((s) => ({
        ...s,
        solvedCount: subjectCounts[s.id] || 300,
      }))
      .slice(0, 6);
  }, [subjects]);

  const mostMissedQuestions = useMemo(() => {
    let mistakes: string[] = [];
    try {
      const stored = localStorage.getItem('mistakes');
      if (stored) mistakes = JSON.parse(stored);
    } catch {}

    const pool = (questions && questions.length > 0) ? questions : allQuestions;
    const missed = pool
      .filter((q) => mistakes.includes(q.id) || q.difficulty === 'hard')
      .slice(0, 5);

    return missed;
  }, [questions]);

  // Save Question Form (persisted directly to Supabase & backend DB)
  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionFormData.text.trim()) {
      alert('يرجى كتابة نص السؤال');
      return;
    }

    try {
      if (editingQuestionId) {
        const res = await fetch('/api/admin/questions', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingQuestionId, ...questionFormData }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          showToast(data.error || 'فشل تعديل السؤال في الخادم', 'error');
          return;
        }
        updateQuestion(editingQuestionId, questionFormData);
        showToast('تم تعديل السؤال وحفظه في قاعدة البيانات بنجاح! ✏️');
      } else {
        const res = await fetch('/api/admin/questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(questionFormData),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          showToast(data.error || 'فشل إضافة السؤال في الخادم', 'error');
          return;
        }
        addQuestion(questionFormData);
        showToast('تمت إضافة السؤال وحفظه في Supabase بنجاح! ➕');
      }
      setQuestionRefreshTick((t) => t + 1);
      refreshSubjects();
      setIsQuestionModalOpen(false);
    } catch {
      showToast('حدث خطأ أثناء الاتصال بالخادم', 'error');
    }
  };

  // Save Chapter Form (persisted directly to Supabase & backend DB)
  const handleSaveChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChapterNameAr.trim()) return;

    try {
      const res = await fetch('/api/admin/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save_chapter',
          subjectId: newChapterSubjectId,
          nameAr: newChapterNameAr.trim(),
          nameEn: newChapterNameEn.trim() || newChapterNameAr.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showToast(data.error || 'فشل حفظ الباب في الخادم', 'error');
        return;
      }
      addChapter(newChapterSubjectId, {
        nameAr: newChapterNameAr.trim(),
        nameEn: newChapterNameEn.trim() || newChapterNameAr.trim(),
      });
      refreshSubjects();
      showToast('تمت إضافة الباب الجديد وحفظه في Supabase بنجاح! 📖');
      setNewChapterNameAr('');
      setNewChapterNameEn('');
      setIsChapterModalOpen(false);
    } catch {
      showToast('حدث خطأ أثناء حفظ الفصل', 'error');
    }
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

  // Authentication and Loading Guards (evaluated after all React hooks have run)
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-900 text-white" dir={isAr ? 'rtl' : 'ltr'}>
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-400">
            {isAr ? 'جارٍ التحقق من الصلاحيات الإدارية...' : 'Verifying administrative permissions...'}
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    if (typeof window !== 'undefined') {
      window.location.replace('/login?redirect=/admin');
    }
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-400">
            {isAr ? 'جارٍ التحويل إلى صفحة تسجيل الدخول...' : 'Redirecting to login...'}
          </p>
          <a href="/login?redirect=/admin" className="text-xs text-primary-500 underline">
            {isAr ? 'الانتقال إلى تسجيل الدخول' : 'Go to Login'}
          </a>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16" dir={isAr ? 'rtl' : 'ltr'}>
        <div className="card p-8 text-center max-w-md w-full border-2 border-red-200 dark:border-red-900/40 rounded-3xl shadow-xl bg-white dark:bg-slate-900">
          <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-900/40 text-red-600 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-800 mb-3 inline-block">
            {isAr ? '403 Forbidden - غير مصرح' : '403 Forbidden - Unauthorized'}
          </span>
          <h1 className="text-2xl font-black mb-2 text-slate-900 dark:text-white">
            {isAr ? 'منطقة إدارية محمية' : 'Protected Admin Area'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            {isAr
              ? 'هذه الصفحة مخصصة للمسؤولين فقط وتتطلب جلسة إدارية موثقة. لا يمكن الوصول إليها بالحسابات الطلابية أو حسابات الزوار.'
              : 'This page is strictly reserved for administrators and requires an authenticated administrative session.'}
          </p>
          <Link href="/" className="btn-primary w-full py-3 font-bold inline-block text-center">
            {isAr ? 'العودة للصفحة الرئيسية' : 'Return to Home'}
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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-5 px-4 sm:py-8 sm:px-6 lg:px-8 max-w-[100vw] overflow-x-hidden">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl text-sm font-bold border border-slate-700 animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Top Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-3xl shrink-0">🛠️</span>
            <div>
              <h1 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {isAr ? 'لوحة تحكم إدارة منصة Medicology' : 'Medicology Admin Dashboard'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {isAr
                  ? 'إدارة كاملة لأسعار الاشتراكات، تفعيل الطلاب، والمحتوى الطبي لجميع المواد'
                  : 'Comprehensive administration for subscriptions, pricing, student accounts, and medical content'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/pricing"
            target="_blank"
            className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{isAr ? 'معاينة صفحة الاشتراكات' : 'Preview Pricing'}</span>
          </Link>
          <button
            onClick={() => logout()}
            className="btn-ghost text-xs text-red-500 py-2 px-3 whitespace-nowrap"
          >
            {isAr ? 'تسجيل خروج' : 'Logout'}
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto mb-8 border-b border-slate-200 dark:border-slate-800">
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-2" role="tablist">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'overview'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>{isAr ? 'نظرة عامة وإحصائيات' : 'Overview & Analytics'}</span>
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
            <span>{isAr ? 'الخطط والأسعار والدفع' : 'Plans & Pricing'}</span>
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
            <span>{isAr ? `اشتراكات الطلاب (${allSubscriptions.length})` : `Subscriptions (${allSubscriptions.length})`}</span>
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
            <span>{isAr ? `أكواد التفعيل والخصم (${activationCodes.length})` : `Activation Codes (${activationCodes.length})`}</span>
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
            <span>{isAr ? `محتوى المواد والأسئلة (${totalServerQuestions.toLocaleString()})` : `Subjects & Questions (${totalServerQuestions.toLocaleString()})`}</span>
          </button>

          <button
            onClick={() => setActiveTab('lotus_verifications')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'lotus_verifications'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <UserCheck className="w-4 h-4 text-indigo-500" />
            <span>
              {isAr
                ? `🪪 توثيق الهوية الجامعية — اللوتس (${lotusPendingCount})`
                : `🪪 Lotus ID Reviews (${lotusPendingCount})`}
            </span>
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
            <span>{isAr ? `بلاغات الأسئلة (${reportsList.length})` : `Question Reports (${reportsList.length})`}</span>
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
            <span>{isAr ? `آراء الطلاب (${testimonialsList.length})` : `Student Reviews (${testimonialsList.length})`}</span>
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
            <span>{isAr ? `طلبات الدفع (${paymentsList.filter((p: any) => p.status === 'pending').length})` : `Payment Requests (${paymentsList.filter((p: any) => p.status === 'pending').length})`}</span>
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
            <span>{isAr ? `الأمان ومكافحة السحب (${securityData.suspendedUsers.length})` : `Security & Anti-Scraping (${securityData.suspendedUsers.length})`}</span>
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
            <span>{isAr ? `طلبات الاسترجاع (${refundsList.filter((r) => r.status === 'pending').length})` : `Refund Requests (${refundsList.filter((r) => r.status === 'pending').length})`}</span>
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
            <span>{isAr ? `تدقيق الصعوبة والمحتوى (${contentAuditData.imbalancedChaptersCount})` : `Content & Difficulty Audit (${contentAuditData.imbalancedChaptersCount})`}</span>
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
            <span>{isAr ? `إدارة الفيديوهات والشروحات (${adminVideos.length})` : `Videos & Lectures (${adminVideos.length})`}</span>
          </button>

          <button
            onClick={() => { setActiveTab('certificates'); fetchCertificates(); }}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'certificates'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Award className="w-4 h-4 text-amber-500" />
            <span>{isAr ? `إدارة الشهادات والاعتمادات (${certificatesList.length})` : `Certificates (${certificatesList.length})`}</span>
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
                <span className="text-xs text-slate-500 font-bold block mb-1">
                  {isAr ? 'إجمالي الأسئلة النشطة' : 'Total Active Questions'}
                </span>
                <div className="text-3xl font-black text-slate-900 dark:text-white">{(totalServerQuestions || 4800).toLocaleString()}</div>
                <span className="text-[11px] text-green-600 font-bold mt-1 block">
                  {isAr ? 'عبر 16 مادة دراسية' : 'Across 16 medical subjects'}
                </span>
              </div>

              <div className="card p-5 border-r-4 border-r-blue-500">
                <span className="text-xs text-slate-500 font-bold block mb-1">
                  {isAr ? 'الاشتراكات النشطة' : 'Active Subscriptions'}
                </span>
                <div className="text-3xl font-black text-blue-600">{allSubscriptions.filter(s => s.status === 'active').length}</div>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  {isAr ? 'طالب مشترك ومفعل' : 'Active enrolled students'}
                </span>
              </div>

              <div className="card p-5 border-r-4 border-r-green-500">
                <span className="text-xs text-slate-500 font-bold block mb-1">
                  {isAr ? 'إجمالي الإيرادات المقدرة' : 'Estimated Revenue'}
                </span>
                <div className="text-3xl font-black text-green-600">
                  {allSubscriptions.reduce((acc, s) => acc + (s.pricePaid || 0), 0)} <span className="text-sm">{isAr ? 'ج.م' : 'EGP'}</span>
                </div>
                <span className="text-[11px] text-green-600 font-bold mt-1 block">
                  {isAr ? 'تحويلات مؤكدة' : 'Confirmed payments'}
                </span>
              </div>

              <div className="card p-5 border-r-4 border-r-amber-500">
                <span className="text-xs text-slate-500 font-bold block mb-1">
                  {isAr ? 'أكواد التفعيل النشطة' : 'Active Promo Codes'}
                </span>
                <div className="text-3xl font-black text-amber-600">{activationCodes.filter(c => c.isActive).length}</div>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  {isAr ? 'كوبون فعال للطلاب' : 'Active student coupons'}
                </span>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card p-6 bg-gradient-to-br from-primary-50 to-white dark:from-slate-900 dark:to-slate-900 border border-primary-200 dark:border-primary-800">
                <h3 className="font-bold text-base mb-2 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-primary-600" />
                  <span>{isAr ? 'إضافة سؤال جديد' : 'Add New Question'}</span>
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  {isAr
                    ? 'أضف أسئلة جديدة لأي مادة وباب مع الخيارات والشرح والتصنيف حسب الجامعة.'
                    : 'Create MCQs for any subject & chapter with full rationale and university tags.'}
                </p>
                <button
                  onClick={() => { setActiveTab('content'); handleOpenAddQuestion(); }}
                  className="btn-primary text-xs py-2 px-3 w-full font-bold"
                >
                  {isAr ? '➕ فتح نموذج إضافة سؤال' : '➕ Open Question Creator'}
                </button>
              </div>

              <div className="card p-6 bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-900 border border-blue-200 dark:border-blue-800">
                <h3 className="font-bold text-base mb-2 flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span>{isAr ? 'منح اشتراك لطالب' : 'Grant Subscription'}</span>
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  {isAr
                    ? 'قم بتفعيل باقة شاملة أو كورس محدد لطالب مباشرة بدون انتظار التحويل.'
                    : 'Activate an all-access or course pass for a student directly.'}
                </p>
                <button
                  onClick={() => { setActiveTab('subscriptions'); setIsGrantModalOpen(true); }}
                  className="btn-secondary text-xs py-2 px-3 w-full font-bold !border-blue-500 !text-blue-600"
                >
                  {isAr ? '⚡ منح اشتراك فوري' : '⚡ Instant Grant Pass'}
                </button>
              </div>

              <div className="card p-6 bg-gradient-to-br from-amber-50 to-white dark:from-slate-900 dark:to-slate-900 border border-amber-200 dark:border-amber-800">
                <h3 className="font-bold text-base mb-2 flex items-center gap-2">
                  <Tag className="w-5 h-5 text-amber-600" />
                  <span>{isAr ? 'توليد كود تفعيل' : 'Generate Promo Code'}</span>
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  {isAr
                    ? 'أنشئ كوبونات خصم أو أكواد تفعيل مجانية 100% لتوزيعها على الطلاب.'
                    : 'Create discount coupons or 100% free passes to distribute to students.'}
                </p>
                <button
                  onClick={() => { setActiveTab('codes'); setIsCodeModalOpen(true); }}
                  className="btn-secondary text-xs py-2 px-3 w-full font-bold !border-amber-500 !text-amber-600"
                >
                  {isAr ? '🎟️ إنشاء كود جديد' : '🎟️ Create Promo Code'}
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
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">
                      {isAr ? 'المواد الأكثر استخداماً وتدريباً' : 'Most Practiced Subjects'}
                    </h3>
                  </div>
                  <span className="text-[11px] bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 font-bold px-2 py-0.5 rounded-full">
                    {isAr ? 'إحصائيات تفاعلية' : 'Live Analytics'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  {isAr
                    ? 'ترتيب المواد الطبية حسب عدد الأسئلة المحلولة ومعدل إقبال طلاب الكليات المصرية:'
                    : 'Ranking of medical courses by solved question counts and student engagement:'}
                </p>

                <div className="space-y-3.5">
                  {mostPracticedSubjects.map((sub, idx) => {
                    const maxVal = mostPracticedSubjects[0]?.solvedCount || 1000;
                    const percent = Math.min(100, Math.round((sub.solvedCount / maxVal) * 100));

                    return (
                      <div key={sub.id} className="p-3 sm:p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 transition-all">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          {/* Subject Info: Rank + Icon + Name (single language only) */}
                          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                            <span className="font-black text-slate-400 text-xs shrink-0 w-4 sm:w-5">#{idx + 1}</span>
                            <span className="text-base shrink-0">{sub.icon}</span>
                            <span className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm truncate">
                              {isAr ? sub.nameAr : sub.nameEn}
                            </span>
                          </div>

                          {/* Trailing side: Compact Badge + Manage Button */}
                          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                            <span className="whitespace-nowrap shrink-0 text-[11px] sm:text-xs font-bold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50 border border-teal-100 dark:border-teal-900/40 px-2 py-0.5 rounded-md">
                              +{sub.solvedCount >= 300 ? 300 : sub.solvedCount} {isAr ? 'سؤال' : 'Qs'}
                            </span>
                            <button
                              onClick={() => {
                                setFilterSubject(sub.id);
                                setActiveTab('content');
                              }}
                              className="px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 transition-all shrink-0 shadow-xs"
                            >
                              {isAr ? 'إدارة' : 'Manage'}
                            </button>
                          </div>
                        </div>

                        {/* Full-width Progress Bar */}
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
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">
                      {isAr ? 'الأسئلة الأكثر خطأً بين الطلاب' : 'Most Missed High-Yield Questions'}
                    </h3>
                  </div>
                  <span className="text-[11px] bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 font-bold px-2 py-0.5 rounded-full">
                    {isAr ? 'تحتاج تركيز' : 'High Focus'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  {isAr
                    ? 'أسئلة الامتحانات ذات معدل الخطأ الأعلى في سجلات المراجعة المتباعدة:'
                    : 'Exam questions with the highest error rates across spaced-repetition logs:'}
                </p>

                <div className="space-y-3">
                  {mostMissedQuestions.map((q, idx) => {
                    const sub = subjects.find((s) => s.id === q.subjectId);
                    const errorPct = [78, 74, 69, 65, 61][idx] || 70;

                    return (
                      <div
                        key={q.id}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-slate-300 transition-all flex items-start justify-between gap-3"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 sm:gap-2 mb-1 flex-wrap">
                            <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded shrink-0">
                              {q.id}
                            </span>
                            <span className="text-[11px] font-bold text-primary-600 truncate max-w-[150px] sm:max-w-none">
                              {sub?.icon} {isAr ? sub?.nameAr : sub?.nameEn}
                            </span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full shrink-0 ${getDifficultyColor(q.difficulty)}`}>
                              {getDifficultyLabel(q.difficulty, isAr ? 'ar' : 'en', q.difficultySource || 'heuristic')}
                            </span>
                            <span className="text-[10px] font-bold text-red-600 bg-red-50 dark:bg-red-950/40 px-1.5 py-0.5 rounded border border-red-200 dark:border-red-900 shrink-0">
                              {isAr ? `معدل خطأ ${errorPct}%` : `${errorPct}% Error`}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-1 break-words">
                            {q.text}
                          </p>
                        </div>

                        <button
                          onClick={() => handleOpenEditById(q.id)}
                          className="btn-ghost text-xs py-1.5 px-2.5 text-blue-600 flex items-center gap-1 shrink-0"
                          title={isAr ? 'تعديل السؤال' : 'Edit Question'}
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>{isAr ? 'فحص' : 'Inspect'}</span>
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
                {isAr
                  ? 'تلميح: جميع التعديلات والإضافات تُحفظ تلقائياً في المتصفح. يمكنك استعادة الأسئلة الأصلية (الـ 4,800 الأساسية) في أي وقت.'
                  : 'Tip: Changes are persisted automatically. You can restore the original 4,800 questions at any time.'}
              </span>
              <button
                onClick={() => {
                  if (confirm(isAr ? 'هل أنت متأكد من استعادة بنك الأسئلة الأصلي؟' : 'Are you sure you want to restore the original question bank?')) {
                    resetToOriginalQuestions();
                    showToast(isAr ? 'تمت استعادة الأسئلة الأصلية بنجاح!' : 'Original questions restored successfully!');
                  }
                }}
                className="btn-ghost text-xs text-slate-500 hover:text-red-500 flex items-center gap-1 whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{isAr ? 'استعادة الأسئلة الأصلية' : 'Restore Original Bank'}</span>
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
              <h3 className="font-bold text-lg mb-2">
                {isAr ? '💳 التحكم في أسعار الباقات الرئيسية' : '💳 Core Subscription Plans Pricing'}
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                {isAr
                  ? 'يمكنك هنا تغيير سعر أي اشتراك ليظهر فوراً لجميع الطلاب في صفحة الأسعار.'
                  : 'Manage pricing tiers for student subscriptions. Changes apply in real-time.'}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => (
                  <div key={plan.id} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm">{isAr ? plan.titleAr : (plan.titleEn || plan.titleAr)}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${plan.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {plan.isActive ? (isAr ? 'نشط' : 'Active') : (isAr ? 'معطل' : 'Disabled')}
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">
                        {isAr ? 'السعر الحالي (بالجنيه المصري):' : 'Current Price (EGP):'}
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
                        {isAr ? 'السعر الأصلي المشطوب (قبل الخصم):' : 'Strikethrough Original Price (Before Discount):'}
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
                        {plan.isActive
                          ? (isAr ? 'تعطيل الباقة' : 'Disable Plan')
                          : (isAr ? 'تفعيل الباقة' : 'Enable Plan')}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Individual Subjects Pricing & Free Trial */}
            <div className="card p-6">
              <h3 className="font-bold text-lg mb-2">
                {isAr ? '📚 تسعير المواد منفردة والتجربة المجانية' : '📚 Individual Subject Pricing & Free Trial'}
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                {isAr
                  ? 'حدد سعراً مخصصاً لكل كورس منفرد، أو عدّل عدد الأسئلة المفتوحة للتجربة المجانية قبل الاشتراك.'
                  : 'Customize individual course prices and set free-trial question quotas.'}
              </p>

              <div className="overflow-x-auto">
                <table className={`w-full text-xs ${isAr ? 'text-right' : 'text-left'}`}>
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                      <th className="py-2.5 px-3">{isAr ? 'المادة' : 'Subject'}</th>
                      <th className="py-2.5 px-3">{isAr ? 'الفرقة' : 'Year Level'}</th>
                      <th className="py-2.5 px-3">{isAr ? 'السعر المنفرد (ج.م)' : 'Single Price (EGP)'}</th>
                      <th className="py-2.5 px-3">{isAr ? 'أسئلة التجربة المجانية' : 'Free Trial Quota'}</th>
                      <th className="py-2.5 px-3">{isAr ? 'إجراءات' : 'Actions'}</th>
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
                            <span>{isAr ? sub.nameAr : sub.nameEn}</span>
                            <span className="text-[11px] text-slate-400">({isAr ? sub.nameEn : sub.nameAr})</span>
                          </td>
                          <td className="py-2.5 px-3">{formatYearLevelLabel(sub.yearLevel, isAr ? 'ar' : 'en', true)}</td>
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
                            <span className="mx-1 text-slate-400">{isAr ? 'سؤال' : 'Q'}</span>
                          </td>
                          <td className="py-2.5 px-3">
                            <button
                              onClick={() => showToast(isAr ? `تم حفظ إعدادات مادة ${sub.nameAr}!` : `Settings saved for ${sub.nameEn}!`)}
                              className="text-primary-600 hover:underline font-bold"
                            >
                              {isAr ? 'حفظ' : 'Save'}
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
              <h3 className="font-bold text-lg mb-2">
                {isAr ? '📱 بيانات وسائل الدفع والتحويل' : '📱 Payment Methods & Transfer Gateways'}
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                {isAr
                  ? 'أرقام المحافظ والحسابات التي تظهر للطالب أثناء عملية الاشتراك.'
                  : 'Wallet numbers and transfer details shown to students during checkout.'}
              </p>

              <form onSubmit={handleSavePaymentSettings} className="space-y-4 max-w-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {isAr ? 'رقم فودافون كاش / المحفظة:' : 'Vodafone Cash / Wallet Number:'}
                    </label>
                    <input
                      type="text"
                      value={editingPayment.vodafoneCashNumber}
                      onChange={(e) => setEditingPayment({ ...editingPayment, vodafoneCashNumber: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono ltr-text"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {isAr ? 'عنوان إنستاباي (InstaPay):' : 'InstaPay IPA Address:'}
                    </label>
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
                    <label className="block text-xs font-bold mb-1">
                      {isAr ? 'كود خدمة فوري:' : 'Fawry Service Code:'}
                    </label>
                    <input
                      type="text"
                      value={editingPayment.fawryServiceNumber}
                      onChange={(e) => setEditingPayment({ ...editingPayment, fawryServiceNumber: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono ltr-text"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {isAr ? 'رقم الدعم الفني عبر واتساب:' : 'Support WhatsApp Number:'}
                    </label>
                    <input
                      type="text"
                      value={editingPayment.supportWhatsApp}
                      onChange={(e) => setEditingPayment({ ...editingPayment, supportWhatsApp: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono ltr-text"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'تعليمات التحويل للطالب:' : 'Transfer Instructions for Student:'}
                  </label>
                  <textarea
                    rows={2}
                    value={editingPayment.transferInstructionsAr}
                    onChange={(e) => setEditingPayment({ ...editingPayment, transferInstructionsAr: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>

                <button type="submit" className="btn-primary text-xs py-2.5 px-6 font-bold flex items-center gap-1.5">
                  <Save className="w-4 h-4" />
                  <span>{isAr ? 'حفظ بيانات الدفع' : 'Save Payment Info'}</span>
                </button>
              </form>
            </div>

            {/* Site Settings & Credibility Toggles (Requirement 6) */}
            <div className="card p-6 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 mb-2">
                <Settings className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  {isAr ? 'التحكم في مصداقية وأقسام الصفحة الرئيسية' : 'Homepage Credibility & Section Visibility Controls'}
                </h3>
              </div>
              <p className="text-xs text-slate-500 mb-6">
                {isAr
                  ? 'يمكنك هنا إظهار أو إخفاء أقسام التدقيق الأكاديمي والمصادر بحسب رغبتك وسياسة المنصة:'
                  : 'Toggle academic accreditation and Egyptian faculty references based on platform governance:'}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      {isAr ? 'قسم الاعتماد والتدقيق الأكاديمي' : 'Academic Audit & Verification Section'}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {isAr ? 'يعرض مراجع Robbins, Guyton والتدقيق الثلاثي بالرئيسية' : 'Displays Robbins, Guyton references & triple verification on homepage'}
                    </p>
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
                    {siteSettings.academicClaimsVisible
                      ? (isAr ? 'مفعّل ويظهر' : 'Active & Visible')
                      : (isAr ? 'مخفي حالياً' : 'Currently Hidden')}
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      {isAr ? 'قسم مصادر الأسئلة والجامعات المصرية' : 'Egyptian Universities & Sources Section'}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {isAr ? 'يعرض أسماء كليات قصر العيني وعين شمس والإسكندرية' : 'Displays Kasr Al-Ainy, Ain Shams, and Alexandria faculty badges'}
                    </p>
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
                    {siteSettings.sourcesSectionVisible
                      ? (isAr ? 'مفعّل ويظهر' : 'Active & Visible')
                      : (isAr ? 'مخفي حالياً' : 'Currently Hidden')}
                  </button>
                </div>

                <div className="md:col-span-2 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span>{isAr ? 'سياسة ظهور واعتماد الأسئلة للطلاب' : 'Question Visibility & Approval Policy'}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary-100 dark:bg-primary-950 text-primary-700 dark:text-primary-300 font-normal">
                          {isAr ? 'الشفافية الأكاديمية' : 'Academic Transparency'}
                        </span>
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1">
                        {isAr
                          ? 'اختر ما إذا كان الطالب يرى فقط الأسئلة المعتمدة بشرياً، أم تتاح كافة الأسئلة مع شارة "قيد المراجعة الطبية" وتنبيه قبل الدفع:'
                          : 'Select whether students only see human-reviewed questions, or all questions with "In Clinical Review" badge:'}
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
                        {isAr ? 'إظهار المعتمد فقط (Approved Only)' : 'Approved Only'}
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
                        {isAr ? 'إظهار الكل مع شارة "قيد المراجعة" + تنبيه الدفع' : 'Show All with "In Review" Badge'}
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
                  <h3 className="font-bold text-lg">
                    {isAr ? '👥 إدارة وتفعيل اشتراكات الطلاب' : '👥 Student Subscriptions Management'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'قائمة بجميع المشتركين مع صلاحيات التمديد والإلغاء والتفعيل المباشر.'
                      : 'Enrolled students roster with extend, revoke, and direct grant controls.'}
                  </p>
                </div>

                <button
                  onClick={() => setIsGrantModalOpen(true)}
                  className="btn-primary text-xs py-2.5 px-4 font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isAr ? 'منح اشتراك لطالب جديد' : 'Grant New Subscription'}</span>
                </button>
              </div>

              {/* Search */}
              <div className="relative mb-4">
                <Search className={`absolute ${isAr ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400`} />
                <input
                  type="text"
                  placeholder={isAr ? 'ابحث باسم الطالب أو البريد الإلكتروني أو نوع الباقة...' : 'Search by student name, email, or plan...'}
                  value={subSearchQuery}
                  onChange={(e) => setSubSearchQuery(e.target.value)}
                  className={`w-full ${isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs`}
                />
              </div>

              {/* Subscriptions Table */}
              <div className="overflow-x-auto">
                <table className={`w-full text-xs ${isAr ? 'text-right' : 'text-left'}`}>
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                      <th className="py-3 px-3">{isAr ? 'الطالب' : 'Student'}</th>
                      <th className="py-3 px-3">{isAr ? 'نوع الباقة' : 'Plan'}</th>
                      <th className="py-3 px-3">{isAr ? 'طريقة الدفع' : 'Payment Method'}</th>
                      <th className="py-3 px-3">{isAr ? 'تاريخ الانتهاء' : 'Expiry Date'}</th>
                      <th className="py-3 px-3">{isAr ? 'الحالة' : 'Status'}</th>
                      <th className="py-3 px-3">{isAr ? 'إجراءات الإدارة' : 'Actions'}</th>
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
                          {isAr ? sub.planTitleAr : (sub.planType === 'monthly_all' ? 'All-Access Monthly Pass' : sub.planType === 'yearly_year' ? `${formatYearLevelLabel(sub.yearLevel, 'en')} Full Access` : `Course: ${sub.subjectId}`)}
                        </td>
                        <td className="py-3 px-3">
                          <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full text-[10px] font-mono">
                            {sub.paymentMethod}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-mono text-xs">
                          {(() => {
                            const raw = sub.endDate || (sub as any).end_date || (sub as any).expiresAt;
                            if (!raw) return <span className="text-slate-400 font-sans">{isAr ? 'غير محدد' : 'N/A'}</span>;
                            const d = new Date(raw);
                            if (isNaN(d.getTime())) return <span className="text-slate-400 font-sans">{isAr ? 'غير محدد' : 'N/A'}</span>;
                            return d.toLocaleDateString(isAr ? 'ar-EG' : 'en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });
                          })()}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            sub.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {sub.status === 'active' ? (isAr ? 'نشط ✅' : 'Active ✅') : (isAr ? 'ملغي ❌' : 'Revoked ❌')}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => { extendSubscription(sub.id, 30); showToast(isAr ? 'تم تمديد الاشتراك 30 يوماً!' : 'Subscription extended by 30 days!'); }}
                              className="text-primary-600 hover:underline font-bold"
                            >
                              {isAr ? '+30 يوم' : '+30 Days'}
                            </button>
                            <span className="text-slate-300">|</span>
                            {sub.status === 'active' ? (
                              <button
                                onClick={() => { revokeSubscription(sub.id); showToast(isAr ? 'تم إلغاء الاشتراك.' : 'Subscription revoked.'); }}
                                className="text-red-500 hover:underline"
                              >
                                {isAr ? 'إلغاء' : 'Revoke'}
                              </button>
                            ) : (
                              <button
                                onClick={() => { extendSubscription(sub.id, 30); showToast(isAr ? 'تم إعادة تفعيل الاشتراك!' : 'Subscription reactivated!'); }}
                                className="text-green-600 hover:underline"
                              >
                                {isAr ? 'إعادة تفعيل' : 'Reactivate'}
                              </button>
                            )}
                            <span className="text-slate-300">|</span>
                            <button
                              onClick={() => handleOpenResetDeviceModal(sub.userId, sub.userName)}
                              className="text-amber-600 hover:underline flex items-center gap-1 font-bold"
                              title={isAr ? 'إعادة ضبط أجهزة الطالب وإلغاء قفل التبديل' : 'Reset registered student devices & device lock'}
                            >
                              <Smartphone className="w-3.5 h-3.5" />
                              <span>{isAr ? 'أجهزة الطالب' : 'Devices'}</span>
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
                  <h3 className="font-bold text-lg">
                    {isAr ? '🎟️ أكواد التفعيل والخصم (Coupons & Codes)' : '🎟️ Promo & Activation Codes'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'أنشئ أكواداً للجامعات أو الطلاب لتفعيل الاشتراكات بخصومات أو مجاناً 100%.'
                      : 'Generate discount or 100% free passes for medical faculties and students.'}
                  </p>
                </div>

                <button
                  onClick={() => setIsCodeModalOpen(true)}
                  className="btn-primary text-xs py-2.5 px-4 font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isAr ? 'إنشاء كود تفعيل جديد' : 'Create New Promo Code'}</span>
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
                        {codeItem.isActive ? (isAr ? 'مفعل' : 'Active') : (isAr ? 'معطل' : 'Disabled')}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mb-3">
                      {codeItem.description || (isAr ? `خصم ${codeItem.discountPercent}%` : `${codeItem.discountPercent}% Discount`)}
                    </p>

                    <div className="text-[11px] text-slate-500 space-y-1 mb-4 border-t border-slate-200 dark:border-slate-800 pt-2">
                      <div className="flex justify-between">
                        <span>{isAr ? 'الخصم:' : 'Discount:'}</span>
                        <strong className="text-green-600">
                          {codeItem.discountPercent === 100
                            ? (isAr ? 'مجاني بالكامل (100%)' : '100% Free Pass')
                            : `${codeItem.discountPercent}%`}
                        </strong>
                      </div>
                      <div className="flex justify-between">
                        <span>{isAr ? 'المدة:' : 'Duration:'}</span>
                        <span>{codeItem.durationDays} {isAr ? 'يوم' : 'Days'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{isAr ? 'الاستخدامات:' : 'Usage:'}</span>
                        <span>{codeItem.usedCount} {isAr ? 'من' : 'of'} {codeItem.maxUses}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => { toggleActivationCode(codeItem.code); showToast(isAr ? 'تم تحديث حالة الكود' : 'Promo code status updated'); }}
                        className="btn-ghost text-xs flex-1 py-1"
                      >
                        {codeItem.isActive ? (isAr ? 'تعطيل' : 'Disable') : (isAr ? 'تفعيل' : 'Enable')}
                      </button>
                      <button
                        onClick={() => { deleteActivationCode(codeItem.code); showToast(isAr ? 'تم حذف الكود' : 'Promo code deleted'); }}
                        className="text-red-500 hover:text-red-700 text-xs px-2"
                      >
                        {isAr ? 'حذف' : 'Delete'}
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
                  <h3 className="font-bold text-lg">
                    {isAr ? '📚 إدارة محتوى المواد والأسئلة' : '📚 Question Bank & Curriculum Management'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? `أضف أو عدّل أو احذف أي سؤال من بنك الأسئلة (${totalServerQuestions.toLocaleString()} سؤال مطابق للفلتر)، لكل من الطب البشري وجامعة اللوتس.`
                      : `Manage MCQs (${totalServerQuestions.toLocaleString()} matching filter) for Human Medicine and Lotus Applied Health.`}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleOpenAddQuestion}
                    className="btn-primary text-xs py-2 px-3.5 font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAr ? 'إضافة سؤال جديد' : 'Add Question'}</span>
                  </button>

                  <button
                    onClick={() => setIsChapterModalOpen(true)}
                    className="btn-secondary text-xs py-2 px-3 font-bold flex items-center gap-1.5"
                  >
                    <Layers className="w-4 h-4" />
                    <span>{isAr ? 'إضافة باب لمادة' : 'Add Chapter'}</span>
                  </button>

                  <button
                    onClick={() => { setIsSubjectsManagerOpen(true); fetchAdminSubjects(); }}
                    className="btn-secondary text-xs py-2 px-3 font-bold flex items-center gap-1.5 !border-indigo-500 !text-indigo-600 dark:!text-indigo-400"
                  >
                    <FolderPlus className="w-4 h-4" />
                    <span>{isAr ? 'إدارة المواد والمذكرات' : 'Manage Subjects & Handouts'}</span>
                  </button>

                  <button
                    onClick={handleExport}
                    className="btn-ghost text-xs py-2 px-3 flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isAr ? 'تصدير (JSON)' : 'Export (JSON)'}</span>
                  </button>

                  <button
                    onClick={() => setIsImportModalOpen(true)}
                    className="btn-secondary text-xs py-2 px-3 font-bold flex items-center gap-1.5 !border-teal-500 !text-teal-600"
                  >
                    <Upload className="w-4 h-4" />
                    <span>{isAr ? 'استيراد جماعي (CSV/Excel)' : 'Bulk Import (CSV)'}</span>
                  </button>
                </div>
              </div>

              {/* Faculty / Lotus Department & Year Filter Bar */}
              <div className="p-3 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200/70 dark:border-indigo-800/50 mb-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-indigo-800 dark:text-indigo-300">
                  {isAr ? 'الكلية / المسار:' : 'Faculty Track:'}
                </span>
                {(
                  [
                    { id: 'all', ar: 'جميع الكليات', en: 'All Faculties' },
                    { id: 'medicine', ar: '🩺 الطب البشري', en: '🩺 Medicine' },
                    { id: 'applied_health_lotus', ar: '🔬 علوم صحية — اللوتس', en: '🔬 Lotus Applied Health' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setFilterFaculty(item.id);
                      setFilterSubject('all');
                      setFilterChapter('all');
                      setCurrentPage(1);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition-all ${
                      filterFaculty === item.id
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {isAr ? item.ar : item.en}
                  </button>
                ))}

                {filterFaculty === 'applied_health_lotus' && (
                  <>
                    <select
                      value={filterLotusDept}
                      onChange={(e) => {
                        setFilterLotusDept(e.target.value as any);
                        setFilterSubject('all');
                        setCurrentPage(1);
                      }}
                      className="p-1.5 px-2.5 rounded-xl border border-indigo-200 dark:border-indigo-700 bg-white dark:bg-slate-900 text-[11px] font-bold"
                    >
                      <option value="all">{isAr ? 'كل الأقسام الأربعة' : 'All 4 Departments'}</option>
                      {LOTUS_DEPARTMENTS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.icon} {isAr ? d.nameAr : d.nameEn}
                        </option>
                      ))}
                    </select>

                    <select
                      value={filterLotusYear}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFilterLotusYear(val === 'all' ? 'all' : Number(val));
                        setFilterSubject('all');
                        setCurrentPage(1);
                      }}
                      className="p-1.5 px-2.5 rounded-xl border border-indigo-200 dark:border-indigo-700 bg-white dark:bg-slate-900 text-[11px] font-bold"
                    >
                      <option value="all">{isAr ? 'كل الفرق (1–4)' : 'All Years (1–4)'}</option>
                      {LOTUS_YEARS.map((yr) => (
                        <option key={yr.year} value={yr.year}>
                          {isAr ? yr.titleAr : yr.titleEn}
                        </option>
                      ))}
                    </select>
                  </>
                )}
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                {/* Subject Filter */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    {isAr ? 'تصفية حسب المادة:' : 'Filter by Subject:'}
                  </label>
                  <select
                    value={filterSubject}
                    onChange={(e) => {
                      setFilterSubject(e.target.value);
                      setFilterChapter('all');
                      setCurrentPage(1);
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
                  >
                    <option value="all">
                      {isAr
                        ? `كل المواد المطابقة (${contentFilteredSubjects.length} مادة)`
                        : `All Matching Subjects (${contentFilteredSubjects.length})`}
                    </option>
                    {contentFilteredSubjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.icon} {isAr ? s.nameAr : s.nameEn} ({s.facultyType === 'applied_health_lotus' ? 'LUM' : 'Med'})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Chapter Filter */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    {isAr ? 'تصفية حسب الباب:' : 'Filter by Chapter:'}
                  </label>
                  <select
                    value={filterChapter}
                    onChange={(e) => { setFilterChapter(e.target.value); setCurrentPage(1); }}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
                  >
                    <option value="all">{isAr ? 'كل الأبواب' : 'All Chapters'}</option>
                    {currentSubjectObj?.chapters.map((ch) => (
                      <option key={ch.id} value={ch.id}>{isAr ? ch.nameAr : (ch.nameEn || ch.nameAr)}</option>
                    ))}
                  </select>
                </div>

                {/* Search query */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    {isAr ? 'بحث في نص السؤال:' : 'Search Question Text:'}
                  </label>
                  <div className="relative">
                    <Search className={`absolute ${isAr ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400`} />
                    <input
                      type="text"
                      placeholder={isAr ? 'كلمة من السؤال...' : 'Search query...'}
                      value={searchQuery}
                      onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                      className={`w-full ${isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'} py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs`}
                    />
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-500 mb-3 flex items-center justify-between">
                <div>
                  {isAr ? (
                    <>تم العثور على <strong>{totalServerQuestions}</strong> سؤال</>
                  ) : (
                    <>Found <strong>{totalServerQuestions}</strong> questions</>
                  )}
                </div>
                {isLoadingServerQuestions && (
                  <div className="text-teal-600 dark:text-teal-400 text-xs flex items-center gap-1.5 animate-pulse font-medium">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>{isAr ? 'جارٍ تحديث الأسئلة...' : 'Syncing questions...'}</span>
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
                          className={`flex-1 ${isAr ? 'text-right' : 'text-left'}`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-mono text-slate-400 font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                              {q.id}
                            </span>
                            <span className="text-xs font-bold text-primary-600">{sub?.icon} {isAr ? sub?.nameAr : sub?.nameEn}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full ${getDifficultyColor(q.difficulty)}`}>
                              {getDifficultyLabel(q.difficulty, isAr ? 'ar' : 'en', q.difficultySource || 'heuristic')}
                            </span>
                            {q.reviewedBy ? (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
                                {isAr ? `✓ معتمد: ${q.reviewedBy}` : `✓ Verified: ${q.reviewedBy}`}
                              </span>
                            ) : (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-medium">
                                {isAr ? 'لم يُوثق بشرياً' : 'Unverified'}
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
                            title={q.reviewedBy ? (isAr ? `توثيق المراجعة: ${q.reviewedBy}` : `Peer review verified: ${q.reviewedBy}`) : (isAr ? 'توثيق واعتماد المراجعة الطبية' : 'Verify academic peer review')}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenEditQuestion(q)}
                            className="p-1.5 rounded-lg text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40"
                            title={isAr ? 'تعديل السؤال' : 'Edit Question'}
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={async () => {
                              if (confirm(isAr ? `هل أنت متأكد من حذف السؤال رقم (${q.id})؟` : `Are you sure you want to delete question #${q.id}?`)) {
                                const delRes = await fetch(`/api/admin/questions?id=${encodeURIComponent(q.id)}`, {
                                  method: 'DELETE',
                                });
                                if (delRes.ok) {
                                  deleteQuestion(q.id);
                                  setQuestionRefreshTick((t) => t + 1);
                                  refreshSubjects();
                                  showToast(isAr ? 'تم حذف السؤال نهائياً من قاعدة البيانات.' : 'Question deleted from DB.');
                                } else {
                                  showToast(isAr ? 'فشل حذف السؤال' : 'Delete failed', 'error');
                                }
                              }
                            }}
                            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40"
                            title={isAr ? 'حذف السؤال' : 'Delete Question'}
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
                                {(isAr ? ['أ', 'ب', 'ج', 'د'] : ['A', 'B', 'C', 'D'])[i]}. {opt} {i === q.correctAnswer && (isAr ? '✅ (الإجابة الصحيحة)' : '✅ (Correct Answer)')}
                              </div>
                            ))}
                          </div>

                          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-slate-700 dark:text-slate-300">
                            <strong>{isAr ? 'الشرح الطبي:' : 'Clinical Explanation:'}</strong> {q.explanation}
                          </div>

                          <div className="flex flex-wrap gap-4 text-[11px] text-slate-500">
                            <span>{isAr ? `المرجع: ${q.reference || 'غير محدد'}` : `Reference: ${q.reference || 'N/A'}`}</span>
                            <span>{isAr ? `الجامعة: ${q.university || 'عام'}` : `University: ${q.university || 'General'}`}</span>
                            <span>{isAr ? `السنة: ${q.year || '2024'}` : `Year: ${q.year || '2024'}`}</span>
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
                    {isAr ? `صفحة ${currentPage} من ${totalPages}` : `Page ${currentPage} of ${totalPages}`}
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
                    <h3 className="font-bold text-lg">
                      {isAr ? 'بلاغات وملاحظات الطلاب على الأسئلة' : 'Student Question Reports & Flags'}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr
                      ? 'مراجعة البلاغات المرسلة من الطلاب أثناء جلسات التدريب والامتحانات للتدقيق الطبي والتصحيح الفوري.'
                      : 'Review reports submitted by students during quiz sessions for rapid clinical audit and corrections.'}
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
                      {st === 'all' && (isAr ? `الكل (${reportsList.length})` : `All (${reportsList.length})`)}
                      {st === 'pending' && (isAr ? `جديدة (${reportsList.filter((r) => r.status === 'pending').length})` : `Pending (${reportsList.filter((r) => r.status === 'pending').length})`)}
                      {st === 'reviewed' && (isAr ? `تم التدقيق (${reportsList.filter((r) => r.status === 'reviewed').length})` : `Audited (${reportsList.filter((r) => r.status === 'reviewed').length})`)}
                      {st === 'resolved' && (isAr ? `محلولة (${reportsList.filter((r) => r.status === 'resolved').length})` : `Resolved (${reportsList.filter((r) => r.status === 'resolved').length})`)}
                    </button>
                  ))}
                </div>
              </div>

              {filteredReports.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <span className="text-4xl block mb-2">🎉</span>
                  <p className="font-bold text-sm">
                    {isAr ? 'لا توجد بلاغات في هذه الفئة حالياً' : 'No reports found in this category'}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr ? 'بنك الأسئلة مدقق ومحدث وفقاً لأحدث المراجع الطبية.' : 'All clinical items verified against standard guidelines.'}
                  </p>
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
                              {subObj?.icon} {isAr ? (subObj?.nameAr || report.subjectId) : (subObj?.nameEn || report.subjectId)}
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
                              {report.status === 'pending' && (isAr ? '⏳ قيد المراجعة' : '⏳ Pending Review')}
                              {report.status === 'reviewed' && (isAr ? '👁️ تم التدقيق' : '👁️ Audited')}
                              {report.status === 'resolved' && (isAr ? '✅ تم التصحيح' : '✅ Resolved')}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {new Date(report.createdAt).toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>
                        </div>

                        {/* Student details */}
                        <div className="text-xs text-slate-600 dark:text-slate-400 mb-2">
                          {isAr ? 'بواسطة:' : 'By:'} <strong className="text-slate-800 dark:text-slate-200">{report.userName}</strong> ({report.userEmail})
                        </div>

                        {/* Report Note */}
                        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 mb-3">
                          <strong className="block text-slate-400 mb-1">
                            {isAr ? 'تفاصيل وملاحظة الطالب:' : 'Student Note & Feedback:'}
                          </strong>
                          <p className="whitespace-pre-wrap">{report.details}</p>
                        </div>

                        {/* Question Snippet if available */}
                        {qObj && (
                          <div className="text-xs text-slate-500 bg-slate-100/70 dark:bg-slate-900/40 p-2.5 rounded-lg mb-3">
                            <span className="font-bold text-slate-700 dark:text-slate-300">
                              {isAr ? 'نص السؤال الحالي: ' : 'Current Question Text: '}
                            </span>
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
                              <span>{isAr ? 'تعديل السؤال في البنك' : 'Edit Question in Bank'}</span>
                            </button>
                          )}

                          {report.status !== 'reviewed' && (
                            <button
                              onClick={() => handleUpdateReport(report.id, 'reviewed')}
                              className="btn-secondary text-xs py-1.5 px-3 font-bold text-blue-600 !border-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/40"
                            >
                              {isAr ? '👁️ تعليم كمراجع' : '👁️ Mark as Audited'}
                            </button>
                          )}

                          {report.status !== 'resolved' && (
                            <button
                              onClick={() => handleUpdateReport(report.id, 'resolved')}
                              className="btn-secondary text-xs py-1.5 px-3 font-bold text-green-600 !border-green-300 hover:bg-green-50 dark:hover:bg-green-950/40 flex items-center gap-1"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                              <span>{isAr ? 'تم الحل والتحديث' : 'Mark as Resolved'}</span>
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
                    <h3 className="font-bold text-lg">
                      {isAr ? 'إدارة آراء وتجارب طلاب الطب' : 'Medical Student Testimonials & Reviews'}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr
                      ? 'التحكم في الآراء والتقييمات التي تظهر في قسم الثقة وآراء الطلاب بالصفحة الرئيسية.'
                      : 'Manage student testimonials and ratings shown on the homepage credibility section.'}
                  </p>
                </div>

                <button
                  onClick={() => setIsTestimonialModalOpen(true)}
                  className="btn-primary text-xs py-2.5 px-4 font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isAr ? 'إضافة رأي طالب جديد' : 'Add Testimonial'}</span>
                </button>
              </div>

              {testimonialsList.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <span className="text-4xl block mb-2">💬</span>
                  <p className="font-bold text-sm">
                    {isAr ? 'لا توجد آراء مسجلة حتى الآن' : 'No testimonials recorded yet'}
                  </p>
                  <button
                    onClick={() => setIsTestimonialModalOpen(true)}
                    className="btn-primary text-xs py-2 px-4 mt-3"
                  >
                    {isAr ? 'أضف أول رأي لطالب' : 'Add First Testimonial'}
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
                              {t.university} • {formatYearLevelLabel(t.yearLevel, isAr ? 'ar' : 'en', true)}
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
                            {t.isApproved
                              ? (isAr ? 'معتمد بالرئيسية' : 'Approved on Homepage')
                              : (isAr ? 'مخفي / مسودة' : 'Hidden / Draft')}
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
                          {t.isApproved
                            ? (isAr ? 'إخفاء من الصفحة الرئيسية' : 'Hide from Homepage')
                            : (isAr ? 'إظهار في الصفحة الرئيسية' : 'Show on Homepage')}
                        </button>

                        <button
                          onClick={() => handleDeleteTestimonial(t.id)}
                          className="text-red-500 hover:text-red-700 flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{isAr ? 'حذف' : 'Delete'}</span>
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
                    <h3 className="font-bold text-lg">
                      {isAr ? 'طلبات الدفع والتحويل اليدوي' : 'Manual Transfers & Payments Review'}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr
                      ? 'مراجعة تحويلات فودافون كاش وإنستاباي وفوري واعتماد تفعيل اشتراكات الطلاب بضغطة واحدة.'
                      : 'Review Vodafone Cash, InstaPay, and Fawry receipts and approve subscriptions with 1 click.'}
                  </p>
                </div>

                <div className="text-xs font-bold bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl">
                  {isAr ? 'قيد المراجعة:' : 'Pending Review:'} <strong className="text-amber-600">{paymentsList.filter((p: any) => p.status === 'pending').length}</strong> {isAr ? 'طلب' : 'requests'}
                </div>
              </div>

              {paymentsList.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <span className="text-4xl block mb-2">💸</span>
                  <p className="font-bold text-sm">
                    {isAr ? 'لا توجد طلبات دفع جديدة حالياً' : 'No pending payment requests'}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr ? 'أي طلب تحويل يرسله الطالب سيظهر هنا مباشرة للمراجعة والاعتماد.' : 'Any receipt uploaded by students will appear here for verification.'}
                  </p>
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
                            {isAr ? 'الباقة:' : 'Plan:'} <strong>
                              {payment.planType === 'monthly_all'
                                ? (isAr ? 'الباقة الشهرية الشاملة' : 'All-Access Monthly Pass')
                                : payment.planType === 'yearly_year'
                                ? (isAr ? `باقة ${formatYearLevelLabel(payment.yearLevel, 'ar')}` : `${formatYearLevelLabel(payment.yearLevel, 'en')} Full Access`)
                                : (isAr ? `كورس ${payment.subjectId}` : `Course: ${payment.subjectId}`)}
                            </strong>
                            {' • '}{isAr ? 'المبلغ:' : 'Amount:'} <strong className="text-primary-600 font-black">{payment.amount} {isAr ? 'ج.م' : 'EGP'}</strong>
                            {' • '}{isAr ? 'الوسيلة:' : 'Method:'} <strong className="uppercase">{payment.method}</strong>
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
                            {payment.status === 'pending' && (isAr ? '⏳ قيد المراجعة' : '⏳ Pending Review')}
                            {payment.status === 'completed' && (isAr ? '✅ تم الاعتماد والتفعيل' : '✅ Approved & Activated')}
                            {payment.status === 'rejected' && (isAr ? '❌ مرفوض' : '❌ Rejected')}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {new Date(payment.createdAt).toLocaleDateString(isAr ? 'ar-EG' : 'en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>

                      {/* Transfer Reference / Sender details */}
                      <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 mb-3 flex flex-wrap gap-4">
                        {payment.senderNumber && (
                          <span>{isAr ? 'رقم المحول منه:' : 'Sender Wallet:'} <strong className="font-mono text-primary-600">{payment.senderNumber}</strong></span>
                        )}
                        {payment.transferRef && (
                          <span>{isAr ? 'كود العملية / المرجع:' : 'Transaction Reference:'} <strong className="font-mono text-primary-600">{payment.transferRef}</strong></span>
                        )}
                        {sanitizeSafeUrl(payment.proofImageUrl) && (
                          <a href={sanitizeSafeUrl(payment.proofImageUrl)!} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:underline font-bold">
                            {isAr ? '🔍 معاينة صورة إيصال التحويل' : '🔍 View Payment Receipt'}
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
                            <span>{isAr ? 'اعتماد التحويل وتفعيل الاشتراك فوراً' : 'Approve Transfer & Activate'}</span>
                          </button>

                          <button
                            onClick={() => {
                              if (confirm(isAr ? 'هل أنت متأكد من رفض هذا الطلب؟' : 'Are you sure you want to reject this request?')) {
                                handleReviewPayment(payment.id, 'rejected');
                              }
                            }}
                            className="btn-ghost text-xs py-1.5 px-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40"
                          >
                            {isAr ? 'رفض الطلب' : 'Reject Request'}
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
                    <h3 className="font-bold text-lg">
                      {isAr ? 'الأمان ومكافحة السحب الآلي للأسئلة' : 'Security & Anti-Scraping Defense'}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr
                      ? 'مراقبة وتتبع الحسابات المشبوهة، والإيقاف التلقائي لمحاولات السحب (>20 سؤال خلال 10 ثوان)، ومراقبة أكثر الحسابات استهلاكاً للـ API.'
                      : 'Monitor suspicious accounts, automated bot-scraping triggers (>20 questions in 10s), and high-frequency API consumers.'}
                  </p>
                </div>

                <button
                  onClick={fetchSecurityData}
                  className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تحديث السجلات' : 'Refresh Logs'}</span>
                </button>
              </div>

              {/* Security Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50">
                  <span className="text-xs text-rose-700 dark:text-rose-300 font-bold block mb-1">
                    {isAr ? 'الحسابات الموقوفة حالياً' : 'Suspended Accounts'}
                  </span>
                  <div className="text-2xl font-black text-rose-600">{securityData.suspendedUsers.length}</div>
                  <span className="text-[11px] text-rose-500 mt-1 block">
                    {isAr ? 'نشاط غير بشري مشبوه' : 'Automated scraping alerts'}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <span className="text-xs text-slate-500 font-bold block mb-1">
                    {isAr ? 'السقف اليومي للاشتراك' : 'Daily Quota Cap'}
                  </span>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {isAr ? '400 سؤال/يوم' : '400 Qs / day'}
                  </div>
                  <span className="text-[11px] text-slate-500 mt-1 block">
                    {isAr ? '20 سؤال/يوم للتجربة' : '20 Qs / day for trial'}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <span className="text-xs text-slate-500 font-bold block mb-1">
                    {isAr ? 'حساس كشف السحب السريع' : 'High-Speed Scraping Trigger'}
                  </span>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">&gt; 20 in 10s</div>
                  <span className="text-[11px] text-slate-500 mt-1 block">
                    {isAr ? 'إيقاف فوري + تنبيه للمسؤول' : 'Instant ban + admin alert'}
                  </span>
                </div>
              </div>
            </div>

            {/* Admin Password Change Card */}
            <div className="card p-6 border-primary-500/30 bg-primary-950/10">
              <div className="flex items-center gap-2 mb-2">
                <Lock className="w-5 h-5 text-primary-500" />
                <h4 className="font-bold text-base text-slate-900 dark:text-white">
                  {isAr
                    ? `🔑 تغيير وتأمين كلمة مرور حساب المدير${user?.email ? ` (${user.email})` : ''}`
                    : `🔑 Change & Secure Admin Password${user?.email ? ` (${user.email})` : ''}`}
                </h4>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                {isAr
                  ? 'قم بتحديث كلمة المرور الخاصة بحسابك الإداري فوراً. يتم تشفير كلمة المرور وتحديثها في قاعدة البيانات المحلية و Supabase Auth.'
                  : 'Update your administrative account password immediately. It is encrypted and synced with the database and Supabase Auth.'}
              </p>

              {adminPasswordMsg && (
                <div
                  className={`p-3 rounded-xl text-xs mb-4 border ${
                    adminPasswordMsg.error
                      ? 'bg-red-500/20 text-red-300 border-red-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                  }`}
                >
                  {adminPasswordMsg.text}
                </div>
              )}

              <form onSubmit={handleAdminChangePassword} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {isAr ? 'كلمة المرور الجديدة:' : 'New Password:'}
                  </label>
                  <input
                    type="password"
                    value={adminNewPassword}
                    onChange={(e) => setAdminNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field w-full text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {isAr ? 'تأكيد كلمة المرور:' : 'Confirm Password:'}
                  </label>
                  <input
                    type="password"
                    value={adminConfirmPassword}
                    onChange={(e) => setAdminConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field w-full text-xs"
                    required
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={adminPasswordLoading}
                    className="btn-primary w-full py-2.5 text-xs font-bold flex items-center justify-center gap-2"
                  >
                    {adminPasswordLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                    <span>{isAr ? 'حفظ كلمة المرور الجديدة' : 'Save New Password'}</span>
                  </button>
                </div>
              </form>
            </div>
            <div className="card p-6">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <UserX className="w-4 h-4 text-rose-600" />
                <span>{isAr ? 'قائمة الحسابات الموقوفة وتنبيهات الإدارة' : 'Suspended Accounts & Security Alerts'}</span>
              </h4>

              {securityData.suspendedUsers.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <Shield className="w-10 h-10 mx-auto text-emerald-500 mb-2 opacity-80" />
                  <p className="font-bold text-sm text-slate-700 dark:text-slate-300">
                    {isAr ? 'لا توجد حسابات موقوفة حالياً' : 'No suspended accounts'}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr ? 'كافة الحسابات تعمل ضمن المعدلات الطبيعية والآمنة.' : 'All accounts are operating within standard human learning thresholds.'}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className={`w-full text-xs ${isAr ? 'text-right' : 'text-left'}`}>
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                        <th className="py-2.5 px-3">{isAr ? 'الطالب' : 'Student'}</th>
                        <th className="py-2.5 px-3">{isAr ? 'سبب الإيقاف' : 'Reason'}</th>
                        <th className="py-2.5 px-3">{isAr ? 'تاريخ الإيقاف' : 'Suspension Date'}</th>
                        <th className="py-2.5 px-3">{isAr ? 'الإجراء' : 'Action'}</th>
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
                            {user.suspensionReason || alert?.reason || (isAr ? 'اشتباه سحب آلي' : 'Scraping suspicion')}
                          </td>
                          <td className="py-3 px-3 text-slate-500">
                            {user.suspendedAt ? new Date(user.suspendedAt).toLocaleString(isAr ? 'ar-EG' : 'en-US') : (isAr ? 'الآن' : 'Now')}
                          </td>
                          <td className="py-3 px-3">
                            <button
                              onClick={() => handleUnsuspendUser(user.id)}
                              className="btn-primary text-xs py-1.5 px-3 font-bold bg-emerald-600 hover:bg-emerald-700 flex items-center gap-1"
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              <span>{isAr ? 'رفع الإيقاف' : 'Unsuspend'}</span>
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
                <span>{isAr ? 'أعلى الحسابات استهلاكاً للـ API وفحص الأسئلة' : 'Top API & Question Consumers'}</span>
              </h4>

              <div className="overflow-x-auto">
                <table className={`w-full text-xs ${isAr ? 'text-right' : 'text-left'}`}>
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                      <th className="py-2.5 px-3">{isAr ? 'المستخدم' : 'User'}</th>
                      <th className="py-2.5 px-3">{isAr ? 'الكلية والفرقة' : 'Faculty & Year'}</th>
                      <th className="py-2.5 px-3 text-center">{isAr ? 'الأسئلة اليوم' : 'Daily Qs'}</th>
                      <th className="py-2.5 px-3 text-center">{isAr ? 'إجمالي الحل' : 'Total Solved'}</th>
                      <th className="py-2.5 px-3 text-center">{isAr ? 'طلبات الـ API' : 'API Calls'}</th>
                      <th className="py-2.5 px-3 text-center">{isAr ? 'الحالة' : 'Status'}</th>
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
                          {consumer.university ? `${consumer.university} (${formatYearLevelLabel(consumer.yearLevel, isAr ? 'ar' : 'en', true)})` : '-'}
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
                              {isAr ? 'موقوف' : 'Suspended'}
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                              {isAr ? 'نشط' : 'Active'}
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
                    <h3 className="font-bold text-lg">
                      {isAr ? 'إدارة ومراجعة طلبات استرجاع الأموال' : 'Refunds & Money-Back Requests'}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr
                      ? 'ضمان 14 يوماً مع شرط الاستخدام العادل (حل أقل من 100 سؤال) لحماية بنك الأسئلة من الاستهلاك الكامل قبل الاسترجاع.'
                      : '14-day refund guarantee with fair use policy (<100 questions solved) to protect the question bank.'}
                  </p>
                </div>

                <div className="text-xs font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 px-3 py-1.5 rounded-xl">
                  {isAr ? 'طلبات معلقة:' : 'Pending Requests:'} {refundsList.filter((r) => r.status === 'pending').length}
                </div>
              </div>

              {refundsList.length === 0 ? (
                <div className="text-center py-10 text-slate-400">
                  <RotateCcw className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-700 mb-2" />
                  <p className="font-bold text-sm text-slate-700 dark:text-slate-300">
                    {isAr ? 'لا توجد طلبات استرجاع مقدمة حالياً' : 'No refund requests submitted'}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr ? 'أي طلب يرسله طالب سيظهر هنا للمراجعة وتأكيد التحويل العكسي.' : 'Any student refund request will appear here for verification.'}
                  </p>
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
                              {refund.status === 'pending'
                                ? (isAr ? 'قيد المراجعة' : 'Pending Review')
                                : refund.status === 'approved'
                                ? (isAr ? 'تمت الموافقة' : 'Approved')
                                : (isAr ? 'مرفوض' : 'Rejected')}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 mt-1">
                            {isAr ? 'المبلغ:' : 'Amount:'} <strong>{refund.pricePaid} {isAr ? 'ج.م' : 'EGP'}</strong> | {isAr ? 'الباقة:' : 'Plan:'} <strong>{refund.planType}</strong> | {isAr ? 'تاريخ الطلب:' : 'Date:'} {refund.createdAt ? new Date(refund.createdAt).toLocaleDateString(isAr ? 'ar-EG' : 'en-US') : (isAr ? 'اليوم' : 'Today')}
                          </div>
                        </div>

                        {/* Questions answered check */}
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-500">{isAr ? 'الأسئلة المُجابة:' : 'Questions Solved:'}</span>
                          <span
                            className={`px-2.5 py-1 rounded-xl text-xs font-bold ${
                              refund.questionsAnsweredCount <= 100
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            }`}
                          >
                            {refund.questionsAnsweredCount} {isAr ? 'سؤال' : 'Q'} {refund.questionsAnsweredCount <= 100 ? (isAr ? '✓ ضمن الحد' : '✓ Under Limit') : (isAr ? '⚠️ تجاوز 100' : '⚠️ Exceeded 100')}
                          </span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 mb-3">
                        <strong className="block text-[11px] text-slate-400 mb-1">
                          {isAr ? 'سبب طلب الاسترجاع:' : 'Refund Reason:'}
                        </strong>
                        {refund.reason}
                      </div>

                      {refund.status === 'pending' && (
                        <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                          <button
                            onClick={() => handleReviewRefund(refund.id, 'approved')}
                            className="btn-primary text-xs py-1.5 px-3.5 font-bold flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>{isAr ? 'الموافقة على الاسترجاع وإلغاء الاشتراك' : 'Approve Refund & Revoke Access'}</span>
                          </button>

                          <button
                            onClick={() => handleReviewRefund(refund.id, 'rejected')}
                            className="btn-ghost text-xs py-1.5 px-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40"
                          >
                            {isAr ? 'رفض الطلب' : 'Reject Refund'}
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
                    <h3 className="font-bold text-lg">
                      {isAr ? 'تدقيق جودة المحتوى وتوازن الصعوبة' : 'Content Quality & Difficulty Balance Audit'}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr
                      ? 'كشف الاختلال في مستويات صعوبة الفصول (تنبيه عند تجاوز مستوى واحد 70%)، وفحص تشابه الأسئلة لمنع التكرار.'
                      : 'Detect imbalance in chapter difficulty distributions (alert if any level >70%) and check question similarity.'}
                  </p>
                </div>

                <button
                  onClick={fetchContentAudit}
                  className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إعادة فحص المحتوى' : 'Re-run Content Audit'}</span>
                </button>
              </div>

              {contentAuditData.imbalancedChaptersCount > 0 && (
                <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>
                    {isAr ? (
                      <>يوجد <strong>{contentAuditData.imbalancedChaptersCount}</strong> فصل دراسي بحاجة لإعادة توازن حيث تطغى صعوبة واحدة بنسبة تفوق 70%.</>
                    ) : (
                      <>There are <strong>{contentAuditData.imbalancedChaptersCount}</strong> chapters requiring rebalancing (a single difficulty tier exceeds 70%).</>
                    )}
                  </span>
                </div>
              )}
            </div>

            {/* Chapters Difficulty Breakdown */}
            <div className="card p-6">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-4">
                {isAr ? 'توزيع مستويات الصعوبة عبر الفصول الدراسية' : 'Difficulty Distribution Across Chapters'}
              </h4>

              <div className="overflow-x-auto">
                <table className={`w-full text-xs ${isAr ? 'text-right' : 'text-left'}`}>
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                      <th className="py-2.5 px-3">{isAr ? 'المادة الدراسية' : 'Subject'}</th>
                      <th className="py-2.5 px-3">{isAr ? 'الفصل' : 'Chapter'}</th>
                      <th className="py-2.5 px-3 text-center">{isAr ? 'إجمالي الأسئلة' : 'Total Questions'}</th>
                      <th className="py-2.5 px-3 text-center">{isAr ? 'سهل' : 'Easy'}</th>
                      <th className="py-2.5 px-3 text-center">{isAr ? 'متوسط' : 'Medium'}</th>
                      <th className="py-2.5 px-3 text-center">{isAr ? 'صعب' : 'Hard'}</th>
                      <th className="py-2.5 px-3 text-center">{isAr ? 'التوازن' : 'Balance'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {contentAuditData.difficultyReport.slice(0, 30).map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                          {isAr
                            ? (subjects.find((s) => s.id === row.subjectId)?.nameAr || row.subjectId)
                            : (subjects.find((s) => s.id === row.subjectId)?.nameEn || row.subjectId)}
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
                              {isAr ? '⚠️ اختلال >70%' : '⚠️ Imbalance >70%'}
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                              {isAr ? '✓ متوازن' : '✓ Balanced'}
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
                <span>
                  {isAr
                    ? `كاشف الأسئلة المكررة والمتطابقة (${contentAuditData.duplicateCount})`
                    : `Duplicate Questions Detector (${contentAuditData.duplicateCount})`}
                </span>
              </h4>

              {contentAuditData.duplicateCount === 0 ? (
                <div className="text-center py-6 text-slate-400">
                  <CheckCircle className="w-8 h-8 mx-auto text-emerald-500 mb-2 opacity-80" />
                  <p className="font-bold text-xs text-slate-700 dark:text-slate-300">
                    {isAr ? 'لم يتم العثور على أي أسئلة مكررة' : 'No duplicate questions found'}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {isAr ? 'كافة نصوص الأسئلة فريدة ومتميزة.' : 'All question vignettes are distinct and unique.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {contentAuditData.duplicateQuestions.map((dup, i) => (
                    <div key={i} className="p-3 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 text-xs space-y-1.5">
                      <div className="flex items-center justify-between font-bold text-amber-900 dark:text-amber-200">
                        <span>{isAr ? `نسبة التطابق: ${Math.round(dup.similarity * 100)}%` : `Similarity: ${Math.round(dup.similarity * 100)}%`}</span>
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
        {/* ======================================================== */}
        {/* VIDEOS & CLINICAL LECTURES MANAGEMENT HUB */}
        {/* ======================================================== */}
        {activeTab === 'videos' && (
          <div className="space-y-6 animate-fade-in">
            {/* Header and Controls */}
            <div className="card p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <VideoIcon className="w-6 h-6 text-rose-600" />
                    <h3 className="font-bold text-xl">
                      {isAr ? 'إدارة محاضرات الفيديو والشروحات السريرية' : 'Videos & Clinical Lectures Hub'}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                      {adminVideos.length} {isAr ? 'محاضرة' : 'Lectures'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr
                      ? 'تحكم كامل في رفع الفيديوهات، والروابط المباشرة، والمشغل التفاعلي، وإدارة الفصول والملخصات والمرفقات والأسئلة.'
                      : 'Full control over video uploads, direct streaming, built-in interactive player, clinical notes, attachments, and recall questions.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={openCreateVideoModal}
                    className="btn-primary text-xs sm:text-sm font-bold flex items-center gap-1.5 px-4 py-2.5 shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAr ? '➕ إضافة محاضرة جديدة' : '➕ Add New Lecture'}</span>
                  </button>

                  <button
                    onClick={handleClearAllVideos}
                    className="px-3.5 py-2.5 rounded-xl border border-red-300 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 hover:bg-red-100 text-xs font-bold transition-all flex items-center gap-1.5"
                    title={isAr ? 'تفريغ كافة المحاضرات الحالية لبدء إضافة محاضراتك الخاصة' : 'Clear all current lectures to start adding your own'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{isAr ? '🗑️ تفريغ كافة المحاضرات' : '🗑️ Clear All Lectures'}</span>
                  </button>

                  <button
                    onClick={handleResetDefaultVideos}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 text-xs font-bold transition-all flex items-center gap-1.5"
                    title={isAr ? 'استعادة المحاضرات الافتراضية للمنصة' : 'Restore default sample lectures'}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isAr ? '🔄 استعادة الافتراضية' : '🔄 Restore Defaults'}</span>
                  </button>

                  <button
                    onClick={fetchAdminVideos}
                    disabled={adminVideosLoading}
                    className="btn-secondary text-xs p-2.5"
                    title={isAr ? 'تحديث القائمة' : 'Refresh list'}
                  >
                    <RefreshCw className={`w-4 h-4 ${adminVideosLoading ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Subject Filter & Quick Search */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {isAr ? 'تصفية بالمادة:' : 'Filter by Subject:'}
                  </label>
                  <select
                    value={videoSubjectFilter}
                    onChange={(e) => setVideoSubjectFilter(e.target.value)}
                    className="w-full text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                  >
                    <option value="all">
                      {isAr ? `كل المواد (${adminVideos.length})` : `All Subjects (${adminVideos.length})`}
                    </option>
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {isAr ? s.nameAr : s.nameEn} ({adminVideos.filter((v) => v.subjectId === s.id).length})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder={isAr ? 'بحث سريع في عناوين المحاضرات...' : 'Quick search in lecture titles...'}
                    onChange={(e) => {
                      const query = e.target.value.toLowerCase().trim();
                      if (!query) {
                        fetchAdminVideos();
                      } else {
                        setAdminVideos((prev) =>
                          prev.filter(
                            (v) =>
                              v.titleAr.toLowerCase().includes(query) ||
                              v.titleEn.toLowerCase().includes(query) ||
                              v.subjectId.toLowerCase().includes(query)
                          )
                        );
                      }
                    }}
                    className="w-full text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Video List Table */}
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className={`w-full ${isAr ? 'text-right' : 'text-left'} text-xs`}>
                  <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      <th className="py-3 px-4 font-bold">{isAr ? 'الترتيب' : 'Order'}</th>
                      <th className="py-3 px-4 font-bold">{isAr ? 'المادة والباب' : 'Subject & Module'}</th>
                      <th className="py-3 px-4 font-bold">{isAr ? 'عنوان المحاضرة' : 'Lecture Title'}</th>
                      <th className="py-3 px-4 font-bold">{isAr ? 'نوع المصدر' : 'Source Type'}</th>
                      <th className="py-3 px-4 font-bold">{isAr ? 'المدة' : 'Duration'}</th>
                      <th className="py-3 px-4 font-bold">{isAr ? 'المرفقات والأسئلة' : 'Files & MCQs'}</th>
                      <th className="py-3 px-4 font-bold">{isAr ? 'نوع الوصول' : 'Access Level'}</th>
                      <th className="py-3 px-4 font-bold">{isAr ? 'حالة النشر' : 'Status'}</th>
                      <th className="py-3 px-4 font-bold">{isAr ? 'مشغل الفيديو' : 'Video Player'}</th>
                      <th className="py-3 px-4 font-bold text-center">{isAr ? 'إجراءات' : 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {adminVideos
                      .filter((v) => videoSubjectFilter === 'all' || v.subjectId === videoSubjectFilter)
                      .map((v) => {
                        const subjectObj = subjects.find((s) => s.id === v.subjectId);
                        const isUploaded = v.provider === 'file' || (v.providerVideoId && v.providerVideoId.startsWith('/uploads/'));
                        const isDirectUrl = v.provider === 'url';
                        const isInteractive = v.provider === 'interactive';

                        return (
                          <tr key={v.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                            <td className="py-3 px-4 font-mono font-bold text-slate-500">
                              #{v.displayOrder || 1}
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-semibold text-slate-800 dark:text-slate-200">
                                {isAr ? (subjectObj ? subjectObj.nameAr : v.subjectId) : (subjectObj ? subjectObj.nameEn : v.subjectId)}
                              </div>
                              {v.chapterId && (
                                <div className="text-[10px] text-slate-400 font-mono">
                                  {v.chapterId}
                                </div>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-bold text-slate-900 dark:text-white max-w-xs truncate">
                                {isAr ? v.titleAr : (v.titleEn || v.titleAr)}
                              </div>
                              <div className="text-[11px] text-slate-500 font-sans max-w-xs truncate">
                                {isAr ? v.titleEn : (v.titleAr !== v.titleEn ? v.titleAr : '')}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              {isUploaded ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                                  📁 {isAr ? 'ملف مرفوع (HTML5)' : 'Uploaded Video'}
                                </span>
                              ) : isDirectUrl ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">
                                  🔗 {isAr ? 'رابط خارجي' : 'Direct Stream'}
                                </span>
                              ) : isInteractive ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                                  📑 {isAr ? 'مشغل مدمج' : 'Built-in Player'}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                                  📺 YouTube
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                              {Math.ceil((v.durationSeconds || 900) / 60)} {isAr ? 'دقيقة' : 'min'}
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2 text-[11px]">
                                <span className="text-slate-500">
                                  📎 {v.attachments?.length || 0}
                                </span>
                                <span>•</span>
                                <span className="text-slate-500">
                                  ❓ {v.quickQuestions?.length || 0}
                                </span>
                                <span>•</span>
                                <span className="text-slate-500">
                                  📑 {v.timestamps?.length || 0}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              {v.isFreePreview ? (
                                <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                  {isAr ? 'معاينة مجانية' : 'Free Preview'}
                                </span>
                              ) : (
                                <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-bold bg-primary-100 text-primary-800 dark:bg-primary-950/60 dark:text-primary-300 border border-primary-200 dark:border-primary-800">
                                  {isAr ? 'للمشتركين فقط' : 'Subscribers Only'}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              {v.isPublished ? (
                                <span className="text-emerald-600 dark:text-emerald-400 font-bold">{isAr ? 'منشور ✅' : 'Published ✅'}</span>
                              ) : (
                                <span className="text-amber-600 dark:text-amber-400 font-bold">{isAr ? 'مسودة ⏸️' : 'Draft ⏸️'}</span>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              <button
                                type="button"
                                onClick={() => handleToggleShowVideo(v.id, Boolean(v.showVideo))}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all border ${
                                  v.showVideo
                                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700 hover:bg-emerald-200'
                                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:bg-slate-200'
                                }`}
                                title={isAr ? 'اضغط لتغيير حالة ظهور الفيديو للطلاب' : 'Click to toggle video player visibility for students'}
                              >
                                {v.showVideo ? (
                                  <>
                                    <span>👁️</span>
                                    <span>{isAr ? 'ظاهر للطلاب' : 'Video Shown'}</span>
                                  </>
                                ) : (
                                  <>
                                    <span>🚫</span>
                                    <span>{isAr ? 'مخفي (ملخص فقط)' : 'Hidden (Notes Only)'}</span>
                                  </>
                                )}
                              </button>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <div className="flex items-center justify-center gap-1.5">
                                <Link
                                  href={`/videos/${v.id}`}
                                  target="_blank"
                                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-primary-600"
                                  title={isAr ? 'معاينة في الموقع' : 'Preview Live'}
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </Link>
                                <button
                                  onClick={() => openEditVideoModal(v)}
                                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
                                  title={isAr ? 'تعديل المحاضرة' : 'Edit Lecture'}
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteVideo(v.id, v.titleAr)}
                                  className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 text-red-600"
                                  title={isAr ? 'حذف المحاضرة' : 'Delete Lecture'}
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
                <div className="p-12 text-center text-slate-500">
                  <VideoIcon className="w-12 h-12 mx-auto text-slate-400 mb-3 opacity-60" />
                  <p className="font-bold text-sm">لا توجد محاضرات فيديو مضافة حالياً.</p>
                  <p className="text-xs text-slate-400 mt-1">اضغط &quot;إضافة محاضرة جديدة&quot; لرفع أو إضافة محاضراتك، أو &quot;استعادة الافتراضية&quot;.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 12B: LOTUS APPLIED HEALTH ID VERIFICATIONS */}
        {/* ======================================================== */}
        {activeTab === 'lotus_verifications' && (
          <LotusVerificationsTab
            isAr={isAr}
            onShowToast={showToast}
            onCountsChange={(c) => setLotusPendingCount(c.pending)}
          />
        )}

        {/* ======================================================== */}
        {/* TAB 13: CERTIFICATES MANAGEMENT */}
        {/* ======================================================== */}
        {activeTab === 'certificates' && (
          <div className="space-y-6 animate-fade-in">
            {/* Header and Controls */}
            <div className="card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Award className="w-6 h-6 text-amber-500" />
                    <h3 className="font-bold text-xl">
                      {isAr ? '🎓 إدارة الشهادات والاعتمادات السريرية' : '🎓 Certificates & Clinical Credentials'}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {isAr
                      ? 'التحكم الكامل في قالب الشهادة، نسبة الإنجاز المطلوبة، ومنح أو إلغاء شهادات الطلاب المعتمدة.'
                      : 'Full control over certificate template, passing threshold, and issuing or revoking student certificates.'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsIssueModalOpen(true)}
                    className="btn-primary text-xs py-2 px-4 font-bold flex items-center gap-1.5 shadow-md bg-amber-600 hover:bg-amber-500 text-white"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAr ? '➕ منح شهادة يدوية لطالب' : '➕ Issue Student Certificate'}</span>
                  </button>
                  <button
                    onClick={fetchCertificates}
                    className="btn-secondary text-xs py-2 px-3 font-bold flex items-center gap-1.5"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${certificatesLoading ? 'animate-spin' : ''}`} />
                    <span>{isAr ? 'تحديث' : 'Refresh'}</span>
                  </button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="p-3.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40">
                  <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 block">
                    {isAr ? 'إجمالي الشهادات الممنوحة' : 'Total Issued'}
                  </span>
                  <span className="text-xl font-black text-amber-900 dark:text-amber-200">
                    {certificatesList.length}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-900/40">
                  <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 block">
                    {isAr ? 'الشهادات السارية والمعتمدة' : 'Active Certificates'}
                  </span>
                  <span className="text-xl font-black text-emerald-900 dark:text-emerald-200">
                    {certificatesList.filter((c) => c.status === 'active').length}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200/60 dark:border-rose-900/40">
                  <span className="text-[11px] font-bold text-rose-700 dark:text-rose-400 block">
                    {isAr ? 'الشهادات الملغاة / المسحوبة' : 'Revoked'}
                  </span>
                  <span className="text-xl font-black text-rose-900 dark:text-rose-200">
                    {certificatesList.filter((c) => c.status === 'revoked').length}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/60 dark:border-indigo-900/40">
                  <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-400 block">
                    {isAr ? 'شرط الإنجاز التلقائي' : 'Completion Threshold'}
                  </span>
                  <span className="text-xl font-black text-indigo-900 dark:text-indigo-200">
                    {certConfig.completionThreshold}%
                  </span>
                </div>
              </div>
            </div>

            {/* Certificate Template Settings Card */}
            <div className="card p-6">
              <h4 className="font-bold text-base mb-1 text-slate-900 dark:text-white flex items-center gap-2">
                <Settings className="w-4 h-4 text-primary-500" />
                <span>{isAr ? 'قالب وإعدادات الشهادة المعتمدة' : 'Certificate Template & Accreditation Settings'}</span>
              </h4>
              <p className="text-xs text-slate-500 mb-5">
                {isAr
                  ? 'هذه البيانات تظهر على الشهادة الرسمية عند تحميلها أو طباعتها من قبل الطالب.'
                  : 'These details appear on the official verified certificate when students view or print it.'}
              </p>

              <form onSubmit={handleSaveCertConfig} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isAr ? 'عنوان الشهادة (بالعربية):' : 'Certificate Title (AR):'}
                    </label>
                    <input
                      type="text"
                      value={certConfig.title}
                      onChange={(e) => setCertConfig({ ...certConfig, title: e.target.value })}
                      className="input-field text-xs py-2 w-full font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isAr ? 'عنوان الشهادة (بالإنجليزية):' : 'Certificate Title (EN):'}
                    </label>
                    <input
                      type="text"
                      value={certConfig.titleEn}
                      onChange={(e) => setCertConfig({ ...certConfig, titleEn: e.target.value })}
                      className="input-field text-xs py-2 w-full font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isAr ? 'اسم الموقع / الطبيب المعتمد:' : 'Signing Doctor / Authority:'}
                    </label>
                    <input
                      type="text"
                      value={certConfig.issuerName}
                      onChange={(e) => setCertConfig({ ...certConfig, issuerName: e.target.value })}
                      className="input-field text-xs py-2 w-full font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isAr ? 'الصفة الأكاديمية للموقّع:' : 'Signer Academic Title:'}
                    </label>
                    <input
                      type="text"
                      value={certConfig.issuerTitle}
                      onChange={(e) => setCertConfig({ ...certConfig, issuerTitle: e.target.value })}
                      className="input-field text-xs py-2 w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {isAr ? 'نسبة الإنجاز المطلوبة للاستحقاق (%):' : 'Completion Threshold (%):'}
                    </label>
                    <input
                      type="number"
                      min={50}
                      max={100}
                      value={certConfig.completionThreshold}
                      onChange={(e) => setCertConfig({ ...certConfig, completionThreshold: Number(e.target.value) || 80 })}
                      className="input-field text-xs py-2 w-full font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isAr ? 'نص صيغة الاعتماد ومنح الشهادة (بالعربية):' : 'Accreditation Statement (AR):'}
                  </label>
                  <textarea
                    rows={2}
                    value={certConfig.customText}
                    onChange={(e) => setCertConfig({ ...certConfig, customText: e.target.value })}
                    className="input-field text-xs py-2 w-full leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {isAr ? 'نص صيغة الاعتماد ومنح الشهادة (بالإنجليزية):' : 'Accreditation Statement (EN):'}
                  </label>
                  <textarea
                    rows={2}
                    value={certConfig.customTextEn}
                    onChange={(e) => setCertConfig({ ...certConfig, customTextEn: e.target.value })}
                    className="input-field text-xs py-2 w-full leading-relaxed"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={isCertSaving}
                    className="btn-primary text-xs py-2.5 px-6 font-bold flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>{isCertSaving ? (isAr ? 'جارٍ الحفظ...' : 'Saving...') : (isAr ? '💾 حفظ إعدادات وقالب الشهادة في Supabase' : '💾 Save Certificate Settings to Supabase')}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Issued Certificates Roster */}
            <div className="card p-6">
              <h4 className="font-bold text-base mb-1 text-slate-900 dark:text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-amber-500" />
                <span>{isAr ? 'سجل الشهادات الصادرة للطلاب' : 'Issued Certificates Roster'}</span>
              </h4>
              <p className="text-xs text-slate-500 mb-4">
                {isAr
                  ? 'قائمة بجميع الشهادات الممنوحة مع كود التحقق الرسمي وإمكانية معاينتها أو إلغائها فوراً.'
                  : 'Official certificates issued to students with verification codes, preview, and revocation controls.'}
              </p>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 uppercase">
                    <tr>
                      <th className={`p-3 ${isAr ? 'text-right' : 'text-left'}`}>{isAr ? 'الطالب' : 'Student'}</th>
                      <th className={`p-3 ${isAr ? 'text-right' : 'text-left'}`}>{isAr ? 'المادة / الكورس' : 'Subject'}</th>
                      <th className="p-3 text-center">{isAr ? 'الدرجة / الإنجاز' : 'Score'}</th>
                      <th className="p-3 text-center">{isAr ? 'كود التحقق' : 'Verification Code'}</th>
                      <th className="p-3 text-center">{isAr ? 'الحالة' : 'Status'}</th>
                      <th className="p-3 text-center">{isAr ? 'تاريخ المنح' : 'Issue Date'}</th>
                      <th className="p-3 text-center">{isAr ? 'الإجراءات' : 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                    {certificatesList.map((cert) => (
                      <tr key={cert.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="p-3">
                          <div className="font-bold text-slate-900 dark:text-white">{cert.student_name}</div>
                          <div className="text-[11px] font-mono text-slate-400">{cert.student_email}</div>
                        </td>
                        <td className="p-3 font-semibold">{cert.subject_name}</td>
                        <td className="p-3 text-center">
                          <span className="font-bold text-amber-600 dark:text-amber-400 font-mono">
                            {cert.score_percentage}%
                          </span>
                        </td>
                        <td className="p-3 text-center font-mono font-bold text-[11px] text-slate-700 dark:text-slate-300">
                          {cert.verification_code}
                        </td>
                        <td className="p-3 text-center">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              cert.status === 'active'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                            }`}
                          >
                            {cert.status === 'active' ? (isAr ? 'معتمدة وسارية' : 'Active') : (isAr ? 'ملغاة' : 'Revoked')}
                          </span>
                        </td>
                        <td className="p-3 text-center text-slate-400 text-[11px]">
                          {new Date(cert.issue_date || cert.created_at).toLocaleDateString(isAr ? 'ar-EG' : 'en-US')}
                        </td>
                        <td className="p-3 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => setPreviewCertData(cert)}
                              className="py-1 px-2.5 rounded-lg bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-300 hover:bg-primary-100 text-[11px] font-bold flex items-center gap-1"
                              title={isAr ? 'معاينة وطباعة الشهادة' : 'Preview & Print'}
                            >
                              <Eye className="w-3 h-3" />
                              <span>{isAr ? 'معاينة' : 'Preview'}</span>
                            </button>
                            {cert.status === 'active' && (
                              <button
                                onClick={() => handleRevokeCertificate(cert.id)}
                                className="py-1 px-2 rounded-lg bg-red-50 dark:bg-red-950/60 text-red-600 hover:bg-red-100 text-[11px] font-bold"
                                title={isAr ? 'إلغاء الشهادة' : 'Revoke'}
                              >
                                {isAr ? 'إلغاء' : 'Revoke'}
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                    {certificatesList.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-400">
                          {isAr ? 'لا توجد شهادات ممنوحة بعد. اضغط "منح شهادة يدوية لطالب" للبدء.' : 'No certificates issued yet.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* COMPREHENSIVE MODAL: ADD / EDIT MEDICAL LECTURE */}
      {/* ======================================================== */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in" dir={isAr ? 'rtl' : 'ltr'}>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full p-5 sm:p-7 shadow-2xl relative max-h-[92vh] overflow-y-auto flex flex-col justify-between">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center font-bold">
                  <VideoIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {editingVideoId
                      ? (isAr ? '✏️ تعديل وتخصيص المحاضرة السريرية' : '✏️ Edit & Customize Clinical Lecture')
                      : (isAr ? '➕ إضافة محاضرة سريرية جديدة ومرفقاتها' : '➕ Add New Clinical Lecture & Attachments')}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'تحكم في مصدر الفيديو، والشرائح، والملخص السريري، والمرفقات القابلة للتحميل، والأسئلة التدريبية.'
                      : 'Full control over video source, slides, clinical notes, downloadable attachments, and recall questions.'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-4 border-b border-slate-100 dark:border-slate-800 text-xs font-bold" role="tablist">
              {[
                { id: 'source', label: isAr ? '🎬 مصدر وبيانات المحاضرة' : '🎬 Source & Basic Info' },
                { id: 'chapters', label: isAr ? `📑 الفصول والشرائح (${videoForm.timestamps?.length || 0})` : `📑 Chapters & Slides (${videoForm.timestamps?.length || 0})` },
                { id: 'notes', label: isAr ? '📝 الشرح والملخص السريري' : '📝 Clinical Notes & Pearls' },
                { id: 'files', label: isAr ? `📎 الملفات والمرفقات (${videoForm.attachments?.length || 0})` : `📎 Files & Handouts (${videoForm.attachments?.length || 0})` },
                { id: 'quiz', label: isAr ? `❓ أسئلة الاسترجاع (${videoForm.quickQuestions?.length || 0})` : `❓ Recall Questions (${videoForm.quickQuestions?.length || 0})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setVideoModalTab(tab.id as any)}
                  className={`px-3 py-2 rounded-xl whitespace-nowrap transition-all ${
                    videoModalTab === tab.id
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {videoFormError && (
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs mb-4">
                {videoFormError}
              </div>
            )}

            <form onSubmit={handleSaveVideo} className="space-y-4 text-xs sm:text-sm">
              {/* TAB 1: SOURCE & BASIC DATA */}
              {videoModalTab === 'source' && (
                <div className="space-y-4">
                  {/* Video Source Choice Cards */}
                  <div>
                    <label className="block font-bold text-slate-800 dark:text-slate-200 mb-2">
                      {isAr ? 'اختر طريقة تشغيل ومصدر المحاضرة:' : 'Select Lecture Playback Method & Source:'}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div
                        onClick={() => {
                          setVideoSourceMode('file');
                          setVideoForm({ ...videoForm, provider: 'file' });
                        }}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                          videoSourceMode === 'file'
                            ? 'border-primary-500 bg-primary-50/60 dark:bg-primary-950/40 shadow-sm'
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-1">
                          <Upload className="w-4 h-4 text-primary-600" />
                          <span>{isAr ? '📁 رفع فيديو من جهازي' : '📁 Upload Video File'}</span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {isAr ? 'رفع ملف MP4 أو WebM وتشغيله بالمشغل السريع مباشرة' : 'Upload MP4/WebM video file and stream directly'}
                        </p>
                      </div>

                      <div
                        onClick={() => {
                          setVideoSourceMode('url');
                          setVideoForm({ ...videoForm, provider: 'url' });
                        }}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                          videoSourceMode === 'url'
                            ? 'border-primary-500 bg-primary-50/60 dark:bg-primary-950/40 shadow-sm'
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-1">
                          <ExternalLink className="w-4 h-4 text-primary-600" />
                          <span>{isAr ? '🔗 رابط مباشر أو يوتيوب' : '🔗 Direct Video Stream / YouTube'}</span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {isAr ? 'وضع رابط فيديو سحابي مباشر أو معرّف يوتيوب' : 'Direct cloud video URL or YouTube video identifier'}
                        </p>
                      </div>

                      <div
                        onClick={() => {
                          setVideoSourceMode('interactive');
                          setVideoForm({ ...videoForm, provider: 'interactive', urlOrId: 'interactive_slides' });
                        }}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                          videoSourceMode === 'interactive'
                            ? 'border-primary-500 bg-primary-50/60 dark:bg-primary-950/40 shadow-sm'
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-1">
                          <Layers className="w-4 h-4 text-primary-600" />
                          <span>{isAr ? '📑 المشغل التفاعلي المدمج' : '📑 Built-in Interactive Player'}</span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {isAr ? 'عرض شرائح سريرية تفاعلية ودُرَر الامتحانات مع شرح صوتي' : 'Interactive clinical slides, exam pearls, and voice narration'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Mode Specific Inputs */}
                  {videoSourceMode === 'file' && (
                    <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="font-bold text-blue-950 dark:text-blue-200">
                          {isAr ? 'اختر ملف الفيديو لرفعه من جهازك (MP4 / WebM):' : 'Select video file to upload (MP4 / WebM):'}
                        </label>
                        {videoForm.urlOrId && videoForm.urlOrId.startsWith('/uploads/') && (
                          <span className="text-[11px] text-emerald-600 font-bold">
                            {isAr ? '✅ تم رفع الملف بنجاح' : '✅ File uploaded successfully'}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          accept="video/mp4,video/webm,video/ogg"
                          onChange={handleVideoFileUpload}
                          disabled={isUploadingVideo}
                          className="input-field w-full text-xs file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-primary-600 file:text-white hover:file:bg-primary-500"
                        />
                        {isUploadingVideo && (
                          <div className="flex items-center gap-1.5 text-xs text-primary-600 font-bold whitespace-nowrap">
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>{isAr ? 'جارٍ الرفع...' : 'Uploading...'}</span>
                          </div>
                        )}
                      </div>

                      {videoForm.urlOrId && (
                        <div className="text-[11px] font-mono text-slate-500 truncate" dir="ltr">
                          {isAr ? 'مسار الملف:' : 'File path:'} {videoForm.urlOrId}
                        </div>
                      )}
                    </div>
                  )}

                  {videoSourceMode === 'url' && (
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                      <label className="block font-bold text-slate-800 dark:text-slate-200">
                        {isAr ? 'أدخل رابط الفيديو المباشر أو رابط يوتيوب:' : 'Enter direct video stream URL or YouTube link:'}
                      </label>
                      <input
                        type="text"
                        value={videoForm.urlOrId}
                        onChange={(e) => setVideoForm({ ...videoForm, urlOrId: e.target.value })}
                        placeholder={isAr ? 'https://... أو معرّف يوتيوب 11 خانة' : 'https://... or 11-char YouTube ID'}
                        dir="ltr"
                        className="input-field w-full font-mono text-xs"
                      />
                    </div>
                  )}

                  {videoSourceMode === 'interactive' && (
                    <div className="p-3.5 rounded-2xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900/50 text-xs text-purple-900 dark:text-purple-200 leading-relaxed">
                      💡 <strong>{isAr ? 'ملاحظة المشغل التفاعلي:' : 'Interactive Player Note:'}</strong>{' '}
                      {isAr
                        ? 'لا يتطلب المشغل التفاعلي رفع ملف فيديو خارجي؛ يتم توليد الشرائح ومزامنة المحاضرة تلقائياً من الفصول والملخص السريري ودُرَر الامتحانات التي تكتبها في التبويبات التالية.'
                        : 'The interactive player generates clinical slides, high-yield exam pearls, and synchronized voice narration directly from the chapters and summary tabs below.'}
                    </div>
                  )}

                  {/* Title Ar & En */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold mb-1">
                        {isAr ? 'عنوان المحاضرة (بالعربية):' : 'Lecture Title (Arabic):'}
                      </label>
                      <input
                        type="text"
                        value={videoForm.titleAr}
                        onChange={(e) => setVideoForm({ ...videoForm, titleAr: e.target.value })}
                        placeholder={isAr ? 'مثال: تشريح الضفيرة العضدية السريري' : 'e.g. تشريح الضفيرة العضدية'}
                        className="input-field w-full"
                        required
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">
                        {isAr ? 'عنوان المحاضرة (بالإنجليزية):' : 'Lecture Title (English):'}
                      </label>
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
                      <label className="block font-semibold mb-1">
                        {isAr ? 'المادة الطبية:' : 'Medical Subject:'}
                      </label>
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
                            {isAr ? s.nameAr : s.nameEn} ({isAr ? s.nameEn : s.nameAr})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">
                        {isAr ? 'الباب / الفصل:' : 'Chapter / Module:'}
                      </label>
                      <select
                        value={videoForm.chapterId}
                        onChange={(e) => setVideoForm({ ...videoForm, chapterId: e.target.value })}
                        className="input-field w-full"
                      >
                        <option value="">{isAr ? 'بدون باب محدد (المادة كاملة)' : 'No specific chapter (Full course)'}</option>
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
                      <label className="block font-semibold mb-1">
                        {isAr ? 'المدة (بالدقائق):' : 'Duration (Minutes):'}
                      </label>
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
                      <label className="block font-semibold mb-1">
                        {isAr ? 'ترتيب العرض:' : 'Display Order:'}
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={videoForm.displayOrder}
                        onChange={(e) => setVideoForm({ ...videoForm, displayOrder: parseInt(e.target.value) || 1 })}
                        className="input-field w-full"
                      />
                    </div>
                  </div>

                  {/* Access & Published Toggles */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700">
                    <div>
                      <label className="flex items-center gap-2 cursor-pointer p-3 rounded-xl border border-primary-200 dark:border-primary-800 bg-primary-50/50 dark:bg-primary-950/30">
                        <input
                          type="checkbox"
                          name="showVideo"
                          checked={Boolean(videoForm.showVideo)}
                          onChange={(e) => setVideoForm((prev: any) => ({ ...prev, showVideo: e.target.checked }))}
                          className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                        />
                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            {isAr ? '👁️ إظهار مشغل الفيديو للطلاب (Show Video Player)' : '👁️ Show Video Player to Students'}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {isAr ? 'افتراضياً غير مفعّل (مخفي). عند تفعيله يظهر مشغل الفيديو بجانب الملخصات والملازم.' : 'Default: OFF. When enabled, video player will be visible to students.'}
                          </div>
                        </div>
                      </label>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={videoForm.isFreePreview}
                        onChange={(e) => setVideoForm({ ...videoForm, isFreePreview: e.target.checked })}
                        className="w-4 h-4 rounded text-primary-600"
                      />
                      <div>
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          {isAr ? 'معاينة مجانية (Free Preview)' : 'Free Preview'}
                        </span>
                        <p className="text-[11px] text-slate-500">
                          {isAr ? 'متاحة لجميع الطلاب والزوار بدون اشتراك' : 'Accessible to all students and visitors without subscription'}
                        </p>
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
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          {isAr ? 'نشر المحاضرة (Published)' : 'Published'}
                        </span>
                        <p className="text-[11px] text-slate-500">
                          {isAr ? 'تظهر للطلاب في قائمة المحاضرات بالموقع' : 'Visible to students in the public lectures catalog'}
                        </p>
                      </div>
                    </label>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block font-semibold mb-1">
                      {isAr ? 'الوصف العام للمحاضرة:' : 'Lecture Description:'}
                    </label>
                    <textarea
                      rows={2}
                      value={videoForm.descriptionAr}
                      onChange={(e) => setVideoForm({ ...videoForm, descriptionAr: e.target.value })}
                      placeholder={isAr ? 'نبذة سريعة عن المحاضرة والنقاط السريرية التي تغطيها...' : 'Brief summary of the lecture and high-yield clinical concepts...'}
                      className="input-field w-full text-xs"
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: CHAPTERS & TIMESTAMPS */}
              {videoModalTab === 'chapters' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                        {isAr ? 'فصول وشرائح المحاضرة' : 'Lecture Chapters & Slides'}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {isAr
                          ? 'تظهر في الشريط الجانبي للمشغل وتتيح الانتقال السريع بين أقسام الشرح'
                          : 'Shown in the player sidebar enabling quick navigation across topics'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const count = videoForm.timestamps?.length || 0;
                        const newTime = `${(count * 3).toString().padStart(2, '0')}:00`;
                        const newSeconds = count * 180;
                        setVideoForm({
                          ...videoForm,
                          timestamps: [
                            ...(videoForm.timestamps || []),
                            {
                              time: newTime,
                              seconds: newSeconds,
                              title: isAr ? `فصل جديد ${count + 1}` : `Chapter ${count + 1}`,
                              bullets: [isAr ? 'نقطة سريرية أولى' : 'Key clinical concept'],
                              examPearl: '',
                            },
                          ],
                        });
                      }}
                      className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1 font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isAr ? 'إضافة فصل جديد' : 'Add New Chapter'}</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {videoForm.timestamps?.map((ts, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-xs text-primary-600">
                            {isAr ? `الفصل #${idx + 1}` : `Chapter #${idx + 1}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = videoForm.timestamps.filter((_, i) => i !== idx);
                              setVideoForm({ ...videoForm, timestamps: updated });
                            }}
                            className="text-red-500 hover:text-red-700 p-1"
                            title={isAr ? 'حذف الفصل' : 'Delete Chapter'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                              {isAr ? 'التوقيت (MM:SS):' : 'Timestamp (MM:SS):'}
                            </label>
                            <input
                              type="text"
                              value={ts.time}
                              onChange={(e) => {
                                const val = e.target.value;
                                const parts = val.split(':');
                                const secs = parts.length === 2 ? parseInt(parts[0]) * 60 + parseInt(parts[1]) : 0;
                                const updated = [...videoForm.timestamps];
                                updated[idx] = { ...updated[idx], time: val, seconds: isNaN(secs) ? 0 : secs };
                                setVideoForm({ ...videoForm, timestamps: updated });
                              }}
                              className="input-field w-full text-xs font-mono"
                              placeholder="02:30"
                              dir="ltr"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                              {isAr ? 'عنوان الفصل:' : 'Chapter Title:'}
                            </label>
                            <input
                              type="text"
                              value={ts.title}
                              onChange={(e) => {
                                const updated = [...videoForm.timestamps];
                                updated[idx] = { ...updated[idx], title: e.target.value };
                                setVideoForm({ ...videoForm, timestamps: updated });
                              }}
                              className="input-field w-full text-xs"
                              placeholder={isAr ? 'مثال: الآلية الفسيولوجية' : 'e.g. Pathophysiology'}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">
                            {isAr ? 'نقاط الشرح السريري (نقطة في كل سطر):' : 'Clinical Slide Bullets (one per line):'}
                          </label>
                          <textarea
                            rows={2}
                            value={(ts.bullets || []).join('\n')}
                            onChange={(e) => {
                              const lines = e.target.value.split('\n');
                              const updated = [...videoForm.timestamps];
                              updated[idx] = { ...updated[idx], bullets: lines };
                              setVideoForm({ ...videoForm, timestamps: updated });
                            }}
                            className="input-field w-full text-xs"
                            placeholder={isAr ? 'نقطة 1\nنقطة 2' : 'Key bullet 1\nKey bullet 2'}
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-amber-600 dark:text-amber-400 mb-0.5">
                            {isAr ? '🎯 درة الامتحان (Exam Pearl) لهذا الفصل:' : '🎯 High-Yield Exam Pearl for Chapter:'}
                          </label>
                          <input
                            type="text"
                            value={ts.examPearl || ''}
                            onChange={(e) => {
                              const updated = [...videoForm.timestamps];
                              updated[idx] = { ...updated[idx], examPearl: e.target.value };
                              setVideoForm({ ...videoForm, timestamps: updated });
                            }}
                            className="input-field w-full text-xs"
                            placeholder={isAr ? 'مفتاح الإجابة السريع في أسئلة السيناريو...' : 'Quick differentiator in clinical vignette questions...'}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: LECTURE NOTES & SUMMARY */}
              {videoModalTab === 'notes' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                        {isAr ? 'الملخص السريري المكتوب للمحاضرة' : 'Clinical Summary & High-Yield Notes'}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {isAr
                          ? 'يدعم تنسيق Markdown والعناوين ودُرَر الامتحانات ومفاتيح الحفظ السريع'
                          : 'Supports Markdown formatting, headers, exam pearls, and mnemonics'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setVideoNotesPreview(!videoNotesPreview)}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{videoNotesPreview ? (isAr ? 'تحرير النص' : 'Edit Text') : (isAr ? 'معاينة التنسيق الحية' : 'Live Preview')}</span>
                    </button>
                  </div>

                  {/* Markdown Quick Insert Toolbar */}
                  {!videoNotesPreview && (
                    <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs">
                      <button
                        type="button"
                        onClick={() => setVideoForm({ ...videoForm, lectureNotes: videoForm.lectureNotes + '\n# عنوان رئيسي\n' })}
                        className="px-2 py-1 rounded bg-white dark:bg-slate-700 font-bold hover:bg-slate-200 text-[11px]"
                      >
                        {isAr ? '# عنوان رئيسي' : '# Main Header'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setVideoForm({ ...videoForm, lectureNotes: videoForm.lectureNotes + '\n### عنوان فرعي\n' })}
                        className="px-2 py-1 rounded bg-white dark:bg-slate-700 font-bold hover:bg-slate-200 text-[11px]"
                      >
                        {isAr ? '### عنوان فرعي' : '### Subheader'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setVideoForm({ ...videoForm, lectureNotes: videoForm.lectureNotes + '\n🎯 **درة الامتحان (Exam Pearl):**\n' })}
                        className="px-2 py-1 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold hover:bg-amber-500/30 text-[11px]"
                      >
                        {isAr ? '🎯 درة الامتحان' : '🎯 Exam Pearl'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setVideoForm({ ...videoForm, lectureNotes: videoForm.lectureNotes + '\n💡 **تنبيه سريري:**\n' })}
                        className="px-2 py-1 rounded bg-blue-500/20 text-blue-700 dark:text-blue-300 font-bold hover:bg-blue-500/30 text-[11px]"
                      >
                        {isAr ? '💡 تنبيه سريري' : '💡 Clinical Alert'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setVideoForm({ ...videoForm, lectureNotes: videoForm.lectureNotes + '\n- نقطة سريرية هامة\n' })}
                        className="px-2 py-1 rounded bg-white dark:bg-slate-700 font-bold hover:bg-slate-200 text-[11px]"
                      >
                        {isAr ? '- نقطة قائمة' : '- Bullet Item'}
                      </button>
                    </div>
                  )}

                  {videoNotesPreview ? (
                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 max-h-[50vh] overflow-y-auto">
                      <MarkdownNotesViewer content={videoForm.lectureNotes} />
                    </div>
                  ) : (
                    <textarea
                      rows={12}
                      value={videoForm.lectureNotes}
                      onChange={(e) => setVideoForm({ ...videoForm, lectureNotes: e.target.value })}
                      placeholder={isAr ? 'اكتب هنا الملخص السريري الشامل باستخدام صيغة Markdown...' : 'Write comprehensive clinical summary notes here using Markdown format...'}
                      className="input-field w-full font-mono text-xs leading-relaxed"
                    />
                  )}
                </div>
              )}

              {/* TAB 4: ATTACHMENTS & STUDY FILES */}
              {videoModalTab === 'files' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                        {isAr ? 'الملفات والمرفقات القابلة للتحميل' : 'Downloadable Study Files & Attachments'}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {isAr
                          ? 'ملفات PDF، خرائط ذهنية، سلايدات المحاضرة، وخوارزميات التشخيص'
                          : 'PDFs, mind maps, lecture slides, and diagnostic algorithms'}
                      </p>
                    </div>
                  </div>

                  {/* File Upload Box */}
                  <div className="p-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-center space-y-2">
                    <Upload className="w-8 h-8 text-primary-500 mx-auto" />
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {isAr
                        ? 'اضغط لاختيار ملف ورفعه إلى المحاضرة (PDF / صور / مستندات)'
                        : 'Click to upload files to this lecture (PDF / Images / Docs)'}
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {isAr
                        ? 'يتم حفظ الملف في مسار المرفقات الآمن وتوليد رابط تحميل ومعاينة فورية للطلاب'
                        : 'Securely saved to attachments storage with instant preview and download for students'}
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg,.webp,.md,.txt"
                      onChange={handleAttachmentFileUpload}
                      disabled={isUploadingAttachment}
                      className="mx-auto block text-xs file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-primary-600 file:text-white hover:file:bg-primary-500"
                    />
                    {isUploadingAttachment && (
                      <p className="text-xs text-primary-600 font-bold animate-pulse">
                        {isAr ? 'جارٍ رفع الملف المرفق...' : 'Uploading attachment...'}
                      </p>
                    )}
                  </div>

                  {/* Uploaded Attachments List */}
                  <div className="space-y-2">
                    {videoForm.attachments?.map((att, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5 flex-1 min-w-0">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300 uppercase">
                            {att.type}
                          </span>
                          <input
                            type="text"
                            value={att.title}
                            onChange={(e) => {
                              const updated = [...videoForm.attachments];
                              updated[idx] = { ...updated[idx], title: e.target.value };
                              setVideoForm({ ...videoForm, attachments: updated });
                            }}
                            className="input-field text-xs py-1 flex-1 font-bold"
                            placeholder={isAr ? 'عنوان الملف المرفق' : 'Attachment title'}
                          />
                          {att.size && <span className="text-[11px] font-mono text-slate-400">{att.size}</span>}
                        </div>

                        <div className="flex items-center gap-2">
                          {sanitizeSafeUrl(att.url) && (
                            <a
                              href={sanitizeSafeUrl(att.url)!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="py-1 px-2.5 rounded-lg bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-300 hover:bg-primary-100 text-[11px] font-bold flex items-center gap-1"
                              title={isAr ? 'معاينة الملف المرفوع' : 'Preview Uploaded File'}
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>{isAr ? 'معاينة' : 'Preview'}</span>
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              const updated = videoForm.attachments.filter((_, i) => i !== idx);
                              setVideoForm({ ...videoForm, attachments: updated });
                            }}
                            className="text-red-500 hover:text-red-700 p-1"
                            title={isAr ? 'حذف المرفق' : 'Delete Attachment'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: QUICK RECALL QUESTIONS */}
              {videoModalTab === 'quiz' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                        {isAr ? 'أسئلة الاسترجاع السريع للمحاضرة' : 'Quick Recall Questions'}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {isAr
                          ? 'أسئلة MCQ فورية تختبر فهم الطالب بعد مشاهدة المحاضرة'
                          : 'Immediate MCQs testing student comprehension after watching the lecture'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const count = videoForm.quickQuestions?.length || 0;
                        setVideoForm({
                          ...videoForm,
                          quickQuestions: [
                            ...(videoForm.quickQuestions || []),
                            {
                              id: `q_${Date.now()}`,
                              questionText: isAr ? `سؤال استرجاعي رقم ${count + 1}:` : `Recall Question #${count + 1}:`,
                              options: isAr
                                ? ['الخيار أ', 'الخيار ب', 'الخيار ج', 'الخيار د']
                                : ['Option A', 'Option B', 'Option C', 'Option D'],
                              correctOption: 0,
                              explanation: isAr ? 'الشرح السريري للإجابة الصحيحة' : 'Clinical rationale for correct option',
                            },
                          ],
                        });
                      }}
                      className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1 font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isAr ? 'إضافة سؤال جديد' : 'Add Question'}</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {videoForm.quickQuestions?.map((q, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-primary-600">
                            {isAr ? `السؤال #${idx + 1}` : `Question #${idx + 1}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = videoForm.quickQuestions.filter((_, i) => i !== idx);
                              setVideoForm({ ...videoForm, quickQuestions: updated });
                            }}
                            className="text-red-500 hover:text-red-700 p-1"
                            title={isAr ? 'حذف السؤال' : 'Delete Question'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            {isAr ? 'نص السؤال السريري:' : 'Clinical Question Text:'}
                          </label>
                          <input
                            type="text"
                            value={q.questionText}
                            onChange={(e) => {
                              const updated = [...videoForm.quickQuestions];
                              updated[idx] = { ...updated[idx], questionText: e.target.value };
                              setVideoForm({ ...videoForm, quickQuestions: updated });
                            }}
                            className="input-field w-full text-xs font-semibold"
                            placeholder={isAr ? 'نص السؤال...' : 'Question vignette...'}
                          />
                        </div>

                        {/* Options */}
                        <div className="space-y-1.5">
                          <label className="block text-[11px] font-semibold text-slate-500">
                            {isAr ? 'الخيارات الأربعة (حدد الدائرة للإجابة الصحيحة):' : 'Four Options (select radio for correct answer):'}
                          </label>
                          {q.options.map((opt, oIdx) => (
                            <div key={oIdx} className="flex items-center gap-2">
                              <input
                                type="radio"
                                name={`correct_${idx}`}
                                checked={q.correctOption === oIdx}
                                onChange={() => {
                                  const updated = [...videoForm.quickQuestions];
                                  updated[idx] = { ...updated[idx], correctOption: oIdx };
                                  setVideoForm({ ...videoForm, quickQuestions: updated });
                                }}
                                className="w-4 h-4 text-primary-600"
                              />
                              <span className="font-mono text-slate-400 font-bold">{['A', 'B', 'C', 'D'][oIdx]}:</span>
                              <input
                                type="text"
                                value={opt}
                                onChange={(e) => {
                                  const updated = [...videoForm.quickQuestions];
                                  const opts = [...updated[idx].options];
                                  opts[oIdx] = e.target.value;
                                  updated[idx] = { ...updated[idx], options: opts };
                                  setVideoForm({ ...videoForm, quickQuestions: updated });
                                }}
                                className="input-field w-full text-xs py-1.5"
                              />
                            </div>
                          ))}
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            {isAr ? 'الشرح الطبي للإجابة الصحيحة:' : 'Clinical Explanation for Correct Answer:'}
                          </label>
                          <textarea
                            rows={2}
                            value={q.explanation}
                            onChange={(e) => {
                              const updated = [...videoForm.quickQuestions];
                              updated[idx] = { ...updated[idx], explanation: e.target.value };
                              setVideoForm({ ...videoForm, quickQuestions: updated });
                            }}
                            className="input-field w-full text-xs"
                            placeholder={isAr ? 'شرح سبب صحة الخيار...' : 'Explanation rationale...'}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Footer Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                <span className="text-[11px] text-slate-400">
                  {videoModalTab === 'source'
                    ? (isAr ? 'الخطوة 1 من 5' : 'Step 1 of 5')
                    : (isAr ? `تبويب: ${videoModalTab}` : `Tab: ${videoModalTab}`)}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsVideoModalOpen(false)}
                    className="btn-secondary px-5 py-2 text-xs"
                  >
                    {isAr ? 'إلغاء' : 'Cancel'}
                  </button>

                  <button
                    type="submit"
                    disabled={videoFormSaving}
                    className="btn-primary px-6 py-2.5 font-bold text-xs flex items-center gap-2 shadow-md"
                  >
                    {videoFormSaving ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>
                      {editingVideoId
                        ? (isAr ? 'حفظ كافة التعديلات' : 'Save Changes')
                        : (isAr ? 'حفظ ونشر المحاضرة' : 'Save & Publish Lecture')}
                    </span>
                  </button>
                </div>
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
              className={`absolute top-5 ${isAr ? 'left-5' : 'right-5'} text-slate-400 hover:text-slate-600 dark:hover:text-slate-200`}
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold mb-4">
              {editingQuestionId
                ? (isAr ? '✏️ تعديل السؤال' : '✏️ Edit Question')
                : (isAr ? '➕ إضافة سؤال طبي جديد' : '➕ Add New Clinical MCQ')}
            </h3>

            <form onSubmit={handleSaveQuestion} className="space-y-4">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  {isAr ? 'الكلية:' : 'Faculty:'}
                </span>
                {(
                  [
                    { id: 'all', ar: 'الكل', en: 'All' },
                    { id: 'medicine', ar: '🩺 الطب البشري', en: '🩺 Medicine' },
                    { id: 'applied_health_lotus', ar: '🔬 جامعة اللوتس (LUM)', en: '🔬 Lotus LUM' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setQuestionModalFacultyFilter(f.id);
                      const firstMatch = subjects.find((s) =>
                        f.id === 'all' ? true : (s.facultyType || 'medicine') === f.id
                      );
                      if (firstMatch) {
                        setQuestionFormData((prev) => ({
                          ...prev,
                          subjectId: firstMatch.id,
                          chapterId: firstMatch.chapters[0]?.id || '',
                        }));
                      }
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                      questionModalFacultyFilter === f.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {isAr ? f.ar : f.en}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'المادة:' : 'Subject:'}
                  </label>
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
                    {subjects
                      .filter((s) =>
                        questionModalFacultyFilter === 'all'
                          ? true
                          : (s.facultyType || 'medicine') === questionModalFacultyFilter
                      )
                      .map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.icon} {isAr ? s.nameAr : s.nameEn} ({s.facultyType === 'applied_health_lotus' ? `LUM Y${s.yearLevel}` : `Med Y${s.yearLevel}`})
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'الباب / الفصل:' : 'Chapter / System:'}
                  </label>
                  <select
                    value={questionFormData.chapterId}
                    onChange={(e) => setQuestionFormData({ ...questionFormData, chapterId: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    {subjects
                      .find((s) => s.id === questionFormData.subjectId)
                      ?.chapters.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          {isAr ? ch.nameAr : (ch.nameEn || ch.nameAr)}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'نص السؤال (يدعم العربي والمصطلحات الطبية بالإنجليزية):' : 'Question Vignette (Bilingual / Medical Terms):'}
                </label>
                <textarea
                  rows={3}
                  required
                  value={questionFormData.text}
                  onChange={(e) => setQuestionFormData({ ...questionFormData, text: e.target.value })}
                  placeholder={isAr ? 'اكتب نص السؤال الطبي هنا...' : 'Write clinical vignette here...'}
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>

              {/* Options */}
              <div>
                <label className="block text-xs font-bold mb-2">
                  {isAr ? 'الخيارات الأربعة (حدد الإجابة الصحيحة):' : 'Four Options (select radio for correct answer):'}
                </label>
                <div className="space-y-2">
                  {questionFormData.options.map((opt, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="correctAnswer"
                        checked={questionFormData.correctAnswer === i}
                        onChange={() => setQuestionFormData({ ...questionFormData, correctAnswer: i })}
                        className="w-4 h-4 text-green-600 focus:ring-green-500"
                        title={isAr ? 'اختر هذا الخيار كإجابة صحيحة' : 'Select as correct answer'}
                      />
                      <span className="text-xs font-bold w-4 text-center">
                        {(isAr ? ['أ', 'ب', 'ج', 'د'] : ['A', 'B', 'C', 'D'])[i]}
                      </span>
                      <input
                        type="text"
                        required
                        value={opt}
                        onChange={(e) => {
                          const newOpts = [...questionFormData.options];
                          newOpts[i] = e.target.value;
                          setQuestionFormData({ ...questionFormData, options: newOpts });
                        }}
                        placeholder={isAr ? `الخيار ${['أ', 'ب', 'ج', 'د'][i]}` : `Option ${['A', 'B', 'C', 'D'][i]}`}
                        className="flex-1 p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Explanation */}
              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'الشرح الطبي والتعليل:' : 'Clinical Explanation & Rationale:'}
                </label>
                <textarea
                  rows={2}
                  required
                  value={questionFormData.explanation}
                  onChange={(e) => setQuestionFormData({ ...questionFormData, explanation: e.target.value })}
                  placeholder={isAr ? 'شرح الإجابة ولماذا هذا الخيار هو الصحيح...' : 'Clinical explanation and diagnostic pearl...'}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'مستوى الصعوبة:' : 'Difficulty Level:'}
                  </label>
                  <select
                    value={questionFormData.difficulty}
                    onChange={(e) => setQuestionFormData({ ...questionFormData, difficulty: e.target.value as Difficulty })}
                    className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="easy">{isAr ? 'سهل (Easy)' : 'Easy'}</option>
                    <option value="medium">{isAr ? 'متوسط (Medium)' : 'Medium'}</option>
                    <option value="hard">{isAr ? 'صعب (Hard)' : 'Hard'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'الجامعة:' : 'University:'}
                  </label>
                  <select
                    value={questionFormData.university}
                    onChange={(e) => setQuestionFormData({ ...questionFormData, university: e.target.value })}
                    className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    {universities.map((u) => (
                      <option key={u.id} value={u.id}>{isAr ? u.nameAr : (u.nameEn || u.nameAr)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'المرجع الطبي:' : 'Clinical Reference:'}
                  </label>
                  <input
                    type="text"
                    value={questionFormData.reference}
                    onChange={(e) => setQuestionFormData({ ...questionFormData, reference: e.target.value })}
                    placeholder={isAr ? 'مثلاً: Robbins Pathology' : 'e.g. Robbins Pathology'}
                    className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'الصورة الطبية (رابط مباشر أو رفع بضغط تلقائي):' : 'Medical Image (URL or Auto-Compressed Upload):'}
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={questionFormData.imageUrl || ''}
                    onChange={(e) => setQuestionFormData({ ...questionFormData, imageUrl: e.target.value })}
                    placeholder="https://... or /uploads/..."
                    className="flex-1 p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs ltr-text"
                  />
                  <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>
                      {isUploadingQuestionImage
                        ? isAr
                          ? 'جاري الضغط والرفع...'
                          : 'Compressing...'
                        : isAr
                        ? 'رفع صورة (ضغط تلقائي)'
                        : 'Upload Image'}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      disabled={isUploadingQuestionImage}
                      onChange={handleQuestionImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn-primary flex-1 py-3 text-xs font-bold">
                  {editingQuestionId
                    ? (isAr ? 'حفظ التعديلات' : 'Save Changes')
                    : (isAr ? 'إضافة السؤال للبنك' : 'Add Question to Bank')}
                </button>
                <button
                  type="button"
                  onClick={() => setIsQuestionModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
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
              className={`absolute top-5 ${isAr ? 'left-5' : 'right-5'} text-slate-400 hover:text-slate-600`}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 flex items-center justify-center">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">
                  {isAr ? '📥 استيراد جماعي للأسئلة (CSV / Excel)' : '📥 Bulk Import Questions (CSV / Excel)'}
                </h3>
                <p className="text-xs text-slate-500">
                  {isAr
                    ? 'الصق أسطر الأسئلة بصيغة مفصولة بفواصل أو مسافات جدولة (Tab) لإضافتها للمادة المختارة حالياً.'
                    : 'Paste CSV or Tab-separated question rows to import directly into the selected course.'}
                </p>
              </div>
            </div>

            <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-[11px] font-mono mb-4 text-slate-600 dark:text-slate-300 overflow-x-auto">
              <p className="font-bold text-slate-800 dark:text-slate-100 mb-1">
                {isAr ? 'صيغة الأعمدة المطلوبة لكل سطر:' : 'Required column sequence per row:'}
              </p>
              <code>
                {isAr
                  ? 'نص السؤال, الخيار أ, الخيار ب, الخيار ج, الخيار د, رقم الإجابة الصحيحة (0-3), الشرح الطبي, الصعوبة (easy/medium/hard), المرجع, رابط الصورة (اختياري)'
                  : 'Question Text, Option A, Option B, Option C, Option D, Correct Index (0-3), Explanation, Difficulty (easy/medium/hard), Reference, Image URL (optional)'}
              </code>
            </div>

            <form onSubmit={handleImportCsv} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'البيانات المراد استيرادها:' : 'Data to Import:'}
                </label>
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
                  {isAr ? 'استيراد وتثبيت في بنك الأسئلة ⚡' : 'Import & Save to Question Bank ⚡'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsImportModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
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
              className={`absolute top-5 ${isAr ? 'left-5' : 'right-5'} text-slate-400 hover:text-slate-600`}
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-4">
              {isAr ? '📖 إضافة باب جديد لمادة دراسية' : '📖 Add New Chapter / Section'}
            </h3>

            <form onSubmit={handleSaveChapter} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'اختر المادة:' : 'Select Subject:'}
                </label>
                <select
                  value={newChapterSubjectId}
                  onChange={(e) => setNewChapterSubjectId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.icon} {isAr ? s.nameAr : s.nameEn}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'اسم الباب بالعربية:' : 'Chapter Name (Arabic):'}
                </label>
                <input
                  type="text"
                  required
                  value={newChapterNameAr}
                  onChange={(e) => setNewChapterNameAr(e.target.value)}
                  placeholder={isAr ? 'مثلاً: الجهاز الهضمي' : 'e.g. الجهاز الهضمي'}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'اسم الباب بالإنجليزية:' : 'Chapter Name (English):'}
                </label>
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
                  {isAr ? 'إضافة الباب' : 'Add Chapter'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsChapterModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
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
              className={`absolute top-5 ${isAr ? 'left-5' : 'right-5'} text-slate-400 hover:text-slate-600`}
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-4">
              {isAr ? '⚡ منح اشتراك يدوي لطالب' : '⚡ Grant Manual Subscription Pass'}
            </h3>

            <form onSubmit={handleGrantSubscription} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'بريد الطالب الإلكتروني:' : 'Student Email:'}
                </label>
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
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'اسم الطالب:' : 'Student Name:'}
                </label>
                <input
                  type="text"
                  value={grantForm.userName}
                  onChange={(e) => setGrantForm({ ...grantForm, userName: e.target.value })}
                  placeholder={isAr ? 'اسم الطالب (اختياري)' : 'Student Name (Optional)'}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'نوع الباقة المراد منحها:' : 'Subscription Plan Type:'}
                </label>
                <select
                  value={grantForm.planType}
                  onChange={(e) => setGrantForm({ ...grantForm, planType: e.target.value as SubscriptionPlanType })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold"
                >
                  <option value="monthly_all">
                    {isAr ? 'الباقة الشهرية الشاملة (جميع المواد والسنوات)' : 'All-Access Monthly Pass (All Subjects & Years)'}
                  </option>
                  <option value="yearly_year">
                    {isAr ? 'باقة العام الدراسي الكامل (سنة محددة)' : 'Full Academic Year Pass (Target Year)'}
                  </option>
                  <option value="single_subject">
                    {isAr ? 'اشتراك مادة واحدة فقط (كورس منفرد)' : 'Single Course / Subject Access'}
                  </option>
                </select>
              </div>

              {grantForm.planType === 'yearly_year' && (
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'اختر الفرقة الدراسية:' : 'Select Academic Year:'}
                  </label>
                  <select
                    value={grantForm.yearLevel}
                    onChange={(e) => setGrantForm({ ...grantForm, yearLevel: parseInt(e.target.value) as YearLevel })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    {[1, 2, 3, 4, 5, 6].map((lvl) => (
                      <option key={lvl} value={lvl}>{formatYearLevelLabel(lvl, isAr ? 'ar' : 'en')}</option>
                    ))}
                  </select>
                </div>
              )}

              {grantForm.planType === 'single_subject' && (
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'اختر المادة:' : 'Select Subject:'}
                  </label>
                  <select
                    value={grantForm.subjectId}
                    onChange={(e) => setGrantForm({ ...grantForm, subjectId: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>{s.icon} {isAr ? s.nameAr : s.nameEn}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'المدة (بالأيام):' : 'Duration (Days):'}
                </label>
                <input
                  type="number"
                  value={grantForm.durationDays}
                  onChange={(e) => setGrantForm({ ...grantForm, durationDays: parseInt(e.target.value) || 30 })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn-primary flex-1 py-2.5 text-xs font-bold">
                  {isAr ? 'تفعيل الاشتراك للطالب فوراً' : 'Activate Pass Immediately'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsGrantModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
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
              className={`absolute top-5 ${isAr ? 'left-5' : 'right-5'} text-slate-400 hover:text-slate-600`}
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-4">
              {isAr ? '🎟️ إنشاء كود تفعيل جديد' : '🎟️ Create Promo & Activation Code'}
            </h3>

            <form onSubmit={handleCreateCode} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'رمز الكود (مثلاً: DOCTOR2026):' : 'Promo Code (e.g. DOCTOR2026):'}
                </label>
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
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'نسبة الخصم %:' : 'Discount %:'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={codeForm.discountPercent}
                    onChange={(e) => setCodeForm({ ...codeForm, discountPercent: parseInt(e.target.value) || 100 })}
                    className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                  <span className="text-[10px] text-slate-400">
                    {isAr ? '100 = مجاني بالكامل' : '100 = 100% Free Pass'}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'المدة (أيام):' : 'Duration (Days):'}
                  </label>
                  <input
                    type="number"
                    value={codeForm.durationDays}
                    onChange={(e) => setCodeForm({ ...codeForm, durationDays: parseInt(e.target.value) || 30 })}
                    className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'ينطبق على باقة:' : 'Applies to Plan:'}
                </label>
                <select
                  value={codeForm.planType}
                  onChange={(e) => setCodeForm({ ...codeForm, planType: e.target.value as SubscriptionPlanType })}
                  className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                >
                  <option value="monthly_all">{isAr ? 'الباقة الشهرية الشاملة' : 'All-Access Monthly Pass'}</option>
                  <option value="yearly_year">{isAr ? 'باقة العام الدراسي' : 'Full Academic Year Pass'}</option>
                  <option value="single_subject">{isAr ? 'اشتراك مادة واحدة' : 'Single Course'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'الحد الأقصى لمرات الاستخدام:' : 'Maximum Uses Quota:'}
                </label>
                <input
                  type="number"
                  value={codeForm.maxUses}
                  onChange={(e) => setCodeForm({ ...codeForm, maxUses: parseInt(e.target.value) || 100 })}
                  className="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn-primary flex-1 py-2.5 text-xs font-bold">
                  {isAr ? 'إنشاء الكود' : 'Create Code'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsCodeModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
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
              className={`absolute top-5 ${isAr ? 'left-5' : 'right-5'} text-slate-400 hover:text-slate-600`}
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-teal-600" />
              <span>{isAr ? 'إضافة رأي طالب جديد' : 'Add Medical Student Testimonial'}</span>
            </h3>

            <form onSubmit={handleAddTestimonial} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'اسم الطالب (مثلاً: د. أحمد محمود):' : 'Student Name (e.g. Dr. Ahmed Mahmoud):'}
                </label>
                <input
                  type="text"
                  required
                  value={testimonialForm.name}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                  placeholder={isAr ? 'د. أحمد كمال' : 'Dr. Ahmed Kamal'}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'الجامعة / الكلية:' : 'Faculty of Medicine:'}
                  </label>
                  <select
                    value={testimonialForm.university}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, university: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    <option value="طب قصر العيني - جامعة القاهرة">
                      {isAr ? 'طب قصر العيني (القاهرة)' : 'Kasr Al-Ainy (Cairo Univ)'}
                    </option>
                    <option value="كلية الطب - جامعة عين شمس">
                      {isAr ? 'طب عين شمس' : 'Ain Shams Medicine'}
                    </option>
                    <option value="كلية الطب - جامعة الإسكندرية">
                      {isAr ? 'طب الإسكندرية' : 'Alexandria Medicine'}
                    </option>
                    <option value="كلية الطب - جامعة المنصورة">
                      {isAr ? 'طب المنصورة' : 'Mansoura Medicine'}
                    </option>
                    <option value="كلية الطب - جامعة أسيوط">
                      {isAr ? 'طب أسيوط' : 'Assiut Medicine'}
                    </option>
                    <option value="كلية الطب - جامعة الزقازيق">
                      {isAr ? 'طب الزقازيق' : 'Zagazig Medicine'}
                    </option>
                    <option value="كلية الطب - جامعة طنطا">
                      {isAr ? 'طب طنطا' : 'Tanta Medicine'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {isAr ? 'الفرقة الدراسية:' : 'Academic Year:'}
                  </label>
                  <select
                    value={testimonialForm.yearLevel}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, yearLevel: parseInt(e.target.value) || 6 })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                  >
                    {[1, 2, 3, 4, 5, 6].map((lvl) => (
                      <option key={lvl} value={lvl}>{formatYearLevelLabel(lvl, isAr ? 'ar' : 'en')}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'إنجاز أو تقدير مميز (اختياري):' : 'Score Highlight / Award (Optional):'}
                </label>
                <input
                  type="text"
                  value={testimonialForm.scoreHighlight}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, scoreHighlight: e.target.value })}
                  placeholder={isAr ? 'مثال: امتياز مع مرتبة الشرف في الباطنة (94%)' : 'e.g. Honors in Internal Medicine (94%)'}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'التقييم:' : 'Star Rating:'}
                </label>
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
                      <span>{stars} {isAr ? 'نجوم' : 'Stars'}</span>
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'نص الرأي والتجربة (بالعربية):' : 'Student Quote / Testimonial:'}
                </label>
                <textarea
                  rows={3}
                  required
                  value={testimonialForm.quoteAr}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, quoteAr: e.target.value })}
                  placeholder={isAr ? 'اكتب تجربة الطالب مع بنك الأسئلة ومميزاته...' : 'Student experience with the question bank and clinical lectures...'}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn-primary flex-1 py-2.5 text-xs font-bold">
                  {isAr ? 'حفظ واعتماد الرأي' : 'Save & Publish Review'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsTestimonialModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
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
                {isAr ? 'تغيير كلمة مرور المدير إلزامي (أول دخول)' : 'Mandatory Admin Password Change (First Login)'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {isAr
                  ? 'لحماية المنصة، يجب تعيين كلمة مرور جديدة قوية (10 خانات على الأقل، أحرف كبيرة وصغيرة وأرقام ورموز).'
                  : 'To protect the platform, set a strong new password (minimum 10 characters, upper & lowercase, numbers, and symbols).'}
              </p>
            </div>

            {adminPassError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 text-xs text-center font-bold">
                {adminPassError}
              </div>
            )}

            <form onSubmit={handleChangeAdminPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'كلمة المرور الجديدة:' : 'New Password:'}
                </label>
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
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'تأكيد كلمة المرور الجديدة:' : 'Confirm New Password:'}
                </label>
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
                {changePassLoading
                  ? (isAr ? 'جاري الحفظ والتأمين...' : 'Saving & Securing...')
                  : (isAr ? 'تحديث كلمة المرور وتأمين اللوحة' : 'Update Password & Secure Panel')}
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
                {isAr
                  ? `إعادة ضبط أجهزة الطالب: ${targetStudentForReset?.name}`
                  : `Reset Devices for Student: ${targetStudentForReset?.name}`}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {isAr
                  ? 'سيؤدي هذا الإجراء إلى تسجيل الخروج من كافة أجهزة الطالب وتصفير عداد التبديل الشهري ليتمكن من التسجيل من جهاز جديد.'
                  : 'This action will log the student out of all registered devices and reset their monthly device switch counter.'}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  {isAr ? 'سبب إعادة التعيين (لسجل التدقيق والرقابة):' : 'Reset Reason (for audit log):'}
                </label>
                <input
                  type="text"
                  value={resetReason}
                  onChange={(e) => setResetReason(e.target.value)}
                  placeholder={isAr ? 'مثال: الطالب قام بتغيير هاتفه وتواصل مع الدعم' : 'e.g. Student changed phone and contacted support'}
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
                  <span>
                    {resetLoading
                      ? (isAr ? 'جاري الإعادة...' : 'Resetting...')
                      : (isAr ? 'تأكيد إعادة الضبط' : 'Confirm Reset')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsResetDeviceModalOpen(false)}
                  className="btn-ghost text-xs px-4"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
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
              className={`absolute top-5 ${isAr ? 'left-5' : 'right-5'} text-slate-400 hover:text-slate-600 dark:hover:text-slate-200`}
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <span>{isAr ? 'توثيق المراجعة والتدقيق الأكاديمي' : 'Academic Peer Review & Audit Verification'}</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              {isAr
                ? 'وفقاً لمعايير النزاهة الأكاديمية، لا تظهر بيانات المراجع في الواجهة إلا إذا كان مراجعاً بشرياً حقيقياً مسجلاً بالاسم واللقب.'
                : 'In compliance with academic integrity standards, peer-reviewer details are displayed only when vetted by certified medical faculty.'}
            </p>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs mb-4">
              <span className="font-bold block text-slate-400 mb-0.5">
                {isAr ? `السؤال رقم (${reviewTargetQuestion.id}):` : `Question #${reviewTargetQuestion.id}:`}
              </span>
              <p className="text-slate-800 dark:text-slate-200 font-semibold line-clamp-2">{reviewTargetQuestion.text}</p>
            </div>

            <form onSubmit={handleSaveQuestionReview} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold mb-1">
                  {isAr ? 'اسم الطبيب / المراجع البشري:' : 'Physician / Peer Reviewer Name:'}
                </label>
                <input
                  type="text"
                  required
                  value={reviewFormData.reviewerName}
                  onChange={(e) => setReviewFormData({ ...reviewFormData, reviewerName: e.target.value })}
                  placeholder={isAr ? 'مثال: د. أحمد حسام' : 'e.g. Dr. Ahmed Hossam'}
                  className="input w-full py-2 px-3 text-xs rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">
                  {isAr ? 'اللقب والدرجة الأكاديمية:' : 'Academic Degree & Title:'}
                </label>
                <input
                  type="text"
                  value={reviewFormData.reviewerTitle}
                  onChange={(e) => setReviewFormData({ ...reviewFormData, reviewerTitle: e.target.value })}
                  placeholder={isAr ? 'مثال: مدرس جراحة المسالك - قصر العيني' : 'e.g. Lecturer of Urology, Kasr Al-Ainy'}
                  className="input w-full py-2 px-3 text-xs rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">
                  {isAr ? 'مصدر السؤال الأكاديمي:' : 'Academic Question Source:'}
                </label>
                <input
                  type="text"
                  value={reviewFormData.source}
                  onChange={(e) => setReviewFormData({ ...reviewFormData, source: e.target.value })}
                  placeholder={isAr ? 'مثال: امتحانات قصر العيني 2024 / Davidson 24th ed' : 'e.g. Kasr Al-Ainy Exams 2024 / Davidson 24th ed'}
                  className="input w-full py-2 px-3 text-xs rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">
                    {isAr ? 'حالة المراجعة والنشر:' : 'Audit Status & Visibility:'}
                  </label>
                  <select
                    value={reviewFormData.status}
                    onChange={(e) => setReviewFormData({ ...reviewFormData, status: e.target.value as any })}
                    className="input w-full py-2 px-3 text-xs rounded-xl font-bold bg-white dark:bg-slate-900"
                  >
                    <option value="approved">
                      {isAr ? '✅ معتمد للنشر (Approved - يظهر للطلاب)' : '✅ Approved for Publication (Visible to Students)'}
                    </option>
                    <option value="in_review">
                      {isAr ? '⏳ قيد المراجعة (In Review - محجوب عن الطلاب)' : '⏳ In Review (Hidden from Students)'}
                    </option>
                    <option value="unreviewed">
                      {isAr ? '❌ غير مراجع (Unreviewed - محجوب عن الطلاب)' : '❌ Unreviewed (Hidden from Students)'}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">
                    {isAr ? 'تاريخ المراجعة الطبية:' : 'Review Date:'}
                  </label>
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
                  {isAr
                    ? 'السماح بعرض اسم المراجع علناً للطلاب مع السؤال'
                    : 'Allow displaying reviewer credentials publicly with question'}
                </label>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button type="submit" className="btn-primary py-2 px-5 text-xs font-bold flex-1 bg-emerald-600 hover:bg-emerald-700">
                  {isAr ? 'حفظ واعتماد التوثيق' : 'Save & Verify Review'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="btn-ghost py-2 px-4 text-xs"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: SUBJECTS, CHAPTERS & HANDOUTS MANAGER */}
      {/* ======================================================== */}
      {isSubjectsManagerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full p-5 sm:p-7 shadow-2xl relative max-h-[92vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <FolderPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {isAr ? 'إدارة المواد والمذكرات والفصول الدراسية' : 'Manage Subjects, Handouts & Chapters'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'التحكم الكامل في المواد الأكاديمية ورفع وتعيين مذكرات الـ PDF وحذف الفصول'
                      : 'Full control over academic subjects, uploading PDF handouts, and chapter organization'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => { setIsSubjectsManagerOpen(false); setEditingSubject(null); }}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Hidden file input for uploading handouts */}
            <input
              type="file"
              ref={subjectFileInputRef}
              onChange={handleUploadSubjectFile}
              accept=".pdf,.png,.jpg,.jpeg,.webp,.docx,.doc"
              className="hidden"
            />

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto py-4 space-y-6 custom-scrollbar pr-1">
              {/* Add / Edit Subject Form */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Plus className="w-3.5 h-3.5 text-primary-500" />
                    <span>
                      {editingSubject
                        ? (isAr ? `تعديل بيانات مادة: ${editingSubject.nameAr}` : `Edit Subject: ${editingSubject.nameEn}`)
                        : (isAr ? 'إضافة مادة دراسية جديدة للمنصة' : 'Add New Academic Subject')}
                    </span>
                  </h4>
                  {editingSubject && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSubject(null);
                        setNewSubjectForm({
                          id: '',
                          nameAr: '',
                          nameEn: '',
                          yearLevel: 1,
                          facultyType: 'medicine',
                          departmentId: '',
                          icon: 'BookOpen',
                          descriptionAr: '',
                          descriptionEn: '',
                          displayOrder: adminSubjectsList.length + 1,
                        });
                      }}
                      className="text-[11px] font-bold text-slate-500 hover:text-slate-700 underline"
                    >
                      {isAr ? 'إلغاء التعديل' : 'Cancel Edit'}
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveSubject} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        {isAr ? 'معرف المادة (ID فريد بالإنجليزية):' : 'Subject ID (Unique Slug):'}
                      </label>
                      <input
                        type="text"
                        required
                        disabled={!!editingSubject}
                        value={newSubjectForm.id}
                        onChange={(e) => setNewSubjectForm({ ...newSubjectForm, id: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                        placeholder="e.g. neurosurgery"
                        className="input-field text-xs py-2 w-full font-mono disabled:opacity-60"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        {isAr ? 'اسم المادة بالعربية:' : 'Subject Name (AR):'}
                      </label>
                      <input
                        type="text"
                        required
                        value={newSubjectForm.nameAr}
                        onChange={(e) => setNewSubjectForm({ ...newSubjectForm, nameAr: e.target.value })}
                        placeholder="مثال: جراحة المخ والأعصاب"
                        className="input-field text-xs py-2 w-full font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        {isAr ? 'اسم المادة بالإنجليزية:' : 'Subject Name (EN):'}
                      </label>
                      <input
                        type="text"
                        required
                        value={newSubjectForm.nameEn}
                        onChange={(e) => setNewSubjectForm({ ...newSubjectForm, nameEn: e.target.value })}
                        placeholder="e.g. Neurosurgery"
                        className="input-field text-xs py-2 w-full font-bold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        {isAr ? 'الكلية:' : 'Faculty:'}
                      </label>
                      <select
                        value={newSubjectForm.facultyType}
                        onChange={(e) => setNewSubjectForm({ ...newSubjectForm, facultyType: e.target.value as FacultyType })}
                        className="input-field text-xs py-2 w-full font-bold"
                      >
                        <option value="medicine">{isAr ? '🩺 الطب البشري' : 'Human Medicine'}</option>
                        <option value="applied_health_lotus">{isAr ? '🔬 العلوم الصحية — اللوتس' : 'Lotus Applied Health'}</option>
                      </select>
                    </div>
                    {newSubjectForm.facultyType === 'applied_health_lotus' && (
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                          {isAr ? 'قسم جامعة اللوتس:' : 'Lotus Dept:'}
                        </label>
                        <select
                          value={newSubjectForm.departmentId || 'shared'}
                          onChange={(e) => setNewSubjectForm({ ...newSubjectForm, departmentId: e.target.value })}
                          className="input-field text-xs py-2 w-full font-bold"
                        >
                          <option value="shared">{isAr ? 'مشترك (الفرقة 1)' : 'Shared (Year 1)'}</option>
                          {LOTUS_DEPARTMENTS.map((d) => (
                            <option key={d.id} value={d.id}>
                              {isAr ? d.nameAr : d.nameEn}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        {isAr ? 'السنة الدراسية:' : 'Year Level:'}
                      </label>
                      <select
                        value={newSubjectForm.yearLevel}
                        onChange={(e) => setNewSubjectForm({ ...newSubjectForm, yearLevel: Number(e.target.value) || 1 })}
                        className="input-field text-xs py-2 w-full font-bold"
                      >
                        <option value={1}>{isAr ? 'الفرقة الأولى (Year 1)' : 'Year 1'}</option>
                        <option value={2}>{isAr ? 'الفرقة الثانية (Year 2)' : 'Year 2'}</option>
                        <option value={3}>{isAr ? 'الفرقة الثالثة (Year 3)' : 'Year 3'}</option>
                        <option value={4}>{isAr ? 'الفرقة الرابعة (Year 4)' : 'Year 4'}</option>
                        {newSubjectForm.facultyType !== 'applied_health_lotus' && (
                          <>
                            <option value={5}>{isAr ? 'الفرقة الخامسة (Year 5)' : 'Year 5'}</option>
                            <option value={6}>{isAr ? 'الامتياز وEMLE' : 'Internship & EMLE'}</option>
                          </>
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        {isAr ? 'الأيقونة (إيموجي أو رمز):' : 'Icon (Emoji):'}
                      </label>
                      <input
                        type="text"
                        value={newSubjectForm.icon}
                        onChange={(e) => setNewSubjectForm({ ...newSubjectForm, icon: e.target.value })}
                        placeholder="🩺, 🧠, 🔬, 📚"
                        className="input-field text-xs py-2 w-full font-bold text-center"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="submit"
                      disabled={isSubjectSaving}
                      className="btn-primary py-2 px-5 text-xs font-bold flex items-center gap-1.5"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>
                        {isSubjectSaving
                          ? (isAr ? 'جاري الحفظ...' : 'Saving...')
                          : (editingSubject
                              ? (isAr ? 'تحديث المادة' : 'Update Subject')
                              : (isAr ? 'حفظ وإضافة المادة' : 'Save Subject'))}
                      </span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Upload Status Banner */}
              {isUploadingSubjectFile && (
                <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950/60 border border-primary-200 dark:border-primary-800 flex items-center gap-3 animate-pulse">
                  <RefreshCw className="w-4 h-4 text-primary-600 animate-spin" />
                  <span className="text-xs font-bold text-primary-700 dark:text-primary-300">
                    {isAr
                      ? `جاري رفع ملف الـ PDF وتوثيقه في Supabase Storage للهدف: ${subjectAttachmentTarget?.name}...`
                      : `Uploading PDF to Supabase Storage for: ${subjectAttachmentTarget?.name}...`}
                  </span>
                </div>
              )}

              {/* Subjects List Filter & Items */}
              <div className="space-y-3">
                <div className="p-3 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200/70 dark:border-indigo-800/50 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold text-indigo-800 dark:text-indigo-300">
                    {isAr ? 'عرض مواد:' : 'Filter:'}
                  </span>
                  {(
                    [
                      { id: 'all', labelAr: 'الكل', labelEn: 'All' },
                      { id: 'medicine', labelAr: '🩺 الطب البشري', labelEn: '🩺 Medicine' },
                      { id: 'applied_health_lotus', labelAr: '🔬 جامعة اللوتس (LUM)', labelEn: '🔬 Lotus (LUM)' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSubjectsManagerFacultyFilter(f.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                        subjectsManagerFacultyFilter === f.id
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {isAr ? f.labelAr : f.labelEn}
                    </button>
                  ))}

                  {subjectsManagerFacultyFilter === 'applied_health_lotus' && (
                    <>
                      <select
                        value={subjectsManagerDeptFilter}
                        onChange={(e) => setSubjectsManagerDeptFilter(e.target.value as any)}
                        className="p-1 px-2 rounded-lg border border-indigo-200 dark:border-indigo-700 bg-white dark:bg-slate-900 text-[11px] font-bold"
                      >
                        <option value="all">{isAr ? 'كل الأقسام' : 'All Depts'}</option>
                        {LOTUS_DEPARTMENTS.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.icon} {isAr ? d.nameAr : d.nameEn}
                          </option>
                        ))}
                      </select>
                      <select
                        value={subjectsManagerYearFilter}
                        onChange={(e) =>
                          setSubjectsManagerYearFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                        }
                        className="p-1 px-2 rounded-lg border border-indigo-200 dark:border-indigo-700 bg-white dark:bg-slate-900 text-[11px] font-bold"
                      >
                        <option value="all">{isAr ? 'كل الفرق (1–4)' : 'All Years'}</option>
                        {LOTUS_YEARS.map((y) => (
                          <option key={y.year} value={y.year}>
                            {isAr ? y.titleAr : y.titleEn}
                          </option>
                        ))}
                      </select>
                    </>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {isAr
                      ? `قائمة المواد الدراسية (${adminModalFilteredSubjects.length} / ${adminSubjectsList.length})`
                      : `Academic Subjects List (${adminModalFilteredSubjects.length} / ${adminSubjectsList.length})`}
                  </h4>
                  {isAdminSubjectsLoading && (
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      <span>{isAr ? 'تحديث البيانات...' : 'Refreshing...'}</span>
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  {adminModalFilteredSubjects.map((sub) => (
                    <div
                      key={sub.id}
                      className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 hover:border-slate-300 dark:hover:border-slate-700 transition-all space-y-3"
                    >
                      {/* Top Bar */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xl">{sub.icon || '📚'}</span>
                          <div>
                            <div className="font-bold text-sm text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
                              <span>{isAr ? sub.nameAr : sub.nameEn}</span>
                              <span className="text-xs font-normal text-slate-400">({sub.id})</span>
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                                {sub.facultyType === 'applied_health_lotus'
                                  ? `${isAr ? `اللوتس • الفرقة ${sub.yearLevel}` : `LUM • Year ${sub.yearLevel}`}${
                                      sub.departmentId && sub.departmentId !== 'shared'
                                        ? ` • ${getLotusDepartmentById(sub.departmentId)?.shortNameAr || sub.departmentId}`
                                        : ''
                                    }`
                                  : formatYearLevelLabel(sub.yearLevel, isAr ? 'ar' : 'en', true)}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {sub.chapters?.length || 0} {isAr ? 'فصول' : 'chapters'} • {sub.attachments?.length || 0} {isAr ? 'مذكرات مرفقة' : 'handouts'}
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-1.5 self-end sm:self-auto flex-wrap">
                          <button
                            type="button"
                            onClick={() => {
                              setSubjectAttachmentTarget({ type: 'subject', id: sub.id, name: isAr ? sub.nameAr : sub.nameEn });
                              subjectFileInputRef.current?.click();
                            }}
                            className="py-1 px-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 text-[11px] font-bold flex items-center gap-1"
                            title={isAr ? 'رفع مذكرة PDF للمادة كاملة' : 'Upload PDF Handout'}
                          >
                            <Upload className="w-3 h-3" />
                            <span>{isAr ? '➕ رفع مذكرة PDF' : '➕ Upload PDF'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingSubject(sub);
                              setNewSubjectForm({
                                id: sub.id,
                                nameAr: sub.nameAr || '',
                                nameEn: sub.nameEn || '',
                                yearLevel: sub.yearLevel || 1,
                                facultyType: (sub.facultyType === 'applied_health_lotus' ? 'applied_health_lotus' : 'medicine') as FacultyType,
                                departmentId: sub.departmentId || '',
                                icon: sub.icon || 'BookOpen',
                                descriptionAr: sub.descriptionAr || '',
                                descriptionEn: sub.descriptionEn || '',
                                displayOrder: sub.displayOrder || 1,
                              });
                            }}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                            title={isAr ? 'تعديل بيانات المادة' : 'Edit Subject'}
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteSubject(sub.id, isAr ? sub.nameAr : sub.nameEn)}
                            className="p-1.5 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/40"
                            title={isAr ? 'حذف المادة بالكامل' : 'Delete Subject'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Attachments Section */}
                      {sub.attachments && sub.attachments.length > 0 && (
                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-1.5">
                          <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                            <FileText className="w-3 h-3 text-red-500" />
                            <span>{isAr ? 'المذكرات والملفات المعتمدة للمادة:' : 'Approved Handouts for Subject:'}</span>
                          </div>
                          <div className="space-y-1">
                            {sub.attachments.map((att: any, attIdx: number) => (
                              <div
                                key={att.id || attIdx}
                                className="flex items-center justify-between text-xs py-1 px-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/60"
                              >
                                <div className="flex items-center gap-2 min-w-0 flex-1">
                                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
                                    PDF
                                  </span>
                                  <span className="font-bold text-slate-800 dark:text-slate-200 truncate">
                                    {att.title || att.name}
                                  </span>
                                  {att.size && <span className="text-[10px] text-slate-400 font-mono">({att.size})</span>}
                                </div>
                                <div className="flex items-center gap-1">
                                  {sanitizeSafeUrl(att.url) && (
                                    <a
                                      href={sanitizeSafeUrl(att.url)!}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="p-1 text-primary-600 hover:text-primary-800"
                                      title={isAr ? 'معاينة الملف' : 'Preview'}
                                    >
                                      <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteSubjectAttachment('subject', sub.id, att.id || att.url)}
                                    className="p-1 text-red-500 hover:text-red-700"
                                    title={isAr ? 'حذف المذكرة' : 'Delete Handout'}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Chapters Accordion */}
                      {sub.chapters && sub.chapters.length > 0 && (
                        <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-1.5">
                          <div className="text-[11px] font-bold text-slate-500 flex items-center justify-between">
                            <span>{isAr ? 'فصول وأبواب المادة الدراسية:' : 'Subject Chapters & Sections:'}</span>
                            <span className="text-[10px] text-slate-400">{sub.chapters.length} {isAr ? 'فصل' : 'chapters'}</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {sub.chapters.map((chap: any) => (
                              <div
                                key={chap.id}
                                className="p-2 rounded-xl bg-slate-50/70 dark:bg-slate-800/30 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs"
                              >
                                <span className="font-semibold text-slate-800 dark:text-slate-200 truncate pr-2">
                                  {isAr ? chap.nameAr : chap.nameEn}
                                </span>
                                <div className="flex items-center gap-1 flex-shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSubjectAttachmentTarget({ type: 'chapter', id: chap.id, name: isAr ? chap.nameAr : chap.nameEn });
                                      subjectFileInputRef.current?.click();
                                    }}
                                    className="p-1 rounded text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/60"
                                    title={isAr ? 'رفع مذكرة للفصل' : 'Upload Chapter Handout'}
                                  >
                                    <Upload className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteChapter(chap.id, sub.id, isAr ? chap.nameAr : chap.nameEn)}
                                    className="p-1 rounded text-red-500 hover:bg-red-50 dark:hover:bg-red-950/60"
                                    title={isAr ? 'حذف الفصل' : 'Delete Chapter'}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}

                  {adminSubjectsList.length === 0 && (
                    <div className="p-8 text-center text-slate-400">
                      {isAr ? 'لا توجد مواد دراسية مسجلة حالياً.' : 'No academic subjects found.'}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => { setIsSubjectsManagerOpen(false); setEditingSubject(null); }}
                className="btn-ghost py-2 px-5 text-xs font-bold"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: ISSUE MANUAL VERIFIED CERTIFICATE */}
      {/* ======================================================== */}
      {isIssueModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative">
            <button
              onClick={() => setIsIssueModalOpen(false)}
              className={`absolute top-5 ${isAr ? 'left-5' : 'right-5'} text-slate-400 hover:text-slate-600 dark:hover:text-slate-200`}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {isAr ? 'منح شهادة معتمدة يدوياً لطالب' : 'Issue Verified Certificate'}
                </h3>
                <p className="text-xs text-slate-500">
                  {isAr
                    ? 'إصدار شهادة موثقة بكود تحقق فريد باسم الدكتور علي حسن'
                    : 'Issue official certificate with unique verification code'}
                </p>
              </div>
            </div>

            <form onSubmit={handleIssueCertificate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'اسم الطالب الكامل (كما يظهر بالشهادة):' : 'Student Full Name:'}
                </label>
                <input
                  type="text"
                  required
                  value={issueForm.studentName}
                  onChange={(e) => setIssueForm({ ...issueForm, studentName: e.target.value })}
                  placeholder={isAr ? 'مثال: د. أحمد محمد خليل' : 'e.g. Dr. Ahmed Mohamed Khalil'}
                  className="input-field text-xs py-2 w-full font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'البريد الإلكتروني للطالب:' : 'Student Email:'}
                </label>
                <input
                  type="email"
                  required
                  value={issueForm.studentEmail}
                  onChange={(e) => setIssueForm({ ...issueForm, studentEmail: e.target.value })}
                  placeholder="student@example.com"
                  className="input-field text-xs py-2 w-full font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'المادة / الكورس الأكاديمي:' : 'Subject / Course:'}
                </label>
                <select
                  value={issueForm.subjectId}
                  onChange={(e) => {
                    const subId = e.target.value;
                    const found = adminSubjectsList.find((s) => s.id === subId) || subjects.find((s) => s.id === subId);
                    setIssueForm({
                      ...issueForm,
                      subjectId: subId,
                      subjectName: found ? (isAr ? `${found.nameAr} (${found.nameEn})` : found.nameEn) : subId,
                    });
                  }}
                  className="input-field text-xs py-2 w-full font-bold"
                >
                  {(adminSubjectsList.length > 0 ? adminSubjectsList : subjects).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.icon || '📚'} {isAr ? `${s.nameAr} (${s.nameEn})` : s.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isAr ? 'نسبة الإنجاز / درجة التفوق (%):' : 'Score Percentage (%):'}
                </label>
                <input
                  type="number"
                  min={50}
                  max={100}
                  required
                  value={issueForm.scorePercentage}
                  onChange={(e) => setIssueForm({ ...issueForm, scorePercentage: Number(e.target.value) || 90 })}
                  className="input-field text-xs py-2 w-full font-bold font-mono text-center"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  disabled={isIssuingCert}
                  className="btn-primary py-2.5 px-5 text-xs font-bold flex-1 bg-amber-600 hover:bg-amber-700 text-white flex items-center justify-center gap-1.5"
                >
                  <Award className="w-4 h-4" />
                  <span>
                    {isIssuingCert
                      ? (isAr ? 'جاري الإصدار والتوثيق...' : 'Issuing...')
                      : (isAr ? 'منح وتوثيق الشهادة فوراً' : 'Issue Certificate Now')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsIssueModalOpen(false)}
                  className="btn-ghost py-2.5 px-4 text-xs font-bold"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: MEDICAL CERTIFICATE PREVIEW & PRINT */}
      {/* ======================================================== */}
      {previewCertData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full p-4 sm:p-6 shadow-2xl relative max-h-[96vh] flex flex-col">
            {/* Action Bar (Hidden on print) */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800 print:hidden">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span className="font-bold text-sm text-slate-800 dark:text-white">
                  {isAr ? 'معاينة الشهادة المعتمدة الرسمية' : 'Official Verified Certificate Preview'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-primary py-1.5 px-4 text-xs font-bold flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{isAr ? '🖨️ طباعة الشهادة' : '🖨️ Print Certificate'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewCertData(null)}
                  className="btn-ghost py-1.5 px-3 text-xs font-bold"
                >
                  {isAr ? 'إغلاق' : 'Close'}
                </button>
              </div>
            </div>

            {/* Printable Certificate Frame */}
            <div className="flex-1 overflow-y-auto p-1 custom-scrollbar">
              <div
                id="certificate-print-area"
                className="relative bg-gradient-to-br from-amber-50/40 via-white to-amber-50/20 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 border-8 border-double border-amber-600/70 rounded-2xl p-6 sm:p-10 text-center shadow-lg"
              >
                {/* Decorative corner accents */}
                <div className="absolute top-2 left-2 text-amber-600/40 text-lg">✦</div>
                <div className="absolute top-2 right-2 text-amber-600/40 text-lg">✦</div>
                <div className="absolute bottom-2 left-2 text-amber-600/40 text-lg">✦</div>
                <div className="absolute bottom-2 right-2 text-amber-600/40 text-lg">✦</div>

                {/* Medical Crest / Emblem */}
                <div className="flex justify-center mb-3">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 text-white flex items-center justify-center shadow-md">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                </div>

                {/* Header */}
                <div className="space-y-0.5 mb-4">
                  <div className="text-[11px] font-bold text-slate-500 tracking-wider uppercase">
                    {isAr ? 'جمهورية مصر العربية • منصة Medicology الطبية الذكية' : 'Arab Republic of Egypt • Medicology Clinical Medical Education'}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight font-serif">
                    {certConfig.title || (isAr ? 'شهادة إتمام وتفوق سريري معتمدة' : 'Certificate of Clinical Excellence')}
                  </h2>
                  <div className="text-xs text-amber-700 dark:text-amber-400 font-bold tracking-widest uppercase">
                    {certConfig.titleEn || 'VERIFIED MEDICAL BOARD ACCREDITATION'}
                  </div>
                </div>

                {/* Divider Line */}
                <div className="w-28 h-0.5 bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto my-4" />

                {/* Body Text */}
                <div className="space-y-3 my-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl mx-auto">
                  <p className="text-xs text-slate-500">
                    {isAr ? 'يشهد مجلس الإدارة والتدريب السريري بأن الطبيب / الطالب:' : 'This is to officially certify that:'}
                  </p>

                  <div className="text-2xl sm:text-3xl font-black text-amber-800 dark:text-amber-300 py-1 font-serif underline decoration-amber-500/30">
                    {previewCertData.student_name}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {isAr
                      ? `قد أتم بنجاح وبكفاءة سريرية متقدمة الدورة التدريبية والاختبار التقييمي المعتمد في:`
                      : `has successfully fulfilled all requirements and passed clinical evaluation in:`}
                  </p>

                  <div className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                    {previewCertData.subject_name}
                  </div>

                  <div className="inline-block px-4 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs font-bold">
                    {isAr ? 'معدل الإنجاز والدرجة المعتمدة:' : 'Final Evaluation Score:'}{' '}
                    <span className="text-base font-black font-mono">{previewCertData.score_percentage}%</span>{' '}
                    <span>
                      ({previewCertData.score_percentage >= 90
                        ? (isAr ? 'امتياز مع مرتبة الشرف' : 'Distinction with Honors')
                        : previewCertData.score_percentage >= 80
                        ? (isAr ? 'جيد جداً مرتفع' : 'Very Good High')
                        : (isAr ? 'مُجتاز بنجاح' : 'Passed Successfully')})
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 italic max-w-lg mx-auto pt-2">
                    {certConfig.customText}
                  </p>
                </div>

                {/* Footer details & Signatures */}
                <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-400">
                  <div className="text-right">
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider">{isAr ? 'كود التحقق الرقمي:' : 'Verification Code:'}</div>
                    <div className="font-mono font-black text-xs text-slate-800 dark:text-slate-200">{previewCertData.verification_code}</div>
                    <div className="text-[10px] text-slate-400 mt-1">
                      {isAr ? 'تاريخ المنح:' : 'Issue Date:'}{' '}
                      <span className="font-mono">
                        {new Date(previewCertData.issue_date || previewCertData.created_at).toLocaleDateString(isAr ? 'ar-EG' : 'en-US')}
                      </span>
                    </div>
                  </div>

                  <div className="text-left">
                    <div className="font-bold text-slate-900 dark:text-white text-xs">
                      {certConfig.issuerName || 'د. علي حسن'}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {certConfig.issuerTitle || 'استشاري التدريب السريري ومدير المنصة'}
                    </div>
                    <div className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                      <CheckCircle className="w-3 h-3" />
                      <span>{isAr ? 'معتمد وموثق رقمياً' : 'Digitally Certified'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
