'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  SubscriptionPlan,
  SubscriptionPlanType,
  UserSubscription,
  ActivationCode,
  PaymentSettings,
  SubjectPriceConfig,
  YearLevel,
} from '@/lib/types';
import { subjects, getSubjectById } from '@/lib/sample-data';
import { useAuth } from './AuthContext';

// Default initial plans
const DEFAULT_PLANS: SubscriptionPlan[] = [
  {
    id: 'monthly_all',
    type: 'monthly_all',
    titleAr: 'الباقة الشهرية الشاملة',
    titleEn: 'All-Access Monthly Pass',
    badgeAr: 'الأكثر طلباً ⭐',
    descriptionAr: 'وصول غير محدود لجميع مواد بنك الأسئلة (16 مادة) من الفرقة الأولى حتى السادسة',
    descriptionEn: 'Unlimited access to all 16 subjects across all academic years for 30 days',
    price: 149,
    originalPrice: 250,
    periodDays: 30,
    isPopular: true,
    isActive: true,
    featuresAr: [
      'فتح جميع الـ 16 مادة طبية بالكامل',
      'الوصول لأكثر من 4,800 سؤال مع الشرح التفصيلي والتلميحات السريرية',
      'امتحانات شاملة ومخصصة بعداد وقت',
      'سجل الأخطاء والمفضلة غير محدود',
      'الاشتراك يعمل على جهاز واحد في نفس الوقت',
      'دعم فني عبر واتساب',
    ],
    featuresEn: [
      'Full access to all 16 medical subjects',
      'Over 4,800 MCQs with in-depth rationales & Attending Tips',
      'Unlimited timed custom and mock exams',
      'Single active device session at a time',
      'Egyptian university past exam updates',
      'Priority WhatsApp student support',
    ],
  },
  {
    id: 'yearly_year',
    type: 'yearly_year',
    titleAr: 'باقة العام الدراسي الكامل',
    titleEn: 'Academic Year Pass',
    badgeAr: 'أعلى توفير 💰',
    descriptionAr: 'اشتراك سنوي كامل (365 يوم) لجميع مواد فرقتك الدراسية مع كل المراجعات والامتحانات',
    descriptionEn: 'Full 365-day access to all subjects of your designated academic year',
    price: 499,
    originalPrice: 850,
    periodDays: 365,
    isPopular: false,
    isActive: true,
    featuresAr: [
      'جميع مواد سنتك الدراسية مفعلة بالكامل طوال العام',
      'مراجعات الميدتيرم والفاينال ونهاية العام',
      'امتحانات السنوات السابقة لكل جامعات مصر',
      'الاشتراك يعمل على جهاز واحد في نفس الوقت',
      'توفير أكثر من 60% مقارنة بالاشتراك الشهري',
      'ضمان التحديثات حتى نهاية امتحانات الدور الأول',
    ],
    featuresEn: [
      'All subjects of your year unlocked for 365 days',
      'Midterm & final exam high-yield revisions',
      'Single active device session at a time',
      'Advanced performance analytics & weak points',
      'Save >60% compared to monthly renewal',
      'Continuous updates through final exams',
    ],
  },
  {
    id: 'single_subject',
    type: 'single_subject',
    titleAr: 'اشتراك المادة الواحدة (كورس منفرد)',
    titleEn: 'Single Course Pass',
    badgeAr: 'مرن وسهل 🎯',
    descriptionAr: 'اختر مادة واحدة فقط تريد التركيز عليها واستمتع بالوصول لبنك أسئلتها وأبوابها بالكامل (أكثر من 300+ سؤال وحالة إكلينيكية)',
    descriptionEn: 'Select any single course to study its 300+ clinical vignettes, chapters, and mock exams',
    price: 59,
    originalPrice: 100,
    periodDays: 90,
    isPopular: false,
    isActive: true,
    featuresAr: [
      'وصول كامل لبنك أسئلة المادة (أكثر من 300+ سؤال وحالة إكلينيكية)',
      'تقسيم حسب جميع فصول وأبواب المادة',
      'شرح مفصل لكل سؤال ومصادر المراجع',
      'صلاحية 90 يوم كاملة للمادة المختارة',
      'الاشتراك يعمل على جهاز واحد في نفس الوقت',
    ],
    featuresEn: [
      'Complete 300+ clinical vignettes for the selected subject',
      'Organized chapter by chapter',
      'Full rationales and medical textbook references',
      '90 days access to the chosen course',
      'Single active device session at a time',
    ],
  },
];

// Default initial Payment Settings
const DEFAULT_PAYMENT_SETTINGS: PaymentSettings = {
  vodafoneCashNumber: '01098765432',
  instaPayAddress: 'medbank@instapay',
  fawryServiceNumber: '94211',
  supportWhatsApp: '01015662284',
  bankAccount: 'EG3800020001000000123456789 (البنك الأهلي المصري)',
  transferInstructionsAr:
    'حول قيمة الاشتراك عبر فودافون كاش أو إنستاباي أو فوري، ثم أدخل رقم التحويل أو الاسم المسجل به للتحقق والتفعيل الفوري.',
};

// Default initial Activation Codes (Synchronized with Supabase promo_codes)
const DEFAULT_ACTIVATION_CODES: ActivationCode[] = [
  {
    code: 'WELCOME100',
    planType: 'monthly_all',
    discountPercent: 100,
    durationDays: 14,
    maxUses: 1000,
    usedCount: 1,
    isActive: true,
    description: 'كود ترحيبي مجاني 100% للطلاب الجدد (14 يوم باقة شاملة)',
  },
  {
    code: 'DEVTEST',
    planType: 'single_subject',
    subjectId: 'anatomy',
    discountPercent: 100,
    durationDays: 30,
    maxUses: 500,
    usedCount: 2,
    isActive: true,
    description: 'كود تجريبي مجاني 100% لمادة التشريح (Anatomy)',
  },
  {
    code: 'YEAR2026',
    planType: 'yearly_year',
    discountPercent: 30,
    durationDays: 365,
    maxUses: 200,
    usedCount: 5,
    isActive: true,
    description: 'خصم 30% على باقة السنة الدراسية 2026',
  },
  {
    code: 'KASR50',
    planType: 'monthly_all',
    discountPercent: 50,
    durationDays: 30,
    maxUses: 300,
    usedCount: 7,
    isActive: true,
    description: 'خصم 50% لطلاب قصر العيني على الباقة الشهرية',
  },
  {
    code: 'MEDFREE',
    planType: 'monthly_all',
    discountPercent: 100,
    durationDays: 30,
    maxUses: 1000,
    usedCount: 14,
    isActive: true,
    description: 'كود تجريبي مجاني 100% للباقة الشهرية الشاملة',
  },
];

// Initial demo subscriptions for admin view (5 active subscriptions, exactly 915 EGP)
const INITIAL_DEMO_SUBSCRIPTIONS: UserSubscription[] = [
  {
    id: 'sub-kasr-1',
    userId: 'b1111111-1111-4111-8111-111111111111',
    userName: 'أحمد محمود',
    userEmail: 'ahmed.student@kasralainy.edu.eg',
    planType: 'monthly_all',
    planTitleAr: 'الباقة الشهرية الشاملة',
    startDate: new Date(Date.now() - 10 * 86400000).toISOString(),
    endDate: new Date(Date.now() + 20 * 86400000).toISOString(),
    status: 'active',
    paymentMethod: 'vodafone_cash',
    transactionRef: 'VF-8921345',
    pricePaid: 149,
  },
  {
    id: 'sub-kasr-2',
    userId: 'b2222222-2222-4222-8222-222222222222',
    userName: 'سارة إبراهيم',
    userEmail: 'sara.med@asu.edu.eg',
    planType: 'yearly_year',
    planTitleAr: 'باقة الفرقة الثانية السنوية',
    yearLevel: 2,
    startDate: new Date(Date.now() - 40 * 86400000).toISOString(),
    endDate: new Date(Date.now() + 325 * 86400000).toISOString(),
    status: 'active',
    paymentMethod: 'instapay',
    transactionRef: 'IP-554412',
    pricePaid: 499,
  },
  {
    id: 'sub-kasr-3',
    userId: 'b3333333-3333-4333-8333-333333333333',
    userName: 'محمد عادل',
    userEmail: 'mohamed.adel@med.alexu.edu.eg',
    planType: 'single_subject',
    planTitleAr: 'كورس علم الأدوية (Pharmacology)',
    subjectId: 'pharmacology',
    subjectNameAr: 'علم الأدوية',
    startDate: new Date(Date.now() - 15 * 86400000).toISOString(),
    endDate: new Date(Date.now() + 75 * 86400000).toISOString(),
    status: 'active',
    paymentMethod: 'card',
    transactionRef: 'CRD-90312',
    pricePaid: 59,
  },
  {
    id: 'sub-kasr-4',
    userId: 'b4444444-4444-4444-8444-444444444444',
    userName: 'محمود حسن',
    userEmail: 'mahmoud.kasr@kasralainy.edu.eg',
    planType: 'monthly_all',
    planTitleAr: 'الباقة الشهرية الشاملة',
    startDate: new Date(Date.now() - 5 * 86400000).toISOString(),
    endDate: new Date(Date.now() + 25 * 86400000).toISOString(),
    status: 'active',
    paymentMethod: 'vodafone_cash',
    transactionRef: 'VF-771239',
    pricePaid: 149,
  },
  {
    id: 'sub-kasr-5',
    userId: 'b5555555-5555-4555-8555-555555555555',
    userName: 'نوران مصطفى',
    userEmail: 'nouran.med@mans.edu.eg',
    planType: 'single_subject',
    planTitleAr: 'كورس علم التشريح (Anatomy)',
    subjectId: 'anatomy',
    subjectNameAr: 'علم التشريح',
    startDate: new Date(Date.now() - 8 * 86400000).toISOString(),
    endDate: new Date(Date.now() + 82 * 86400000).toISOString(),
    status: 'active',
    paymentMethod: 'fawry',
    transactionRef: 'FW-44912',
    pricePaid: 59,
  },
];

interface SubscribeParams {
  planType: SubscriptionPlanType;
  subjectId?: string;
  yearLevel?: YearLevel;
  paymentMethod: 'vodafone_cash' | 'instapay' | 'fawry' | 'card' | 'admin_grant' | 'code';
  transactionRef?: string;
  pricePaid: number;
}

interface SubscriptionContextType {
  plans: SubscriptionPlan[];
  paymentSettings: PaymentSettings;
  userSubscriptions: UserSubscription[];
  allSubscriptions: UserSubscription[];
  activationCodes: ActivationCode[];
  subjectPricing: Record<string, SubjectPriceConfig>;
  // Access checkers
  hasAccessToSubject: (subjectId: string) => boolean;
  hasFullAccess: () => boolean;
  getActiveSubscriptionForSubject: (subjectId: string) => UserSubscription | null;
  getSubjectPrice: (subjectId: string) => number;
  getSubjectFreeTrialCount: (subjectId: string) => number;
  // Student actions
  subscribeUser: (params: SubscribeParams) => Promise<{ success: boolean; message: string }>;
  redeemCode: (codeString: string) => { success: boolean; message: string };
  // Admin actions
  updatePlanPrice: (planId: string, price: number, originalPrice?: number) => void;
  togglePlanActive: (planId: string) => void;
  updatePaymentSettings: (settings: Partial<PaymentSettings>) => void;
  updateSubjectPrice: (subjectId: string, customPrice: number) => void;
  updateSubjectFreeTrialCount: (subjectId: string, count: number) => void;
  grantSubscription: (subData: {
    userEmail: string;
    userName: string;
    planType: SubscriptionPlanType;
    subjectId?: string;
    yearLevel?: YearLevel;
    durationDays: number;
  }) => void;
  revokeSubscription: (subscriptionId: string) => void;
  extendSubscription: (subscriptionId: string, extraDays: number) => void;
  createActivationCode: (codeData: Omit<ActivationCode, 'usedCount'>) => void;
  deleteActivationCode: (codeString: string) => void;
  toggleActivationCode: (codeString: string) => void;
  resetToDefaults: () => void;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);

  // States
  const [plans, setPlans] = useState<SubscriptionPlan[]>(DEFAULT_PLANS);
  const [paymentSettings, setPaymentSettings] = useState<PaymentSettings>(DEFAULT_PAYMENT_SETTINGS);
  const [allSubscriptions, setAllSubscriptions] = useState<UserSubscription[]>(INITIAL_DEMO_SUBSCRIPTIONS);
  const [activationCodes, setActivationCodes] = useState<ActivationCode[]>(DEFAULT_ACTIVATION_CODES);
  const [subjectPricing, setSubjectPricing] = useState<Record<string, SubjectPriceConfig>>({});

  // Initialize from localStorage on mount
  useEffect(() => {
    try {
      const storedPlans = localStorage.getItem('med_sub_plans');
      if (storedPlans) setPlans(JSON.parse(storedPlans));

      const storedPayment = localStorage.getItem('med_payment_settings');
      if (storedPayment) {
        try {
          const parsed = JSON.parse(storedPayment);
          if (parsed.supportWhatsApp === '01098765432' || !parsed.supportWhatsApp) {
            parsed.supportWhatsApp = '01015662284';
            localStorage.setItem('med_payment_settings', JSON.stringify(parsed));
          }
          setPaymentSettings(parsed);
        } catch {
          setPaymentSettings(DEFAULT_PAYMENT_SETTINGS);
        }
      }

      const storedSubs = localStorage.getItem('med_all_subscriptions');
      if (storedSubs) {
        try {
          const parsed = JSON.parse(storedSubs);
          if (Array.isArray(parsed) && parsed.length >= 5) {
            setAllSubscriptions(parsed);
          } else {
            setAllSubscriptions(INITIAL_DEMO_SUBSCRIPTIONS);
            localStorage.setItem('med_all_subscriptions', JSON.stringify(INITIAL_DEMO_SUBSCRIPTIONS));
          }
        } catch {
          setAllSubscriptions(INITIAL_DEMO_SUBSCRIPTIONS);
        }
      }

      const storedCodes = localStorage.getItem('med_activation_codes');
      if (storedCodes) {
        try {
          const parsed = JSON.parse(storedCodes);
          if (Array.isArray(parsed) && parsed.some((c: any) => c.code === 'WELCOME100')) {
            setActivationCodes(parsed);
          } else {
            setActivationCodes(DEFAULT_ACTIVATION_CODES);
            localStorage.setItem('med_activation_codes', JSON.stringify(DEFAULT_ACTIVATION_CODES));
          }
        } catch {
          setActivationCodes(DEFAULT_ACTIVATION_CODES);
        }
      }

      const storedPricing = localStorage.getItem('med_subject_pricing');
      if (storedPricing) setSubjectPricing(JSON.parse(storedPricing));
    } catch (e) {
      console.error('Error loading subscription state from localStorage', e);
    }
    setMounted(true);
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem('med_sub_plans', JSON.stringify(plans));
      localStorage.setItem('med_payment_settings', JSON.stringify(paymentSettings));
      localStorage.setItem('med_all_subscriptions', JSON.stringify(allSubscriptions));
      localStorage.setItem('med_activation_codes', JSON.stringify(activationCodes));
      localStorage.setItem('med_subject_pricing', JSON.stringify(subjectPricing));
    } catch (e) {
      console.error('Error saving subscription state to localStorage', e);
    }
  }, [plans, paymentSettings, allSubscriptions, activationCodes, subjectPricing, mounted]);

  // Current logged in user's active subscriptions
  const userSubscriptions = useMemo(() => {
    if (!user) return [];
    const now = new Date().toISOString();
    return allSubscriptions.filter(
      (sub) =>
        (sub.userId === user.id || (user.email && sub.userEmail.toLowerCase() === user.email.toLowerCase())) &&
        sub.status === 'active' &&
        sub.endDate >= now
    );
  }, [allSubscriptions, user]);

  // Get subject price
  const getSubjectPrice = useCallback(
    (subjectId: string): number => {
      if (subjectPricing[subjectId]?.customPrice !== undefined) {
        return subjectPricing[subjectId].customPrice!;
      }
      const singlePlan = plans.find((p) => p.type === 'single_subject');
      return singlePlan ? singlePlan.price : 59;
    },
    [subjectPricing, plans]
  );

  // Get free trial count for subject (default 5 questions free)
  const getSubjectFreeTrialCount = useCallback(
    (subjectId: string): number => {
      return subjectPricing[subjectId]?.freeTrialQuestionsCount ?? 5;
    },
    [subjectPricing]
  );

  // Check if current user has access to a subject
  const hasAccessToSubject = useCallback(
    (subjectId: string): boolean => {
      // Admin has full access
      if (user?.role === 'admin' || (user as any)?.isAdmin || user?.email?.toLowerCase() === 'alihassanofficial911@gmail.com') return true;
      if (!user) return false;

      const subObj = getSubjectById(subjectId);
      const now = new Date().toISOString();

      return userSubscriptions.some((sub) => {
        if (sub.status !== 'active' || sub.endDate < now) return false;

        // 1. All-access monthly pass
        if (sub.planType === 'monthly_all') return true;

        // 2. Academic year pass
        if (sub.planType === 'yearly_year' && subObj && sub.yearLevel === subObj.yearLevel) {
          return true;
        }

        // 3. Single subject pass
        if (sub.planType === 'single_subject' && sub.subjectId === subjectId) {
          return true;
        }

        return false;
      });
    },
    [user, userSubscriptions]
  );

  // Check if current user has platform full access
  const hasFullAccess = useCallback((): boolean => {
    if (user?.role === 'admin' || (user as any)?.isAdmin || user?.email?.toLowerCase() === 'alihassanofficial911@gmail.com') return true;
    if (!user) return false;
    const now = new Date().toISOString();
    return userSubscriptions.some(
      (sub) => sub.status === 'active' && sub.planType === 'monthly_all' && sub.endDate >= now
    );
  }, [user, userSubscriptions]);

  // Find active subscription for subject
  const getActiveSubscriptionForSubject = useCallback(
    (subjectId: string): UserSubscription | null => {
      const subObj = getSubjectById(subjectId);
      const now = new Date().toISOString();

      const matched = userSubscriptions.find((sub) => {
        if (sub.status !== 'active' || sub.endDate < now) return false;
        if (sub.planType === 'monthly_all') return true;
        if (sub.planType === 'yearly_year' && subObj && sub.yearLevel === subObj.yearLevel) return true;
        if (sub.planType === 'single_subject' && sub.subjectId === subjectId) return true;
        return false;
      });

      return matched || null;
    },
    [userSubscriptions]
  );

  // Student subscribes to a plan
  const subscribeUser = useCallback(
    async (params: SubscribeParams): Promise<{ success: boolean; message: string }> => {
      const now = new Date();
      let durationDays = 30;

      if (params.planType === 'monthly_all') durationDays = 30;
      else if (params.planType === 'yearly_year') durationDays = 365;
      else if (params.planType === 'single_subject') durationDays = 90;

      const endDate = new Date(now.getTime() + durationDays * 86400000);
      const subId = 'sub-' + Date.now();

      const subjectObj = params.subjectId ? getSubjectById(params.subjectId) : undefined;

      let planTitleAr = 'اشتراك';
      if (params.planType === 'monthly_all') {
        planTitleAr = 'الباقة الشهرية الشاملة';
      } else if (params.planType === 'yearly_year') {
        planTitleAr = `باقة الفرقة ${params.yearLevel || 1} السنوية`;
      } else if (params.planType === 'single_subject') {
        planTitleAr = `كورس ${subjectObj?.nameAr || params.subjectId}`;
      }

      const newSub: UserSubscription = {
        id: subId,
        userId: user?.id || 'guest-' + Date.now(),
        userName: user?.name || 'طالب جديد',
        userEmail: user?.email || 'student@med.eg',
        planType: params.planType,
        planTitleAr,
        subjectId: params.subjectId,
        subjectNameAr: subjectObj?.nameAr,
        yearLevel: params.yearLevel,
        startDate: now.toISOString(),
        endDate: endDate.toISOString(),
        status: 'active',
        paymentMethod: params.paymentMethod,
        transactionRef: params.transactionRef || 'DEMO-AUTO-' + Math.floor(100000 + Math.random() * 900000),
        pricePaid: params.pricePaid,
      };

      setAllSubscriptions((prev) => [newSub, ...prev]);

      return {
        success: true,
        message: 'تم تفعيل الاشتراك بنجاح! جميع الأسئلة والامتحانات مفتوحة الآن.',
      };
    },
    [user]
  );

  // Redeem promo / activation code
  const redeemCode = useCallback(
    (codeString: string): { success: boolean; message: string } => {
      const cleanCode = codeString.trim().toUpperCase();
      const codeItem = activationCodes.find(
        (c) => c.code.toUpperCase() === cleanCode && c.isActive
      );

      if (!codeItem) {
        return { success: false, message: 'كود التفعيل غير صحيح أو منتهي الصلاحية.' };
      }

      if (codeItem.maxUses && codeItem.usedCount >= codeItem.maxUses) {
        return { success: false, message: 'لقد تم استنفاد الحد الأقصى لاستخدام هذا الكود.' };
      }

      // Check date expiry if set
      if (codeItem.expiresAt && new Date(codeItem.expiresAt) < new Date()) {
        return { success: false, message: 'عذراً، انتهت صلاحية هذا الكود.' };
      }

      // If 100% discount, activate subscription immediately
      if (codeItem.discountPercent >= 100) {
        const now = new Date();
        const endDate = new Date(now.getTime() + codeItem.durationDays * 86400000);
        const subId = 'sub-code-' + Date.now();
        const subjectObj = codeItem.subjectId ? getSubjectById(codeItem.subjectId) : undefined;

        let planTitle = 'اشتراك كود تفعيل';
        if (codeItem.planType === 'monthly_all') planTitle = 'الباقة الشهرية الشاملة (هدية)';
        else if (codeItem.planType === 'yearly_year') planTitle = `باقة الفرقة ${codeItem.yearLevel || 1} (هدية)`;
        else if (codeItem.planType === 'single_subject') planTitle = `كورس ${subjectObj?.nameAr || codeItem.subjectId} (هدية)`;

        const newSub: UserSubscription = {
          id: subId,
          userId: user?.id || 'user-' + Date.now(),
          userName: user?.name || 'طالب بكود تفعيل',
          userEmail: user?.email || 'doctor@med.eg',
          planType: codeItem.planType,
          planTitleAr: planTitle,
          subjectId: codeItem.subjectId,
          subjectNameAr: subjectObj?.nameAr,
          yearLevel: codeItem.yearLevel,
          startDate: now.toISOString(),
          endDate: endDate.toISOString(),
          status: 'active',
          paymentMethod: 'code',
          transactionRef: cleanCode,
          pricePaid: 0,
        };

        setAllSubscriptions((prev) => [newSub, ...prev]);

        // Increment used count
        setActivationCodes((prev) =>
          prev.map((c) => (c.code === codeItem.code ? { ...c, usedCount: c.usedCount + 1 } : c))
        );

        return {
          success: true,
          message: `مبروك! تم تفعيل "${planTitle}" بنجاح لمدة ${codeItem.durationDays} يوم.`,
        };
      } else {
        // Discount percentage
        return {
          success: true,
          message: `تم تطبيق خصم ${codeItem.discountPercent}% بنجاح!`,
        };
      }
    },
    [activationCodes, user]
  );

  // Admin: Update Plan Price
  const updatePlanPrice = useCallback((planId: string, price: number, originalPrice?: number) => {
    setPlans((prev) =>
      prev.map((p) => (p.id === planId ? { ...p, price, originalPrice: originalPrice ?? p.originalPrice } : p))
    );
  }, []);

  // Admin: Toggle Plan Active
  const togglePlanActive = useCallback((planId: string) => {
    setPlans((prev) => prev.map((p) => (p.id === planId ? { ...p, isActive: !p.isActive } : p)));
  }, []);

  // Admin: Update Payment Settings
  const updatePaymentSettings = useCallback((settings: Partial<PaymentSettings>) => {
    setPaymentSettings((prev) => ({ ...prev, ...settings }));
  }, []);

  // Admin: Update Subject Custom Price
  const updateSubjectPrice = useCallback((subjectId: string, customPrice: number) => {
    setSubjectPricing((prev) => ({
      ...prev,
      [subjectId]: {
        ...(prev[subjectId] || { freeTrialQuestionsCount: 5 }),
        subjectId,
        customPrice,
      },
    }));
  }, []);

  // Admin: Update Subject Free Trial Count
  const updateSubjectFreeTrialCount = useCallback((subjectId: string, count: number) => {
    setSubjectPricing((prev) => ({
      ...prev,
      [subjectId]: {
        ...(prev[subjectId] || { subjectId }),
        freeTrialQuestionsCount: Math.max(0, count),
      },
    }));
  }, []);

  // Admin: Grant Subscription to a Student
  const grantSubscription = useCallback(
    (subData: {
      userEmail: string;
      userName: string;
      planType: SubscriptionPlanType;
      subjectId?: string;
      yearLevel?: YearLevel;
      durationDays: number;
    }) => {
      const now = new Date();
      const endDate = new Date(now.getTime() + subData.durationDays * 86400000);
      const subjectObj = subData.subjectId ? getSubjectById(subData.subjectId) : undefined;

      let planTitleAr = 'اشتراك ممنوح من الإدارة';
      if (subData.planType === 'monthly_all') planTitleAr = 'الباقة الشهرية الشاملة (منحة إدارية)';
      else if (subData.planType === 'yearly_year') planTitleAr = `باقة الفرقة ${subData.yearLevel || 1} (منحة إدارية)`;
      else if (subData.planType === 'single_subject') planTitleAr = `كورس ${subjectObj?.nameAr || subData.subjectId} (منحة)`;

      const newSub: UserSubscription = {
        id: 'sub-admin-' + Date.now(),
        userId: 'student-' + Math.floor(1000 + Math.random() * 9000),
        userName: subData.userName,
        userEmail: subData.userEmail,
        planType: subData.planType,
        planTitleAr,
        subjectId: subData.subjectId,
        subjectNameAr: subjectObj?.nameAr,
        yearLevel: subData.yearLevel,
        startDate: now.toISOString(),
        endDate: endDate.toISOString(),
        status: 'active',
        paymentMethod: 'admin_grant',
        transactionRef: 'ADMIN-DIRECT',
        pricePaid: 0,
      };

      setAllSubscriptions((prev) => [newSub, ...prev]);
    },
    []
  );

  // Admin: Revoke Subscription
  const revokeSubscription = useCallback((subscriptionId: string) => {
    setAllSubscriptions((prev) =>
      prev.map((sub) => (sub.id === subscriptionId ? { ...sub, status: 'canceled' } : sub))
    );
  }, []);

  // Admin: Extend Subscription
  const extendSubscription = useCallback((subscriptionId: string, extraDays: number) => {
    setAllSubscriptions((prev) =>
      prev.map((sub) => {
        if (sub.id !== subscriptionId) return sub;
        const currentEnd = new Date(sub.endDate > new Date().toISOString() ? sub.endDate : new Date());
        const newEnd = new Date(currentEnd.getTime() + extraDays * 86400000);
        return {
          ...sub,
          status: 'active',
          endDate: newEnd.toISOString(),
        };
      })
    );
  }, []);

  // Admin: Create Activation Code
  const createActivationCode = useCallback((codeData: Omit<ActivationCode, 'usedCount'>) => {
    setActivationCodes((prev) => [
      {
        ...codeData,
        code: codeData.code.trim().toUpperCase(),
        usedCount: 0,
      },
      ...prev,
    ]);
  }, []);

  // Admin: Delete Activation Code
  const deleteActivationCode = useCallback((codeString: string) => {
    setActivationCodes((prev) => prev.filter((c) => c.code !== codeString));
  }, []);

  // Admin: Toggle Activation Code
  const toggleActivationCode = useCallback((codeString: string) => {
    setActivationCodes((prev) =>
      prev.map((c) => (c.code === codeString ? { ...c, isActive: !c.isActive } : c))
    );
  }, []);

  // Reset to default settings
  const resetToDefaults = useCallback(() => {
    setPlans(DEFAULT_PLANS);
    setPaymentSettings(DEFAULT_PAYMENT_SETTINGS);
    setActivationCodes(DEFAULT_ACTIVATION_CODES);
    setSubjectPricing({});
    localStorage.removeItem('med_sub_plans');
    localStorage.removeItem('med_payment_settings');
    localStorage.removeItem('med_activation_codes');
    localStorage.removeItem('med_subject_pricing');
  }, []);

  return (
    <SubscriptionContext.Provider
      value={{
        plans,
        paymentSettings,
        userSubscriptions,
        allSubscriptions,
        activationCodes,
        subjectPricing,
        hasAccessToSubject,
        hasFullAccess,
        getActiveSubscriptionForSubject,
        getSubjectPrice,
        getSubjectFreeTrialCount,
        subscribeUser,
        redeemCode,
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
        resetToDefaults,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
}
