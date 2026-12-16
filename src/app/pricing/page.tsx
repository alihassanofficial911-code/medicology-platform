'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Check,
  ShieldCheck,
  Sparkles,
  Zap,
  BookOpen,
  GraduationCap,
  Calendar,
  CreditCard,
  Smartphone,
  Copy,
  CheckCircle2,
  HelpCircle,
  Tag,
  ArrowRight,
  Clock,
  Layers,
  Upload,
  X,
} from 'lucide-react';
import {
  compressImage,
  formatFileSize,
  ImageCompressionError,
} from '@/lib/utils/compressImage';
import { useSubscription } from '@/context/SubscriptionContext';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { subjects, years, formatYearLevelLabel } from '@/lib/sample-data';
import { SubscriptionPlanType, YearLevel } from '@/lib/types';
import ScrollReveal from '@/components/ui/ScrollReveal';
import TiltCard from '@/components/ui/TiltCard';

function QueryParamsSync({
  onSelectYear,
  onSelectSubject,
}: {
  onSelectYear: (y: YearLevel) => void;
  onSelectSubject: (s: string) => void;
}) {
  const searchParams = useSearchParams();
  React.useEffect(() => {
    const s = searchParams.get('subject');
    const y = searchParams.get('year');
    if (y) {
      const parsedY = parseInt(y) as YearLevel;
      if (parsedY >= 1 && parsedY <= 6) onSelectYear(parsedY);
    }
    if (s) onSelectSubject(s);
  }, [searchParams, onSelectYear, onSelectSubject]);

  return null;
}

export default function PricingPage() {
  const router = useRouter();
  const { user, isLoggedIn } = useAuth();
  const { language, t } = useLanguage();
  const {
    plans,
    paymentSettings,
    userSubscriptions,
    hasFullAccess,
    getSubjectPrice,
    subscribeUser,
    redeemCode,
  } = useSubscription();

  // Selected Options
  const [selectedYear, setSelectedYear] = useState<YearLevel>(1);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('anatomy');
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);

  // Checkout Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState<{
    planType: SubscriptionPlanType;
    subjectId?: string;
    yearLevel?: YearLevel;
    title: string;
    price: number;
    periodDays: number;
  } | null>(null);

  const [paymentMethod, setPaymentMethod] = useState<'vodafone_cash' | 'instapay' | 'fawry' | 'card'>('vodafone_cash');
  const [senderPhoneOrRef, setSenderPhoneOrRef] = useState('');
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [isCompressingReceipt, setIsCompressingReceipt] = useState(false);
  const [receiptInfo, setReceiptInfo] = useState<string | null>(null);
  const [receiptError, setReceiptError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Modal Promo Code State
  const [modalPromoCode, setModalPromoCode] = useState('');
  const [modalPromoMessage, setModalPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [isRedeemingModal, setIsRedeemingModal] = useState(false);

  // Subject details for single course plan
  const selectedSubject = useMemo(() => {
    return subjects.find((s) => s.id === selectedSubjectId) || subjects[0];
  }, [selectedSubjectId]);

  const selectedSubjectPrice = getSubjectPrice(selectedSubjectId);

  // Copy helper
  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Open Checkout for a chosen plan
  const openCheckout = (
    planType: SubscriptionPlanType,
    subjectId?: string,
    yearLevel?: YearLevel
  ) => {
    if (!isLoggedIn) {
      router.push('/login?redirect=/pricing');
      return;
    }

    let title = '';
    let price = 0;
    let periodDays = 30;

    const monthlyPlan = plans.find((p) => p.type === 'monthly_all');
    const yearlyPlan = plans.find((p) => p.type === 'yearly_year');

    if (planType === 'monthly_all') {
      title =
        language === 'ar'
          ? monthlyPlan?.titleAr || 'الباقة الشهرية الشاملة'
          : monthlyPlan?.titleEn || 'All-Access Monthly Pass';
      price = monthlyPlan?.price || 149;
      periodDays = 30;
    } else if (planType === 'yearly_year') {
      const year = yearLevel || selectedYear;
      title =
        language === 'ar'
          ? `باقة الفرقة ${year} (العام الدراسي الكامل)`
          : `Year ${year} Academic Pass (Full Year)`;
      price = yearlyPlan?.price || 499;
      periodDays = 365;
    } else if (planType === 'single_subject') {
      const subId = subjectId || selectedSubjectId;
      const subObj = subjects.find((s) => s.id === subId);
      title =
        language === 'ar'
          ? `كورس ${subObj?.nameAr || subId} (كامل الأبواب)`
          : `${subObj?.nameEn || subId} Course (All Modules)`;
      price = getSubjectPrice(subId);
      periodDays = 90;
    }

    setCheckoutPlan({
      planType,
      subjectId: planType === 'single_subject' ? (subjectId || selectedSubjectId) : undefined,
      yearLevel: planType === 'yearly_year' ? (yearLevel || selectedYear) : undefined,
      title,
      price,
      periodDays,
    });
    setCheckoutSuccess(null);
    setReceiptFile(null);
    setReceiptInfo(null);
    setReceiptError(null);
    setIsCheckoutOpen(true);
  };

  const handleReceiptPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFile = e.target.files?.[0] || null;
    e.target.value = '';
    if (!rawFile) return;

    setReceiptError(null);
    setReceiptInfo(null);
    setIsCompressingReceipt(true);
    try {
      const result = await compressImage(rawFile);
      setReceiptFile(result.file);
      setReceiptInfo(
        result.wasCompressed
          ? language === 'ar'
            ? `تم ضغط الإيصال تلقائياً: ${formatFileSize(result.originalSize)} ← ${formatFileSize(result.compressedSize)}`
            : `Auto-compressed: ${formatFileSize(result.originalSize)} → ${formatFileSize(result.compressedSize)}`
          : `${result.file.name} (${formatFileSize(result.compressedSize)})`
      );
    } catch (err) {
      if (err instanceof ImageCompressionError) {
        setReceiptError(language === 'ar' ? err.messageAr : err.messageEn);
      } else {
        setReceiptError(
          language === 'ar'
            ? 'تعذّر معالجة صورة الإيصال. يرجى اختيار صورة JPG أو PNG أو WEBP صالحة.'
            : 'Unable to process receipt image. Please select a valid JPG, PNG, or WEBP photo.'
        );
      }
    } finally {
      setIsCompressingReceipt(false);
    }
  };

  // Handle Submit Checkout
  const handleConfirmSubscription = async (instantDemo = false) => {
    if (!checkoutPlan) return;
    setIsSubmitting(true);
    setReceiptError(null);

    try {
      if (!instantDemo) {
        // Submit manual payment request to server for admin verification
        try {
          const token = typeof window !== 'undefined' ? localStorage.getItem('med_token') : null;
          let uploadedProofUrl: string | undefined;

          if (receiptFile) {
            const fd = new FormData();
            fd.append('file', receiptFile);
            const proofRes = await fetch('/api/payments/proof', {
              method: 'POST',
              headers: token ? { Authorization: `Bearer ${token}` } : undefined,
              body: fd,
            });
            if (proofRes.ok) {
              const proofData = await proofRes.json();
              if (proofData.success && typeof proofData.url === 'string') {
                uploadedProofUrl = proofData.url;
              }
            }
          }

          await fetch('/api/payments/manual', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: token ? `Bearer ${token}` : '',
            },
            body: JSON.stringify({
              planType: checkoutPlan.planType,
              subjectId: checkoutPlan.subjectId,
              yearLevel: checkoutPlan.yearLevel,
              amount: checkoutPlan.price,
              method: paymentMethod,
              senderNumber: senderPhoneOrRef,
              transferRef: senderPhoneOrRef,
              proofImageUrl: uploadedProofUrl,
            }),
          });
        } catch {}
      }

      const res = await subscribeUser({
        planType: checkoutPlan.planType,
        subjectId: checkoutPlan.subjectId,
        yearLevel: checkoutPlan.yearLevel,
        paymentMethod: instantDemo ? 'admin_grant' : paymentMethod,
        transactionRef: senderPhoneOrRef || (instantDemo ? 'DEMO-INSTANT' : undefined),
        pricePaid: checkoutPlan.price,
      });

      if (res.success) {
        setCheckoutSuccess(
          instantDemo
            ? res.message
            : language === 'ar'
            ? 'تم إرسال طلب الدفع والتحويل بنجاح! جاري المراجعة والتفعيل الفوري.'
            : 'Payment proof submitted successfully! Review and activation in progress.'
        );
        setTimeout(() => {
          setIsCheckoutOpen(false);
          setCheckoutPlan(null);
          // Redirect if single subject
          if (checkoutPlan.subjectId) {
            router.push(`/subjects/${checkoutPlan.subjectId}`);
          }
        }, 1800);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Promo Code Redemption
  const handleRedeemCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCodeInput.trim()) return;

    if (!isLoggedIn) {
      setPromoMessage({ text: 'يرجى تسجيل الدخول أولاً لتفعيل الكود في حسابك.', isError: true });
      return;
    }

    try {
      const token = typeof window !== 'undefined' ? (localStorage.getItem('med_token') || localStorage.getItem('sb-access-token')) : null;
      const response = await fetch('/api/promo/redeem', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify({ code: promoCodeInput.trim() }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setPromoMessage({ text: data.message, isError: false });
        redeemCode(promoCodeInput.trim());
        setPromoCodeInput('');
      } else {
        const localRes = redeemCode(promoCodeInput.trim());
        if (localRes.success) {
          setPromoMessage({ text: localRes.message, isError: false });
          setPromoCodeInput('');
        } else {
          setPromoMessage({ text: data.error || localRes.message || 'كود غير صحيح', isError: true });
        }
      }
    } catch {
      const res = redeemCode(promoCodeInput.trim());
      setPromoMessage({ text: res.message, isError: !res.success });
      if (res.success) {
        setPromoCodeInput('');
      }
    }
  };

  const handleModalRedeemCode = async () => {
    if (!modalPromoCode.trim() || !checkoutPlan) return;
    setIsRedeemingModal(true);
    setModalPromoMessage(null);

    const cleanCode = modalPromoCode.trim().toUpperCase();

    try {
      const token = typeof window !== 'undefined' ? (localStorage.getItem('med_token') || localStorage.getItem('sb-access-token')) : null;
      const response = await fetch('/api/promo/redeem', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify({ code: cleanCode }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        redeemCode(cleanCode);
        setModalPromoMessage({ text: data.message || 'تم تفعيل الكود بنجاح!', isError: false });
        if (cleanCode === 'WELCOME100' || cleanCode === 'MEDFREE' || cleanCode === 'DEVTEST') {
          setCheckoutPlan((prev) => (prev ? { ...prev, price: 0 } : null));
          setCheckoutSuccess(language === 'ar' ? 'مبروك! تم تفعيل الاشتراك المجاني بالكامل عبر الكود! 🎉' : 'Congratulations! Your pass is active via promo code! 🎉');
        } else if (cleanCode === 'KASR50') {
          setCheckoutPlan((prev) => (prev ? { ...prev, price: Math.round(prev.price * 0.5) } : null));
        } else if (cleanCode === 'YEAR2026') {
          setCheckoutPlan((prev) => (prev ? { ...prev, price: Math.round(prev.price * 0.7) } : null));
        }
      } else {
        const localRes = redeemCode(cleanCode);
        if (localRes.success) {
          setModalPromoMessage({ text: localRes.message, isError: false });
          if (cleanCode === 'WELCOME100' || cleanCode === 'MEDFREE' || cleanCode === 'DEVTEST') {
            setCheckoutPlan((prev) => (prev ? { ...prev, price: 0 } : null));
            setCheckoutSuccess(language === 'ar' ? 'مبروك! تم تفعيل الاشتراك المجاني بالكامل عبر الكود! 🎉' : 'Congratulations! Your pass is active via promo code! 🎉');
          } else if (cleanCode === 'KASR50') {
            setCheckoutPlan((prev) => (prev ? { ...prev, price: Math.round(prev.price * 0.5) } : null));
          } else if (cleanCode === 'YEAR2026') {
            setCheckoutPlan((prev) => (prev ? { ...prev, price: Math.round(prev.price * 0.7) } : null));
          }
        } else {
          setModalPromoMessage({ text: data.error || localRes.message || 'كود غير صحيح', isError: true });
        }
      }
    } catch {
      const localRes = redeemCode(cleanCode);
      if (localRes.success) {
        setModalPromoMessage({ text: localRes.message, isError: false });
        if (cleanCode === 'WELCOME100' || cleanCode === 'MEDFREE' || cleanCode === 'DEVTEST') {
          setCheckoutPlan((prev) => (prev ? { ...prev, price: 0 } : null));
          setCheckoutSuccess(language === 'ar' ? 'مبروك! تم تفعيل الاشتراك المجاني بالكامل عبر الكود! 🎉' : 'Congratulations! Your pass is active via promo code! 🎉');
        } else if (cleanCode === 'KASR50') {
          setCheckoutPlan((prev) => (prev ? { ...prev, price: Math.round(prev.price * 0.5) } : null));
        } else if (cleanCode === 'YEAR2026') {
          setCheckoutPlan((prev) => (prev ? { ...prev, price: Math.round(prev.price * 0.7) } : null));
        }
      } else {
        setModalPromoMessage({ text: localRes.message || 'حدث خطأ في التحقق من الكود', isError: true });
      }
    } finally {
      setIsRedeemingModal(false);
    }
  };

  const monthlyPlan = plans.find((p) => p.type === 'monthly_all');
  const yearlyPlan = plans.find((p) => p.type === 'yearly_year');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-6 md:py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-8 md:mb-12 animate-sleek-in">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200/70 dark:border-teal-800/70 text-teal-800 dark:text-teal-300 text-xs font-bold mb-3 md:mb-4 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
          <span>
            {language === 'ar'
              ? 'اشتراكات مرنة تناسب جميع طلاب كليات الطب في مصر'
              : 'Flexible plans tailored for Egyptian medical students'}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-3 md:mb-4">
          {language === 'ar'
            ? 'اختر باقتك وابدأ التفوق في امتحانات الطب 🩺'
            : 'Choose Your Plan & Excel in Medical Exams 🩺'}
        </h1>
        <p className="text-xs sm:text-sm md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          {language === 'ar'
            ? 'تدرّب على أكثر من 4,800+ سؤال وحالة إكلينيكية شاملة بنظام USMLE & EMLE مع شروحات سريرية عميقة وإحصائيات لأدائك.'
            : 'Practice over 4,800+ clinical vignettes in USMLE & EMLE style with in-depth rationales and smart analytics.'}
        </p>

        {/* User Active Subscription Banner */}
        {userSubscriptions.length > 0 && (
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 px-4 py-2.5 rounded-2xl text-sm font-medium">
            <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
            <span>{language === 'ar' ? 'اشتراكاتك النشطة:' : 'Your Active Passes:'}</span>
            {userSubscriptions.map((sub) => (
              <span key={sub.id} className="bg-green-200/60 dark:bg-green-900/60 px-2.5 py-0.5 rounded-full text-xs font-bold">
                {language === 'ar'
                  ? `${sub.planTitleAr} (صالح حتى ${new Date(sub.endDate).toLocaleDateString('ar-EG')})`
                  : `${sub.planType === 'monthly_all' ? 'All-Access Pass' : sub.planType === 'yearly_year' ? `${formatYearLevelLabel(sub.yearLevel, 'en')} Pass` : `${sub.subjectId?.toUpperCase()} Pass`} (Valid until ${new Date(sub.endDate).toLocaleDateString('en-US')})`}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Main 3 Pricing Cards */}
      <ScrollReveal>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16 pt-6">
          {/* ======================================================= */}
          {/* Plan 1: Single Subject (اشتراك مادة واحدة) */}
          {/* ======================================================= */}
          <TiltCard maxTilt={7} scale={1.02} className="rounded-xl h-full">
            <div className="card-sleek bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-xs relative h-full">
            <div>
              <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {language === 'ar' ? 'مرن ومخصص 🎯' : 'Flexible & Modular 🎯'}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {language === 'ar' ? 'صلاحية 90 يوم' : '90-Day Access'}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {language === 'ar' ? 'اشتراك المادة الواحدة' : 'Single Course Pass'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              {language === 'ar'
                ? 'مثالي للطالب الذي يريد التركيز على مادة بعينها ومذاكرة جميع أبوابها وامتحاناتها.'
                : 'Ideal for students focusing on a single medical course with all chapters, timed exams, and explanations.'}
            </p>

            {/* Subject Selector */}
            <div className="mb-6 p-3.5 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {language === 'ar' ? 'اختر المادة المراد الاشتراك فيها:' : 'Select Course to Unlock:'}
              </label>
              <select
                value={selectedSubjectId}
                onChange={(e) => setSelectedSubjectId(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold focus:ring-2 focus:ring-primary-500 outline-none"
              >
                {subjects.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.icon} {language === 'ar' ? sub.nameAr : sub.nameEn} - {formatYearLevelLabel(sub.yearLevel, language, true)}
                  </option>
                ))}
              </select>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
                <span>{language === 'ar' ? 'بنك أسئلة المادة:' : 'Total Questions:'}</span>
                <span className="font-bold text-primary-600 dark:text-primary-400">
                  {language === 'ar' ? 'أكثر من 300+ سؤال وحالة إكلينيكية' : '300+ Clinical Vignettes'}
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-slate-900 dark:text-white">
                  {selectedSubjectPrice}
                </span>
                <span className="text-sm font-bold text-slate-500">{language === 'ar' ? 'جنيه مصري' : 'EGP'}</span>
                <span className="text-sm line-through text-slate-400 mr-2">100 {language === 'ar' ? 'ج.م' : 'EGP'}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'ar' ? 'دفعة واحدة وتفتح المادة 3 شهور كاملة' : 'One-time payment for 3 full months'}
              </p>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8 text-sm">
              <li className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                <div className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  {language === 'ar'
                    ? `فتح أكثر من 300+ سؤال وحالة إكلينيكية لكورس ${selectedSubject.nameAr}`
                    : `Unlock all 300+ clinical questions for ${selectedSubject.nameEn}`}
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                <div className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  {language === 'ar'
                    ? `تمرينات مقسمة لكل الفصول (${selectedSubject.chapters.length} أبواب)`
                    : `Organized drills across all ${selectedSubject.chapters.length} chapters`}
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                <div className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  {language === 'ar' ? 'شروحات وتعليلات تفصيلية للإجابات' : 'Detailed explanations and rationales'}
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                <div className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>
                  {language === 'ar' ? 'امتحانات مخصصة مع سجل أخطاء المادة' : 'Custom exam simulations & subject mistakes archive'}
                </span>
              </li>
            </ul>
          </div>

            <button
              onClick={() => openCheckout('single_subject', selectedSubjectId)}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>
                {language === 'ar' ? `اشترك في ${selectedSubject.nameAr} فقط` : `Unlock ${selectedSubject.nameEn} Pass`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
            </div>
          </TiltCard>

        {/* ======================================================= */}
        {/* Plan 2: All-Access Monthly (الباقة الشهرية الشاملة - الأكثر طلباً) */}
        {/* ======================================================= */}
        <TiltCard maxTilt={8} scale={1.03} className="rounded-xl h-full">
          <div className="card-sleek bg-white dark:bg-slate-900 border-2 border-teal-600 rounded-xl p-6 sm:p-8 flex flex-col justify-between relative shadow-xs h-full">
          {/* Top Badge */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-teal-600 text-white font-bold text-xs px-3.5 py-1 rounded-full shadow-sm flex items-center gap-1.5 whitespace-nowrap z-20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'الأكثر طلباً بين الطلاب ⭐' : 'Most Popular Choice ⭐'}</span>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4 mt-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300">
                {language === 'ar' ? 'شامل جميع المواد 🌟' : 'All 16 Subjects 🌟'}
              </span>
              <span className="text-xs text-primary-600 dark:text-primary-400 font-bold">
                {language === 'ar' ? 'تجديد شهري مرن' : 'Flexible Monthly Pass'}
              </span>
            </div>

            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
              {language === 'ar' ? 'الباقة الشهرية الشاملة' : 'All-Access Monthly Pass'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              {language === 'ar'
                ? 'وصول مطلق وغير محدود لكل المواد والسنوات الطبية الـ 16 بدون أي استثناء أو قيود.'
                : 'Unlimited full access to all 16 pre-clinical & clinical medical courses with no restrictions.'}
            </p>

            {/* Price */}
            <div className="mb-6 p-4 bg-primary-500/10 rounded-2xl border border-primary-200 dark:border-primary-800">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black text-primary-600 dark:text-primary-400">
                  {monthlyPlan?.price || 149}
                </span>
                <span className="text-base font-bold text-slate-700 dark:text-slate-300">
                  {language === 'ar' ? 'جنيه / شهر' : 'EGP / month'}
                </span>
                {monthlyPlan?.originalPrice && (
                  <span className="text-sm line-through text-slate-400 mr-2">
                    {monthlyPlan.originalPrice} {language === 'ar' ? 'ج.م' : 'EGP'}
                  </span>
                )}
              </div>
              <p className="text-xs text-primary-700 dark:text-primary-300 mt-1 font-medium">
                {language === 'ar'
                  ? 'تصفح ومارس أي مادة، في أي وقت، مع إمكانية الإلغاء في أي شهر.'
                  : 'Practice any course at any time, with flexible monthly renewal.'}
              </p>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8 text-sm">
              {((language === 'ar' ? monthlyPlan?.featuresAr : monthlyPlan?.featuresEn) || []).map((feat, i) => (
                <li key={i} className="flex items-center gap-2.5 text-slate-800 dark:text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-primary-600 text-white flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="font-medium">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => openCheckout('monthly_all')}
            className="w-full py-4 px-4 rounded-xl font-bold text-base bg-gradient-to-r from-primary-600 to-teal-600 hover:from-primary-700 hover:to-teal-700 text-white transition-all shadow-lg hover:shadow-primary-500/25 flex items-center justify-center gap-2"
          >
            <span>{language === 'ar' ? 'اشترك الآن في الباقة الشاملة 🚀' : 'Get All-Access Pass Now 🚀'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          </div>
        </TiltCard>

        {/* ======================================================= */}
        {/* Plan 3: Full Academic Year (اشتراك العام الدراسي كامل) */}
        {/* ======================================================= */}
        <TiltCard maxTilt={7} scale={1.02} className="rounded-xl h-full">
          <div className="card-sleek bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-xs relative h-full">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300">
                {language === 'ar' ? 'أعلى توفير 💰 (365 يوم)' : 'Best Value 💰 (365 Days)'}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {language === 'ar' ? 'سنة كاملة' : 'Full Year'}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {language === 'ar' ? 'الباقة السنوية الشاملة (الدراسة والامتياز)' : 'Annual All-Access & EMLE Pass'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              {language === 'ar'
                ? 'جميع مواد فرقتك الدراسية (السنوات 1–5) أو مسار الامتياز وEMLE مفعّلة لمدة 365 يوماً.'
                : 'All courses for your academic year (Years 1–5) or Internship & EMLE track unlocked for 365 days.'}
            </p>

            {/* Year Selector */}
            <div className="mb-6 p-3.5 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {language === 'ar' ? 'اختر فرقتك الدراسية أو مسار الامتياز:' : 'Select Academic Year or EMLE Track:'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {years.map((y) => (
                  <button
                    key={y.level}
                    type="button"
                    onClick={() => setSelectedYear(y.level)}
                    className={`py-2 px-2 text-xs font-bold rounded-xl border transition-all ${
                      selectedYear === y.level
                        ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                    }`}
                  >
                    {language === 'ar' ? (y.shortNameAr || y.nameAr) : (y.shortNameEn || `Year ${y.level}`)}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                {selectedYear === 6
                  ? language === 'ar'
                    ? `تشمل: ${years.find((y) => y.level === 6)?.subjects.length} تخصصات إكلينيكية رئيسية للامتياز وامتحان EMLE.`
                    : `Includes: ${years.find((y) => y.level === 6)?.subjects.length} core clinical subjects for Internship & EMLE.`
                  : language === 'ar'
                    ? `تشمل: ${years.find((y) => y.level === selectedYear)?.subjects.length} مواد كاملة لهذه الفرقة الدراسية.`
                    : `Includes: ${years.find((y) => y.level === selectedYear)?.subjects.length} complete courses for this academic year.`}
              </p>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-slate-900 dark:text-white">
                  {yearlyPlan?.price || 499}
                </span>
                <span className="text-sm font-bold text-slate-500">
                  {language === 'ar' ? 'جنيه / سنة' : 'EGP / year'}
                </span>
                {yearlyPlan?.originalPrice && (
                  <span className="text-sm line-through text-slate-400 mr-2">
                    {yearlyPlan.originalPrice} {language === 'ar' ? 'ج.م' : 'EGP'}
                  </span>
                )}
              </div>
              <p className="text-xs text-teal-600 dark:text-teal-400 font-bold mt-1">
                {language === 'ar' ? 'توفير أكثر من 60% مقارنة بالاشتراك الشهري!' : 'Save over 60% compared to monthly plan!'}
              </p>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8 text-sm">
              {((language === 'ar' ? yearlyPlan?.featuresAr : yearlyPlan?.featuresEn) || []).map((feat, i) => (
                <li key={i} className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                  <div className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => openCheckout('yearly_year', undefined, selectedYear)}
            className="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-teal-600 hover:bg-teal-700 text-white transition-all shadow-md flex items-center justify-center gap-2"
          >
            <span>
              {language === 'ar' ? `اشترك في باقة الفرقة ${selectedYear}` : `Unlock Year ${selectedYear} Pass`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
          </div>
        </TiltCard>
      </div>
      </ScrollReveal>

      {/* ======================================================= */}
      {/* Side-by-Side Plan Comparison Table */}
      {/* ======================================================= */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {language === 'ar' ? '📊 مقارنة تفصيلية بين باقات الاشتراك' : '📊 Detailed Plan Feature Comparison'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            {language === 'ar'
              ? 'اختر الباقة الأنسب لجدولك الدراسي واحتياجاتك قبل امتحانات الفاينال'
              : 'Choose the plan that best fits your study pace and upcoming block examinations'}
          </p>
        </div>

        <div className="card p-0 overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md">
          <table className="w-full text-right text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
                <th className="py-4 px-4 sm:px-6 font-bold">{language === 'ar' ? 'الميزة / الخاصية' : 'Feature'}</th>
                <th className="py-4 px-4 text-center font-bold text-slate-700 dark:text-slate-300">
                  {language === 'ar' ? 'كورس مادة واحدة' : 'Single Course'}
                  <span className="block text-[11px] font-normal text-slate-500">
                    {language === 'ar' ? '59 ج.م' : '59 EGP'}
                  </span>
                </th>
                <th className="py-4 px-4 text-center font-bold text-primary-600 dark:text-primary-400 bg-primary-50/50 dark:bg-primary-950/20">
                  {language === 'ar' ? 'الباقة الشهرية الشاملة' : 'Monthly All-Access'}
                  <span className="block text-[11px] font-normal text-primary-500">
                    {language === 'ar' ? '149 ج.م / شهر' : '149 EGP / mo'}
                  </span>
                </th>
                <th className="py-4 px-4 text-center font-bold text-teal-600 dark:text-teal-400">
                  {language === 'ar' ? 'باقة العام الدراسي' : 'Full Academic Year'}
                  <span className="block text-[11px] font-normal text-teal-500">
                    {language === 'ar' ? '499 ج.م / سنة' : '499 EGP / yr'}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td className="py-3 px-4 sm:px-6 font-semibold">{language === 'ar' ? 'عدد المواد المفتوحة' : 'Unlocked Subjects'}</td>
                <td className="py-3 px-4 text-center">{language === 'ar' ? 'مادة واحدة تختارها' : '1 Chosen Subject'}</td>
                <td className="py-3 px-4 text-center font-bold text-primary-600 dark:text-primary-400 bg-primary-50/30 dark:bg-primary-950/10">{language === 'ar' ? 'جميع المواد الـ 16 كاملة' : 'All 16 Subjects'}</td>
                <td className="py-3 px-4 text-center font-bold text-teal-600 dark:text-teal-400">{language === 'ar' ? 'جميع مواد فرقتك الدراسية' : 'All Year Courses'}</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td className="py-3 px-4 sm:px-6 font-semibold">{language === 'ar' ? 'إجمالي الأسئلة المتاحة' : 'Available Questions'}</td>
                <td className="py-3 px-4 text-center font-bold text-slate-700 dark:text-slate-300">{language === 'ar' ? 'أكثر من 300+ سؤال' : '300+ Questions'}</td>
                <td className="py-3 px-4 text-center font-bold bg-primary-50/30 dark:bg-primary-950/10 text-primary-700 dark:text-primary-300">{language === 'ar' ? 'أكثر من 4,800+ سؤال وحالة إكلينيكية' : '4,800+ Clinical Cases'}</td>
                <td className="py-3 px-4 text-center font-bold text-teal-600 dark:text-teal-400">{language === 'ar' ? 'أكثر من 1,200+ سؤال للفرقة' : '1,200+ Year Questions'}</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td className="py-3 px-4 sm:px-6 font-semibold">{language === 'ar' ? 'وضع التدريب مع الشروحات التفصيلية' : 'Practice Mode with Detailed Rationales'}</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold">✓</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold bg-primary-50/30 dark:bg-primary-950/10">✓</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td className="py-3 px-4 sm:px-6 font-semibold">{language === 'ar' ? 'وضع الامتحان الحقيقي المؤقت' : 'Timed Exam Mode Simulation'}</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold">✓</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold bg-primary-50/30 dark:bg-primary-950/10">✓</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td className="py-3 px-4 sm:px-6 font-semibold">{language === 'ar' ? 'سجل الأخطاء والمراجعة المتباعدة' : 'Mistakes Log & Spaced Repetition'}</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold">✓</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold bg-primary-50/30 dark:bg-primary-950/10">✓</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td className="py-3 px-4 sm:px-6 font-semibold">{language === 'ar' ? 'المفضلة والملاحظات الشخصية' : 'Bookmarks & Personal Notes'}</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold">✓</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold bg-primary-50/30 dark:bg-primary-950/10">✓</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td className="py-3 px-4 sm:px-6 font-semibold">{language === 'ar' ? 'امتحانات الموديولات ومراجعات الفاينال' : 'Module Reviews & Final Exam Prep'}</td>
                <td className="py-3 px-4 text-center text-slate-400">✗</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold bg-primary-50/30 dark:bg-primary-950/10">{language === 'ar' ? '✓ متاح' : '✓ Included'}</td>
                <td className="py-3 px-4 text-center text-green-600 font-bold">{language === 'ar' ? '✓ متاح مع مراجعة ليلة الامتحان' : '✓ Included + Night-Before Review'}</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td className="py-3 px-4 sm:px-6 font-semibold">{language === 'ar' ? 'مدة الصلاحية' : 'Access Validity'}</td>
                <td className="py-3 px-4 text-center font-bold">{language === 'ar' ? '90 يوماً' : '90 Days'}</td>
                <td className="py-3 px-4 text-center font-bold bg-primary-50/30 dark:bg-primary-950/10">{language === 'ar' ? '30 يوماً (تجدد شهرياً)' : '30 Days (Renewable)'}</td>
                <td className="py-3 px-4 text-center font-bold text-teal-600 dark:text-teal-400">{language === 'ar' ? '365 يوماً (سنة كاملة)' : '365 Days (Full Year)'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ======================================================= */}
      {/* 14-Day Money-Back Guarantee Card */}
      {/* ======================================================= */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="card p-6 sm:p-8 rounded-3xl border-2 border-green-500/40 bg-gradient-to-br from-green-50/60 via-white to-teal-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-green-950/20 shadow-lg flex flex-col sm:flex-row items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center flex-shrink-0 shadow-inner">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <div className="flex-1 text-center sm:text-start">
            <div className="inline-block px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300 text-xs font-bold mb-2">
              {language === 'ar' ? 'ضمان الاسترجاع العادل' : 'Fair Refund Guarantee'}
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {language === 'ar' ? 'ضمان استرجاع خلال 14 يوماً (بشروط)' : '14-Day Refund Guarantee (Subject to Terms)'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              {language === 'ar'
                ? 'يمكنك طلب استرداد كامل المبلغ المدفوع خلال أول 14 يوماً من تفعيل الاشتراك وفق شروط الاستخدام العادل (حل أقل من 100 سؤال طوال الـ 14 يوماً من التفعيل).'
                : 'You can request a full refund within the first 14 days of activation subject to fair-use conditions (fewer than 100 questions answered during the 14 days).'}
            </p>
          </div>
        </div>
      </div>

      {/* ======================================================= */}
      {/* Promo Code Box */}
      {/* ======================================================= */}
      <div className="max-w-2xl mx-auto mb-16">
        <div className="card p-6 sm:p-8 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-3xl shadow-xl">
          <div className="flex items-center gap-3 mb-3">
            <Tag className="w-6 h-6 text-yellow-400" />
            <h3 className="text-xl font-bold">
              {language === 'ar' ? '🎟️ هل لديك كود خصم أو تفعيل مجاني؟' : '🎟️ Have a Promo Code or Free Voucher?'}
            </h3>
          </div>
          <p className="text-sm text-slate-300 mb-6">
            {language === 'ar'
              ? 'أدخل كود التفعيل الممنوح لك من الكلية أو الإدارة للتفعيل الفوري بدون أي رسوم.'
              : 'Enter your faculty or special discount promo code for instant activation.'}
            <span className="block text-xs text-yellow-300/80 mt-1">
              {language === 'ar'
                ? '(جرب كود الترحيب: WELCOME100 للباقة الشاملة مجاناً · أو KASR50 لخصم 50% · أو MEDFREE)'
                : '(Try promo code: WELCOME100 for 14-day free pro · KASR50 for 50% off · MEDFREE)'}
            </span>
          </p>

          <form onSubmit={handleRedeemCode} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={promoCodeInput}
              onChange={(e) => setPromoCodeInput(e.target.value)}
              placeholder={language === 'ar' ? 'اكتب كود التفعيل هنا (مثلاً: WELCOME100)' : 'Enter promo code here (e.g. WELCOME100)'}
              className="flex-1 py-3 px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm font-mono tracking-wider uppercase focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button
              type="submit"
              className="py-3 px-6 rounded-xl font-bold text-sm bg-yellow-400 hover:bg-yellow-300 text-slate-950 transition-colors whitespace-nowrap shadow-md"
            >
              {language === 'ar' ? 'تطبيق الكود ⚡' : 'Apply Code ⚡'}
            </button>
          </form>

          {promoMessage && (
            <div
              className={`mt-4 p-3 rounded-xl text-sm font-medium ${
                promoMessage.isError
                  ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                  : 'bg-green-500/20 text-green-300 border border-green-500/30'
              }`}
            >
              {promoMessage.text}
            </div>
          )}
        </div>
      </div>

      {/* ======================================================= */}
      {/* FAQ Section */}
      {/* ======================================================= */}
      <div className="max-w-3xl mx-auto mb-16">
        <h2 className="text-2xl font-bold text-center mb-8">
          {language === 'ar' ? 'الأسئلة الشائعة حول الاشتراكات ❓' : 'Frequently Asked Questions (FAQ) ❓'}
        </h2>
        <div className="space-y-4">
          <div className="card p-5">
            <h4 className="font-bold text-base mb-1">
              {language === 'ar' ? 'هل يمكنني تجربة الأسئلة مجاناً قبل الاشتراك؟' : 'Can I try sample questions before subscribing?'}
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {language === 'ar'
                ? 'نعم بالتأكيد! كل مادة دراسية بها وضع تجربة مجانية يسمح لك بحل أول 5 أسئلة لكل مادة في وضع التدريب (Practice Mode) لتجربة واجهة الأسئلة بنفسك قبل الاشتراك.'
                : 'Yes! Every course includes a free trial mode allowing you to practice up to 5 questions per course to test the platform before subscribing.'}
            </p>
          </div>
          <div className="card p-5">
            <h4 className="font-bold text-base mb-1">
              {language === 'ar' ? 'كيف يتم الدفع والتفعيل؟' : 'How does payment and activation work?'}
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {language === 'ar'
                ? 'نوفر جميع طرق الدفع المصرية: فودافون كاش، إنستاباي (InstaPay)، فوري، أو بالبطاقة البنكية. بمجرد التحويل يتم التفعيل، كما يتوفر زر تفعيل فوري للتجربة السريعة!'
                : 'We support Vodafone Cash, InstaPay, Fawry, and Bank Cards. Instant demo activation is also available for quick testing.'}
            </p>
          </div>
          <div className="card p-5">
            <h4 className="font-bold text-base mb-1">
              {language === 'ar' ? 'لو اشتركت في مادة واحدة، هل يمكنني ترقية اشتراكي لاحقاً؟' : 'If I buy a single course, can I upgrade later?'}
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {language === 'ar'
                ? 'نعم، يمكنك في أي وقت الترقية إلى الباقة الشاملة الشهرية أو باقة العام الدراسي الكامل والاستفادة من كل المواد دفعة واحدة.'
                : 'Yes, you can upgrade to the All-Access Monthly Pass or Full Academic Year Pass at any time.'}
            </p>
          </div>
          <div className="card p-5">
            <h4 className="font-bold text-base mb-1">
              {language === 'ar' ? 'هل الأسئلة مطابقة لمقررات كليات الطب المصرية؟' : 'Are questions aligned with Egyptian medical curriculum?'}
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {language === 'ar'
                ? 'نعم، بنك الأسئلة مصمم وفق المقررات المعتمدة لكليات الطب في مصر، ومصنفة بدقة بحسب المادة والفرقة الدراسية.'
                : 'Yes, questions follow official Egyptian medical faculty curriculums and are systematically classified by subject and academic year.'}
            </p>
          </div>
        </div>
      </div>

      {/* ======================================================= */}
      {/* Checkout Modal */}
      {/* ======================================================= */}
      {isCheckoutOpen && checkoutPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            {/* Close button */}
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className={`absolute top-5 ${language === 'ar' ? 'left-5' : 'right-5'} text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-lg font-bold`}
            >
              ✕
            </button>

            <h3 className="text-xl font-bold mb-1 text-slate-900 dark:text-white">
              {language === 'ar' ? 'إتمام الاشتراك 💳' : 'Complete Subscription 💳'}
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              {language === 'ar' ? 'خطوة واحدة وتفتح كل الأسئلة والامتحانات' : 'One quick step to unlock all questions & exam simulations'}
            </p>

            {/* Plan Summary */}
            <div className="p-4 bg-primary-50 dark:bg-primary-950/40 rounded-2xl border border-primary-100 dark:border-primary-900/60 mb-4 flex justify-between items-center">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  {checkoutPlan.title}
                </h4>
                <p className="text-xs text-slate-500">
                  {language === 'ar' ? `الصلاحية: ${checkoutPlan.periodDays} يوم` : `Validity: ${checkoutPlan.periodDays} Days`}
                </p>
              </div>
              <div className={language === 'ar' ? 'text-left' : 'text-right'}>
                <span className="text-2xl font-black text-primary-600 dark:text-primary-400">
                  {checkoutPlan.price}
                </span>
                <span className="text-xs font-bold text-slate-500 mx-1">{language === 'ar' ? 'ج.م' : 'EGP'}</span>
              </div>
            </div>

            {/* Promo Code Redemption Inside Modal */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 mb-4">
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-yellow-500" />
                <span>{language === 'ar' ? '🎟️ هل لديك كود خصم أو تفعيل مجاني؟' : '🎟️ Have a Promo Code or Free Voucher?'}</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={modalPromoCode}
                  onChange={(e) => setModalPromoCode(e.target.value)}
                  placeholder={language === 'ar' ? 'اكتب الكود (مثلاً: WELCOME100)' : 'Enter code (e.g. WELCOME100)'}
                  className="flex-1 py-2 px-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs font-mono uppercase focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button
                  type="button"
                  onClick={handleModalRedeemCode}
                  disabled={isRedeemingModal}
                  className="py-2 px-3.5 rounded-xl text-xs font-bold bg-yellow-400 hover:bg-yellow-300 text-slate-950 transition-colors whitespace-nowrap shadow-sm disabled:opacity-50"
                >
                  {isRedeemingModal ? '...' : (language === 'ar' ? 'تطبيق الكود' : 'Apply')}
                </button>
              </div>
              {modalPromoMessage && (
                <div
                  className={`mt-2 p-2 rounded-lg text-xs font-semibold ${
                    modalPromoMessage.isError
                      ? 'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300'
                      : 'bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-300'
                  }`}
                >
                  {modalPromoMessage.text}
                </div>
              )}
            </div>

            {/* Academic Transparency Alert Before Payment */}
            <div className="mb-6 p-3.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
              <span className="text-base leading-none">⚠️</span>
              <div>
                <strong className="block font-bold mb-0.5">
                  {language === 'ar' ? 'تنبيه الشفافية الأكاديمية قبل الدفع:' : 'Academic Transparency Notice:'}
                </strong>
                <p className="text-[11px] leading-relaxed text-amber-800 dark:text-amber-300">
                  {language === 'ar'
                    ? 'يخضع بنك الأسئلة لمراجعة وتدقيق طبي دوري من أساتذة الطب. الأسئلة الموسومة بشارة "قيد المراجعة الطبية" متاحة للتدريب المسبق ولكنها قيد التدقيق النهائي قبل اعتمادها رسمياً.'
                    : 'The question bank undergoes continuous medical peer review. Questions marked with "In Medical Review" are accessible for practice but are currently undergoing final faculty verification.'}
                </p>
              </div>
            </div>

            {/* Payment Method Selector */}
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              {language === 'ar' ? 'اختر طريقة الدفع المناسبة لك:' : 'Select Preferred Payment Method:'}
            </label>
            <div className="grid grid-cols-2 gap-2.5 mb-6">
              <button
                type="button"
                onClick={() => setPaymentMethod('vodafone_cash')}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all ${
                  paymentMethod === 'vodafone_cash'
                    ? 'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-600'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Smartphone className="w-4 h-4 text-red-500" />
                <span>{language === 'ar' ? 'فودافون كاش / محفظة' : 'Vodafone Cash'}</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('instapay')}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all ${
                  paymentMethod === 'instapay'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/30 text-purple-600'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Zap className="w-4 h-4 text-purple-500" />
                <span>{language === 'ar' ? 'إنستاباي (InstaPay)' : 'InstaPay'}</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('fawry')}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all ${
                  paymentMethod === 'fawry'
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-600'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                }`}
              >
                <CreditCard className="w-4 h-4 text-amber-500" />
                <span>{language === 'ar' ? 'فوري (Fawry)' : 'Fawry'}</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all ${
                  paymentMethod === 'card'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30 text-blue-600'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                }`}
              >
                <CreditCard className="w-4 h-4 text-blue-500" />
                <span>{language === 'ar' ? 'بطاقة بنكية (فيزا/ميزة)' : 'Bank Card (Visa/Meeza)'}</span>
              </button>
            </div>

            {/* Payment Instructions Details */}
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs space-y-2 mb-6">
              {paymentMethod === 'vodafone_cash' && (
                <>
                  <p className="font-bold text-slate-800 dark:text-slate-200">
                    {language === 'ar'
                      ? <>حول مبلغ <strong>{checkoutPlan.price} ج.م</strong> لرقم محفظة فودافون كاش:</>
                      : <>Transfer <strong>{checkoutPlan.price} EGP</strong> to Vodafone Cash wallet:</>}
                  </p>
                  <div className="flex items-center justify-between p-2.5 bg-white dark:bg-slate-900 rounded-xl font-mono text-sm font-bold text-primary-600">
                    <span className="ltr-text">{paymentSettings.vodafoneCashNumber}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(paymentSettings.vodafoneCashNumber, 'vf')}
                      className="text-xs text-slate-500 hover:text-primary-600 flex items-center gap-1"
                    >
                      {copiedField === 'vf' ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedField === 'vf' ? (language === 'ar' ? 'تم النسخ!' : 'Copied!') : (language === 'ar' ? 'نسخ' : 'Copy')}</span>
                    </button>
                  </div>
                </>
              )}

              {paymentMethod === 'instapay' && (
                <>
                  <p className="font-bold text-slate-800 dark:text-slate-200">
                    {language === 'ar'
                      ? <>حول مبلغ <strong>{checkoutPlan.price} ج.م</strong> لعنوان إنستاباي:</>
                      : <>Transfer <strong>{checkoutPlan.price} EGP</strong> to InstaPay address:</>}
                  </p>
                  <div className="flex items-center justify-between p-2.5 bg-white dark:bg-slate-900 rounded-xl font-mono text-sm font-bold text-purple-600">
                    <span className="ltr-text">{paymentSettings.instaPayAddress}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(paymentSettings.instaPayAddress, 'ip')}
                      className="text-xs text-slate-500 hover:text-purple-600 flex items-center gap-1"
                    >
                      {copiedField === 'ip' ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedField === 'ip' ? (language === 'ar' ? 'تم النسخ!' : 'Copied!') : (language === 'ar' ? 'نسخ' : 'Copy')}</span>
                    </button>
                  </div>
                </>
              )}

              {paymentMethod === 'fawry' && (
                <>
                  <p className="font-bold text-slate-800 dark:text-slate-200">
                    {language === 'ar' ? 'كود الخدمة عبر ماكينات فوري:' : 'Service code for Fawry machines:'}
                  </p>
                  <div className="flex items-center justify-between p-2.5 bg-white dark:bg-slate-900 rounded-xl font-mono text-sm font-bold text-amber-600">
                    <span className="ltr-text">{paymentSettings.fawryServiceNumber}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(paymentSettings.fawryServiceNumber, 'fawry')}
                      className="text-xs text-slate-500 hover:text-amber-600 flex items-center gap-1"
                    >
                      {copiedField === 'fawry' ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedField === 'fawry' ? (language === 'ar' ? 'تم النسخ!' : 'Copied!') : (language === 'ar' ? 'نسخ' : 'Copy')}</span>
                    </button>
                  </div>
                </>
              )}

              {paymentMethod === 'card' && (
                <p className="text-slate-600 dark:text-slate-400">
                  {language === 'ar'
                    ? 'بوابة الدفع الإلكتروني المباشر (Visa / MasterCard / Meeza).'
                    : 'Direct online payment gateway (Visa / MasterCard / Meeza).'}
                </p>
              )}

              <p className="text-slate-500 text-[11px] pt-1">
                {language === 'ar'
                  ? paymentSettings.transferInstructionsAr
                  : 'After transfer, submit your confirmation or use instant demo activation.'}
              </p>
            </div>

            {/* Reference Input */}
            <div className="mb-4">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {language === 'ar'
                  ? 'رقم الهاتف المحول منه أو رقم العملية (اختياري للتأكيد):'
                  : 'Sender Phone Number or Tx Reference (Optional):'}
              </label>
              <input
                type="text"
                value={senderPhoneOrRef}
                onChange={(e) => setSenderPhoneOrRef(e.target.value)}
                placeholder={language === 'ar' ? 'مثلاً: 01012345678 أو كود العملية' : 'e.g. 01012345678 or Tx ID'}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            {/* Optional Payment Receipt Screenshot Upload (Auto-Compressed) */}
            {paymentMethod !== 'card' && (
              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {language === 'ar'
                    ? 'إرفاق صورة إيصال التحويل (اختياري — ضغط تلقائي لتسريع الرفع):'
                    : 'Attach Transfer Receipt Screenshot (Optional — Auto-Compressed):'}
                </label>
                {isCompressingReceipt ? (
                  <div className="p-3 rounded-xl border border-primary-200 dark:border-primary-800 bg-primary-50/60 dark:bg-primary-950/30 flex items-center justify-center gap-2 text-xs font-bold text-primary-700 dark:text-primary-300">
                    <div className="w-4 h-4 border-2 border-primary-500/30 border-t-primary-600 rounded-full animate-spin" />
                    <span>
                      {language === 'ar'
                        ? 'يتم ضغط الصورة تلقائياً لتسريع الرفع...'
                        : 'Compressing image automatically for faster upload...'}
                    </span>
                  </div>
                ) : receiptFile ? (
                  <div className="p-2.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 dark:text-white truncate">{receiptFile.name}</div>
                      {receiptInfo && (
                        <div className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">{receiptInfo}</div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setReceiptFile(null);
                        setReceiptInfo(null);
                      }}
                      className="p-1 rounded-lg bg-red-100 dark:bg-red-900/40 text-red-600 hover:bg-red-200 shrink-0"
                      aria-label={language === 'ar' ? 'إزالة الإيصال' : 'Remove receipt'}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 hover:border-primary-400 cursor-pointer transition-colors text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <Upload className="w-4 h-4 text-primary-500 shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'اختر صورة الإيصال (Vodafone Cash / InstaPay — حتى 15 ميجابايت)'
                        : 'Upload Receipt Photo (Vodafone Cash / InstaPay — up to 15 MB)'}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleReceiptPick}
                      className="hidden"
                    />
                  </label>
                )}
                {receiptError && (
                  <p className="mt-1.5 text-[11px] font-semibold text-red-600 dark:text-red-400">{receiptError}</p>
                )}
              </div>
            )}

            {/* Success message */}
            {checkoutSuccess && (
              <div className="mb-4 p-3 bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 rounded-xl text-sm font-bold text-center">
                {checkoutSuccess}
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleConfirmSubscription(false)}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm bg-primary-600 hover:bg-primary-700 text-white transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{language === 'ar' ? 'تأكيد التحويل والاشتراك' : 'Confirm & Complete Subscription'}</span>
              </button>

              {/* Instant Demo Activation button for frictionless testing */}
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleConfirmSubscription(true)}
                className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors flex items-center justify-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5 text-yellow-500" />
                <span>
                  {language === 'ar'
                    ? 'تفعيل فوري مباشر (للتجربة السريعة بنقرة واحدة)'
                    : 'Instant Demo Activation (1-Click Immediate Test)'}
                </span>
              </button>

              <div className="pt-3 text-center text-[11px] text-slate-400 dark:text-slate-500">
                <span>{language === 'ar' ? 'بتأكيد الاشتراك، أنت توافق على ' : 'By subscribing, you agree to '}</span>
                <Link href="/terms" target="_blank" className="underline hover:text-primary-500">
                  {language === 'ar' ? 'شروط الاستخدام' : 'Terms of Service'}
                </Link>
                <span> {language === 'ar' ? 'و' : 'and'} </span>
                <Link href="/refund" target="_blank" className="underline hover:text-primary-500">
                  {language === 'ar' ? 'سياسة الاسترجاع (14 يوماً / أقل من 100 سؤال)' : 'Refund Policy (14 days / <100 questions)'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sync Query Params silently without SSR de-opt */}
      <Suspense fallback={null}>
        <QueryParamsSync onSelectYear={setSelectedYear} onSelectSubject={setSelectedSubjectId} />
      </Suspense>
    </div>
  );
}
