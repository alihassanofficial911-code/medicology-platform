'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Trash2, BookOpen, ChevronDown, ChevronUp, Filter, Play, Clock, Sparkles, Brain, CheckCircle2, Printer, FileText } from 'lucide-react';
import { getFromStorage, saveToStorage, getDifficultyLabel, getDifficultyColor, cleanQuestionText } from '@/lib/utils';
import { getQuestionById, subjects } from '@/lib/sample-data';
import { Question } from '@/lib/types';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { getSpacedRepetitionItems, isItemDue } from '@/lib/spaced-repetition';
import ImageLightbox from '@/components/ui/ImageLightbox';
import QuestionNoteWidget from '@/components/quiz/QuestionNoteWidget';

interface ExamTrap {
  id: string;
  subjectNameAr: string;
  subjectNameEn: string;
  title: string;
  question: string;
  correctAnswerText: string;
  objective: string;
  explanation: string;
  mnemonic?: string;
}

const TOP_10_EXAM_TRAPS: ExamTrap[] = [
  {
    id: 'trap-1',
    subjectNameAr: 'الجراحة العامة',
    subjectNameEn: 'General Surgery',
    title: 'استرواح الصدر الضاغط (Tension Pneumothorax)',
    question: 'مريض مصاب في حادث سير يعاني من ضيق تنفس حاد، هبوط بالضغط (80/50)، انتفاخ أوردة الرقبة، وغياب أصوات التنفس في الجهة اليمنى مع انحراف القصبة الهوائية لليسار. ما هو الإجراء الفوري الأول؟',
    correctAnswerText: 'بزل إبري عاجل لتفريغ الهواء (Immediate Needle Decompression في الفضاء الوربي الثاني) قبل أي أشعة X-ray',
    objective: 'استرواح الصدر الضاغط تشخيص سريري بحت ومميت لا ينتظر الأشعة؛ البزل الإبري الفوري ينقذ حياة المريض ويتبعه أنبوب صدري.',
    explanation: 'تراكم الهواء تحت ضغط موجب يضغط على الوريد الأجوف ويعطل عودة الدم للقلب مسبباً صدمة انسدادية. البزل يحرر الضغط فوراً.',
    mnemonic: 'PNEUMO: Pressure, Neck veins, Unequal breath sounds, Mediastinal shift, Oxygen drop.',
  },
  {
    id: 'trap-2',
    subjectNameAr: 'الباطنة العامة',
    subjectNameEn: 'Internal Medicine',
    title: 'الحماض الكيتوني السكري (Diabetic Ketoacidosis - DKA)',
    question: 'شاب 21 عاماً مصاب بالسكري النوع الأول يحضر بغيبوبة جزئية وتنفس كوسماول، سكر الدم 480 mg/dL، وبيكربونات 11 mEq/L، وبوتاسيوم 3.1 mEq/L. ما هي الخطوة الأولى الإلزامية قبل بدء الإنسولين؟',
    correctAnswerText: 'إعطاء محاليل وريدية وتصحيح البوتاسيوم حتى يتجاوز 3.3 mEq/L قبل إعطاء الإنسولين الوريدي',
    objective: 'لا تبدأ الإنسولين في مريض DKA إذا كان البوتاسيوم أقل من 3.3 mEq/L لتجنب هبوط حاد قاتل في بوتاسيوم الدم وتوقف القلب المفاجئ.',
    explanation: 'الإنسولين يدخل البوتاسيوم بسرعة داخل الخلايا. إذا كان منخفضاً في البداية فإن هبوطه الإضافي يسبب اضطراب نظم قلبي مميت.',
    mnemonic: 'K-FIRST: Potassium before Insulin saves from Arrhythmia.',
  },
  {
    id: 'trap-3',
    subjectNameAr: 'طب الأطفال',
    subjectNameEn: 'Pediatrics',
    title: 'مرض كاواساكي (Kawasaki Disease)',
    question: 'طفل عمره 3 سنوات يعاني من حمى مستمرة منذ 6 أيام، احمرار ملتحمة غير صديدي، لسان الفراولة (Strawberry tongue)، وتورم واحمرار في اليدين والقدمين. ما هو العلاج الإلزامي للوقاية من تمدد الشرايين التاجية؟',
    correctAnswerText: 'الغلوبولين المناعي الوريدي (IVIG) بجرعة عالية بالتزامن مع الأسبرين (High-dose Aspirin)',
    objective: 'إعطاء IVIG مع الأسبرين خلال أول 10 أيام يقلل خطر تمدد الشرايين التاجية (Coronary Aneurysm) من 25% إلى أقل من 4%.',
    explanation: 'مرض كاواساكي هو الاستثناء الأساسي الذي يُعطى فيه الأسبرين للأطفال رغم خطر متلازمة راي، لأهميته الحيوية كمضاد للالتهاب والتخثر في الشرايين التاجية.',
    mnemonic: 'CRASH and Burn: Conjunctivitis, Rash, Adenopathy, Strawberry tongue, Hands/feet swelling + Burn (Fever >5 days).',
  },
  {
    id: 'trap-4',
    subjectNameAr: 'النساء والتوليد',
    subjectNameEn: 'OB/GYN',
    title: 'تسمم الحمل الشديد والارتعاج (Preeclampsia & Eclampsia)',
    question: 'حامل في الأسبوع 34 بضغط 165/110 وزلال بالبول +3 مع صداع شديد وزغللة بالعين. ما هو العقار المختار للوقاية من التشنجات الارتعاجية؟',
    correctAnswerText: 'كبريتات المغنيسيوم الوريدي (Magnesium Sulfate IV) كخط أول وليس مضادات الصرع التقليدية كالديازيبام',
    objective: 'كبريتات المغنيسيوم هي الدواء الذهبي رقم 1 عالمياً لمنع وعلاج تشنجات الارتعاج؛ ويجب مراقبة منعكس الركبة ومعدل التنفس وكمية البول.',
    explanation: 'ترياق سمية المغنيسيوم هو غلوكونات الكالسيوم (Calcium Gluconate 10%).',
    mnemonic: 'MAG: Muscle relaxant, Antidote is Calcium, Guard respirations & patellar reflex.',
  },
  {
    id: 'trap-5',
    subjectNameAr: 'علم الأدوية',
    subjectNameEn: 'Pharmacology',
    title: 'سمية الديجوكسين ونقص البوتاسيوم (Digoxin Toxicity)',
    question: 'مريض فشل قلب يتناول ديجوكسين وفوروسيميد، يحضر بغثيان واضطراب في الرؤية برؤية هالات صفراء وخضراء (Xanthopsia). ما هو المحفز الأكثر شيوعاً لسمية الديجوكسين؟',
    correctAnswerText: 'نقص بوتاسيوم الدم (Hypokalemia) الناتج عن مدر البول الحلقي',
    objective: 'نقص البوتاسيوم يزيد من ارتباط الديجوكسين بمضخة Na+/K+ ATPase مما يضاعف سميته حتى لو كان مستوى الدواء بالدم طبيعياً.',
    explanation: 'الديجوكسين يتنافس مع البوتاسيوم على نفس موقع الارتباط، لذا نقص البوتاسيوم يفتح المجال للديجوكسين للتأثير المفرط.',
    mnemonic: 'Low K+ makes Digoxin OK to bind too tight!',
  },
  {
    id: 'trap-6',
    subjectNameAr: 'علم الأمراض',
    subjectNameEn: 'Pathology',
    title: 'أنواع النخر النسيجي (Types of Necrosis)',
    question: 'مريض سكتة دماغية إقفارية حادة أدت إلى احتشاء فص مخي كامل. ما هو نوع النخر المتوقع في أنسجة المخ مقارنة بالأعضاء الأخرى؟',
    correctAnswerText: 'نخر تميعي (Liquefactive Necrosis) وليس نخر تجلطي',
    objective: 'احتشاء أنسجة الجهاز العصبي المركزي يؤدي دائماً إلى نخر تميعي (Liquefactive) نظراً لغنى الدماغ بالدهون والإنزيمات المحللة.',
    explanation: 'كل أعضاء الجسم الصلبة كالكلى والقلب يحدث فيها نخر تجلطي عند نقص التروية، بينما الدماغ هو الاستثناء بنخر تميعي.',
    mnemonic: 'Brain melts like Liquid (Liquefactive Necrosis).',
  },
  {
    id: 'trap-7',
    subjectNameAr: 'طب الأطفال',
    subjectNameEn: 'Pediatrics',
    title: 'انغلاف الأمعاء (Intussusception)',
    question: 'رضيع عمره 8 أشهر يحضر بنوبات بكاء دوري حاد وثني الركبتين نحو البطن، مع خروج براز يشبه هلام الكشمش (Red Currant Jelly Stool). ما هو الفحص التشخيصي والعلاجي الأولي؟',
    correctAnswerText: 'سونار البطن للتشخيص (علامة الهدف Target Sign) والحقنة الشرجية الهوائية للعلاج (Air Enema)',
    objective: 'الحقنة الشرجية الهوائية أو بالمادة المتباينة تحت المراقبة الإشعاعية تعتبر تشخيصية وعلاجية في 80-90% من الحالات غير المنفجرة.',
    explanation: 'تجنب الجراحة الفورية إلا في حالة وجود علامات انثقاب معوي أو التهاب بريتوني حاد.',
    mnemonic: 'Target sign on US -> Blow air to fix (Air enema).',
  },
  {
    id: 'trap-8',
    subjectNameAr: 'الجراحة العامة',
    subjectNameEn: 'General Surgery',
    title: 'التهاب الزائدة الدودية أثناء الحمل (Appendicitis in Pregnancy)',
    question: 'حامل في الثلث الأخير تعاني من ألم بطني حاد وحرارة، أين يتركز الألم الكلاسيكي للزائدة في الثلث الأخير من الحمل؟',
    correctAnswerText: 'في الربع العلوي الأيمن من البطن (Right Upper Quadrant) بسبب إزاحة الرحم النامي للزائدة للأعلى',
    objective: 'ألم الزائدة في الثلث الأخير يهاجر إلى الربع العلوي الأيمن وقد يُشخص خطأً كالتهاب مرارة حاد، والسونار هو الفحص الأولي الآمن.',
    explanation: 'كبر حجم الرحم يدفع الأعور والزائدة للأعلى والخارج باتجاه الربع العلوي الأيمن.',
    mnemonic: 'Baby pushes appendix UP to the RUQ.',
  },
  {
    id: 'trap-9',
    subjectNameAr: 'طب العيون',
    subjectNameEn: 'Ophthalmology',
    title: 'الجلوكوما الحادة مغلقة الزاوية (Acute Angle-Closure Glaucoma)',
    question: 'سيدة 60 عاماً تشكو من ألم مفاجئ وشديد في العين مع صداع ورؤية هالات ملونة حول الأضواء، وتوسع حدقة العين وتصلب المقلة. ما هو الإجراء الممنوع تماماً؟',
    correctAnswerText: 'إعطاء قطرات توسيع الحدقة (Mydriatics كالأتوربين) لأنها تغلق زاوية التصريف بالكامل وتسبب عمى سريعاً',
    objective: 'ممنوع استخدام قطرات توسيع الحدقة في زاوية العين الضيقة؛ العلاج الطارئ خافضات ضغط العين وتضييق الحدقة بالبيلوكاربين.',
    explanation: 'العلاج يشمل أسيتازولاميد وريدي، بيلوكاربين موضعي، وتيمولول، يليها ثقب قزحية بالليزر (Laser Iridotomy).',
    mnemonic: 'Never dilate a shallow eye!',
  },
  {
    id: 'trap-10',
    subjectNameAr: 'علم وظائف الأعضاء',
    subjectNameEn: 'Physiology',
    title: 'تنظيم الترشيح الكبيبي الكلوي (Renal GFR Regulation)',
    question: 'ما هو تأثير تضييق الشريين الصادر (Efferent Arteriole Constriction) على ضغط الشعيرات ومعدل الترشيح GFR والكسر الترشيحي FF؟',
    correctAnswerText: 'زيادة ضغط الشعيرات الكبيبية، وزيادة معدل الترشيح GFR، وزيادة الكسر الترشيحي (Filtration Fraction)',
    objective: 'الأنغيوتنسين 2 يضيق الشريين الصادر ليحافظ على معدل الترشيح GFR في حالات نقص تروية الكلى.',
    explanation: 'تضييق مخرج الكبيبة يحبس الدم داخلها فيرفع الضغط الهيدروستاتيكي ويزيد الترشيح الكبيبي.',
    mnemonic: 'Efferent squeeze = Exit blocked = Pressure rises.',
  },
];

export default function MistakesPage() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [mistakeIds, setMistakeIds] = useState<string[]>(() => getFromStorage<string[]>('mistakes', []));
  const [filterSubject, setFilterSubject] = useState('all');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [filterBox, setFilterBox] = useState<'all' | 'due' | '1' | '2' | '3' | '4'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isPrintingTraps, setIsPrintingTraps] = useState(false);

  // Sync with live Supabase database for authenticated students
  useEffect(() => {
    fetch('/api/stats/progress')
      .then((r) => r.json())
      .then((data) => {
        if (data?.mistakes && Array.isArray(data.mistakes) && data.mistakes.length > 0) {
          setMistakeIds((prev) => Array.from(new Set([...prev, ...data.mistakes])));
        }
      })
      .catch(() => {});
  }, []);

  const spacedItems = useMemo(() => getSpacedRepetitionItems(), [mistakeIds]);

  const dueCount = useMemo(() => {
    return mistakeIds.filter((id) => {
      const item = spacedItems[id];
      return !item || isItemDue(item);
    }).length;
  }, [mistakeIds, spacedItems]);

  const box1Count = useMemo(() => mistakeIds.filter((id) => (spacedItems[id]?.box || 1) === 1).length, [mistakeIds, spacedItems]);
  const box2Count = useMemo(() => mistakeIds.filter((id) => spacedItems[id]?.box === 2).length, [mistakeIds, spacedItems]);
  const box3Count = useMemo(() => mistakeIds.filter((id) => spacedItems[id]?.box === 3).length, [mistakeIds, spacedItems]);
  const box4Count = useMemo(() => mistakeIds.filter((id) => spacedItems[id]?.box === 4).length, [mistakeIds, spacedItems]);

  const mistakeQuestions = useMemo(() => {
    let questions = mistakeIds
      .map((id) => getQuestionById(id))
      .filter((q): q is Question => q !== undefined);

    if (filterSubject !== 'all') {
      questions = questions.filter((q) => q.subjectId === filterSubject);
    }
    if (filterDifficulty !== 'all') {
      questions = questions.filter((q) => q.difficulty === filterDifficulty);
    }
    if (filterBox === 'due') {
      questions = questions.filter((q) => {
        const item = spacedItems[q.id];
        return !item || isItemDue(item);
      });
    } else if (filterBox !== 'all') {
      const targetBox = parseInt(filterBox);
      questions = questions.filter((q) => (spacedItems[q.id]?.box || 1) === targetBox);
    }
    return questions;
  }, [mistakeIds, filterSubject, filterDifficulty, filterBox, spacedItems]);

  const removeFromMistakes = (questionId: string) => {
    const updated = mistakeIds.filter((id) => id !== questionId);
    setMistakeIds(updated);
    saveToStorage('mistakes', updated);
  };

  const handlePrintReviewNotes = (trapsOnly: boolean = false) => {
    setIsPrintingTraps(trapsOnly);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const letterMap = language === 'ar' ? ['أ', 'ب', 'ج', 'د', 'هـ', 'و'] : ['A', 'B', 'C', 'D', 'E', 'F'];
  const todayFormatted = new Date().toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      {/* ============================================================== */}
      {/* PRINTABLE REVIEW NOTES (Visible ONLY when printing / Save as PDF) */}
      {/* ============================================================== */}
      <div id="printable-review-notes" className="hidden print:block text-slate-900 bg-white p-8 font-sans leading-relaxed">
        {/* Academic Print Header */}
        <div className="border-b-2 border-teal-600 pb-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-2xl shadow-sm">
                🩺
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-teal-800">
                  {language === 'ar'
                    ? 'مذكرة مراجعة الأخطاء الطبية (Mistakes & Pearls Revision Sheet)'
                    : 'Medical Mistakes & Pearls Revision Sheet'}
                </h1>
                <p className="text-xs text-slate-600 mt-0.5 font-medium">
                  {language === 'ar'
                    ? 'منصة Medicology الطبية الذكية — معايير EMLE & USMLE'
                    : 'Medicology — Comprehensive EMLE & USMLE High-Yield Clinical Review'}
                </p>
              </div>
            </div>
            <div className="text-left text-xs text-slate-600 font-mono">
              <div className="font-bold text-slate-900">{user?.name || (language === 'ar' ? 'طالب منصة Medicology' : 'Medicology Medical Student')}</div>
              <div className="text-slate-500">{todayFormatted}</div>
              <div className="text-teal-700 font-bold">
                {isPrintingTraps || mistakeQuestions.length === 0
                  ? (language === 'ar' ? 'أهم 10 فخاخ امتحانية شائعة' : 'Top 10 High-Yield Exam Traps')
                  : (language === 'ar' ? `${mistakeQuestions.length} سؤال إكلينيكي من سجل الأخطاء` : `${mistakeQuestions.length} Mistakes in Review Log`)}
              </div>
            </div>
          </div>
        </div>

        {/* Printable Items */}
        {isPrintingTraps || mistakeQuestions.length === 0 ? (
          <div className="space-y-6">
            <div className="bg-amber-50 border border-amber-300 rounded-lg p-3 text-xs text-amber-900 mb-4">
              <strong>{language === 'ar' ? '⚡ تنبيه إكلينيكي هام:' : '⚡ High-Yield Clinical Note:'}</strong>{' '}
              {language === 'ar'
                ? 'تم استخراج هذه النقاط العشر الذهبية من أكثر الأسئلة تكراراً وإيقاعاً في امتحانات مزاولة المهنة (EMLE) والبورد والـ USMLE.'
                : 'These 10 high-yield concepts are the most frequently tested clinical traps on EMLE and USMLE Step 1/2 CK.'}
            </div>

            {TOP_10_EXAM_TRAPS.map((trap, index) => (
              <div key={trap.id} className="p-4 rounded-xl border border-slate-300 bg-white break-inside-avoid shadow-none space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-teal-700 border-b border-slate-200 pb-1.5">
                  <span>
                    #{index + 1} • {language === 'ar' ? trap.subjectNameAr : trap.subjectNameEn} — {trap.title}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-teal-100 text-teal-800">High-Yield Pearl</span>
                </div>

                <div className="text-xs text-slate-900 font-bold leading-normal">
                  <strong>{language === 'ar' ? 'الحالة السريرية / السؤال:' : 'Clinical Vignette:'}</strong> {trap.question}
                </div>

                <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-300 text-xs text-emerald-900 font-bold flex items-start gap-1.5">
                  <span className="text-emerald-600 font-black">✓</span>
                  <div>
                    <span>{language === 'ar' ? 'الإجابة والتصرف الطبي الصحيح:' : 'Correct Management / Answer:'}</span>{' '}
                    <span className="text-emerald-800 underline">{trap.correctAnswerText}</span>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-blue-50 border border-blue-200 text-[11px] text-blue-900 leading-relaxed">
                  <strong className="text-blue-800">{language === 'ar' ? '🎯 الخلاصة الامتحانية (Educational Objective):' : '🎯 Educational Objective:'}</strong>{' '}
                  {trap.objective}
                </div>

                <div className="text-[11px] text-slate-700 leading-relaxed">
                  <strong>{language === 'ar' ? '💡 الشرح السريري:' : '💡 Rationale:'}</strong> {trap.explanation}
                </div>

                {trap.mnemonic && (
                  <div className="text-[10px] font-mono text-purple-900 bg-purple-50 p-1.5 rounded border border-purple-200">
                    <strong>🧠 Mnemonic:</strong> {trap.mnemonic}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {mistakeQuestions.map((q, index) => {
              const item = spacedItems[q.id];
              const sub = subjects.find((s) => s.id === q.subjectId);
              const correctOpt = q.options[q.correctAnswer] || '';
              return (
                <div key={q.id} className="p-4 rounded-xl border border-slate-300 bg-white break-inside-avoid shadow-none space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-teal-800 border-b border-slate-200 pb-1.5">
                    <span>
                      #{index + 1} • {language === 'ar' ? sub?.nameAr || q.subjectId : sub?.nameEn || q.subjectId}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {language === 'ar' ? `الصندوق ${item?.box || 1} في المراجعة المتباعدة` : `Leitner Box ${item?.box || 1}`}
                    </span>
                  </div>

                  <div className="text-xs text-slate-900 font-bold leading-normal">
                    {q.text}
                  </div>

                  <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-300 text-xs text-emerald-900 font-bold flex items-start gap-1.5">
                    <span className="text-emerald-600 font-black">✓</span>
                    <div>
                      <span>{language === 'ar' ? 'الإجابة الصحيحة:' : 'Correct Answer:'}</span>{' '}
                      <span className="text-emerald-800 underline">{correctOpt}</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-700 leading-relaxed">
                    <strong>{language === 'ar' ? '💡 الشرح الطبي المعتمد:' : '💡 Explanation:'}</strong> {q.explanation}
                  </div>

                  {(q.educationalObjective || q.educationalObjectiveAr || q.educationalObjectiveEn) && (
                    <div className="p-2 rounded-lg bg-blue-50 border border-blue-200 text-[11px] text-blue-900 leading-relaxed">
                      <strong className="text-blue-800">
                        {language === 'ar' ? '🎯 الخلاصة الامتحانية (Educational Objective):' : '🎯 Educational Objective:'}
                      </strong>{' '}
                      {language === 'ar' ? (q.educationalObjective || q.educationalObjectiveAr || q.educationalObjectiveEn) : (q.educationalObjectiveEn || q.educationalObjective || q.educationalObjectiveAr)}
                    </div>
                  )}

                  {q.mnemonic && (
                    <div className="text-[10px] font-mono text-purple-900 bg-purple-50 p-1.5 rounded border border-purple-200">
                      <strong>🧠 وسيلة الحفظ (Mnemonic):</strong> {q.mnemonic}
                    </div>
                  )}

                  {q.reference && (
                    <div className="text-[10px] text-slate-500">
                      📚 {language === 'ar' ? 'المرجع:' : 'Reference:'} {q.reference}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Print Footer */}
        <div className="border-t border-slate-300 pt-3 mt-8 text-center text-[10px] text-slate-500">
          {language === 'ar'
            ? 'تم إنشاء هذا المستند تلقائياً من منصة Medicology — https://medicology-eg.vercel.app'
            : 'Generated automatically from Medicology — https://medicology-eg.vercel.app'}
        </div>
      </div>

      {/* ============================================================== */}
      {/* INTERACTIVE PAGE UI (Hidden when printing via print:hidden)     */}
      {/* ============================================================== */}
      <div className="max-w-3xl mx-auto px-4 py-8 print:hidden">
        {/* Header with Export PDF Button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
              <span>❌</span>
              <span>{language === 'ar' ? 'سجل الأخطاء والمراجعة المتباعدة' : 'Mistakes & Spaced Repetition'}</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">
              {language === 'ar'
                ? 'نظام لايتنر (Leitner System): الأسئلة الصعبة تتكرر يومياً، ثم بعد 3 و7 أيام حتى تصل لمرحلة الإتقان.'
                : 'Leitner Spaced Repetition: Tricky questions repeat daily, then 3 & 7 days until permanently mastered.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handlePrintReviewNotes(mistakeQuestions.length === 0)}
            className="w-full sm:w-auto btn-primary py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            title={language === 'ar' ? 'تصدير كمذكرة مراجعة ليلة الامتحان PDF' : 'Export as PDF Review Notes'}
          >
            <Printer className="w-4 h-4" />
            <span>
              {language === 'ar'
                ? mistakeQuestions.length > 0
                  ? '🖨️ تصدير أخطائي كمذكرة مراجعة (PDF)'
                  : '🖨️ طباعة أهم 10 فخاخ امتحانية (PDF)'
                : mistakeQuestions.length > 0
                ? '🖨️ Export Mistakes Revision Sheet (PDF)'
                : '🖨️ Export Top 10 High-Yield Traps (PDF)'}
            </span>
          </button>
        </div>

        {/* Empty State Card if 0 mistakes */}
        {mistakeIds.length === 0 ? (
          <div className="card p-8 text-center border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 shadow-sm my-6">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">
              {language === 'ar' ? 'ما عندكش أخطاء مسجلة حالياً!' : 'No Mistakes Recorded Yet!'}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto mb-6">
              {language === 'ar'
                ? 'رائع جداً! استمر في حل الأسئلة، وأي حالة إكلينيكية تخطئ فيها ستُحفظ هنا تلقائياً بنظام التكرار المتباعد لتثبيتها في الذاكرة.'
                : 'Great job! Keep practicing; any missed clinical case will be tracked here with Leitner Spaced Repetition for long-term retention.'}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/subjects" className="btn-primary py-2.5 px-5 rounded-xl font-bold text-sm inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>{language === 'ar' ? 'ابدأ التدريب على المواد' : 'Start Practice'}</span>
              </Link>
              <button
                type="button"
                onClick={() => handlePrintReviewNotes(true)}
                className="py-2.5 px-5 rounded-xl font-bold text-sm border border-teal-500 text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/40 inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{language === 'ar' ? 'طباعة أهم 10 فخاخ امتحانية شائعة (PDF)' : 'Print Top 10 High-Yield Exam Traps'}</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Leitner Box Status Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <button
                onClick={() => setFilterBox(filterBox === '1' ? 'all' : '1')}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  filterBox === '1'
                    ? 'border-red-500 bg-red-50 dark:bg-red-950/40 ring-2 ring-red-400'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="text-xs text-slate-500 font-bold mb-1">
                  {language === 'ar' ? '📦 الصندوق 1 (يومي)' : 'Box 1 (Daily)'}
                </div>
                <div className="text-2xl font-black text-red-600">{box1Count}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{language === 'ar' ? 'تكرار بعد 24 ساعة' : 'Interval: 1 Day'}</div>
              </button>

              <button
                onClick={() => setFilterBox(filterBox === '2' ? 'all' : '2')}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  filterBox === '2'
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 ring-2 ring-amber-400'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="text-xs text-slate-500 font-bold mb-1">
                  {language === 'ar' ? '📦 الصندوق 2 (3 أيام)' : 'Box 2 (3 Days)'}
                </div>
                <div className="text-2xl font-black text-amber-600">{box2Count}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{language === 'ar' ? 'صح مرة واحدة' : '1 Correct streak'}</div>
              </button>

              <button
                onClick={() => setFilterBox(filterBox === '3' ? 'all' : '3')}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  filterBox === '3'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 ring-2 ring-blue-400'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="text-xs text-slate-500 font-bold mb-1">
                  {language === 'ar' ? '📦 الصندوق 3 (أسبوع)' : 'Box 3 (Weekly)'}
                </div>
                <div className="text-2xl font-black text-blue-600">{box3Count}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{language === 'ar' ? 'صح مرتين' : '2 Correct streak'}</div>
              </button>

              <button
                onClick={() => setFilterBox(filterBox === '4' ? 'all' : '4')}
                className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  filterBox === '4'
                    ? 'border-green-500 bg-green-50 dark:bg-green-950/40 ring-2 ring-green-400'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="text-xs text-slate-500 font-bold mb-1 flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-green-500" />
                  <span>{language === 'ar' ? 'تم الإتقان ✨' : 'Mastered ✨'}</span>
                </div>
                <div className="text-2xl font-black text-green-600">{box4Count}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{language === 'ar' ? 'صح 3 مرات متتالية' : '3+ Correct streak'}</div>
              </button>
            </div>

            {/* Due Today Quick Practice Banner */}
            {dueCount > 0 && (
              <div className="card p-4 mb-6 bg-gradient-to-r from-red-500 to-amber-500 text-white flex items-center justify-between gap-4 rounded-2xl shadow-md">
                <div className="flex items-center gap-3">
                  <Brain className="w-8 h-8 text-white flex-shrink-0 animate-bounce" />
                  <div>
                    <h3 className="font-bold text-sm">
                      {language === 'ar'
                        ? `جلسة مراجعة متباعدة لليوم: ${dueCount} سؤال مستحق المراجعة`
                        : `Due for Review Today: ${dueCount} questions ready`}
                    </h3>
                    <p className="text-[11px] text-white/90">
                      {language === 'ar'
                        ? 'حل الأسئلة المستحقة اليوم ينقلها إلى الصندوق التالي ويثبتها في الذاكرة طويلة الأمد.'
                        : 'Solving due questions advances them to higher retention boxes.'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setFilterBox('due')}
                  className="px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-xs whitespace-nowrap shadow hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {language === 'ar' ? 'عرض المستحق ⚡' : 'View Due ⚡'}
                </button>
              </div>
            )}

            {/* Filters Bar */}
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">{language === 'ar' ? 'كل المواد' : 'All Subjects'}</option>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.icon} {language === 'ar' ? s.nameAr : s.nameEn}
                  </option>
                ))}
              </select>

              <select
                value={filterDifficulty}
                onChange={(e) => setFilterDifficulty(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">{language === 'ar' ? 'كل الصعوبات' : 'All Difficulties'}</option>
                <option value="easy">{language === 'ar' ? 'سهل' : 'Easy'}</option>
                <option value="medium">{language === 'ar' ? 'متوسط' : 'Medium'}</option>
                <option value="hard">{language === 'ar' ? 'صعب' : 'Hard'}</option>
              </select>

              <select
                value={filterBox}
                onChange={(e) => setFilterBox(e.target.value as any)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">{language === 'ar' ? 'كل الصناديق' : 'All Retention Boxes'}</option>
                <option value="due">{language === 'ar' ? 'مستحق المراجعة الآن' : 'Due for Review Today'}</option>
                <option value="1">{language === 'ar' ? 'الصندوق 1 (يومي)' : 'Box 1 (Daily)'}</option>
                <option value="2">{language === 'ar' ? 'الصندوق 2 (3 أيام)' : 'Box 2 (3 Days)'}</option>
                <option value="3">{language === 'ar' ? 'الصندوق 3 (أسبوع)' : 'Box 3 (Weekly)'}</option>
                <option value="4">{language === 'ar' ? 'تم الإتقان (14 يوم)' : 'Mastered (14 Days)'}</option>
              </select>
            </div>

            {/* Practice Filtered Button */}
            {mistakeQuestions.length > 0 && (
              <Link
                href={`/quiz?subject=${mistakeQuestions[0].subjectId}&mode=practice`}
                className="btn-primary w-full text-center py-3 mb-6 flex items-center justify-center gap-2 block shadow-md font-bold"
              >
                <Play className="w-5 h-5" />
                {language === 'ar'
                  ? `تدريب سريع على هذه الأسئلة (${mistakeQuestions.length} سؤال)`
                  : `Practice Filtered Questions (${mistakeQuestions.length})`}
              </Link>
            )}

            {/* Questions List */}
            <div className="space-y-4">
              {mistakeQuestions.map((q) => {
                const isExpanded = expandedId === q.id;
                const subject = subjects.find((s) => s.id === q.subjectId);
                const item = spacedItems[q.id];

                const qText = cleanQuestionText(
                  (language === 'en' ? (q.question_en || q.textEn) : (q.question_ar || q.textAr)) || q.text
                );
                const qOptions = (language === 'en' ? (q.options_en || q.optionsEn) : (q.options_ar || q.optionsAr)) || q.options;
                const qExplanation = (language === 'en' ? (q.explanation_en || q.explanationEn) : (q.explanation_ar || q.explanationAr)) || q.explanation;
                const isEn = language === 'en' || /^[A-Za-z0-9]/.test(qText.trim());
                const itemLetterMap = isEn || language !== 'ar' ? ['A', 'B', 'C', 'D', 'E', 'F'] : ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

                return (
                  <div
                    key={q.id}
                    dir={isEn ? 'ltr' : 'rtl'}
                    className="card p-5 border border-slate-200 dark:border-slate-800 rounded-2xl transition-all hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : q.id)}
                      className="w-full text-start cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <p className={`font-semibold text-sm leading-relaxed mb-2 text-slate-900 dark:text-white ${isEn ? 'text-left' : 'text-right'}`}>
                            {qText}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-medium text-slate-500 dark:text-slate-400">
                              {subject?.icon} {language === 'ar' ? subject?.nameAr : subject?.nameEn}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full font-bold ${getDifficultyColor(q.difficulty)}`}>
                              {getDifficultyLabel(q.difficulty, language)}
                            </span>
                            {item && (
                              <span
                                className={`px-2 py-0.5 rounded-full font-bold ${
                                  item.box === 4
                                    ? 'bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-300'
                                    : item.box === 3
                                    ? 'bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                                    : item.box === 2
                                    ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                                    : 'bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-300'
                                }`}
                              >
                                {language === 'ar' ? `الصندوق ${item.box}` : `Box ${item.box}`}
                              </span>
                            )}
                          </div>
                        </div>
                        {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 animate-fade-in-up space-y-4">
                        {/* Image Lightbox if question has an image */}
                        {q.imageUrl && (
                          <div className="my-2">
                            <ImageLightbox src={q.imageUrl} alt={qText} />
                          </div>
                        )}

                        {/* Options */}
                        <div className="space-y-2">
                          {qOptions.map((opt, idx) => (
                            <div
                              key={idx}
                              className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                                idx === q.correctAnswer
                                  ? 'bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 font-semibold'
                                  : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              <span className="font-bold text-xs">{itemLetterMap[idx]}</span>
                              <span className={`flex-1 ${isEn ? 'text-left' : 'text-right'}`}>{opt}</span>
                              {idx === q.correctAnswer && <span className="text-green-500 font-bold">✓ {language === 'ar' ? 'الإجابة الصحيحة' : 'Correct'}</span>}
                            </div>
                          ))}
                        </div>

                        {/* Explanation */}
                        {qExplanation && (
                          <div className={`bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3.5 text-xs text-blue-900 dark:text-blue-200 leading-relaxed ${isEn ? 'text-left' : 'text-right'}`}>
                            <strong>{language === 'ar' ? '💡 الشرح الطبي المعتمد:' : '💡 Medical Rationale:'}</strong> {qExplanation}
                            {q.reference && (
                              <p className="text-[11px] text-blue-700 dark:text-blue-300 mt-2">
                                {language === 'ar' ? '📚 المرجع: ' : '📚 Reference: '} {q.reference}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Personal Note Widget */}
                        <QuestionNoteWidget questionId={q.id} />

                        <div className="flex items-center justify-between pt-2">
                          <span className="text-[11px] text-slate-400">
                            {language === 'ar' ? `مرات الحل الصحيح المتتالية: ${item?.consecutiveCorrect || 0}` : `Consecutive correct: ${item?.consecutiveCorrect || 0}`}
                          </span>
                          <button
                            onClick={() => removeFromMistakes(q.id)}
                            className="text-xs text-red-500 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            {language === 'ar' ? 'حذف من سجل الأخطاء' : 'Remove from Log'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {mistakeQuestions.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-500 text-sm">
                  {language === 'ar' ? 'لا توجد أسئلة تطابق الفلتر المحدد.' : 'No questions match the selected filter.'}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
