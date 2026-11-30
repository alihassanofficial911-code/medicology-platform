'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  direction: 'rtl' | 'ltr';
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: (key: string, fallback?: string) => string;
}

const translations: Record<string, { ar: string; en: string }> = {
  // Navigation
  'app.name': { ar: 'Medicology', en: 'Medicology' },
  'app.slogan': { ar: 'المنصة الطبية الذكية وبنك الأسئلة الإكلينيكي', en: 'Smart Medical Platform & Clinical Vignettes Bank' },
  'nav.home': { ar: 'الرئيسية', en: 'Home' },
  'nav.subjects': { ar: 'المواد', en: 'Subjects' },
  'nav.stats': { ar: 'الإحصائيات', en: 'Statistics' },
  'nav.mistakes': { ar: 'سجل الأخطاء', en: 'Mistakes Log' },
  'nav.favorites': { ar: 'المفضلة', en: 'Favorites' },
  'nav.admin': { ar: 'الأدمن', en: 'Admin' },
  'nav.login': { ar: 'تسجيل الدخول', en: 'Login' },
  'nav.logout': { ar: 'تسجيل الخروج', en: 'Logout' },
  'nav.guest': { ar: 'زائر', en: 'Guest' },

  // Home Page
  'home.hero.title': { ar: '🏥 Medicology', en: '🏥 Medicology' },
  'home.hero.subtitle': { ar: 'المنصة الطبية الذكية وبنك الحالات الإكلينيكية لطلاب كليات الطب في مصر مع شروحات مفصلة', en: 'Smart clinical case vignettes and question bank for medical students in Egypt' },
  'home.hero.desc': { ar: 'تدرّب على أسئلة MCQ بنفس نظام الامتحانات، تابع مستواك، وحسّن أداءك مادة بمادة', en: 'Practice MCQs, track your strengths and weaknesses, and master every medical subject.' },
  'home.hero.start': { ar: 'ابدأ التدريب الآن 🚀', en: 'Start Practicing Now 🚀' },
  'home.hero.login': { ar: 'سجّل حسابك', en: 'Sign In / Register' },
  'home.stats.questions': { ar: 'سؤال تدريبي', en: 'Questions' },
  'home.stats.subjects': { ar: 'مادة دراسية', en: 'Subjects' },
  'home.stats.universities': { ar: 'سنوات دراسية', en: 'Academic Years' },
  'home.years.title': { ar: '🎓 اختر فرقتك الدراسية', en: '🎓 Select Academic Year' },
  'home.years.subtitle': { ar: 'اختر السنة الدراسية لعرض المواد المتاحة والبدء فوراً', en: 'Choose your academic year to view available courses and modules' },
  'home.features.title': { ar: '✨ مميزات المنصة', en: '✨ Platform Features' },
  'home.features.subtitle': { ar: 'أدوات متكاملة تساعدك تذاكر بذكاء وتحقق أعلى الدرجات', en: 'Integrated smart tools designed to help medical students excel' },

  // Modes
  'mode.practice': { ar: 'وضع التدريب', en: 'Practice Mode' },
  'mode.practice.desc': { ar: 'اعرف الإجابة والشرح فوراً بعد كل سؤال', en: 'Immediate explanations and references after every answer' },
  'mode.exam': { ar: 'وضع الامتحان', en: 'Exam Mode' },
  'mode.exam.desc': { ar: 'حاكي الامتحان الحقيقي بوقت محدد ونتيجة في النهاية', en: 'Timed simulation with complete final breakdown' },
  'feature.stats': { ar: 'تتبع التقدم', en: 'Performance Tracking' },
  'feature.stats.desc': { ar: 'إحصائيات ورسوم بيانية لمستواك في كل مادة', en: 'Interactive analytics and accuracy graphs per subject' },
  'feature.mistakes': { ar: 'سجل الأخطاء', en: 'Mistakes Archive' },
  'feature.mistakes.desc': { ar: 'راجع الأسئلة اللي غلطت فيها وحلها تاني', en: 'Revisit missed questions and master tricky concepts' },

  // Quiz setup
  'quiz.setup.title': { ar: '📝 إعداد الاختبار', en: '📝 Quiz Setup' },
  'quiz.setup.subtitle': { ar: 'خصّص اختبارك حسب رغبتك واحتياجك', en: 'Customize your session to focus on specific modules or topics' },
  'quiz.select.subject': { ar: 'المادة الدراسية', en: 'Subject' },
  'quiz.select.chapters': { ar: 'الأبواب والفصول (اختياري)', en: 'Chapters / Modules (Optional)' },
  'quiz.select.mode': { ar: 'وضع الاختبار', en: 'Quiz Mode' },
  'quiz.select.difficulty': { ar: 'مستوى الصعوبة', en: 'Difficulty' },
  'quiz.select.count': { ar: 'عدد الأسئلة', en: 'Question Count' },
  'quiz.select.time': { ar: 'المدة (بالدقائق)', en: 'Time Limit (Minutes)' },
  'quiz.available': { ar: 'الأسئلة المتاحة', en: 'Available Questions' },
  'quiz.start.practice': { ar: 'ابدأ التدريب', en: 'Start Practice' },
  'quiz.start.exam': { ar: 'ابدأ الامتحان', en: 'Start Exam' },
  'quiz.quick.practice': { ar: 'تدريب سريع', en: 'Quick Practice' },
  'quiz.comprehensive.exam': { ar: 'امتحان شامل', en: 'Full Exam' },

  // Difficulty
  'diff.all': { ar: 'الكل', en: 'All' },
  'diff.easy': { ar: 'سهل', en: 'Easy' },
  'diff.medium': { ar: 'متوسط', en: 'Medium' },
  'diff.hard': { ar: 'صعب', en: 'Hard' },

  // Quiz Session
  'session.question': { ar: 'السؤال', en: 'Question' },
  'session.of': { ar: 'من', en: 'of' },
  'session.finish': { ar: 'إنهاء', en: 'Finish' },
  'session.flag': { ar: 'علّم السؤال', en: 'Flag' },
  'session.explanation': { ar: 'الشرح الطبي', en: 'Medical Explanation' },
  'session.reference': { ar: 'المرجع الأكاديمي', en: 'Reference' },
  'session.next': { ar: 'التالي', en: 'Next' },
  'session.previous': { ar: 'السابق', en: 'Previous' },
  'session.submit': { ar: 'تسليم الاختبار', en: 'Submit Exam' },
  'session.confirm.finish': { ar: 'هل أنت متأكد من إنهاء الاختبار؟', en: 'Are you sure you want to finish?' },
  'session.unanswered.warning': { ar: 'لديك أسئلة متبقية بدون إجابة:', en: 'You still have unanswered questions:' },
  'session.toggle.navigator': { ar: 'لوحة التنقل بين الأسئلة', en: 'Question Navigator' },
  'session.correct': { ar: 'إجابة صحيحة! ✨', en: 'Correct Answer! ✨' },
  'session.wrong': { ar: 'إجابة خاطئة', en: 'Incorrect Answer' },

  // Results
  'results.title': { ar: '📊 نتيجة الاختبار', en: '📊 Quiz Results' },
  'results.score': { ar: 'الدرجة الكلية', en: 'Overall Score' },
  'results.correct': { ar: 'صحيح', en: 'Correct' },
  'results.wrong': { ar: 'خطأ', en: 'Wrong' },
  'results.unanswered': { ar: 'متروك', en: 'Unanswered' },
  'results.flagged': { ar: 'معلّم', en: 'Flagged' },
  'results.timeTaken': { ar: 'الوقت المستغرق', en: 'Time Taken' },
  'results.newQuiz': { ar: 'امتحان جديد', en: 'New Quiz' },
  'results.share': { ar: 'مشاركة النتيجة', en: 'Share Result' },
  'results.retryWrong': { ar: 'إعادة الأسئلة الخاطئة', en: 'Review Wrong Questions' },
  'results.backToSubject': { ar: 'العودة للمادة', en: 'Back to Subject' },
  'results.review': { ar: 'مراجعة جميع الأسئلة', en: 'Review All Questions' },

  // Common & UI
  'common.search': { ar: 'بحث...', en: 'Search...' },
  'common.filter': { ar: 'تصفية', en: 'Filter' },
  'common.all': { ar: 'الكل', en: 'All' },
  'common.loading': { ar: 'جاري التحميل...', en: 'Loading...' },
  'common.disclaimer': { ar: 'تنبيه: المحتوى الطبي في المنصة مخصص للأغراض التعليمية والتدريبية لطلاب الطب، وليس بديلاً عن الاستشارة الطبية المعتمدة.', en: 'Disclaimer: The medical content is intended solely for educational and training purposes for medical students and does not substitute professional medical advice.' },
  'common.language': { ar: 'English', en: 'العربية' },

  // Egyptian Medical Schools Leaderboard
  'stats.leaderboard.title': { ar: '🏆 لوحة شرف وتنافس كليات الطب المصرية', en: '🏆 Egyptian Medical Schools Leaderboard' },
  'stats.leaderboard.subtitle': { ar: 'منافسة أكاديمية حية وتصنيف أداء الطلاب بين كليات الطب المصرية', en: 'Live academic competition & performance ranking across Egyptian medical faculties' },
  'stats.leaderboard.tab.faculties': { ar: '🏛️ ترتيب الكليات', en: '🏛️ Medical Faculties Ranking' },
  'stats.leaderboard.tab.students': { ar: '🥇 أوائل الطلاب هذا الأسبوع', en: '🥇 Top Students This Week' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
  children,
  initialLang = 'en',
}: {
  children: React.ReactNode;
  initialLang?: Language;
}) {
  // Synchronous state initialization: prioritize initialLang (from SSR cookie), then DOM, then localStorage
  const [language, setLanguageState] = useState<Language>(() => {
    if (initialLang === 'ar' || initialLang === 'en') {
      return initialLang;
    }
    if (typeof document !== 'undefined') {
      const htmlLang = document.documentElement.getAttribute('lang');
      if (htmlLang === 'ar' || htmlLang === 'en') return htmlLang as Language;
      const match =
        document.cookie.match(/(?:^|;\s*)med_lang=([^;]+)/) ||
        document.cookie.match(/(?:^|;\s*)med-lang=([^;]+)/);
      if (match && (match[1] === 'ar' || match[1] === 'en')) return match[1] as Language;
      try {
        const localVal =
          localStorage.getItem('med_lang') ||
          localStorage.getItem('med-lang') ||
          localStorage.getItem('language');
        if (localVal === 'ar' || localVal === 'en') return localVal as Language;
      } catch {}
    }
    return 'en';
  });

  // Keep DOM attributes aligned on client
  useEffect(() => {
    applyDocumentLanguage(language);
  }, [language]);

  const applyDocumentLanguage = (lang: Language) => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title =
      lang === 'en'
        ? 'Medicology — Smart Medical Platform & Clinical Question Bank'
        : 'Medicology — المنصة الطبية الذكية وبنك الأسئلة الإكلينيكي';
  };

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('med_lang', lang);
      localStorage.setItem('med-lang', lang);
      document.cookie = `med_lang=${lang}; path=/; max-age=31536000; SameSite=Lax`;
      document.cookie = `med-lang=${lang}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {}
    applyDocumentLanguage(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next = prev === 'ar' ? 'en' : 'ar';
      try {
        localStorage.setItem('med_lang', next);
        localStorage.setItem('med-lang', next);
        document.cookie = `med_lang=${next}; path=/; max-age=31536000; SameSite=Lax`;
        document.cookie = `med-lang=${next}; path=/; max-age=31536000; SameSite=Lax`;
      } catch {}
      applyDocumentLanguage(next);
      return next;
    });
  }, []);

  const t = useCallback(
    (key: string, fallback?: string): string => {
      const entry = translations[key];
      if (entry) {
        return entry[language] || fallback || key;
      }
      return fallback || key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        direction: language === 'ar' ? 'rtl' : 'ltr',
        toggleLanguage,
        setLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
