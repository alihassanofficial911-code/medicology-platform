'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import {
  Search,
  Sparkles,
  ArrowRight,
  X,
  Zap,
  Brain,
  BookOpen,
  Layers,
  Home,
  BarChart3,
  User,
  CreditCard,
  AlertCircle,
  Target,
  Lock,
  Compass,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useContent } from '@/context/ContentContext';
import { isActiveLotusDepartment } from '@/lib/data/lotusAppliedHealth';

type ItemCategory = 'navigation' | 'topic' | 'subject' | 'chapter';

interface SearchResultItem {
  id: string;
  category: ItemCategory;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  summaryAr: string;
  summaryEn: string;
  keywords: string;
  href: string;
  badgeAr: string;
  badgeEn: string;
  icon: string | React.ReactNode;
  subjectId?: string;
  chapterId?: string;
  quizHref?: string;
  flashcardsHref?: string;
  questionCount?: number;
  isLotus?: boolean;
  requiresVerification?: boolean;
}

interface HighYieldTopic {
  id: string;
  track: 'medicine' | 'applied_health_lotus';
  subjectId: string;
  chapterId?: string;
  flashcardSubjectId?: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  keywords: string;
  icon: string;
}

// Curated concise high-yield clinical reference summaries (zero paid questions, zero fake Lotus items)
const HIGH_YIELD_TOPICS: HighYieldTopic[] = [
  {
    id: 'topic-dka',
    track: 'medicine',
    subjectId: 'internal-medicine',
    flashcardSubjectId: 'internal_medicine',
    titleAr: 'الحماض الكيتوني السكري (DKA)',
    titleEn: 'Diabetic Ketoacidosis (DKA)',
    summaryAr:
      'الخطوة الأولى دائماً المحاليل الوريدية (Normal Saline)، ثم التحقق من البوتاسيوم (K+ > 3.3 mEq/L) قبل بدء الإنسولين الوريدي لتجنب هبوط البوتاسيوم القاتل.',
    summaryEn:
      'First step is always IV Normal Saline resuscitation. Verify serum K+ > 3.3 mEq/L before starting IV insulin to prevent lethal hypokalemia and arrhythmia.',
    keywords: 'dka diabetic ketoacidosis kussmaul insulin potassium acidosis سكري حماض كيتوني باطنة',
    icon: '🩸',
  },
  {
    id: 'topic-heart-failure',
    track: 'medicine',
    subjectId: 'internal-medicine',
    flashcardSubjectId: 'cardiology',
    titleAr: 'فشل القلب الاحتقاني (Heart Failure)',
    titleEn: 'Heart Failure & GDMT',
    summaryAr:
      'الأدوية التي تقلل الوفيات في HFrEF: مثبطات ACEi/ARNI، حاصرات بيتا المختارة (Carvedilol/Metoprolol/Bisoprolol)، مضادات الألدوستيرون، وSGLT2i.',
    summaryEn:
      'Mortality-reducing GDMT in HFrEF: ACEi/ARNI, evidence-based Beta-Blockers, MRAs (Spironolactone), and SGLT2 inhibitors. Loop diuretics relieve congestion.',
    keywords: 'heart failure hfref cardiology dyspnea edema s3 gallop acei arni فشل القلب قلب باطنة',
    icon: '❤️',
  },
  {
    id: 'topic-brachial-plexus',
    track: 'medicine',
    subjectId: 'anatomy',
    flashcardSubjectId: 'anatomy',
    titleAr: 'الضفيرة العضدية (Brachial Plexus)',
    titleEn: 'Brachial Plexus (C5–T1) & Nerve Injuries',
    summaryAr:
      'إصابة الجذع العلوي (C5–C6) تسبب شلل Erb-Duchenne (وضعية النادل)، بينما إصابة الجذع السفلي (C8–T1) تسبب شلل Klumpke ومخلب اليد.',
    summaryEn:
      'Upper trunk injury (C5–C6) yields Erb-Duchenne palsy ("waiter\'s tip"); lower trunk injury (C8–T1) yields Klumpke palsy with claw hand and Horner syndrome.',
    keywords: 'brachial plexus erb klumpke radial median ulnar anatomy nerve الضفيرة العضدية تشريح أعصاب',
    icon: '🦴',
  },
  {
    id: 'topic-warfarin-heparin',
    track: 'medicine',
    subjectId: 'pharmacology',
    flashcardSubjectId: 'pharmacology',
    titleAr: 'مضادات التخثر: الوارفارين والهيبارين',
    titleEn: 'Anticoagulants: Warfarin vs. Heparin',
    summaryAr:
      'الهيبارين يُتابع بـ aPTT ويُعكس بـ Protamine Sulfate، أما الوارفارين فيُتابع بـ PT/INR ويُعكس بفيتامين K ومركب PCC في النزيف الحاد.',
    summaryEn:
      'Heparin activates Antithrombin III (monitor aPTT; reverse with Protamine). Warfarin inhibits VKORC1 (monitor PT/INR; reverse with Vitamin K + PCC).',
    keywords: 'warfarin heparin anticoagulant inr ptt protamine vitamin k pharmacology فارما أدوية تخثر',
    icon: '💊',
  },
  {
    id: 'topic-appendicitis',
    track: 'medicine',
    subjectId: 'general-surgery',
    flashcardSubjectId: 'surgery',
    titleAr: 'التهاب الزائدة الدودية الحاد (Appendicitis)',
    titleEn: 'Acute Appendicitis & Classic Signs',
    summaryAr:
      'ألم حشوي حول السرة (T10) ينتقل للحفرة الحرقفية اليمنى (McBurney point) مع علامة Rovsing وPsoas؛ العلاج الجراحي العاجل مع المضاد الحيوي.',
    summaryEn:
      'Periumbilical visceral pain (T10) migrating to McBurney point in RLQ with Rovsing & Psoas signs. Prompt appendectomy with perioperative antibiotics.',
    keywords: 'appendicitis mcburney rovsing rlq surgery abdomen جراحة زائدة دودية',
    icon: '🔪',
  },
  {
    id: 'topic-kawasaki',
    track: 'medicine',
    subjectId: 'pediatrics',
    flashcardSubjectId: 'pediatrics',
    titleAr: 'مرض كاواساكي (Kawasaki Disease)',
    titleEn: 'Kawasaki Disease (CRASH & Burn)',
    summaryAr:
      'حمى > 5 أيام + التهاب ملتحمة + لسان الفراولة + طفح وتقشر الأطراف. أخطر مضاعفاته تمدد الشرايين التاجية ويُعالج فوراً بـ IVIG والأسبرين.',
    summaryEn:
      'Fever >5 days + CRASH criteria (Conjunctivitis, Rash, Adenopathy, Strawberry tongue, Hand/foot swelling). Treat urgently with IVIG + Aspirin to prevent coronary aneurysms.',
    keywords: 'kawasaki pediatrics ivig aspirin coronary aneurysm strawberry tongue أطفال كاواساكي',
    icon: '👶',
  },
  {
    id: 'topic-preeclampsia',
    track: 'medicine',
    subjectId: 'obgyn',
    flashcardSubjectId: 'obstetrics',
    titleAr: 'تسمم الحمل والارتعاج (Preeclampsia / Eclampsia)',
    titleEn: 'Preeclampsia, Eclampsia & MgSO4 Toxicity',
    summaryAr:
      'كبريتات المغنيسيوم هي خط الوقاية والعلاج الأول للتشنجات؛ أول علامة لتسممه اختفاء المنعكسات الوترية (DTRs) وترياقه Calcium Gluconate 10%.',
    summaryEn:
      'IV MgSO4 is first-line for eclamptic seizures. Earliest sign of toxicity is loss of deep tendon reflexes; antidote is IV 10% Calcium Gluconate.',
    keywords: 'preeclampsia eclampsia mgso4 magnesium calcium gluconate obgyn نساء وتوليد حمل',
    icon: '🩺',
  },
  {
    id: 'topic-xray-physics',
    track: 'applied_health_lotus',
    subjectId: 'lum-rad-physics',
    titleAr: 'فيزياء الأشعة السينية وجودة الصورة',
    titleEn: 'X-Ray Physics, kVp & mAs Fundamentals',
    summaryAr:
      'يتحكم فرق الجهد (kVp) في طاقة الاختراق وتباين الصورة، بينما يتحكم تيار الأنبوب والزمن (mAs) في كمية الفوتونات وكثافة التعريض مع تطبيق مبدأ ALARA.',
    summaryEn:
      'Tube voltage (kVp) governs beam penetration and image contrast, while tube current-time (mAs) controls photon quantity and exposure under ALARA safety principles.',
    keywords: 'x-ray physics kvp mas alara radiation radiology فيزياء أشعة اللوتس تباين',
    icon: '☢️',
  },
  {
    id: 'topic-ct-mri-safety',
    track: 'applied_health_lotus',
    subjectId: 'lum-rad-safety',
    titleAr: 'الوقاية الإشعاعية وسلامة التصوير الطبي',
    titleEn: 'Radiation Protection & Imaging Safety',
    summaryAr:
      'المبادئ الثلاثة للحماية من الإشعاع المؤين: تقليل الزمن (Time)، زيادة المسافة (Distance)، واستخدام الدروع الرصاصية الواقية (Shielding) ومقياس الجرعة TLD.',
    summaryEn:
      'Core cardinal rules of ionizing radiation protection: minimize Time, maximize Distance (inverse-square law), use lead Shielding, and monitor with TLD dosimeters.',
    keywords: 'radiation protection safety shielding tld dosimeter mri ct radiology وقاية إشعاعية أشعة',
    icon: '🛡️',
  },
];

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const router = useRouter();
  const { language } = useLanguage();
  const { user, isLoggedIn } = useAuth();
  const { subjects, countsBySubject } = useContent();
  const isAr = language === 'ar';

  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mounted, setMounted] = useState(() => typeof document !== 'undefined');

  const isAdmin = user?.role === 'admin';
  const isLotusUser = user?.facultyType === 'applied_health_lotus';
  const isVerifiedLotus = isAdmin || (isLotusUser && user?.verificationStatus === 'verified');
  const isUnverifiedLotus = isLotusUser && !isAdmin && user?.verificationStatus !== 'verified';
  const activeTrack: 'medicine' | 'applied_health_lotus' = isLotusUser
    ? 'applied_health_lotus'
    : 'medicine';

  useEffect(() => {
    if (!mounted) setMounted(true);
  }, [mounted]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      const raf = requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isOpen]);

  // Escape handler
  useEffect(() => {
    if (!isOpen) return;
    const handleGlobalEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleGlobalEsc);
    return () => window.removeEventListener('keydown', handleGlobalEsc);
  }, [isOpen, onClose]);

  // Strictly track-isolated subjects for the current user
  const trackSubjects = useMemo(() => {
    if (isAdmin) return subjects;
    if (isLotusUser) {
      return subjects.filter(
        (s) =>
          s.facultyType === 'applied_health_lotus' &&
          (!s.departmentId ||
            s.departmentId === 'shared' ||
            isActiveLotusDepartment(s.departmentId) ||
            (isVerifiedLotus && s.departmentId === user?.departmentId))
      );
    }
    return subjects.filter((s) => (s.facultyType || 'medicine') === 'medicine');
  }, [subjects, isAdmin, isLotusUser, isVerifiedLotus, user?.departmentId]);

  // Build master track-isolated command items
  const allSearchItems = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];

    // 1. Core Quick Navigation
    const navItems: SearchResultItem[] = [
      {
        id: 'nav-dashboard',
        category: 'navigation',
        titleAr: 'الرئيسية (Dashboard)',
        titleEn: 'Dashboard & Home',
        subtitleAr: 'نظرة عامة وسؤال اليوم واستكمال المذاكرة',
        subtitleEn: 'Overview, daily clinical question & quick resume',
        summaryAr: 'الصفحة الرئيسية لمنصة Medicology مع سؤال اليوم التفاعلي والوصول السريع لمسارك الدراسي.',
        summaryEn: 'Medicology home hub with interactive daily clinical case and direct access to your track.',
        keywords: 'home dashboard main الرئيسية البداية لوحة',
        href: '/',
        badgeAr: 'تنقل سريع',
        badgeEn: 'Navigate',
        icon: <Home className="w-4 h-4" />,
      },
      {
        id: 'nav-subjects',
        category: 'navigation',
        titleAr: 'المواد الدراسية (Subjects)',
        titleEn: 'Subjects & Courses',
        subtitleAr: isLotusUser
          ? 'مقررات تكنولوجيا العلوم الصحية — جامعة اللوتس'
          : 'مقررات الطب البشري والفرقة الدراسية',
        subtitleEn: isLotusUser
          ? 'Applied Health Sciences courses — Lotus University'
          : 'Human Medicine courses organized by academic year',
        summaryAr: 'استعرض جميع المواد والشباتر المتاحة في مسارك الحالي وتابع نسبة إنجازك في كل مقرر.',
        summaryEn: 'Browse all subjects and chapters available in your track and monitor your completion rate.',
        keywords: 'subjects courses modules curriculum المواد المقررات المنهج',
        href: isLotusUser ? '/subjects?faculty=applied_health_lotus' : '/subjects',
        badgeAr: 'تنقل سريع',
        badgeEn: 'Navigate',
        icon: <BookOpen className="w-4 h-4" />,
      },
      {
        id: 'nav-quiz',
        category: 'navigation',
        titleAr: 'منشئ الاختبارات (Quiz)',
        titleEn: 'Custom Quiz & Board Mocks',
        subtitleAr: 'اختبار مخصص، وضع تدريب أو امتحان، ومحاكيات EMLE/USMLE',
        subtitleEn: 'Custom practice, timed exams, and EMLE/USMLE mock blocks',
        summaryAr: 'أنشئ جلسة تدريب أو امتحان موقوت حسب المادة والباب ومستوى الصعوبة مع شروحات تفصيلية.',
        summaryEn: 'Configure a custom practice or timed exam session by subject, chapter, and difficulty.',
        keywords: 'quiz exam test practice mock اختبار كويز امتحان تدريب',
        href: '/quiz',
        badgeAr: 'تنقل سريع',
        badgeEn: 'Navigate',
        icon: <Zap className="w-4 h-4" />,
      },
      {
        id: 'nav-weak-areas',
        category: 'navigation',
        titleAr: 'تدريب نقاط الضعف الذكي (15 سؤالاً)',
        titleEn: 'Smart Weak-Areas Adaptive Quiz (15 Qs)',
        subtitleAr: 'توليد تلقائي من أخطائك وأقل الشباتر دقة في مسارك',
        subtitleEn: 'Auto-targeted questions from your mistakes and weakest chapters',
        summaryAr: 'خوارزمية تكيفية تحلل سجل محاولاتك وتبني جلسة مركزة من 15 سؤالاً لرفع دقتك بسرعة.',
        summaryEn: 'Adaptive engine analyzes your real attempt history to build a focused 15-question drill.',
        keywords: 'weak areas adaptive smart quiz mistakes نقاط الضعف ذكي تكيف أخطاء',
        href: '/quiz?tab=weak_areas',
        badgeAr: 'كويز ذكي',
        badgeEn: 'Adaptive',
        icon: <Target className="w-4 h-4" />,
        quizHref: '/quiz?tab=weak_areas',
      },
      {
        id: 'nav-flashcards',
        category: 'navigation',
        titleAr: 'البطاقات الذكية (Flashcards)',
        titleEn: '3D Smart Flashcards',
        subtitleAr: 'الاستدعاء النشط واللآلئ السريرية عالية العائد',
        subtitleEn: 'Active recall & high-yield clinical pearls',
        summaryAr: 'راجع بطاقاتك المحفوظة واللآلئ الإكلينيكية المختصرة بنظام الاستدعاء النشط والتكرار المتباعد.',
        summaryEn: 'Review saved flashcards and high-yield clinical pearls with active recall controls.',
        keywords: 'flashcards pearls spaced repetition cards بطاقات فلاش كارد مراجعة',
        href: '/flashcards',
        badgeAr: 'تنقل سريع',
        badgeEn: 'Navigate',
        icon: <Brain className="w-4 h-4" />,
        flashcardsHref: '/flashcards',
      },
      {
        id: 'nav-analytics',
        category: 'navigation',
        titleAr: 'التحليلات والإحصائيات (Analytics)',
        titleEn: 'Analytics & Performance Stats',
        subtitleAr: 'تحليل الدقة، تطور النتائج، ولوحة شرف الكليات',
        subtitleEn: 'Accuracy charts, score trends, and school rankings',
        summaryAr: 'تابع منحنى تقدمك ودقتك في كل مادة واكتشف نقاط القوة والضعف بخطط مذاكرة ذكية.',
        summaryEn: 'Track score trends, per-subject accuracy, and personalized study recommendations.',
        keywords: 'analytics stats progress chart accuracy إحصائيات تحليلات تقدم أداء',
        href: '/stats',
        badgeAr: 'تنقل سريع',
        badgeEn: 'Navigate',
        icon: <BarChart3 className="w-4 h-4" />,
      },
      {
        id: 'nav-account',
        category: 'navigation',
        titleAr: isLoggedIn ? 'حسابي والأجهزة (Account)' : 'تسجيل الدخول (Account)',
        titleEn: isLoggedIn ? 'Account & Academic Profile' : 'Sign In / Account',
        subtitleAr: 'الملف الأكاديمي، الجامعة، والأجهزة النشطة',
        subtitleEn: 'Academic profile, track settings & active sessions',
        summaryAr: 'إدارة ملفك الأكاديمي ومسارك الجامعي وجلسات الأجهزة الموثّقة.',
        summaryEn: 'Manage your academic profile, faculty track, and authorized device sessions.',
        keywords: 'account profile settings devices login حسابي ملف شخصي أجهزة تسجيل',
        href: isLoggedIn ? '/account' : '/login',
        badgeAr: 'الحساب',
        badgeEn: 'Account',
        icon: <User className="w-4 h-4" />,
      },
      {
        id: 'nav-mistakes',
        category: 'navigation',
        titleAr: 'سجل الأخطاء (Mistakes)',
        titleEn: 'Mistakes Notebook',
        subtitleAr: 'إعادة مراجعة الأسئلة التي أخطأت فيها',
        subtitleEn: 'Re-practice missed questions with Leitner boxes',
        summaryAr: 'دفتر أخطاء مخصص لتكرار الأسئلة الصعبة حتى إتقانها الكامل.',
        summaryEn: 'Dedicated mistakes log for revisiting challenging items until mastery.',
        keywords: 'mistakes wrong errors review أخطاء سجل مراجعة',
        href: '/mistakes',
        badgeAr: 'أداة ذكية',
        badgeEn: 'Tool',
        icon: <AlertCircle className="w-4 h-4" />,
      },
      {
        id: 'nav-pricing',
        category: 'navigation',
        titleAr: 'الاشتراكات والأسعار (Pricing)',
        titleEn: 'Plans & Promo Codes',
        subtitleAr: 'الباقات الشهرية والسنوية وأكواد التفعيل',
        subtitleEn: 'Single-subject, yearly & all-access plans',
        summaryAr: 'تصفح باقات الاشتراك المتاحة وفعّل أكواد المنح والخصومات بسهولة.',
        summaryEn: 'Explore subscription plans or redeem promo activation codes.',
        keywords: 'pricing plans subscription promo code اشتراك أسعار باقات كود',
        href: '/pricing',
        badgeAr: 'اشتراكات',
        badgeEn: 'Pricing',
        icon: <CreditCard className="w-4 h-4" />,
      },
    ];
    items.push(...navItems);

    // 2. High-Yield Topics (track-isolated)
    const allowedTopics = isAdmin
      ? HIGH_YIELD_TOPICS
      : HIGH_YIELD_TOPICS.filter((t) => t.track === activeTrack);

    allowedTopics.forEach((topic) => {
      const matchedSubject = trackSubjects.find((s) => s.id === topic.subjectId);
      const isLotusTopic = topic.track === 'applied_health_lotus';
      const qCount = matchedSubject
        ? (countsBySubject[matchedSubject.id] ?? matchedSubject.questionCount ?? (isLotusTopic ? 0 : 300))
        : (isLotusTopic ? 0 : 300);

      items.push({
        id: topic.id,
        category: 'topic',
        titleAr: topic.titleAr,
        titleEn: topic.titleEn,
        subtitleAr: matchedSubject
          ? `ملخص سريع · ${matchedSubject.nameAr}`
          : isLotusTopic
          ? 'ملخص سريع · العلوم الصحية التطبيقية'
          : 'ملخص إكلينيكي عالي العائد',
        subtitleEn: matchedSubject
          ? `High-Yield Topic · ${matchedSubject.nameEn}`
          : isLotusTopic
          ? 'High-Yield Topic · Applied Health'
          : 'High-Yield Clinical Topic',
        summaryAr: topic.summaryAr,
        summaryEn: topic.summaryEn,
        keywords: topic.keywords,
        href: matchedSubject ? `/subjects/${matchedSubject.id}` : '/subjects',
        badgeAr: 'ملخص سريع',
        badgeEn: 'Topic',
        icon: topic.icon,
        subjectId: matchedSubject?.id || topic.subjectId,
        quizHref:
          matchedSubject && (!isLotusTopic || (isVerifiedLotus && qCount > 0))
            ? `/quiz?subject=${matchedSubject.id}&mode=practice`
            : undefined,
        flashcardsHref: topic.flashcardSubjectId
          ? `/flashcards?subject=${topic.flashcardSubjectId}`
          : '/flashcards',
        questionCount: qCount,
        isLotus: isLotusTopic,
        requiresVerification: isLotusTopic && isUnverifiedLotus,
      });
    });

    // 3. Subjects & Chapters (strictly filtered to current track)
    trackSubjects.forEach((s) => {
      const isLotusSub = s.facultyType === 'applied_health_lotus';
      const qCount = countsBySubject[s.id] ?? s.questionCount ?? (isLotusSub ? 0 : 300);
      const chapters = s.chapters || [];
      const canLaunchQuiz = !isLotusSub || (isVerifiedLotus && qCount > 0);

      items.push({
        id: `subject-${s.id}`,
        category: 'subject',
        titleAr: s.nameAr,
        titleEn: s.nameEn,
        subtitleAr: isLotusSub
          ? `جامعة اللوتس · الفرقة ${s.yearLevel} · ${chapters.length} وحدات${qCount > 0 ? ` · ${qCount} سؤال` : ''}`
          : `${s.yearLevel === 6 ? 'الامتياز وEMLE' : `الفرقة ${s.yearLevel}`} · ${chapters.length} أبواب · ${qCount}+ سؤال`,
        subtitleEn: isLotusSub
          ? `Lotus University · Year ${s.yearLevel} · ${chapters.length} Units${qCount > 0 ? ` · ${qCount} Qs` : ''}`
          : `${s.yearLevel === 6 ? 'Internship & EMLE' : `Year ${s.yearLevel}`} · ${chapters.length} Chapters · ${qCount}+ Qs`,
        summaryAr:
          s.description ||
          (isLotusSub
            ? `مقرر ${s.nameAr} ضمن كلية تكنولوجيا العلوم الصحية التطبيقية بجامعة اللوتس.`
            : `بنك أسئلة وشباتر مادة ${s.nameAr} مع شروحات سريرية تفصيلية وبطاقات مراجعة سريعة.`),
        summaryEn:
          s.descriptionEn ||
          (isLotusSub
            ? `${s.nameEn} course in Lotus University Applied Health Sciences.`
            : `Comprehensive ${s.nameEn} clinical question bank with structured rationales and flashcards.`),
        keywords: `${s.id} ${s.nameAr} ${s.nameEn} ${s.description || ''} ${s.descriptionEn || ''}`,
        href: `/subjects/${s.id}`,
        badgeAr: isLotusSub ? 'مقرر اللوتس' : 'مادة دراسية',
        badgeEn: isLotusSub ? 'Lotus Course' : 'Course',
        icon: s.icon || '📖',
        subjectId: s.id,
        quizHref: canLaunchQuiz ? `/quiz?subject=${s.id}&mode=practice` : undefined,
        flashcardsHref: isLotusSub ? '/flashcards' : `/flashcards?subject=${s.id}`,
        questionCount: qCount,
        isLotus: isLotusSub,
        requiresVerification: isLotusSub && isUnverifiedLotus,
      });

      chapters.forEach((ch) => {
        items.push({
          id: `chapter-${s.id}-${ch.id}`,
          category: 'chapter',
          titleAr: ch.nameAr,
          titleEn: ch.nameEn,
          subtitleAr: `باب ضمن ${s.nameAr}`,
          subtitleEn: `Chapter in ${s.nameEn}`,
          summaryAr: isLotusSub
            ? `باب "${ch.nameAr}" ضمن مقرر ${s.nameAr} (جامعة اللوتس). يمكنك فتح صفحة المقرر لتصفح المذكرات والأسئلة المتاحة.`
            : `تدريب مركز على باب "${ch.nameAr}" داخل مادة ${s.nameAr} مع شروحات فورية وبطاقات مراجعة مرتبطة.`,
          summaryEn: isLotusSub
            ? `"${ch.nameEn}" module under ${s.nameEn} (Lotus LUM). Open the course to inspect available notes and questions.`
            : `Focused clinical practice on "${ch.nameEn}" inside ${s.nameEn} with instant rationales and related flashcards.`,
          keywords: `${ch.id} ${ch.nameAr} ${ch.nameEn} ${s.nameAr} ${s.nameEn}`,
          href: canLaunchQuiz
            ? `/quiz?subject=${s.id}&chapter=${ch.id}&mode=practice`
            : `/subjects/${s.id}`,
          badgeAr: 'باب دراسي',
          badgeEn: 'Chapter',
          icon: <Layers className="w-4 h-4" />,
          subjectId: s.id,
          chapterId: ch.id,
          quizHref: canLaunchQuiz ? `/quiz?subject=${s.id}&chapter=${ch.id}&mode=practice` : undefined,
          flashcardsHref: isLotusSub ? '/flashcards' : `/flashcards?subject=${s.id}`,
          questionCount: qCount,
          isLotus: isLotusSub,
          requiresVerification: isLotusSub && isUnverifiedLotus,
        });
      });
    });

    return items;
  }, [trackSubjects, countsBySubject, isAdmin, isLotusUser, isVerifiedLotus, isUnverifiedLotus, isLoggedIn, activeTrack]);

  // Filtered results
  const filteredResults = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      const quickNav = allSearchItems.filter((it) => it.category === 'navigation').slice(0, 6);
      const quickTopics = allSearchItems.filter((it) => it.category === 'topic').slice(0, 3);
      const quickSubjects = allSearchItems.filter((it) => it.category === 'subject').slice(0, 3);
      return [...quickNav, ...quickTopics, ...quickSubjects];
    }

    const scored = allSearchItems
      .map((it) => {
        const ar = it.titleAr.toLowerCase();
        const en = it.titleEn.toLowerCase();
        const subAr = it.subtitleAr.toLowerCase();
        const subEn = it.subtitleEn.toLowerCase();
        const kw = it.keywords.toLowerCase();
        let score = 0;
        if (ar === q || en === q) score += 100;
        else if (ar.startsWith(q) || en.startsWith(q)) score += 60;
        else if (ar.includes(q) || en.includes(q)) score += 40;
        else if (subAr.includes(q) || subEn.includes(q)) score += 20;
        else if (kw.includes(q)) score += 15;
        return { it, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 16)
      .map((entry) => entry.it);

    return scored;
  }, [allSearchItems, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, filteredResults.length]);

  useEffect(() => {
    const el = itemRefs.current[selectedIndex];
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  const navigateTo = useCallback(
    (href: string) => {
      onClose();
      router.push(href);
    },
    [onClose, router]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredResults.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filteredResults.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredResults.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + filteredResults.length) % filteredResults.length);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const active = filteredResults[selectedIndex];
      if (active) {
        navigateTo(active.href);
      }
    }
  };

  const activeItem = filteredResults[selectedIndex] || filteredResults[0] || null;

  const suggestionPills = useMemo(() => {
    if (isLotusUser) {
      return isAr
        ? ['الأشعة', 'الوقاية الإشعاعية', 'فيزياء', 'البطاقات', 'الإحصائيات']
        : ['X-Ray', 'Radiation', 'Physics', 'Flashcards', 'Analytics'];
    }
    return ['DKA', 'Heart Failure', 'Brachial Plexus', 'Warfarin', 'Appendicitis', 'التشريح', 'فارما'];
  }, [isLotusUser, isAr]);

  if (!isOpen || !mounted || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-start justify-center pt-10 sm:pt-16 px-3 sm:px-4 bg-slate-950/70 backdrop-blur-md animate-fade-in"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isAr ? 'لوحة الأوامر والبحث الذكي' : 'Command Palette & Smart Search'}
        className="w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[86vh] animate-sleek-in"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        dir={isAr ? 'rtl' : 'ltr'}
      >
        {/* Top Search Input */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 gap-3">
          <Search className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0" />
          <input
            ref={inputRef}
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isLotusUser
                ? isAr
                  ? 'ابحث في مقررات جامعة اللوتس، الأبواب، أو انتقل سريعاً...'
                  : 'Search Lotus Applied Health courses, chapters, or jump to a page...'
                : isAr
                ? 'ابحث في المواد، الشباتر، الأمراض (مثل DKA, Heart Failure) أو انتقل لأي صفحة...'
                : 'Search courses, chapters, diseases (DKA, Heart Failure), or jump to a page...'
            }
            className="flex-1 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-sm sm:text-base outline-none font-medium"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              aria-label={isAr ? 'مسح البحث' : 'Clear search'}
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md hover:text-slate-800 dark:hover:text-white"
          >
            ESC
          </button>
        </div>

        {/* Track Badge + Suggestion Pills */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950/60 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/70 dark:border-teal-800/70 font-bold whitespace-nowrap shrink-0">
            <Compass className="w-3 h-3" />
            <span>
              {isAdmin
                ? isAr
                  ? 'كل المسارات (Admin)'
                  : 'All Tracks (Admin)'
                : isLotusUser
                ? isAr
                  ? 'مسار جامعة اللوتس'
                  : 'Lotus Track'
                : isAr
                ? 'مسار الطب البشري'
                : 'Medicine Track'}
            </span>
          </span>
          <span className="font-bold flex items-center gap-1 text-slate-400 whitespace-nowrap shrink-0">
            <Sparkles className="w-3 h-3 text-amber-500" />
          </span>
          {suggestionPills.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setQuery(tag);
                inputRef.current?.focus();
              }}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-slate-700 dark:text-slate-300 font-medium whitespace-nowrap transition-colors shrink-0"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Main Split Body: Results List + Quick Preview Pane */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-slate-200/80 dark:divide-slate-800">
          {/* Left / Start: Results List */}
          <div className="md:col-span-7 overflow-y-auto p-2 space-y-1 max-h-[42vh] md:max-h-[56vh]">
            {filteredResults.length === 0 ? (
              <div className="py-12 px-4 text-center">
                <div className="text-3xl mb-2">🔍</div>
                <p className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-1">
                  {isAr ? `لم نجد نتائج مطابقة لـ "${query}"` : `No matches found for "${query}"`}
                </p>
                <p className="text-xs text-slate-400">
                  {isAr
                    ? 'جرب البحث باسم مادة أو باب أو مرض أو صفحة (مثل: Flashcards, Quiz, Analytics)'
                    : 'Try searching a course, chapter, clinical topic, or page name'}
                </p>
              </div>
            ) : (
              filteredResults.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    onClick={() => navigateTo(item.href)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800/80 shadow-xs'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center text-base shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-teal-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {item.icon}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                            {isAr ? item.titleAr : item.titleEn}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {isAr ? item.subtitleAr : item.subtitleEn}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 ms-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
                          item.category === 'subject'
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                            : item.category === 'chapter'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : item.category === 'topic'
                            ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                            : 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
                        }`}
                      >
                        {isAr ? item.badgeAr : item.badgeEn}
                      </span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 text-slate-400 rtl:rotate-180 ${
                          isSelected ? 'text-teal-600 dark:text-teal-400' : ''
                        }`}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right / End: Quick Preview Card */}
          <div className="md:col-span-5 p-4 bg-slate-50/70 dark:bg-slate-950/40 flex flex-col justify-between gap-3">
            {activeItem ? (
              <>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-teal-600/10 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border border-teal-500/20 flex items-center justify-center text-xl shrink-0">
                      {activeItem.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300 mb-0.5">
                        {isAr ? `معاينة سريعة · ${activeItem.badgeAr}` : `Quick Preview · ${activeItem.badgeEn}`}
                      </span>
                      <h3 className="font-black text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                        {isAr ? activeItem.titleAr : activeItem.titleEn}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {isAr ? activeItem.subtitleAr : activeItem.subtitleEn}
                      </p>
                    </div>
                  </div>

                  {/* Concise Summary Box */}
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {isAr ? activeItem.summaryAr : activeItem.summaryEn}
                  </div>

                  {activeItem.requiresVerification && (
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-800 dark:text-amber-200 font-semibold">
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {isAr
                          ? 'يتطلب بدء الكويز اعتماد توثيق الهوية الجامعية أولاً.'
                          : 'University ID Verification is required before starting quizzes.'}
                      </span>
                    </div>
                  )}

                  {activeItem.isLotus && !activeItem.requiresVerification && activeItem.questionCount === 0 && (
                    <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-[11px] text-indigo-800 dark:text-indigo-200 font-semibold">
                      {isAr
                        ? 'يجري تحديث محتوى هذا المقرر وإضافة الأسئلة تباعاً — يمكنك استعراض صفحة المقرر.'
                        : 'Course content and questions are being updated progressively — open the course page.'}
                    </div>
                  )}
                </div>

                {/* Instant Action Buttons */}
                <div className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                  {activeItem.quizHref ? (
                    <button
                      type="button"
                      onClick={() => navigateTo(activeItem.quizHref!)}
                      className="w-full py-2.5 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>{isAr ? 'ابدأ كويز سريع' : 'Start Quick Quiz'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigateTo(activeItem.href)}
                      className="w-full py-2.5 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      <span>{isAr ? 'فتح الصفحة' : 'Open Page'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => navigateTo(activeItem.flashcardsHref || '/flashcards')}
                    className="w-full py-2 px-3 rounded-xl bg-white dark:bg-slate-900 hover:bg-purple-50 dark:hover:bg-purple-950/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/80 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <Brain className="w-3.5 h-3.5" />
                    <span>{isAr ? 'افتح الـ Flashcards المرتبطة' : 'Open Related Flashcards'}</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="my-auto text-center text-xs text-slate-400 py-8">
                {isAr ? 'اختر نتيجة لعرض معاينتها السريعة' : 'Select an item to preview'}
              </div>
            )}
          </div>
        </div>

        {/* Footer Keyboard Guide */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 font-mono text-[9px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded">
                ↑↓
              </kbd>
              <span>{isAr ? 'للتنقل' : 'Navigate'}</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 font-mono text-[9px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded">
                Enter ↵
              </kbd>
              <span>{isAr ? 'فتح' : 'Open'}</span>
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <kbd
                dir="ltr"
                className="px-1.5 py-0.5 font-mono text-[9px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded"
              >
                Ctrl+K
              </kbd>
              <span>{isAr ? 'فتح/إغلاق' : 'Toggle'}</span>
            </span>
          </div>
          <span className="hidden sm:inline text-slate-400 font-medium">
            {isAr ? 'Medicology Command Palette' : 'Medicology Command Palette'}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}
