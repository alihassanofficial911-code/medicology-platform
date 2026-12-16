'use client';

import React, { useState, useEffect, useMemo, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Brain,
  Sparkles,
  RotateCw,
  RotateCcw,
  Target,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
  Shuffle,
  Trash2,
  BookOpen,
  ArrowRight,
  Bookmark,
  Layers,
  Award,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import { FlashcardsSkeleton } from '@/components/ui/SkeletonLoaders';
import { getFromStorage, saveToStorage } from '@/lib/utils';

interface Flashcard {
  id: string;
  subjectId: string;
  subjectNameAr?: string;
  subjectNameEn?: string;
  title: string;
  titleEn?: string;
  text?: string;
  textEn?: string;
  correctAnswer?: string;
  correctAnswerEn?: string;
  educationalObjective: string;
  educationalObjectiveEn?: string;
  mnemonic?: string;
  mnemonicEn?: string;
  reference?: string;
  isCustom?: boolean;
}

// 12 High-Yield Default Pearls across core medical subjects with full AR/EN texts
const DEFAULT_FLASHCARDS: Flashcard[] = [
  {
    id: 'pearl-cardio-1',
    subjectId: 'cardiology',
    subjectNameAr: 'القلب والأوعية الدموية',
    subjectNameEn: 'Cardiology',
    title: 'Infective Endocarditis - Duke Criteria & Classic Signs',
    titleEn: 'Infective Endocarditis - Duke Criteria & Classic Signs',
    text: 'مريض يبلغ 42 عاماً، مدمن على المخدرات الوريدية، يحضر بحمى مستمرة ولغط قلبي جديد (New regurgitant murmur). ما هي المعايير التشخيصية والعلامات السريرية الأهم؟',
    textEn: 'A 42-year-old intravenous drug user presents with persistent fever and a new regurgitant heart murmur. What are the key diagnostic criteria and major clinical signs?',
    correctAnswer: 'Modified Duke Criteria (2 Major OR 1 Major + 3 Minor)',
    correctAnswerEn: 'Modified Duke Criteria (2 Major OR 1 Major + 3 Minor)',
    educationalObjective: 'تشخيص التهاب شغاف القلب العدوائي (Infective Endocarditis) يتطلب معايير دوك المعدلة: مزرعتين إيجابيتين للدم + إيكو يوضح تكتلات صمامية (Vegetations). الصمام ثلاثي الشرف (Tricuspid) هو الأكثر إصابة لدى متعاطي المخدرات الوريدية.',
    educationalObjectiveEn: 'Diagnosing Infective Endocarditis requires Modified Duke Criteria: 2 positive blood cultures + echocardiogram demonstrating vegetations. The tricuspid valve is the most commonly involved valve in IV drug users (S. aureus).',
    mnemonic: 'FROM JANE: Fever, Roth spots, Osler nodes, Murmur, Janeway lesions, Anemia, Nail-bed hemorrhage, Emboli.',
    mnemonicEn: 'FROM JANE: Fever, Roth spots, Osler nodes, Murmur, Janeway lesions, Anemia, Nail-bed hemorrhage, Emboli.',
    reference: 'Harrison\'s Principles of Internal Medicine - Chapter on Endocarditis',
  },
  {
    id: 'pearl-pharm-1',
    subjectId: 'pharmacology',
    subjectNameAr: 'علم الأدوية',
    subjectNameEn: 'Pharmacology',
    title: 'Warfarin vs. Heparin Reversal & Mechanism',
    titleEn: 'Warfarin vs. Heparin Reversal & Mechanism',
    text: 'مريض يتناول الوارفارين وحصل لديه نزيف حاد، ومريض آخر يعاني من نزيف إثر جرعة زائدة من الهيبارين. ما هو الترياق (Antidote) النوعي لكل منهما؟',
    textEn: 'A patient on warfarin develops severe hemorrhage, while another patient has acute bleeding from heparin overdose. What is the specific antidote for each anticoagulant?',
    correctAnswer: 'Warfarin -> Vitamin K & FFP / PCC; Heparin -> Protamine Sulfate',
    correctAnswerEn: 'Warfarin -> Vitamin K & PCC / FFP; Heparin -> Protamine Sulfate',
    educationalObjective: 'الهيبارين يثبط Antithrombin III ويُعكس سريعاً بواسطة Protamine Sulfate. بينما الوارفارين يثبط تصنيع عوامل التخثر المعتمدة على فيتامين ك (II, VII, IX, X, Protein C & S) ويُعكس بفيتامين K ومركب البروثرومبين (PCC).',
    educationalObjectiveEn: 'Heparin activates antithrombin III and is rapidly reversed with Protamine Sulfate. Warfarin inhibits vitamin K epoxide reductase (factors II, VII, IX, X, Protein C/S) and is reversed with Vitamin K and Prothrombin Complex Concentrate (PCC).',
    mnemonic: 'HePArin -> PTT (Intrinsic); Warfarin -> PT/INR (Extrinsic, "WEPT").',
    mnemonicEn: 'HePArin -> PTT (Intrinsic); Warfarin -> PT/INR (Extrinsic, "WEPT").',
    reference: 'Katzung Basic & Clinical Pharmacology',
  },
  {
    id: 'pearl-path-1',
    subjectId: 'pathology',
    subjectNameAr: 'علم الأمراض',
    subjectNameEn: 'Pathology',
    title: 'Multiple Myeloma - Clinical Tetrad (CRAB)',
    titleEn: 'Multiple Myeloma - Clinical Tetrad (CRAB)',
    text: 'رجل مسن يبلغ 68 عاماً يشكو من آلام ظهرية مستمرة، فقر دم غير مفسر، وتدهور في وظائف الكلى مع ظهور بروتين بنس جونس في البول.',
    textEn: 'A 68-year-old male presents with persistent low back pain, unexplained normocytic anemia, renal impairment, and Bence-Jones proteinuria.',
    correctAnswer: 'Multiple Myeloma (Plasma Cell Dyscrasia)',
    correctAnswerEn: 'Multiple Myeloma (Monoclonal Plasma Cell Dyscrasia)',
    educationalObjective: 'المايلوما المتعددة هي تكاثر خبيث للخلايا البلازمية أحادية النسيلة يؤدي لإنتاج IgG أو IgA ووجود آفات عظمية حالة للثقوب (Punched-out lytic lesions).',
    educationalObjectiveEn: 'Multiple myeloma is a monoclonal neoplastic proliferation of plasma cells, characterized by monoclonal M-spike (IgG/IgA), punched-out osteolytic bone lesions, and AL amyloidosis.',
    mnemonic: 'CRAB: HyperCalcemia, Renal insufficiency, Anemia, Bone lytic lesions.',
    mnemonicEn: 'CRAB: HyperCalcemia, Renal insufficiency, Anemia, Bone lytic lesions.',
    reference: 'Robbins & Cotran Pathologic Basis of Disease',
  },
  {
    id: 'pearl-pedia-1',
    subjectId: 'pediatrics',
    subjectNameAr: 'طب الأطفال',
    subjectNameEn: 'Pediatrics',
    title: 'Kawasaki Disease - Diagnostic Criteria & Complications',
    titleEn: 'Kawasaki Disease - Diagnostic Criteria & Complications',
    text: 'طفل يبلغ 3 سنوات يعاني من حمى عالية مستمرة منذ 5 أيام مع التهاب ملتحمة ثنائي غير قيحي، لسان الفراولة (Strawberry tongue)، وطفح جلدي وتقشر باليدين والقدمين.',
    textEn: 'A 3-year-old child presents with high fever lasting >5 days, bilateral non-exudative conjunctivitis, strawberry tongue, polymorphous rash, and periungual desquamation of hands and feet.',
    correctAnswer: 'Kawasaki Disease -> High-dose IVIG + Aspirin',
    correctAnswerEn: 'Kawasaki Disease -> High-dose IVIG + Aspirin',
    educationalObjective: 'مرض كاواساكي هو التهاب أوعية نخرية يصيب الشرايين المتوسطة وأخطر مضاعفاته أم الدم الشريانية التاجية (Coronary Artery Aneurysm). يُعالج فوراً بالـ IVIG والأسبرين.',
    educationalObjectiveEn: 'Kawasaki disease is a necrotizing vasculitis of medium-sized arteries. Its most feared complication is coronary artery aneurysm and thrombosis. Early therapy with high-dose IVIG and aspirin is cardioprotective.',
    mnemonic: 'CRASH and Burn: Conjunctivitis, Rash, Adenopathy, Strawberry tongue, Hands/feet swelling/desquamation, and Burn (Fever > 5 days).',
    mnemonicEn: 'CRASH and Burn: Conjunctivitis, Rash, Adenopathy, Strawberry tongue, Hands/feet swelling/desquamation, and Burn (Fever > 5 days).',
    reference: 'Nelson Textbook of Pediatrics',
  },
  {
    id: 'pearl-surg-1',
    subjectId: 'surgery',
    subjectNameAr: 'الجراحة العامة',
    subjectNameEn: 'General Surgery',
    title: 'Acute Appendicitis - Clinical Signs & Sequence',
    titleEn: 'Acute Appendicitis - Clinical Signs & Sequence',
    text: 'شاب عمره 21 عاماً يعاني من ألم بطني بدأ حول السرة ثم انتقل إلى الحفرة الحرقفية اليمنى مع غثيان وحمى خفيفة وألم ارتدادي عند نقطة ماكبيرني.',
    textEn: 'A 21-year-old male develops periumbilical abdominal pain migrating to the right lower quadrant, accompanied by low-grade fever, nausea, and McBurney point tenderness.',
    correctAnswer: 'Acute Appendicitis -> Urgent Appendectomy',
    correctAnswerEn: 'Acute Appendicitis -> Urgent Appendectomy',
    educationalObjective: 'ألم الزائدة يبدأ حشَوياً حول السرة (عبر ألياف T10 الحشوية) ثم ينتقل ليصبح جدارياً موضعاً في الحفرة الحرقفية اليمنى عند تهيج البريتون الجداري. علامة Rovsing: الضغط في اليسار يؤلم في اليمين.',
    educationalObjectiveEn: 'Appendicitis pain begins as poorly localized visceral pain at the umbilicus (T10 dermatome), then shifts to somatic parietal peritoneum pain localized at McBurney\'s point. Rovsing sign: pain in RLQ with LLQ palpation.',
    mnemonic: 'ROVSING: Right side hurts On Vigorously Squeezing IN the left Gutter.',
    mnemonicEn: 'ROVSING: Right side hurts On Vigorously Squeezing IN the left Gutter.',
    reference: 'Bailey & Love\'s Short Practice of Surgery',
  },
  {
    id: 'pearl-med-1',
    subjectId: 'internal_medicine',
    subjectNameAr: 'الباطنة العامة',
    subjectNameEn: 'Internal Medicine',
    title: 'Diabetic Ketoacidosis (DKA) Management Rules',
    titleEn: 'Diabetic Ketoacidosis (DKA) Management Rules',
    text: 'مريض سكري نوع أول يحضر بإعياء، تنفس كوسماول عميق وسريع، رائحة أسيتون، جلوكوز 450 مغ/دل، ووجود كيتونات في البول والدم مع فجوة صاعدة (High Anion Gap).',
    textEn: 'A type 1 diabetic presents with lethargy, Kussmaul respirations, fruity acetone breath, blood glucose 450 mg/dL, positive serum ketones, and high anion gap metabolic acidosis.',
    correctAnswer: 'DKA -> Normal Saline First, Check K+ before Insulin!',
    correctAnswerEn: 'DKA -> Normal Saline First, Verify K+ before Insulin!',
    educationalObjective: 'في علاج DKA، الخطوة الأولى هي المحاليل الوريدية (Normal Saline). يجب التأكد أن البوتاسيوم > 3.3 mEq/L قبل إعطاء الإنسولين الوريدي لتجنب هبوط البوتاسيوم القاتل وتوقف القلب.',
    educationalObjectiveEn: 'In DKA resuscitation, IV fluid rehydration with Normal Saline is the vital first step. Always check serum potassium: if K+ < 3.3 mEq/L, replate potassium BEFORE starting IV insulin to avoid lethal hypokalemic arrhythmia.',
    mnemonic: 'DKA: Dehydration (Fluids), Potassium (check K+), Acidosis & Anion gap (Insulin).',
    mnemonicEn: 'DKA: Dehydration (Fluids), Potassium (check K+), Acidosis & Anion gap (Insulin).',
    reference: 'Current Medical Diagnosis & Treatment (CMDT)',
  },
  {
    id: 'pearl-obgyn-1',
    subjectId: 'obstetrics',
    subjectNameAr: 'النساء والتوليد',
    subjectNameEn: 'Obstetrics & Gynecology',
    title: 'Preeclampsia vs. Eclampsia & Magnesium Toxicity',
    titleEn: 'Preeclampsia vs. Eclampsia & Magnesium Toxicity',
    text: 'حامل في الأسبوع 34 بضغط 165/110 وزلال في البول وصداع شديد، تعرضت لنوبة تشنج صرعية. ما هو علاج النوبات وعلاج تسمم كبريتات المغنيسيوم؟',
    textEn: 'A 34-week primigravida presents with BP 165/110 mmHg, 3+ proteinuria, severe headache, and develops a generalized tonic-clonic seizure. What is the seizure drug of choice and its toxicity antidote?',
    correctAnswer: 'Eclampsia Treatment: MgSO4; Toxicity Antidote: Calcium Gluconate',
    correctAnswerEn: 'Eclampsia Treatment: IV MgSO4; Antidote for Toxicity: 10% Calcium Gluconate',
    educationalObjective: 'تسمم كبريتات المغنيسيوم يبدأ بفقدان المنعكس الوتري العميق (Loss of DTRs)، يليه تثبيط التنفس ثم توقف القلب. الترياق الفوري هو Calcium Gluconate 10% IV.',
    educationalObjectiveEn: 'Magnesium sulfate is first-line for eclamptic seizure control and prophylaxis. Toxicity manifests sequentially: loss of deep tendon reflexes (patellar) first, then respiratory depression (<12/min), followed by cardiac arrest. Antidote is IV Calcium Gluconate 10%.',
    mnemonic: 'BURP for Mg toxicity: Blood pressure drop, Urine output drop, Respiratory depression, Patellar reflex absent.',
    mnemonicEn: 'BURP for Mg toxicity: Blood pressure drop, Urine output drop, Respiratory depression, Patellar reflex absent.',
    reference: 'Williams Obstetrics',
  },
  {
    id: 'pearl-neuro-1',
    subjectId: 'neurology',
    subjectNameAr: 'طب المخ والأعصاب',
    subjectNameEn: 'Neurology',
    title: 'Acute Ischemic Stroke vs. Bell\'s Palsy',
    titleEn: 'Acute Ischemic Stroke vs. Bell\'s Palsy',
    text: 'مريض يبلغ 60 عاماً يحضر بضعف في عضلات نصف الوجه السفلي مع قدرته على تجعيد الجبهة ورفع الحاجبين (Forehead Sparing). هل الإصابة UMN أم LMN؟',
    textEn: 'A 60-year-old male presents with acute lower facial muscle weakness with preserved ability to wrinkle both sides of his forehead (forehead sparing). Is this a UMN or LMN lesion?',
    correctAnswer: 'Upper Motor Neuron (Stroke) due to bilateral cortical innervation of forehead',
    correctAnswerEn: 'Upper Motor Neuron (Stroke) due to bilateral cortical innervation of forehead',
    educationalObjective: 'في شلل العصب السابع المحيطي (Bell\'s Palsy - LMN) يتأثر كامل نصف الوجه بما فيه الجبهة. أما في السكتة الدماغية المركزية (UMN) تسلَم الجبهة لأن نواتها تستقبل إشارات ثنائية الجانب من قشرة المخ.',
    educationalObjectiveEn: 'In peripheral facial nerve palsy (Bell palsy, LMN), the entire ipsilateral hemiface including forehead muscles is paralyzed. In central lesions (Stroke, UMN), the upper face / forehead is spared due to bilateral corticobulbar innervation.',
    mnemonic: 'Forehead Spared = Stroke (UMN); Forehead Affected = Facial nerve (LMN Bell\'s).',
    mnemonicEn: 'Forehead Spared = Stroke (UMN); Forehead Affected = Facial nerve (LMN Bell\'s).',
    reference: 'Adams and Victor\'s Principles of Neurology',
  },
  {
    id: 'pearl-nephro-1',
    subjectId: 'nephrology',
    subjectNameAr: 'أمراض الكلى',
    subjectNameEn: 'Nephrology',
    title: 'Nephritic vs. Nephrotic Syndrome Hallmarks',
    titleEn: 'Nephritic vs. Nephrotic Syndrome Hallmarks',
    text: 'كيف تفرق امتحانياً بين المتلازمة الكلوية (Nephrotic) والتهاب الكلى الحاد (Nephritic) من خلال فحص البول والبروتين؟',
    textEn: 'How do you distinguish nephrotic syndrome from nephritic glomerulonephritis on urinalysis, proteinuria quantification, and physical examination?',
    correctAnswer: 'Nephrotic: Proteinuria > 3.5g/day + Edema; Nephritic: Hematuria + RBC Casts + HTN',
    correctAnswerEn: 'Nephrotic: Proteinuria > 3.5g/day + Edema; Nephritic: Hematuria + RBC Casts + HTN',
    educationalObjective: 'الأسطوانات الكريات الدموية الحمراء (Dysmorphic RBCs & RBC Casts) ممرضة حصرية للالتهاب الكلوي الحاد (Glomerulonephritis)، بينما الأسطوانات الدهنية (Fatty Casts / Maltese cross) تدل على المتلازمة الكلوية.',
    educationalObjectiveEn: 'Dysmorphic red blood cells and RBC casts are pathognomonic for glomerulonephritis (nephritic syndrome). In contrast, massive proteinuria (>3.5 g/24hr), hypoalbuminemia, severe generalized edema, and fatty casts (Maltese cross under polarized light) define nephrotic syndrome.',
    mnemonic: 'Nephr-I-tic: Inflammation, RBC casts, Impaired GFR; Nephr-O-tic: Over 3.5g protein, Only edema/hypoalbuminemia.',
    mnemonicEn: 'Nephr-I-tic: Inflammation, RBC casts, Impaired GFR; Nephr-O-tic: Over 3.5g protein, Only edema/hypoalbuminemia.',
    reference: 'Brenner and Rector\'s The Kidney',
  },
  {
    id: 'pearl-hema-1',
    subjectId: 'hematology',
    subjectNameAr: 'أمراض الدم',
    subjectNameEn: 'Hematology',
    title: 'Microcytic Anemia Differential (TAILS)',
    titleEn: 'Microcytic Anemia Differential (TAILS)',
    text: 'مريض لديه فقر دم صغير الكريات (MCV < 80 fL). كيف تميز بين نقص الحديد وأنيميا الثلاسيميا؟',
    textEn: 'A patient presents with microcytic hypochromic anemia (MCV < 80 fL). How do you differentiate between iron deficiency anemia and thalassemia minor?',
    correctAnswer: 'Thalassemia: Normal/High Ferritin & High RBC count (Mentzer Index < 13); Iron Deficiency: Low Ferritin & High RDW',
    correctAnswerEn: 'Thalassemia: Normal/High Ferritin & High RBC count (Mentzer Index < 13); Iron Deficiency: Low Ferritin & High RDW',
    educationalObjective: 'مؤشر مينتزر (MCV / RBC count): إذا كان أقل من 13 يُرجح الثلاسيميا (كثرة الكريات الصغيرة)، وإذا كان أكبر من 13 يُرجح نقص الحديد. الفيريتين هو المعيار الذهبي لمخزون الحديد.',
    educationalObjectiveEn: 'The Mentzer index (MCV / RBC count in millions) < 13 strongly suggests thalassemia trait (high RBC count with microcytosis), while > 13 suggests iron deficiency. Serum ferritin is the gold standard for total body iron stores.',
    mnemonic: 'TAILS: Thalassemia, Anemia of chronic disease, Iron deficiency, Lead poisoning, Sideroblastic anemia.',
    mnemonicEn: 'TAILS: Thalassemia, Anemia of chronic disease, Iron deficiency, Lead poisoning, Sideroblastic anemia.',
    reference: 'Hoffman Hematology: Basic Principles and Practice',
  },
  {
    id: 'pearl-micro-1',
    subjectId: 'microbiology',
    subjectNameAr: 'علم الأحياء الدقيقة',
    subjectNameEn: 'Microbiology',
    title: 'Streptococcus pneumoniae vs. Viridans',
    titleEn: 'Streptococcus pneumoniae vs. Viridans',
    text: 'مستعمرات بكتيرية كروية موجبة لصبغة غرام تسبب انحلال ألفا الأخضر (Alpha-hemolytic). كيف تفرق بين المكورات الرئوية وعصيات الفيريدانس معملياً؟',
    textEn: 'Alpha-hemolytic, catalase-negative, gram-positive cocci in pairs/chains are isolated. Which microbiological tests reliably differentiate Streptococcus pneumoniae from Viridans streptococci?',
    correctAnswer: 'S. pneumoniae is Optochin Sensitive & Bile Soluble; Viridans is Optochin Resistant',
    correctAnswerEn: 'S. pneumoniae is Optochin Sensitive & Bile Soluble; Viridans is Optochin Resistant',
    educationalObjective: 'المكورات الرئوية (Pneumococcus) محاطة بمحفظة مسببة للأمراض وحساسة لأقراص الأوبتوشين وتذوب بالصفراء، بينما بكتيريا الفيريدانس (مسببة تسوس الأسنان والتهاب الصمامات) مقاومة للأوبتوشين.',
    educationalObjectiveEn: 'Streptococcus pneumoniae has a polysaccharide capsule (quellung reaction positive), is optochin-sensitive (P-disc), and bile-soluble. Viridans group streptococci (mutans, mitis, sanguinis) are optochin-resistant and not bile-soluble.',
    mnemonic: 'OVRPS: Optochin -> Viridans is Resistant, Pneumoniae is Sensitive.',
    mnemonicEn: 'OVRPS: Optochin -> Viridans is Resistant, Pneumoniae is Sensitive.',
    reference: 'Jawetz, Melnick & Adelberg\'s Medical Microbiology',
  },
  {
    id: 'pearl-biochem-1',
    subjectId: 'biochemistry',
    subjectNameAr: 'الكيمياء الحيوية',
    subjectNameEn: 'Biochemistry',
    title: 'Wernicke Encephalopathy Triad & Thiamine Precaution',
    titleEn: 'Wernicke Encephalopathy Triad & Thiamine Precaution',
    text: 'مريض مدمن على الكحول يحضر بتشوش ذهني (Confusion)، شلل في عضلات العين (Ophthalmoplegia)، واعتلال في المشي (Ataxia). ما الفيتامين المفقود والتحذير الأهم؟',
    textEn: 'A chronic alcoholic presents with confusion, horizontal nystagmus with ophthalmoplegia, and cerebellar ataxia. What vitamin deficiency is responsible and what is the critical emergency rule?',
    correctAnswer: 'Vitamin B1 (Thiamine); Give Thiamine BEFORE Glucose!',
    correctAnswerEn: 'Vitamin B1 (Thiamine Deficiency); Administer IV Thiamine BEFORE IV Glucose!',
    educationalObjective: 'في ثلاثي فيرنيك، إعطاء الجلوكوز قبل الثيامين يؤدي لتدهور عصبي مفاجئ وربما الموت لأن استقلاب الجلوكوز يستهلك ما تبقى من الثيامين ويسبب تلفاً حاداً في الأجسام الحلمية (Mammillary bodies).',
    educationalObjectiveEn: 'Wernicke encephalopathy is caused by thiamine (vitamin B1) deficiency, damaging mammillary bodies. Giving dextrose without thiamine exacerbates neurological damage because glycolysis rapidly consumes remaining thiamine cofactors.',
    mnemonic: 'COAT for Wernicke: Confusion, Ophthalmoplegia, Ataxia, Thiamine deficiency.',
    mnemonicEn: 'COAT for Wernicke: Confusion, Ophthalmoplegia, Ataxia, Thiamine deficiency.',
    reference: 'Lehninger Principles of Biochemistry',
  },
];

function FlashcardsContent() {
  const { language } = useLanguage();
  const toast = useToast();
  const searchParams = useSearchParams();
  const paramSubject = searchParams.get('subject') || '';
  const [cards, setCards] = useState<Flashcard[]>(DEFAULT_FLASHCARDS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [isHydrating, setIsHydrating] = useState(true);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [reviewIds, setReviewIds] = useState<string[]>([]);
  const [swipeState, setSwipeState] = useState<'idle' | 'swipe-left' | 'swipe-right' | 'swipe-up'>('idle');

  // DOM Refs for 1:1 real-time GPU touch physics without React re-render jank
  const currentCardRef = useRef<HTMLDivElement | null>(null);
  const nextCardRef = useRef<HTMLDivElement | null>(null);
  const prevCardRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontalSwipe = useRef<boolean | null>(null);
  const isAnimatingRef = useRef<boolean>(false);
  const hasDragged = useRef<boolean>(false);

  // Load user saved cards from localStorage
  useEffect(() => {
    try {
      const stored = getFromStorage<any[]>('med_flashcards', []) || getFromStorage<any[]>('quiz-flashcards', []);
      if (Array.isArray(stored) && stored.length > 0) {
        // Map stored items to Flashcard format
        const userCards: Flashcard[] = stored.map((item) => ({
          id: item.id || `card-${Math.random()}`,
          subjectId: item.subjectId || 'general',
          subjectNameAr: item.subjectNameAr || (language === 'ar' ? 'سؤال محفوظ' : 'Saved Question'),
          subjectNameEn: item.subjectNameEn || 'Saved Question',
          title: item.title || item.text?.slice(0, 80) || 'Clinical Vignette',
          text: item.text || item.title || '',
          correctAnswer: item.correctAnswer || '',
          educationalObjective: item.educationalObjective || item.explanation || '',
          mnemonic: item.mnemonic || '',
          reference: item.reference || '',
          isCustom: true,
        }));
        // Merge user cards first, followed by default pearls
        const combined = [...userCards, ...DEFAULT_FLASHCARDS];
        // Deduplicate by ID
        const unique = Array.from(new Map(combined.map((c) => [c.id, c])).values());
        setCards(unique);
      }
    } catch (e) {
      console.warn('Error loading flashcards:', e);
    } finally {
      setIsHydrating(false);
    }
  }, [language]);

  // Apply ?subject= filter from Command Palette / quick links when matching cards exist
  useEffect(() => {
    if (!paramSubject) return;
    const normalized = paramSubject.toLowerCase().replace(/-/g, '_');
    const matchedCard = cards.find((c) => {
      const cid = c.subjectId.toLowerCase().replace(/-/g, '_');
      return (
        cid === normalized ||
        (normalized === 'general_surgery' && cid === 'surgery') ||
        (normalized === 'obgyn' && cid === 'obstetrics') ||
        (normalized === 'internal_medicine' && (cid === 'internal_medicine' || cid === 'cardiology'))
      );
    });
    if (matchedCard) {
      setSelectedSubject(matchedCard.subjectId);
    }
  }, [paramSubject, cards]);

  // Filter cards by subject
  const filteredCards = useMemo(() => {
    if (selectedSubject === 'all') return cards;
    return cards.filter((c) => c.subjectId === selectedSubject);
  }, [cards, selectedSubject]);

  // Ensure currentIndex stays within bounds
  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setSwipeState('idle');
  }, [selectedSubject]);

  const currentCard = filteredCards[currentIndex] || filteredCards[0] || DEFAULT_FLASHCARDS[0];
  const nextCard = filteredCards.length > 1 ? filteredCards[(currentIndex + 1) % filteredCards.length] : null;
  const prevCard = filteredCards.length > 1 ? filteredCards[(currentIndex - 1 + filteredCards.length) % filteredCards.length] : null;

  // Isomorphic layout effect to synchronously clean up DOM transforms before the browser paints
  const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect;

  useIsomorphicLayoutEffect(() => {
    if (currentCardRef.current) {
      currentCardRef.current.style.transition = 'none';
      currentCardRef.current.style.transform = 'translate3d(0, 0, 0) rotateZ(0deg)';
      currentCardRef.current.style.opacity = '1';
    }
    if (nextCardRef.current) {
      nextCardRef.current.style.transition = 'none';
      nextCardRef.current.style.transform = 'translate3d(28%, 12px, 0) scale(0.92)';
      nextCardRef.current.style.opacity = '0';
      nextCardRef.current.style.display = 'none';
    }
    if (prevCardRef.current) {
      prevCardRef.current.style.transition = 'none';
      prevCardRef.current.style.transform = 'translate3d(-28%, 12px, 0) scale(0.92)';
      prevCardRef.current.style.opacity = '0';
      prevCardRef.current.style.display = 'none';
    }
    isAnimatingRef.current = false;
    hasDragged.current = false;
    setSwipeState('idle');
  }, [currentIndex, filteredCards]);

  const executeTransition = (direction: 'next' | 'prev', callback?: () => void) => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setSwipeState(direction === 'next' ? 'swipe-left' : 'swipe-right');
    setIsFlipped(false);

    const isNext = direction === 'next';
    const targetRef = isNext ? nextCardRef.current : prevCardRef.current;
    const exitX = isNext ? -108 : 108;
    const exitRotate = isNext ? -5 : 5;

    if (currentCardRef.current) {
      currentCardRef.current.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      currentCardRef.current.style.transform = `translate3d(${exitX}%, 0, 0) rotateZ(${exitRotate}deg)`;
      currentCardRef.current.style.opacity = '1';
    }

    if (targetRef) {
      targetRef.style.display = 'flex';
      targetRef.style.opacity = '1';
      targetRef.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      targetRef.style.transform = 'translate3d(0, 0, 0) scale(1)';
    }

    setTimeout(() => {
      if (callback) callback();
      setCurrentIndex((prev) =>
        isNext ? (prev + 1) % filteredCards.length : (prev - 1 + filteredCards.length) % filteredCards.length
      );
    }, 240);
  };

  const snapBack = () => {
    if (currentCardRef.current) {
      currentCardRef.current.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      currentCardRef.current.style.transform = 'translate3d(0, 0, 0) rotateZ(0deg)';
      currentCardRef.current.style.opacity = '1';
    }
    if (nextCardRef.current) {
      nextCardRef.current.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      nextCardRef.current.style.transform = 'translate3d(28%, 12px, 0) scale(0.92)';
    }
    if (prevCardRef.current) {
      prevCardRef.current.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      prevCardRef.current.style.transform = 'translate3d(-28%, 12px, 0) scale(0.92)';
    }
    setTimeout(() => {
      if (nextCardRef.current) {
        nextCardRef.current.style.display = 'none';
        nextCardRef.current.style.opacity = '0';
      }
      if (prevCardRef.current) {
        prevCardRef.current.style.display = 'none';
        prevCardRef.current.style.opacity = '0';
      }
      isAnimatingRef.current = false;
      hasDragged.current = false;
      setSwipeState('idle');
    }, 240);
  };

  const handleNext = () => {
    executeTransition('next');
  };

  const handlePrevious = () => {
    executeTransition('prev');
  };

  // Native Direction-Locked Touch Handlers (Passive: false cancels vertical scroll during horizontal card swipe)
  useEffect(() => {
    const el = currentCardRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (isAnimatingRef.current || e.touches.length === 0) return;
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
      isHorizontalSwipe.current = null;
      hasDragged.current = false;

      if (currentCardRef.current) currentCardRef.current.style.transition = 'none';
      if (nextCardRef.current) nextCardRef.current.style.transition = 'none';
      if (prevCardRef.current) prevCardRef.current.style.transition = 'none';
    };

    const onTouchMove = (e: TouchEvent) => {
      if (isAnimatingRef.current || touchStartX.current === null || touchStartY.current === null || e.touches.length === 0) return;
      const clientX = e.touches[0].clientX;
      const clientY = e.touches[0].clientY;
      const dx = clientX - touchStartX.current;
      const dy = clientY - touchStartY.current;

      // Detect gesture orientation on first movement beyond threshold
      if (isHorizontalSwipe.current === null) {
        const absDx = Math.abs(dx);
        const absDy = Math.abs(dy);
        if (absDx > 6 || absDy > 6) {
          if (absDx > absDy) {
            isHorizontalSwipe.current = true;
          } else {
            isHorizontalSwipe.current = false;
          }
        }
      }

      // DIRECTION LOCK: If horizontal swipe is active, lock vertical window scrolling completely!
      if (isHorizontalSwipe.current === true) {
        if (e.cancelable) {
          e.preventDefault();
        }
        hasDragged.current = true;

        const cardWidth = currentCardRef.current?.offsetWidth || 340;
        const progress = Math.min(Math.max(Math.abs(dx) / cardWidth, 0), 1);

        // 1:1 real-time finger tracking on the current card
        if (currentCardRef.current) {
          currentCardRef.current.style.transform = `translate3d(${dx}px, 0, 0) rotateZ(${dx * 0.025}deg)`;
          currentCardRef.current.style.opacity = '1';
        }

        // Incoming card real-time progress tracking
        if (dx < 0) {
          // Dragging left -> Next card steps forward from right
          if (nextCardRef.current) {
            nextCardRef.current.style.display = 'flex';
            nextCardRef.current.style.opacity = '1';
            nextCardRef.current.style.transform = `translate3d(${28 * (1 - progress)}%, ${12 * (1 - progress)}px, 0) scale(${0.92 + 0.08 * progress})`;
          }
          if (prevCardRef.current) {
            prevCardRef.current.style.display = 'none';
            prevCardRef.current.style.opacity = '0';
          }
        } else if (dx > 0) {
          // Dragging right -> Prev card steps forward from left
          if (prevCardRef.current) {
            prevCardRef.current.style.display = 'flex';
            prevCardRef.current.style.opacity = '1';
            prevCardRef.current.style.transform = `translate3d(${-28 * (1 - progress)}%, ${12 * (1 - progress)}px, 0) scale(${0.92 + 0.08 * progress})`;
          }
          if (nextCardRef.current) {
            nextCardRef.current.style.display = 'none';
            nextCardRef.current.style.opacity = '0';
          }
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (isAnimatingRef.current || touchStartX.current === null) return;
      const startX = touchStartX.current;
      touchStartX.current = null;
      touchStartY.current = null;

      if (!isHorizontalSwipe.current) {
        isHorizontalSwipe.current = null;
        return;
      }
      isHorizontalSwipe.current = null;

      const endX = e.changedTouches[0]?.clientX ?? startX;
      const dx = endX - startX;

      if (Math.abs(dx) > 55) {
        if (typeof window !== 'undefined' && 'vibrate' in navigator) {
          try { navigator.vibrate(12); } catch {}
        }
        if (dx < -55) {
          // Dragged left -> Next card
          executeTransition('next');
        } else {
          // Dragged right -> Prev card
          executeTransition('prev');
        }
      } else {
        snapBack();
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [currentIndex, filteredCards.length]);

  const handleShuffle = () => {
    if (isAnimatingRef.current) return;
    setIsFlipped(false);
    const shuffled = [...filteredCards].sort(() => Math.random() - 0.5);
    setCards((prev) => {
      const nonFiltered = prev.filter((c) => !filteredCards.includes(c));
      return [...shuffled, ...nonFiltered];
    });
    setCurrentIndex(0);
    toast.info(language === 'ar' ? 'تم خلط البطاقات عشوائياً' : 'Flashcards shuffled');
  };

  const handleMarkMastered = () => {
    if (!currentCard || isAnimatingRef.current) return;
    executeTransition('next', () => {
      setMasteredIds((prev) => Array.from(new Set([...prev, currentCard.id])));
      setReviewIds((prev) => prev.filter((id) => id !== currentCard.id));
    });
    toast.success(language === 'ar' ? 'أحسنت! تم تعليم البطاقة كمحفوظة' : 'Marked as mastered!');
  };

  const handleMarkReview = () => {
    if (!currentCard || isAnimatingRef.current) return;
    executeTransition('next', () => {
      setReviewIds((prev) => Array.from(new Set([...prev, currentCard.id])));
      setMasteredIds((prev) => prev.filter((id) => id !== currentCard.id));
    });
    toast.info(language === 'ar' ? 'تمت إضافة البطاقة لقائمة المراجعة' : 'Added to review queue');
  };

  const handleDeleteCard = (cardId: string) => {
    const updated = cards.filter((c) => c.id !== cardId);
    setCards(updated);
    try {
      const stored = getFromStorage<any[]>('med_flashcards', []);
      const newStored = stored.filter((x: any) => x.id !== cardId);
      saveToStorage('med_flashcards', newStored);
      saveToStorage('quiz-flashcards', newStored);
    } catch {}
    if (currentIndex >= updated.length) {
      setCurrentIndex(Math.max(0, updated.length - 1));
    }
    toast.info(language === 'ar' ? 'تم حذف البطاقة المحفوظة' : 'Saved flashcard removed');
  };

  // Keyboard shortcut (Space to flip, Left/Right arrows to navigate)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        language === 'ar' ? handlePrevious() : handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        language === 'ar' ? handleNext() : handlePrevious();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [language, filteredCards.length]);

  // Unique subjects for filter with bilingual names
  const subjectList = useMemo(() => {
    const map = new Map<string, { ar: string; en: string }>();
    cards.forEach((c) => {
      if (c.subjectId) {
        if (!map.has(c.subjectId)) {
          map.set(c.subjectId, {
            ar: c.subjectNameAr || c.subjectId,
            en: c.subjectNameEn || c.subjectId,
          });
        }
      }
    });
    return Array.from(map.entries());
  }, [cards]);

  const progressPercent = filteredCards.length > 0 ? Math.round(((currentIndex + 1) / filteredCards.length) * 100) : 0;

  if (isHydrating) {
    return <FlashcardsSkeleton />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 min-h-[85vh] flex flex-col justify-between">
      {/* Top Header */}
      <div>
        <div className="text-center mb-6 animate-sleek-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-bold mb-3 shadow-xs">
            <Brain className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span>{language === 'ar' ? 'البطاقات الذكية للمراجعة السريعة' : 'Clinical Flashcards & Pearls'}</span>
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
            {language === 'ar' ? 'بطاقات المراجعة السريرية الذكية' : 'Clinical Flashcards & Pearls'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-lg mx-auto">
            {language === 'ar'
              ? 'انقر على البطاقة لقلبها واكتشاف الخلاصة الامتحانية والـ Mnemonics لتثبيت المعلومة في الذاكرة طويلة الأمد.'
              : 'Click or press Space to flip the card and reveal High-Yield pearls, differential rationale, and mnemonics.'}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-2 mb-6">
          <button
            onClick={() => {
              setIsFlipped(false);
              setSelectedSubject('all');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedSubject === 'all'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            {language === 'ar' ? `الكل (${cards.length})` : `All (${cards.length})`}
          </button>
          {subjectList.map(([subId, names]) => {
            const count = cards.filter((c) => c.subjectId === subId).length;
            const subLabel = language === 'ar' ? names.ar : names.en;
            return (
              <button
                key={subId}
                onClick={() => {
                  setIsFlipped(false);
                  setSelectedSubject(subId);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedSubject === subId
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {subLabel} ({count})
              </button>
            );
          })}
        </div>

        {/* Progress Bar & Stats */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2 px-1">
          <span className="font-bold flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-purple-600" />
            <span>
              {language === 'ar'
                ? `بطاقة ${currentIndex + 1} من ${filteredCards.length}`
                : `Card ${currentIndex + 1} of ${filteredCards.length}`}
            </span>
          </span>
          <div className="flex items-center gap-3 font-semibold">
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{masteredIds.length}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{reviewIds.length}</span>
            </span>
          </div>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden mb-6">
          <div
            className="bg-gradient-to-r from-purple-500 to-indigo-600 h-full transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* 1:1 Interactive Finger-Tracked Page-Turn Carousel (Fixed Height & Solid Background) */}
        <div
          className="relative w-full h-[300px] sm:h-[330px] overflow-x-clip select-none pb-2 sm:pb-3"
        >
          {/* Incoming Next Card (Rendered in background, steps forward from right on drag left) */}
          {nextCard && (
            <div
              ref={nextCardRef}
              className="absolute inset-0 w-full h-[290px] sm:h-[320px] overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between pointer-events-none shadow-xl"
              style={{
                zIndex: 10,
                display: 'none',
                opacity: 0,
                transform: 'translate3d(28%, 12px, 0) scale(0.92)',
              }}
              aria-hidden="true"
            >
              <div className="overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                    <Bookmark className="w-3 h-3" />
                    <span>
                      {language === 'ar'
                        ? (nextCard.subjectNameAr || nextCard.subjectId)
                        : (nextCard.subjectNameEn || nextCard.subjectNameAr || nextCard.subjectId)}
                    </span>
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {language === 'ar' ? 'الوجه الأمامي: السؤال' : 'Front: Clinical Vignette'}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-2 leading-snug line-clamp-2">
                  {language === 'ar' ? nextCard.title : (nextCard.titleEn || nextCard.title)}
                </h3>

                {(() => {
                  const frontText = language === 'ar' ? nextCard.text : (nextCard.textEn || nextCard.text);
                  const frontTitle = language === 'ar' ? nextCard.title : (nextCard.titleEn || nextCard.title);
                  if (!frontText || frontText === frontTitle) return null;
                  return (
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-3 sm:p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
                      {frontText}
                    </p>
                  );
                })()}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 font-bold text-purple-600 dark:text-purple-400 opacity-60">
                  <RotateCw className="w-4 h-4" />
                  <span>{language === 'ar' ? 'انقر على البطاقة (أو اضغط Space) للقلب' : 'Click to flip (or Space)'}</span>
                </span>
              </div>
            </div>
          )}

          {/* Incoming Previous Card (Rendered in background, steps forward from left on drag right) */}
          {prevCard && (
            <div
              ref={prevCardRef}
              className="absolute inset-0 w-full h-[290px] sm:h-[320px] overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between pointer-events-none shadow-xl"
              style={{
                zIndex: 10,
                display: 'none',
                opacity: 0,
                transform: 'translate3d(-28%, 12px, 0) scale(0.92)',
              }}
              aria-hidden="true"
            >
              <div className="overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                    <Bookmark className="w-3 h-3" />
                    <span>
                      {language === 'ar'
                        ? (prevCard.subjectNameAr || prevCard.subjectId)
                        : (prevCard.subjectNameEn || prevCard.subjectNameAr || prevCard.subjectId)}
                    </span>
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {language === 'ar' ? 'الوجه الأمامي: السؤال' : 'Front: Clinical Vignette'}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-2 leading-snug line-clamp-2">
                  {language === 'ar' ? prevCard.title : (prevCard.titleEn || prevCard.title)}
                </h3>

                {(() => {
                  const frontText = language === 'ar' ? prevCard.text : (prevCard.textEn || prevCard.text);
                  const frontTitle = language === 'ar' ? prevCard.title : (prevCard.titleEn || prevCard.title);
                  if (!frontText || frontText === frontTitle) return null;
                  return (
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-3 sm:p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
                      {frontText}
                    </p>
                  );
                })()}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 font-bold text-purple-600 dark:text-purple-400 opacity-60">
                  <RotateCw className="w-4 h-4" />
                  <span>{language === 'ar' ? 'انقر على البطاقة (أو اضغط Space) للقلب' : 'Click to flip (or Space)'}</span>
                </span>
              </div>
            </div>
          )}

          {/* Active Front Card (1:1 Finger Tracked, Solid 100% Opaque Background) */}
          <div
            ref={currentCardRef}
            onClick={() => {
              if (!hasDragged.current && !isAnimatingRef.current) {
                setIsFlipped((prev) => !prev);
              }
            }}
            className="relative w-full h-[290px] sm:h-[320px] overflow-hidden rounded-3xl cursor-pointer bg-white dark:bg-slate-900 shadow-xl border border-slate-200/80 dark:border-slate-800"
            style={{
              zIndex: 20,
              transformStyle: 'preserve-3d',
              transform: 'translate3d(0, 0, 0) rotateZ(0deg)',
              opacity: 1,
              willChange: 'transform',
              touchAction: 'pan-y',
              perspective: isFlipped ? '1200px' : undefined,
            }}
          >
            {/* 3D Flip Inner Container */}
            <div
              className={`relative w-full h-full rounded-3xl transition-transform duration-500 transform-style-3d ${
                isFlipped
                  ? 'rotate-y-180 shadow-2xl shadow-purple-500/25 dark:shadow-purple-950/40 ring-1 ring-purple-500/30'
                  : 'shadow-xl shadow-slate-900/10 dark:shadow-black/40 ring-1 ring-slate-200/80 dark:ring-slate-800'
              }`}
              style={{
                transformStyle: 'preserve-3d',
                WebkitTransformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* FRONT FACE (Question / Vignette Scenario) */}
              <div
                className="absolute inset-0 w-full h-full backface-hidden rounded-3xl bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-col justify-between border border-slate-200/80 dark:border-slate-700/80 overflow-hidden"
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              >
                <div className="overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                      <Bookmark className="w-3 h-3" />
                      <span>
                        {language === 'ar'
                          ? (currentCard.subjectNameAr || currentCard.subjectId)
                          : (currentCard.subjectNameEn || currentCard.subjectNameAr || currentCard.subjectId)}
                      </span>
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {language === 'ar' ? 'الوجه الأمامي: السؤال' : 'Front: Clinical Vignette'}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-2 leading-snug line-clamp-2">
                    {language === 'ar' ? currentCard.title : (currentCard.titleEn || currentCard.title)}
                  </h3>

                  {(() => {
                    const frontText = language === 'ar' ? currentCard.text : (currentCard.textEn || currentCard.text);
                    const frontTitle = language === 'ar' ? currentCard.title : (currentCard.titleEn || currentCard.title);
                    if (!frontText || frontText === frontTitle) return null;
                    return (
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-3 sm:p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
                        {frontText}
                      </p>
                    );
                  })()}
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 font-bold text-purple-600 dark:text-purple-400 animate-pulse">
                    <RotateCw className="w-4 h-4" />
                    <span>{language === 'ar' ? 'انقر على البطاقة (أو اضغط Space) للقلب' : 'Click to flip (or Space)'}</span>
                  </span>
                  {currentCard.isCustom && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteCard(currentCard.id);
                      }}
                      className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                      title={language === 'ar' ? 'حذف البطاقة من محفوظاتي' : 'Delete card'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* BACK FACE (Educational Objective + Mnemonic) */}
              <div
                className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-purple-50/90 via-white to-emerald-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/20 p-5 sm:p-6 flex flex-col justify-start border-2 border-purple-500/40 overflow-hidden"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                <div className="overflow-y-auto max-h-full py-1 pr-1 w-full flex-1">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{language === 'ar' ? 'الوجه الخلفي: الخلاصة' : 'Back: Key Takeaway'}</span>
                    </span>
                    {(currentCard.correctAnswer || currentCard.correctAnswerEn) && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{language === 'ar' ? currentCard.correctAnswer : (currentCard.correctAnswerEn || currentCard.correctAnswer)}</span>
                      </span>
                    )}
                  </div>

                  {/* Educational Objective Box */}
                  <div className="p-3 sm:p-3.5 rounded-2xl bg-white dark:bg-slate-800/90 border border-emerald-200 dark:border-emerald-800/80 shadow-xs mb-3">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 dark:text-emerald-300 mb-1">
                      <Target className="w-4 h-4 text-emerald-600" />
                      <span>{language === 'ar' ? 'الخلاصة الامتحانية (Educational Objective):' : 'Educational Objective (Bottom Line):'}</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold leading-relaxed text-slate-800 dark:text-slate-100">
                      {language === 'ar' ? currentCard.educationalObjective : (currentCard.educationalObjectiveEn || currentCard.educationalObjective)}
                    </p>
                  </div>

                  {/* Mnemonic Box */}
                  {(currentCard.mnemonic || currentCard.mnemonicEn) && (
                    <div className="p-3 rounded-2xl bg-purple-100/70 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 mb-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-purple-800 dark:text-purple-300 mb-0.5">
                        <Brain className="w-3.5 h-3.5 text-purple-600" />
                        <span>{language === 'ar' ? 'وسيلة التذكر السريع (High-Yield Mnemonic):' : 'High-Yield Mnemonic:'}</span>
                      </div>
                      <p className="font-mono text-xs sm:text-sm font-bold text-purple-900 dark:text-purple-100 bg-white/80 dark:bg-slate-900/80 px-2 py-0.5 rounded-lg inline-block border border-purple-200/60">
                        {language === 'ar' ? currentCard.mnemonic : (currentCard.mnemonicEn || currentCard.mnemonic)}
                      </p>
                    </div>
                  )}

                  {/* Reference */}
                  {currentCard.reference && (
                    <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1.5">
                      <BookOpen className="w-3 h-3 text-slate-400" />
                      <span>{currentCard.reference}</span>
                    </div>
                  )}
                </div>

                <div className="mt-auto pt-2 border-t border-purple-200/60 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1 text-purple-600 dark:text-purple-400 font-bold">
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{language === 'ar' ? 'انقر للعودة للسؤال' : 'Click to flip back'}</span>
                  </span>
                  <span className="font-mono">{currentIndex + 1} / {filteredCards.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="mt-8 space-y-4">
        {/* Rapid Mastery Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleMarkReview}
            disabled={swipeState !== 'idle'}
            className="py-3 px-4 rounded-2xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-bold text-xs sm:text-sm hover:bg-amber-100 transition-all active:scale-98 flex items-center justify-center gap-2 shadow-xs disabled:opacity-50 disabled:pointer-events-none"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{language === 'ar' ? 'أحتاج مراجعتها مجدداً' : 'Need Review'}</span>
          </button>
          <button
            onClick={handleMarkMastered}
            disabled={swipeState !== 'idle'}
            className="py-3 px-4 rounded-2xl border-2 border-emerald-500 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-all active:scale-98 flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 disabled:opacity-50 disabled:pointer-events-none"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{language === 'ar' ? 'أعرفها جيداً (تم الحفظ)' : 'Mastered!'}</span>
          </button>
        </div>

        {/* Navigation & Shuffle Buttons */}
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={handlePrevious}
            disabled={swipeState !== 'idle'}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all flex items-center gap-1 disabled:opacity-50 disabled:pointer-events-none"
          >
            {language === 'ar' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            <span>{language === 'ar' ? 'السابقة' : 'Previous'}</span>
          </button>

          <button
            onClick={handleShuffle}
            disabled={swipeState !== 'idle'}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold transition-all flex items-center gap-1.5 disabled:opacity-50 disabled:pointer-events-none"
            title={language === 'ar' ? 'خلط البطاقات عشوائياً' : 'Shuffle cards'}
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{language === 'ar' ? 'خلط البطاقات' : 'Shuffle'}</span>
          </button>

          <button
            onClick={handleNext}
            disabled={swipeState !== 'idle'}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all flex items-center gap-1 disabled:opacity-50 disabled:pointer-events-none"
          >
            <span>{language === 'ar' ? 'التالية' : 'Next'}</span>
            {language === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FlashcardsPage() {
  return (
    <Suspense fallback={<FlashcardsSkeleton />}>
      <FlashcardsContent />
    </Suspense>
  );
}
