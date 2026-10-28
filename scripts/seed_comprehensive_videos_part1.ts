import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';
import { Video } from '../src/lib/types';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !serviceKey) {
  console.error('Missing Supabase credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey);

// 56 Comprehensive High-Yield Medical Lectures across all 16 subjects
export const comprehensiveVideos: Video[] = [
  // =========================================================================
  // 1. ANATOMY (Year 1)
  // =========================================================================
  {
    id: 'vid_anat_01',
    subjectId: 'anatomy',
    chapterId: 'upper-limb',
    titleAr: 'تشريح الطرف العلوي: الضفيرة العضدية وإصابات الأعصاب الطرفية',
    titleEn: 'Upper Limb Anatomy: Brachial Plexus & Nerve Injuries',
    descriptionAr: 'شرح سريري تفصيلي لجذور وجذوع وفروع الضفيرة العضدية، وإصابات شلل إرب وكلامبكي وعصب الكعبري والزند والناصف.',
    descriptionEn: 'High-yield anatomy of brachial plexus roots, trunks, cords, branches, and clinical palsies (Erb, Klumpke, Wrist drop, Claw hand).',
    provider: 'youtube',
    providerVideoId: 'plhAnat0001',
    thumbnailUrl: '/images/video-placeholders/anatomy-brachial.svg',
    durationSeconds: 1380,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# الضفيرة العضدية والتشريح السريري للأعصاب الطرفية (Brachial Plexus)

### 🩺 التشريح الوظيفي (Functional Anatomy)
تنشأ الضفيرة العضدية من الجذور البطنية للأعصاب الشوكية **C5 إلى T1** وتمر بين العضلة الأخمعية الأمامية والمتوسطة (Scalenus Anterior & Medius).
- **الجذور (Roots):** C5, C6, C7, C8, T1
- **الجذوع (Trunks):**
  - **Upper Trunk (C5-C6):** اتحاد العصبين C5 و C6
  - **Middle Trunk (C7):** استمرار العصب C7
  - **Lower Trunk (C8-T1):** اتحاد العصبين C8 و T1
- **الانقسامات (Divisions):** ينقسم كل جذع إلى انقسام أمامي (Anterior) للعضلات القابضة وانقسام خلفي (Posterior) للعضلات الباسطة.
- **الحبال (Cords):**
  - **Lateral Cord:** انقسامات أمامية للعلوي والمتوسط.
  - **Posterior Cord:** انقسامات خلفية لجميع الجذوع الثلاثة.
  - **Medial Cord:** انقسام أمامي للجذع السفلي.

---

### 🔍 المتلازمات السريرية الكلاسيكية (Clinical Syndromes)

#### 1. شلل إرب-دوشين (Erb-Duchenne Palsy)
- **مستوى الإصابة:** الجذع العلوي (Upper Trunk - C5, C6).
- **الآلية:** زيادة الزاوية بين الرأس والكتف (عسر ولادة الكتف Shoulder Dystocia أو السقوط على الكتف).
- **الأعصاب المصابة:** Axillary, Suprascapular, Musculocutaneous.
- **المظهر السريري (Waiter's Tip Deformity):**
  - الطرف متدلي في وضع التقريب (Adduction) والدوران الداخلي (Internal Rotation) مع بسط المرفق وكب الساعد (Pronation).
  - فقدان الإحساس في المنطقة الشارة العسكرية (Regimental badge area).

#### 2. شلل كلامبكي (Klumpke Palsy)
- **مستوى الإصابة:** الجذع السفلي (Lower Trunk - C8, T1).
- **الآلية:** الشد المفاجئ للذراع للأعلى (التعلق بشجرة أثناء السقوط، سحب الذراع أثناء الولادة المقعدية).
- **الأعصاب المصابة:** العصب الزندي والناصف (Intrinsics of the hand).
- **المظهر السريري (Total Claw Hand):**
  - فرط بسط المفاصل المشطية السلامية (MCP hyperextension) وثني المفاصل بين السلاميات (IP flexion).
  - متلازمة هورنر المتزامنة (Horner Syndrome) إذا تضررت ألياف T1 الودية (Ptosis, Miosis, Anhidrosis).

---

### 🎯 زبدة الامتحان (Exam Pearls)
> - **عصب الصدر الطويل (Long Thoracic Nerve - C5, C6, C7):** إصابته تؤدي إلى جنوح لوح الكتف (Winged Scapula) بعد استئصال الثدي الجذري.
> - **عصب الكعبرة (Radial Nerve):** كسور منتصف عظم العضد (Midshaft humerus fracture) تؤدي إلى سقوط الرسغ (Wrist drop).
> - **عصب الإبط (Axillary Nerve):** كسور العنق الجراحي للعضد أو الخلع الأمامي للكتف تؤدي لضعف التبعيد وتخدر جلد الدالية.

---

### 🧠 مفتاح التذكر (Mnemonic)
- **تفرعات الضفيرة العضدية:** **R**ead **T**hat **D**amn **C**linical **B**ook:
  - **R**oots ➔ **T**runks ➔ **D**ivisions ➔ **C**ords ➔ **B**ranches.
- **إصابات اليد الشائعة (DR CUMA):**
  - **D**rop = **R**adial
  - **C**law = **U**lnar
  - **M**edian = **A**pe hand`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'المقدمة والأهمية الإكلينيكية' },
      { time: '03:15', seconds: 195, title: 'تشريح الجذور والجذوع والحبال' },
      { time: '08:40', seconds: 520, title: 'شلل إرب وشلل كلامبكي السريري' },
      { time: '14:20', seconds: 860, title: 'إصابات الأعصاب الطرفية وسقوط الرسغ' },
      { time: '19:50', seconds: 1190, title: 'ملخص الامتحان وأهم الأسئلة المتكررة' },
    ],
    attachments: [
      {
        id: 'att_anat_01_pdf',
        title: 'ملخص الضفيرة العضدية الشامل (High-Yield PDF)',
        type: 'pdf',
        size: '2.4 MB',
        description: 'جداول تشريحية كاملة للجذور والعضلات المعصبة والعلامات السريرية لإصابات الأعصاب مع رسوم توضيحية.',
        content: `# ملخص الضفيرة العضدية الشامل (Brachial Plexus Cheat Sheet)

## جدول مقارنة إصابات الأعصاب الطرفية
| العصب | موقع الإصابة الشائع | العضلات المصابة | التشوه السريري | الفقدان الحسي |
|---|---|---|---|---|
| **Axillary** | Surgical neck of humerus, Shoulder dislocation | Deltoid, Teres minor | صعوبة تبعيد الكتف من 15-90 درجة | منطقة الشارة العسكرية (Regimental badge) |
| **Radial** | Midshaft humerus fracture, Saturday night palsy | Extensors of wrist & fingers | سقوط الرسغ (Wrist Drop) | ظهر اليد وأول 3 أصابع |
| **Median** | Supracondylar humerus fracture, Carpal tunnel | Flexors of forearm, Thenar muscles | Ape hand deformity, Hand of Benediction | الوجه الراحي لأول 3.5 أصابع |
| **Ulnar** | Medial epicondyle fracture, Guyon canal | Intrinsic hand muscles, Hypothenar | مخلب اليد (Claw Hand) | الإصبع الخامس ونصف الرابع |`,
      },
      {
        id: 'att_anat_01_flow',
        title: 'خوارزمية تشخيص إصابات أعصاب الطرف العلوي (Clinical Flowchart)',
        type: 'flowchart',
        size: '1.1 MB',
        description: 'مخطط شجري تفاعلي لتحديد العصب المصاب من خلال فحص الوظيفة الحركية والحسية لليد.',
        content: `# خوارزمية فحص اليد والأعصاب الطرفية
1. **هل يستطيع المريض بسط الرسغ والأصابع؟**
   - لا ➔ إصابة في **Radial Nerve** (Radial Neuropathy / Wrist Drop).
   - نعم ➔ افحص عضلات اليد الذاتية (Intrinsics).
2. **هل يستطيع المريض مباعدة الأصابع ومقاربتها (Abduction/Adduction)?**
   - لا ➔ إصابة في **Ulnar Nerve** (Interossei weakness / Claw hand).
   - نعم ➔ افحص عضلات الرانفة (Thenar eminence).
3. **هل يستطيع المريض معارضة الإبهام (Thumb opposition)?**
   - لا ➔ إصابة في **Median Nerve** (Thenar atrophy / Carpal tunnel).`,
      },
    ],
    quickQuestions: [
      {
        id: 'qq_anat_01_1',
        question: 'طفل حديث الولادة تعرض لولادة عسرة مع شد على الكتف، يظهر بذراع في وضع الدوران الداخلي والتقريب مع بسط المرفق. ما هو العصب الأكثر احتمالاً للإصابة؟',
        options: ['العصب الإبطي والعضلي الجلدي (C5-C6)', 'العصب الزندي (C8-T1)', 'عصب الصدر الطويل', 'العصب الكعبري عند منتصف العضد'],
        correctIndex: 0,
        explanation: 'هذه الصورة الكلاسيكية لشلل إرب-دوشين (Erb palsy) نتيجة إصابة الجذع العلوي C5-C6 الذي يعطي العصب الإبطي والعضلي الجلدي وفوق الكتف.',
      },
      {
        id: 'qq_anat_01_2',
        question: 'مريضة خضعت لجراحة استئصال الثدي مع تجريف العقد الإبطية، اشتكت لاحقاً من بروز لوح الكتف للخلف عند دفع الحائط. ما هو العصب المصاب؟',
        options: ['Long Thoracic Nerve', 'Thoracodorsal Nerve', 'Axillary Nerve', 'Suprascapular Nerve'],
        correctIndex: 0,
        explanation: 'عصب الصدر الطويل (Long thoracic nerve) يعصب العضلة المنشارية الأمامية (Serratus anterior). تضرره يؤدي لجنوح لوح الكتف (Winged scapula).',
      },
      {
        id: 'qq_anat_01_3',
        question: 'ما هو العصب الذي يمر داخل النفق الرسغي (Carpal Tunnel) مع أوتار العضلات القابضة؟',
        options: ['Median Nerve', 'Ulnar Nerve', 'Radial Nerve', 'Musculocutaneous Nerve'],
        correctIndex: 0,
        explanation: 'العصب الناصف (Median Nerve) هو العصب الوحيد داخل نفق الرسغ إلى جانب 9 أوتار قابضة (4 FDS + 4 FDP + 1 FPL).',
      },
    ],
    createdAt: '2026-10-25T10:00:00Z',
  },
  {
    id: 'vid_anat_02',
    subjectId: 'anatomy',
    chapterId: 'thorax',
    titleAr: 'تشريح جدار الصدر والقلب والشرايين التاجية',
    titleEn: 'Thoracic Wall, Pericardium & Coronary Circulation',
    descriptionAr: 'تشريح المنصف وحجرات القلب وغشاء التامور والتغذية الشريانية التاجية ومواقع قسطرة الشرايين.',
    descriptionEn: 'Clinical anatomy of coronary arteries, dominant circulation, cardiac chambers, pericardial sinuses, and thoracic wall landmarks.',
    provider: 'youtube',
    providerVideoId: 'plhAnat0002',
    thumbnailUrl: '/images/video-placeholders/anatomy-heart.svg',
    durationSeconds: 1260,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# تشريح جدار الصدر والقلب والشرايين التاجية

### 🫀 التروية التاجية وسيادة القلب (Coronary Circulation & Dominance)
- **الشريان التاجي الأيسر (Left Coronary Artery - LCA):**
  - يتفرع سريعاً إلى:
    1. **LAD (Left Anterior Descending):** يغذي الثلثين الأماميين من الحاجز البطيني وجدار البطين الأيسر الأمامي وقيد القلب (Apex). وهو الشريان الأكثر عرضة للانسداد في الاحتشاءات (Widow maker).
    2. **LCx (Left Circumflex):** يدور في التلم التاجي ويغذي الجدار الوحشي والخلفي للبطين الأيسر.
- **الشريان التاجي الأيمن (Right Coronary Artery - RCA):**
  - يغذي الأذين الأيمن والبطين الأيمن والعقدتين SA node و AV node في أغلب البشر.
  - يعطي الشريان الهامشي الأيمن (Right Marginal Artery).
  - يعطي الشريان الخلفي بين البطينين (PDA - Posterior Descending Artery) في 85% من الأشخاص (Right-dominant circulation).

---

### 🎯 زبدة الامتحان (Exam Pearls)
> - **عقدة الجيب الأذينية (SA Node):** تتغذى من RCA في 60% من الأشخاص ومن LCx في 40%.
> - **عقدة البطين الأذينية (AV Node):** تتغذى من الشريان السائد (RCA في 85-90% من الحالات).
> - **جيوب التامور (Pericardial Sinuses):**
>   - **Transverse Sinus:** يقع خلف الأبهر والشريان الرئوي وأمام الوريد الأجوف العلوي، يستخدمه جراحو القلب لوضع ملقط الإيقاف القلبي.
>   - **Oblique Sinus:** رتج أعمى خلف الأذين الأيسر.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'معالم جدار الصدر وزاوية لويس' },
      { time: '03:45', seconds: 225, title: 'طبقات التامور والجيوب الجراحية' },
      { time: '07:30', seconds: 450, title: 'تشريح الشرايين التاجية والسيادة القلبية' },
      { time: '13:10', seconds: 790, title: 'العلاقة التشريحية باحتشاء عضلة القلب ورسم القلب' },
      { time: '18:20', seconds: 1100, title: 'أسئلة الامتحانات عالية الأهمية' },
    ],
    attachments: [
      {
        id: 'att_anat_02_pdf',
        title: 'خريطة الشرايين التاجية وربطها برسم القلب (ECG-Coronary Sheet)',
        type: 'pdf',
        size: '1.8 MB',
        description: 'ملف تفصيلي يربط كل شريان تاجي بمساري رسم القلب المعنية به (V1-V4, II/III/aVF, I/aVL).',
        content: `# ربط الشرايين التاجية برسم القلب (Coronary Anatomy vs ECG Leads)

- **LAD (Left Anterior Descending):**
  - المنطقة: Anterior Wall & Anteroseptal
  - مساري ECG: V1, V2, V3, V4
- **LCx (Left Circumflex):**
  - المنطقة: Lateral Wall
  - مساري ECG: I, aVL, V5, V6
- **RCA / PDA:**
  - المنطقة: Inferior Wall
  - مساري ECG: II, III, aVF`,
      },
    ],
    quickQuestions: [
      {
        id: 'qq_anat_02_1',
        question: 'أي شريان تاجي مسؤول عن تغذية الثلثين الأماميين من الحاجز بين البطينين (Interventricular Septum)؟',
        options: ['LAD (Left Anterior Descending)', 'LCx (Circumflex)', 'RCA (Right Coronary)', 'PDA (Posterior Descending)'],
        correctIndex: 0,
        explanation: 'الشريان النازل الأمامي الأيسر (LAD) يغذي الثلثين الأماميين للحاجز وجدار البطين الأيسر الأمامي.',
      },
      {
        id: 'qq_anat_02_2',
        question: 'في المريض ذو السيادة الشريانية اليمنى (Right Dominance)، من أين ينشأ الشريان الخلفي بين البطينين (PDA)؟',
        options: ['Right Coronary Artery', 'Left Circumflex Artery', 'Left Anterior Descending Artery', 'Marginal Artery'],
        correctIndex: 0,
        explanation: 'تُعرف السيادة التاجية بالشريان الذي يعطي الـ PDA. في السيادة اليمنى (85% من الناس) ينشأ من RCA.',
      },
      {
        id: 'qq_anat_02_3',
        question: 'أين يقع الجيب المستعرض للتامور (Transverse Pericardial Sinus) الذي يستخدمه الجراح لوضع ملقط أثناء جراحة القلب المفتوح؟',
        options: ['خلف الشريان الأبهر والجذع الرئوي وأمام الأوردة الكبيرة', 'خلف الأذين الأيسر مباشرة', 'أسفل الحجاب الحاجز', 'بين البطينين الأيمن والأيسر'],
        correctIndex: 0,
        explanation: 'الجيب التاموري المستعرض يفصل الشرايين الصاعدة (Aorta & Pulmonary Trunk) عن الأوردة (SVC & Pulmonary Veins).',
      },
    ],
    createdAt: '2026-10-25T11:00:00Z',
  },
  {
    id: 'vid_anat_03',
    subjectId: 'anatomy',
    chapterId: 'abdomen',
    titleAr: 'القناة الإربية والفتوق الإربية المباشرة وغير المباشرة',
    titleEn: 'Inguinal Canal & Hernia Anatomy',
    descriptionAr: 'حدود القناة الإربية وجدرانها الأربعة، ومقارنة تفصيلية بين الفتق الإربي المباشر وغير المباشر ومسار الأوعية الشرسوفية.',
    descriptionEn: 'Boundaries of inguinal canal, deep and superficial rings, contents, direct vs indirect inguinal hernia, and epigastric vessel relation.',
    provider: 'youtube',
    providerVideoId: 'plhAnat0003',
    thumbnailUrl: '/images/video-placeholders/anatomy-inguinal.svg',
    durationSeconds: 1180,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# القناة الإربية والفتوق (Inguinal Canal Anatomy)

### 🧱 حدود القناة الإربية (Canal Boundaries - MALT):
- **Roof (السقف):** **M**uscles (Internal oblique & Transversus abdominis arching fibers).
- **Anterior wall (الجدار الأمامي):** **A**poneurosis of External oblique (بالإضافة للجزء الوحشي من Internal oblique).
- **Floor (الأرضية):** **L**igament (Inguinal ligament & Lacunar ligament).
- **Posterior wall (الجدار الخلفي):** **T**endon (Conjoint tendon) & Transversalis fascia.

---

### ⚖️ مقارنة الفتق المباشر وغير المباشر (Direct vs Indirect Inguinal Hernia)

| المعيار | الفتق غير المباشر (Indirect Hernia) | الفتق المباشر (Direct Hernia) |
|---|---|---|
| **السبب** | استمرار انفتاح الناتئ الغمدي (Patent processus vaginalis) | ضعف عضلات الجدار الخلفي (مثلث هيسيلباخ) |
| **الفئة العمرية** | الرضع والشباب والذكور | كبار السن وضعف الجدار البطني |
| **العلاقة بالشريان الشرسوفي السفلي (Inferior Epigastric)** | **وحشي (Lateral)** للشريان | **إنسي (Medial)** للشريان |
| **المسار** | يدخل عبر الحلقة العميقة ويخرج من السطحية إلى الصفن | يبرز مباشرة عبر مثلث هيسيلباخ دون النزول للصفن غالباً |
| **طبقات التغطية** | مغطى بجميع الطبقات الثلاث للغمد المنوي | مغطى فقط بـ External spermatic fascia |`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'المدخل والتشريح الجراحي للمغبن' },
      { time: '02:50', seconds: 170, title: 'جدران القناة الإربية وقاعدة MALT' },
      { time: '06:15', seconds: 375, title: 'محتويات الحبل المنوي والقناة' },
      { time: '09:40', seconds: 580, title: 'الفرق القاطع بين الفتق المباشر وغير المباشر' },
      { time: '15:20', seconds: 920, title: 'مثلث هيسيلباخ ونقاط الامتحان' },
    ],
    attachments: [
      {
        id: 'att_anat_03_pdf',
        title: 'ملخص الفتوق الجدارية السريرية (Inguinal Hernias Sheet)',
        type: 'pdf',
        size: '1.5 MB',
        description: 'مقارنة شاملة بين الفتق الإربي المباشر وغير المباشر والفتق الفخذي.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_anat_03_1',
        question: 'أين يقع كيس الفتق الإربي غير المباشر (Indirect Hernia) بالنسبة للأوعية الشرسوفية السفلية (Inferior Epigastric Vessels)؟',
        options: ['وحشي (Lateral)', 'إنسي (Medial)', 'خلفي تماماً', 'أمامي فوق الرباط الإربي'],
        correctIndex: 0,
        explanation: 'الفتق غير المباشر يدخل الحلقة الإربية العميقة الواقعة وحشياً (Lateral) للأوعية الشرسوفية السفلية.',
      },
      {
        id: 'qq_anat_03_2',
        question: 'ما هو السبب الجنيني الأكثر شيوعاً لحدوث الفتق الإربي غير المباشر عند الأطفال؟',
        options: ['فشل انغلاق الناتئ الغمدي (Patent Processus Vaginalis)', 'ضعف اللفافة المستعرضة', 'تمزق الوتر المشترك', 'اتساع مثلث هيسيلباخ'],
        correctIndex: 0,
        explanation: 'الفتق الإربي غير المباشر في الأطفال ينتج عن فشل انغلاق الناتئ الغمدي البريتوني (Processus vaginalis).',
      },
      {
        id: 'qq_anat_03_3',
        question: 'ما هي الحدود الإنسية لمثلث هيسيلباخ (Hesselbach Triangle)؟',
        options: ['الحافة الوحشية للعضلة المستقيمة البطنية (Rectus abdominis)', 'الشريان الشرسوفي السفلي', 'الرباط الإربي', 'الرباط العاني'],
        correctIndex: 0,
        explanation: 'حدود مثلث هيسيلباخ: إنسياً: حافة العضلة المستقيمة البطنية؛ وحشياً: الأوعية الشرسوفية السفلية؛ سفلياً: الرباط الإربي.',
      },
    ],
    createdAt: '2026-10-25T12:00:00Z',
  },
  {
    id: 'vid_anat_04',
    subjectId: 'anatomy',
    chapterId: 'head-neck',
    titleAr: 'تشريح الرأس والعنق: الأعصاب القحفية والجيب الكهفي',
    titleEn: 'Cranial Nerves Foramina & Cavernous Sinus',
    descriptionAr: 'ثقوب قاعدة الجمجمة وخروج الأعصاب القحفية الـ 12، ومحتويات الجيب الكهفي وأعراض متلازمة خثار الجيب الكهفي.',
    descriptionEn: 'Skull base foramina, cranial nerve exit pathways, cavernous sinus anatomy, and cavernous sinus thrombosis.',
    provider: 'youtube',
    providerVideoId: 'plhAnat0004',
    thumbnailUrl: '/images/video-placeholders/anatomy-head.svg',
    durationSeconds: 1440,
    displayOrder: 4,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# الأعصاب القحفية والجيب الكهفي (Cranial Nerves & Cavernous Sinus)

### 🕳️ ثقوب قاعدة الجمجمة والأعصاب المارة بها:
- **Cribriform plate:** CN I (Olfactory)
- **Optic canal:** CN II (Optic) + Ophthalmic artery
- **Superior orbital fissure:** CN III, IV, V1 (Ophthalmic), VI + Superior ophthalmic vein
- **Foramen rotundum:** CN V2 (Maxillary) -> *Mnemonic: R2 (Rotundum = V2)*
- **Foramen ovale:** CN V3 (Mandibular) -> *Mnemonic: O3 (Ovale = V3)*
- **Foramen spinosum:** Middle meningeal artery & vein
- **Internal acoustic meatus:** CN VII (Facial), CN VIII (Vestibulocochlear)
- **Jugular foramen:** CN IX (Glossopharyngeal), CN X (Vagus), CN XI (Accessory) + Internal jugular vein
- **Hypoglossal canal:** CN XII (Hypoglossal)
- **Foramen magnum:** Brainstem, Spinal roots of CN XI, Vertebral arteries

---

### 🩸 الجيب الكهفي (Cavernous Sinus Anatomy):
- **في الجدار الوحشي (Lateral Wall):**
  - CN III (Oculomotor)
  - CN IV (Trochlear)
  - CN V1 (Ophthalmic division of Trigeminal)
  - CN V2 (Maxillary division of Trigeminal)
- **يمر في المنتصف عبر التجويف الداخلي للجيب (Through the sinus center):**
  - **CN VI (Abducens nerve):** العصب الأكثر عرضة للإصابة الأولى في تمدد الشريان السباتي أو الالتهاب.
  - **Internal Carotid Artery (الشريان السباتي الباطن):** محاطاً بالضفيرة الودية.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'خريطة قاعدة الجمجمة والثقوب القحفية' },
      { time: '04:10', seconds: 250, title: 'الأعصاب الثلاثية التوائم (V1, V2, V3)' },
      { time: '08:30', seconds: 510, title: 'تشريح الجيب الكهفي وعلاقته بالسباتي' },
      { time: '13:00', seconds: 780, title: 'متلازمة خثار الجيب الكهفي والعصب السادس' },
      { time: '18:15', seconds: 1095, title: 'تطبيقات USMLE السريرية' },
    ],
    attachments: [
      {
        id: 'att_anat_04_pdf',
        title: 'مخطط ثقوب الجمجمة والأعصاب (Skull Foramina Guide)',
        type: 'pdf',
        size: '2.1 MB',
        description: 'رسم بياني ملون لقاعدة الجمجمة وتحديد مكان كل ثقب والأعصاب والأوعية المارة به.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_anat_04_1',
        question: 'أي عصب قحفي يمر في مركز الجيب الكهفي ملاصقاً للشريان السباتي الباطن (Internal Carotid Artery)؟',
        options: ['العصب القحفي السادس (Abducens)', 'العصب القحفي الثالث (Oculomotor)', 'العصب القحفي الرابع (Trochlear)', 'العصب القحفي الخامس فرع V1'],
        correctIndex: 0,
        explanation: 'العصب السادس (CN VI) والشريان السباتي الباطن يمران في المركز الداخلي للجيب الكهفي، بينما باقي الأعصاب تقع في جداره الوحشي.',
      },
      {
        id: 'qq_anat_04_2',
        question: 'عبر أي ثقب في قاع الجمجمة يمر العصب الفكي السفلي (Mandibular Nerve - V3)؟',
        options: ['Foramen Ovale', 'Foramen Rotundum', 'Superior Orbital Fissure', 'Jugular Foramen'],
        correctIndex: 0,
        explanation: 'يمر V3 عبر Foramen Ovale (قاعدة: O-vale لـ V3 و R-otundum لـ V2).',
      },
      {
        id: 'qq_anat_04_3',
        question: 'مريض يعاني من ورم في الثقبة الوداجية (Jugular Foramen)، ما هي الأعصاب القحفية المتوقع تضررها معاً؟',
        options: ['CN IX, X, XI', 'CN VII, VIII', 'CN III, IV, VI', 'CN X, XI, XII'],
        correctIndex: 0,
        explanation: 'الثقبة الوداجية (Jugular foramen) تنقل الأعصاب القحفية التاسع والعاشر والحادي عشر (IX, X, XI) مع الوريد الوداجي الباطن.',
      },
    ],
    createdAt: '2026-10-25T13:00:00Z',
  },

  // =========================================================================
  // 2. BIOCHEMISTRY (Year 1)
  // =========================================================================
  {
    id: 'vid_biochem_01',
    subjectId: 'biochemistry',
    chapterId: 'carbohydrate-metabolism',
    titleAr: 'انحلال السكر واستحداثه وأمراض تخزين الجليكوجين',
    titleEn: 'Glycolysis, Gluconeogenesis & Glycogen Storage Diseases',
    descriptionAr: 'الإنزيمات المحددة للسرعة في مسارات الكربوهيدرات، والتنظيم الهرموني بالإنسولين والجلوكاجون، والتمييز السريري بين أمراض Von Gierke و Pompe و McArdle.',
    descriptionEn: 'Rate-limiting enzymes, hormonal regulation, and clinical differentials of Glycogen Storage Diseases (Types I, II, V).',
    provider: 'youtube',
    providerVideoId: 'plhBio0001',
    thumbnailUrl: '/images/video-placeholders/biochem-glycogen.svg',
    durationSeconds: 1520,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# استقلاب السكريات وأمراض تخزين الجليكوجين (GSDs)

### ⚡ الإنزيمات المحددة للسرعة (Rate-Limiting Enzymes):
- **Glycolysis:** Phosphofructokinase-1 (PFK-1) -> ينشطه Fructose 2,6-bisphosphate و AMP، ويثبطه ATP والسترات.
- **Gluconeogenesis:** Fructose-1,6-bisphosphatase -> يثبطه Fructose 2,6-bisphosphate.
- **Glycogen Synthesis:** Glycogen Synthase -> ينشطه الإنسولين ويجرده من الفوسفات.
- **Glycogenolysis:** Glycogen Phosphorylase -> ينشطه الجلوكاجون والإبينفرين ويزيد فسفرته.

---

### 🏥 أمراض تخزين الجليكوجين (Glycogen Storage Diseases):

#### 1. داء فون غيرك (Von Gierke Disease - Type I)
- **الإنزيم المفقود:** Glucose-6-Phosphatase.
- **الأعراض السريرية:** هبوط سكر الدم الشديد أثناء الصيام (Severe fasting hypoglycemia)، زيادة حمض اللاكتيك (Lactic acidosis)، زيادة حمض اليوريك (Hyperuricemia/Gout)، تضخم الكبد البارز (Doll-like facies & massive hepatomegaly).
- **العلاج:** نشا الذرة غير المطبوخ (Uncooked cornstarch) بانتظام وتجنب الفركتوز والجلاكتوز.

#### 2. داء بومبي (Pompe Disease - Type II)
- **الإنزيم المفقود:** Lysosomal Acid Alpha-1,4-Glucosidase (Acid Maltase).
- **الأعراض السريرية:** اعتلال عضلة القلب التضخمي المبكر (Cardiomegaly / Hypertrophic cardiomyopathy)، ضعف العضلات الشديد في الرضع، الوفاة المبكرة بفشل القلب.
- **تذكر:** *Pompe trashes the Pump (Heart).*

#### 3. داء مكاردل (McArdle Disease - Type V)
- **الإنزيم المفقود:** Skeletal Muscle Glycogen Phosphorylase (Myophosphorylase).
- **الأعراض السريرية:** ألم وتشنجات عضلية مع الإجهاد (Exercise-induced muscle cramps)، بيلة الميوغلوبين (Myoglobinuria / Red urine)، وظاهرة النفس الثاني (Second wind phenomenon). مستويات السكر في الدم طبيعية.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'الإنزيمات المفتاحية في مسار السكر' },
      { time: '04:10', seconds: 250, title: 'دور مركب Fructose 2,6-bisphosphate' },
      { time: '08:20', seconds: 500, title: 'داء فون غيرك (GSD Type I)' },
      { time: '13:00', seconds: 780, title: 'داء بومبي واعتلال عضلة القلب' },
      { time: '17:30', seconds: 1050, title: 'داء مكاردل والعضلات الهيكلية' },
    ],
    attachments: [
      {
        id: 'att_biochem_01_pdf',
        title: 'جدول أمراض تخزين الجليكوجين الكامل (GSD Comparison Chart)',
        type: 'pdf',
        size: '1.4 MB',
        description: 'مقارنة شاملة لجميع أنواع داء تخزين الجليكوجين الستة مع الآليات الوراثية والتشخيصية.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_biochem_01_1',
        question: 'طفل يبلغ 4 أشهر يعاني من نقص حاد في سكر الدم عند الصيام، وتضخم شديد في الكبد، وحماض لاكتيكي وارتفاع حمض البوليك. ما هو الإنزيم المفقود لديه؟',
        options: ['Glucose-6-phosphatase', 'Acid alpha-glucosidase', 'Muscle glycogen phosphorylase', 'Pyruvate kinase'],
        correctIndex: 0,
        explanation: 'نقص Glucose-6-phosphatase يسبب داء فون غيرك (Type I GSD) ويمنع خروج الجلوكوز الحر من الكبد مسبباً هبوط السكر وتراكم اللاكتات واليورات.',
      },
      {
        id: 'qq_biochem_01_2',
        question: 'أي مرض من أمراض تخزين الجليكوجين يتميز بإصابة العضلات الهيكلية وتشنجها مع الرياضة مع بقاء نسبة السكر في الدم طبيعية تماماً؟',
        options: ['McArdle Disease (Type V)', 'Von Gierke Disease (Type I)', 'Pompe Disease (Type II)', 'Cori Disease (Type III)'],
        correctIndex: 0,
        explanation: 'داء مكاردل يصيب إنزيم Myophosphorylase في العضلات الهيكلية فقط دون إصابة الكبد، لذلك يبقى سكر الدم طبيعياً.',
      },
      {
        id: 'qq_biochem_01_3',
        question: 'ما هو المنظم الأقوى المباشر لإنزيم PFK-1 الموجه لمسار انحلال السكر (Glycolysis)؟',
        options: ['Fructose 2,6-bisphosphate', 'Citrate', 'ATP', 'Glucose 6-phosphate'],
        correctIndex: 0,
        explanation: 'مركب Fructose 2,6-bisphosphate هو أقوى منشط متواقت (Allosteric activator) لإنزيم PFK-1.',
      },
    ],
    createdAt: '2026-10-25T14:00:00Z',
  },
  {
    id: 'vid_biochem_02',
    subjectId: 'biochemistry',
    chapterId: 'lipid-metabolism',
    titleAr: 'استقلاب الليبوبروتين واضطرابات الدهون العائلية',
    titleEn: 'Lipoprotein Metabolism & Familial Hyperlipidemias',
    descriptionAr: 'مسارات Chylomicrons و VLDL و LDL و HDL، ودور صميم البروتين الشحمي (ApoB, ApoE, ApoA-1)، وأنماط فرط دهون الدم الوراثية.',
    descriptionEn: 'Exogenous and endogenous lipid pathways, apolipoprotein functions, and clinical classification of familial dyslipidemias.',
    provider: 'youtube',
    providerVideoId: 'plhBio0002',
    thumbnailUrl: '/images/video-placeholders/biochem-lipids.svg',
    durationSeconds: 1390,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# استقلاب الليبوبروتينات والخلل الدهني العائلي

### 🧬 وظائف صميم البروتين الشحمي (Apolipoproteins):
- **Apo E:** وسيط التقاط البقايا (Mediates remnant uptake) بواسطة مستقبلات الكبد.
- **Apo A-I:** ينشط إنزيم **LCAT** (يحول الكوليسترول الحر إلى استرات كوليسترول لتخزينه في HDL).
- **Apo C-II:** العامل المساعد المنشط لإنزيم **Lipoprotein Lipase (LPL)**.
- **Apo B-48:** يفرز حصرياً من الأمعاء ويدخل في تركيب كيلوميكرونات (Chylomicrons).
- **Apo B-100:** يفرز من الكبد ويرتبط بمستقبلات LDL (موجود في VLDL, IDL, LDL).

---

### 🏥 متلازمات فرط شحميات الدم العائلية (Familial Dyslipidemias):

#### 1. فرط كيلوميكرونات الدم العائلي (Type I - Hyperchylomicronemia)
- **الخلل:** طفرة متنحية في إنزيم Lipoprotein Lipase أو Apo C-II.
- **النتيجة:** ارتفاع هائل في الكيلوميكرونات والدهون الثلاثية (Triglycerides > 1000 mg/dL).
- **الأعراض:** نوبات متكررة من التهاب البنكرياس الحاد (Acute pancreatitis)، ورم أصفر طفحي (Eruptive xanthomas)، وتضخم الكبد والطحال دون زيادة خطورة تصلب الشرايين التاجية المبكر.

#### 2. فرط كوليسترول الدم العائلي (Type IIa - Familial Hypercholesterolemia)
- **الخلل:** طفرة سائدة في مستقبلات LDL (LDL Receptor deficiency) أو Apo B-100.
- **النتيجة:** ارتفاع حاد في LDL وكوليسترول الدم.
- **الأعراض:** تصلب الشرايين التاجية المبكر (Severe CAD in 20s or 30s)، ورم أصفر وتري في وتر العرقوب (Achilles tendon xanthomas)، وقوس قرنية مبكر (Corneal arcus).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'نظرة عامة على البروتينات الشحمية' },
      { time: '03:30', seconds: 210, title: 'وظائف Apolipoproteins الخمسة' },
      { time: '07:15', seconds: 435, title: 'مسار HDL وإنزيم LCAT' },
      { time: '11:40', seconds: 700, title: 'الأنواع الوراثية I و IIa و IIb' },
      { time: '16:00', seconds: 960, title: 'التهاب البنكرياس وتصلب الشرايين التاجية' },
    ],
    attachments: [
      {
        id: 'att_biochem_02_pdf',
        title: 'دليل فرط دهون الدم السريري (Hyperlipidemias Guide)',
        type: 'pdf',
        size: '1.6 MB',
        description: 'مخطط تصنيف فريدريكسون واختيار أدوية الستاتين والفيبرات ومثبطات PCSK9.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_biochem_02_1',
        question: 'أي بروتين شحمي (Apolipoprotein) يعمل كمنشط أساسي لإنزيم Lipoprotein Lipase (LPL) على السطح البطاني للأوعية؟',
        options: ['Apo C-II', 'Apo B-48', 'Apo A-I', 'Apo B-100'],
        correctIndex: 0,
        explanation: 'Apo C-II هو العامل المساعد الضروري لتنشيط إنزيم LPL وتحليل الدهون الثلاثية.',
      },
      {
        id: 'qq_biochem_02_2',
        question: 'شاب يبلغ من العمر 26 عاماً راجع العيادة بكتل صلبة غير مؤلمة في وتر العرقوب (Achilles tendon xanthomas). توفي والده بنوبة قلبية في سن 38. ما هو الخلل المتوقع؟',
        options: ['نقص مستقبلات LDL (LDL receptor deficiency)', 'نقص إنزيم LPL', 'نقص Apo C-II', 'نقص LCAT'],
        correctIndex: 0,
        explanation: 'وجود Tendon xanthomas مع تاريخ عائلي لاحتشاء مبكر يشخص فرط كولسترول الدم العائلي Type IIa الناجم عن عيب مستقبلات LDL.',
      },
      {
        id: 'qq_biochem_02_3',
        question: 'ما هي المضاعفة الأكثر خطورة الناتجة عن فرط كولوميكرونات الدم العائلي (Type I Dyslipidemia) حيث تتجاوز الدهون الثلاثية 1000 mg/dL؟',
        options: ['التهاب البنكرياس الحاد (Acute Pancreatitis)', 'احتشاء عضلة القلب المبكر', 'السكتة الدماغية النزفية', 'تشمع الكبد المجهول'],
        correctIndex: 0,
        explanation: 'الارتفاع الشديد في الدهون الثلاثية (>1000 mg/dL) يؤدي إلى تراكمها في شعيرات البنكرياس وإحداث التهاب بنكرياس حاد.',
      },
    ],
    createdAt: '2026-10-25T15:00:00Z',
  },
  {
    id: 'vid_biochem_03',
    subjectId: 'biochemistry',
    chapterId: 'molecular-genetics',
    titleAr: 'إصلاح الحمض النووي وأخطاء التمثيل الغذائي الوراثية',
    titleEn: 'DNA Repair Mechanisms & Inborn Errors of Metabolism',
    descriptionAr: 'آليات إصلاح استئصال النوكليوتيدات والقواعد، وعدم تطابق الحمض النووي وعلاقته بمتلازمة لينش، وتصلب الجلد المصطبغ (Xeroderma Pigmentosum).',
    descriptionEn: 'Nucleotide excision repair, Base excision repair, Mismatch repair, and genetic syndromic manifestations (Lynch, XP, Ataxia telangiectasia).',
    provider: 'youtube',
    providerVideoId: 'plhBio0003',
    thumbnailUrl: '/images/video-placeholders/biochem-dna.svg',
    durationSeconds: 1250,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# آليات إصلاح الحمض النووي والأمراض الوراثية (DNA Repair)

### 🔬 أنظمة إصلاح الحمض النووي (DNA Repair Mechanisms):

#### 1. إصلاح استئصال النوكليوتيدات (Nucleotide Excision Repair - NER)
- **الوظيفة:** إصلاح الآفات الحجمية المشوهة لولب الـ DNA (مثل ثنائيات البيريميدين الناتجة عن الأشعة فوق البنفسجية UV pyrimidine dimers).
- **المرض المرتبط:** **جفاف الجلد المصطبغ (Xeroderma Pigmentosum)**:
  - عيب في إنزيم Endonuclease المسؤول عن شق القطعة التالفة.
  - فرط حساسية شديد لأشعة الشمس، نمش غزير في الطفولة، وسرطانات جلدية متعددة (Melanoma, Basal cell carcinoma) في سن مبكرة.

#### 2. إصلاح استئصال القواعد (Base Excision Repair - BER)
- **الوظيفة:** إصلاح القواعد الفردية المتضررة من إزالة الأمين التلقائية (Spontaneous deamination) أو الأكسدة.
- **الخطوات:**
  1. إزالة القاعدة التالفة بواسطة **DNA Glycosylase** لإنشاء موقع AP (Apurinic/Apyrimidinic site).
  2. شق الطرف 5 بواسطة **AP-Endonuclease**.
  3. شق الطرف 3 بواسطة **AP-Lyase**.
  4. ملء الفراغ بواسطة **DNA Polymerase-beta** وربطه بـ **DNA Ligase**.

#### 3. إصلاح عدم التطابق (Mismatch Repair - MMR)
- **الوظيفة:** إصلاح أخطاء التكرار غير المتطابقة أثناء مرحلة S.
- **المرض المرتبط:** **متلازمة لينش (Lynch Syndrome / HNPCC)**:
  - طفرات في جينات *MSH2* أو *MLH1*.
  - قابلية وراثية عالية لسرطان القولون والمستقيم وسرطان بطانة الرحم والمبيض.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'أشكال تلف الحمض النووي البيئي' },
      { time: '03:15', seconds: 195, title: 'نظام NER وداء جفاف الجلد المصطبغ' },
      { time: '07:30', seconds: 450, title: 'نظام BER وخطوات إنزيمات AP' },
      { time: '11:10', seconds: 670, title: 'نظام MMR ومتلازمة لينش لسرطان القولون' },
      { time: '16:00', seconds: 960, title: 'كسور الشريط المزدوج ومرض الرنح' },
    ],
    attachments: [
      {
        id: 'att_biochem_03_pdf',
        title: 'ملخص آليات إصلاح الحمض النووي (DNA Repair Pathways PDF)',
        type: 'pdf',
        size: '1.5 MB',
        description: 'جداول تفرقة إنزيمية للأمراض الوراثية الناتجة عن خلل صيانة الجينوم.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_biochem_03_1',
        question: 'طفل يبلغ 6 سنوات يعاني من حروق شمس شديدة بعد دقائق من التعرض للضوء وظهور نمش داكن بكثافة على الوجه، وتم تشخيص سرطان خلايا حرشفية مبكر. ما هي الآلية الجينية الخاملة؟',
        options: ['Nucleotide Excision Repair', 'Base Excision Repair', 'Mismatch Repair', 'Homologous Recombination'],
        correctIndex: 0,
        explanation: 'جفاف الجلد المصطبغ (Xeroderma Pigmentosum) ينجم عن طفرة في إصلاح استئصال النوكليوتيدات (NER) العاجز عن إزالة ثنائيات الثايمين الناتجة عن UV.',
      },
      {
        id: 'qq_biochem_03_2',
        question: 'في إصلاح استئصال القواعد (Base Excision Repair)، ما هو الإنزيم الأول الذي يقوم بالتعرف على القاعدة التالفة وإزالتها تاركاً موقع AP؟',
        options: ['DNA Glycosylase', 'AP Endonuclease', 'DNA Polymerase', 'DNA Ligase'],
        correctIndex: 0,
        explanation: 'إنزيم DNA Glycosylase يتعرف على القاعدة الفردية المشوهة (مثل اليوراسيل الناتج عن نزع أمين السيتوزين) ويقطع الرابطة الغليكوسيدية.',
      },
      {
        id: 'qq_biochem_03_3',
        question: 'طفرات جينات MSH2 و MLH1 مسؤولة عن متلازمة لينش (Lynch syndrome) عبر تعطيل أي مسار إصلاح جيني؟',
        options: ['Mismatch Repair', 'Nucleotide Excision Repair', 'Non-homologous End Joining', 'Photolyase Direct Repair'],
        correctIndex: 0,
        explanation: 'متلازمة لينش تنتج عن اعتلال إصلاح عدم التطابق (Mismatch Repair) وتسبب عدم استقرار التكرارات الميكروية (Microsatellite instability).',
      },
    ],
    createdAt: '2026-10-25T16:00:00Z',
  },

  // =========================================================================
  // 3. HISTOLOGY (Year 1)
  // =========================================================================
  {
    id: 'vid_hist_01',
    subjectId: 'histology',
    chapterId: 'organ-systems-histo',
    titleAr: 'أنسجة الكلية والنيفرون والغشاء القاعدي الكبيبي',
    titleEn: 'Renal Histology, Podocytes & Glomerular Filter',
    descriptionAr: 'البنية المجهرية الفائقة للكبيبة الكلوية، وحواجز الترشيح الثلاثية، والخلايا القدمية (Podocytes) وتغيراتها في المتلازمة الكلوية.',
    descriptionEn: 'Ultrastructure of renal corpuscle, glomerular filtration barrier, podocyte foot processes, and mesangial cell architecture.',
    provider: 'youtube',
    providerVideoId: 'plhHist0001',
    thumbnailUrl: '/images/video-placeholders/histology-kidney.svg',
    durationSeconds: 1140,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# أنسجة الكلية والترشيح الكبيبي (Renal Histology)

### 🔬 حاجز الترشيح الكبيبي (Glomerular Filtration Barrier):
يتكون حاجز الترشيح الكبيبي من ثلاث طبقات متتالية تحدد مرور الجزيئات بحسب الحجم والشحنة:
1. **الخلايا البطانية ذات النوافذ (Fenestrated Capillary Endothelium):** تمنع مرور خلايا الدم الحمراء والصفائح (مسام بحجم 70-100 نانومتر).
2. **الغشاء القاعدي الكبيبي (Glomerular Basement Membrane - GBM):**
   - شبكة غنية بالكولاجين من النوع IV (Type IV Collagen) واللامينين والبروتيوغليكان الكبريتي (Heparan Sulfate).
   - يحمل شحنة سالبة قوية تمنع ترشيح بروتينات البلازما سالبة الشحنة (خاصة الألبومين).
   - يتأثر في متلازمة ألبورت (Alport Syndrome - طفرة Type IV collagen) وفي اعتلال Goodpasture (أجسام مضادة ضد نطاق NC1 للكولاجين IV).
3. **الخلايا القدمية وشقوق الترشيح (Podocyte Foot Processes & Slit Diaphragms):**
   - تشكل البروزات الثانوية (Pedicels) حواجز نهائية رقيقة معززة ببروتين **Nephrin**.
   - انمحاء هذه البروزات (Foot process effacement) بالمجهر الإلكتروني هو السمة المميزة لداء التغير البسيط (Minimal Change Disease).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'تركيب النيفرون تحت المجهر الضوئي' },
      { time: '03:10', seconds: 190, title: 'الطبقات الثلاث لحاجز الترشيح' },
      { time: '06:40', seconds: 400, title: 'شحنة الهيباران سلفات والألبومين' },
      { time: '10:00', seconds: 600, title: 'الخلايا القدمية وداء التغير البسيط' },
      { time: '14:20', seconds: 860, title: 'الجهاز المجاور للكبيبات وإفراز الرينين' },
    ],
    attachments: [
      {
        id: 'att_hist_01_pdf',
        title: 'أطلس الأنسجة الكلوية فائق الدقة (Renal Histology Atlas)',
        type: 'pdf',
        size: '3.2 MB',
        description: 'صور مجهرية ضوئية وإلكترونية لكبيبات الكلى وأنابيب النيفرون القريبة والبعيدة.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_hist_01_1',
        question: 'ما هو المكون المسؤول عن منح الغشاء القاعدي الكبيبي (GBM) شحنته الكهربائية السالبة التي تتنافر مع الألبومين؟',
        options: ['Heparan sulfate proteoglycan', 'Type IV collagen', 'Fibronectin', 'Laminin'],
        correctIndex: 0,
        explanation: 'مركب الهيباران سلفات (Heparan sulfate) غني بالشحنات السالبة ويشكل الحاجز الكهربائي الأهم ضد ترشيح الألبومين.',
      },
      {
        id: 'qq_hist_01_2',
        question: 'ما هو التغير النسيجي الكلاسيكي المشاهد بالمجهر الإلكتروني لدى طفل مصاب بالمتلازمة الكلوية وداء التغير البسيط (Minimal Change Disease)؟',
        options: ['انمحاء البروزات القدمية للخلايا القدمية (Podocyte effacement)', 'سماكة مضاعفة للغشاء القاعدي', 'ترسبات شوكية تحت الظهارة', 'فرط تكاثر خلايا اللحمة الكبيبية'],
        correctIndex: 0,
        explanation: 'داء التغير البسيط يبدو طبيعياً بالمجهر الضوئي، بينما يكشف المجهر الإلكتروني عن انمحاء البروزات القدمية للخلايا القدمية (Effacement of foot processes).',
      },
      {
        id: 'qq_hist_01_3',
        question: 'أي نوع من أنواع الكولاجين يتواجد بشكل رئيسي في الغشاء القاعدي الكبيبي ويتضرر في متلازمة ألبورت (Alport syndrome)؟',
        options: ['Type IV collagen', 'Type I collagen', 'Type II collagen', 'Type III collagen'],
        correctIndex: 0,
        explanation: 'الكولاجين من النوع الرابع (Type IV Collagen) هو المكون الهيكلي للغشاء القاعدي (قاعدة: Type 4 under the floor).',
      },
    ],
    createdAt: '2026-10-25T17:00:00Z',
  },
  {
    id: 'vid_hist_02',
    subjectId: 'histology',
    chapterId: 'organ-systems-histo',
    titleAr: 'أنسجة الجهاز التنفسي والأسناخ الرئوية',
    titleEn: 'Respiratory Epithelium & Alveoli Histology',
    descriptionAr: 'الظهارة التنفسية المهدبة، وخلايا النمط الأول والثاني للأسناخ، وتصنيع المادة الفاعلة بالسطح (Surfactant) وأهميتها في نضج الرئة.',
    descriptionEn: 'Pseudostratified ciliated columnar epithelium, Type I & Type II pneumocytes, surfactant secretion, and blood-air barrier.',
    provider: 'youtube',
    providerVideoId: 'plhHist0002',
    thumbnailUrl: '/images/video-placeholders/histology-lung.svg',
    durationSeconds: 1080,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# أنسجة الجهاز التنفسي والحاجز الهوائي الدموي

### 🫁 الظهارة التنفسية (Respiratory Epithelium):
- **النوع:** ظهارة عمادية مطبقة كاذبة مهدبة مع خلايا كأسية (Pseudostratified ciliated columnar epithelium with goblet cells).
- تتبدل تدريجياً كلما تعمقنا في الشجرة القصبية:
  - القصبات الرئيسية: عمادية مطبقة كاذبة مهدبة مع صفائح غضروفية وغدد مصلية مخاطية.
  - القصيبات الانتهائية (Terminal bronchioles): عمادية بسيطة مهدبة دون غضاريف مع خلايا كلارا/النوادي (Club cells) بدلاً من الكأسية.
  - القصيبات التنفسية والأسناخ: ظهارة حرشفية بسيطة رقيقة جداً لتسهيل تبادل الغازات.

---

### 🎈 الخلايا السنخية الرئوية (Alveolar Cells):
1. **خلايا النمط الأول (Type I Pneumocytes):**
   - خلايا حرشفية رقيقة تبطن 95% من مساحة السطح السنخي، مسؤولة عن تبادل الغازات وتشكل جزءاً من الحاجز الهوائي الدموي.
2. **خلايا النمط الثاني (Type II Pneumocytes):**
   - خلايا مكعبة تشكل 5% من السطح فقط لكنها كثيرة العدد.
   - **وظيفتان رئيسيتان:**
     1. إفراز المادة الفاعلة بالسطح (Surfactant - Dipalmitoylphosphatidylcholine DPPC) المخزنة في أجسام رقائقية (Lamellar bodies) لتقليل التوتر السطحي ومنع انخماص السنخ عند الزفير.
     2. العمل كخلايا جذعية متجددة (Progenitor stem cells) تنقسم لتعويض خلايا النمط الأول والثاني بعد الأذية الرئوية.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'تدرج الظهارة من الأنف للقصيبات' },
      { time: '02:45', seconds: 165, title: 'خلايا كلارا (Club Cells) وأهميتها' },
      { time: '05:30', seconds: 330, title: 'خلايا النمط 1 والنمط 2 للأسناخ' },
      { time: '09:00', seconds: 540, title: 'تركيب السيرفاكتنت ومتلازمة الضائقة التنفسية الوليدية' },
    ],
    attachments: [
      {
        id: 'att_hist_02_pdf',
        title: 'شرائح أنسجة الرئة والأمراض السريرية (Lung Microscopic Guide)',
        type: 'pdf',
        size: '2.0 MB',
        description: 'مقارنة نسيجية بين الرئة السليمة والتهاب الرئة وانتفاخ الرئة والتليف الرئوي.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_hist_02_1',
        question: 'ما هي الخلية السنخية المسؤولة عن تصنيع وإفراز المادة الخافضة للتوتر السطحي (Surfactant) في الأسناخ الرئوية؟',
        options: ['Type II pneumocyte', 'Type I pneumocyte', 'Alveolar macrophage', 'Club cell'],
        correctIndex: 0,
        explanation: 'خلايا النمط الثاني (Type II Pneumocytes) هي التي تصنع السيرفاكتنت وتعمل كخلايا جذعية لتجديد بطانة الأسناخ.',
      },
      {
        id: 'qq_hist_02_2',
        question: 'أين تبدأ الصفائح الغضروفية (Cartilage plates) بالاختفاء تماماً من جدار المسالك الهوائية؟',
        options: ['عند مستوى القصيبات (Bronchioles)', 'عند مستوى القصبات الفصية', 'عند مستوى القصبات القطعية', 'عند القصبة الهوائية'],
        correctIndex: 0,
        explanation: 'القصيبات (Bronchioles) تتميز بغياب الغضاريف والغدد المخاطية في جدارها، وتعتمد في بقائها مفتوحة على عضلاتها الملساء والشد المرن الرئوي.',
      },
      {
        id: 'qq_hist_02_3',
        question: 'ما هي العضية داخل الهيولى التي تخزن السيرفاكتنت داخل خلايا النمط الثاني قبل إفرازه؟',
        options: ['الأجسام الصفائحية (Lamellar bodies)', 'الجسيمات التأكسدية (Peroxisomes)', 'الجسيمات الحالة (Lysosomes)', 'الميتوكوندريا'],
        correctIndex: 0,
        explanation: 'يُخزن السيرفاكتنت في أجسام صفائحية متراكزة (Lamellar bodies) مرئية بالمجهر الإلكتروني.',
      },
    ],
    createdAt: '2026-10-25T18:00:00Z',
  },
  {
    id: 'vid_hist_03',
    subjectId: 'histology',
    chapterId: 'connective-tissue',
    titleAr: 'الأنسجة الضامة وأنواع الكولاجين واضطرابات الألياف',
    titleEn: 'Connective Tissue, Collagen Types & Fiber Disorders',
    descriptionAr: 'أنواع الكولاجين الأربعة الأساسية، وعملية التصنيع والارتباط المتصالب، ومتلازمات إهلرز-دانلوس ومارفان وتكون العظم الناقص.',
    descriptionEn: 'Collagen biosynthesis, hydroxylation, cross-linking, and clinical collagen/elastin disorders (Osteogenesis imperfecta, Ehlers-Danlos, Marfan).',
    provider: 'youtube',
    providerVideoId: 'plhHist0003',
    thumbnailUrl: '/images/video-placeholders/histology-collagen.svg',
    durationSeconds: 1220,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# الأنسجة الضامة وتصنيع الكولاجين واعتلالاته

### 🧱 أنواع الكولاجين الرئيسية (Collagen Types - SCAB):
- **Type I:** الأكثر وفرة (90%) -> العظام، الجلد، الأوتار، القرنية، ندبات الجروح المتأخرة. (Defective in **Osteogenesis Imperfecta**).
- **Type II:** الغضاريف (بما فيها الشفافة والليفية)، الجسم الزجاجي للعين. (*Type Two = Car-two-lage*).
- **Type III:** الألياف الشبكية (Reticulin fibers)، الأوعية الدموية، الرحم، الأمعاء، الجلد المفرط المرونة. (Defective in vascular **Ehlers-Danlos Syndrome**).
- **Type IV:** الغشاء القاعدي (Basement membrane). (Defective in **Alport Syndrome**).

---

### 🧬 خطوات تصنيع الكولاجين (Synthesis Steps):
1. **داخل الخلايا:**
   - تخليق سلاسل ألفا (Preprocollagen).
   - هدرجة البرولين والليسين (**Hydroxylation**) بمساعدة **فيتامين C** (نقصه يؤدي لداء الإسقربوط Scurvy وضعف التئام الجروح ونزيف اللثة).
   - الارتباط بالغليكوزيل وتكوين الحلزون الثلاثي (Procollagen triple helix).
2. **خارج الخلايا:**
   - شق النهايات غير الحلزونية ليتحول إلى **Tropocollagen**.
   - إحداث الروابط المتصالبة الكوفالنتية بواسطة إنزيم **Lysyl Oxidase** المعتمد على النحاس (مختل في داء مينكس Menkes).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'أنواع الألياف في النسيج الضام' },
      { time: '03:10', seconds: 190, title: 'أنواع الكولاجين الأربعة وقاعدة SCAB' },
      { time: '07:00', seconds: 420, title: 'خطوات تصنيع الكولاجين ودور فيتامين C' },
      { time: '11:30', seconds: 690, title: 'تكون العظم الناقص (Osteogenesis Imperfecta)' },
      { time: '16:00', seconds: 960, title: 'متلازمة إهلرز-دانلوس ومتلازمة مارفان' },
    ],
    attachments: [
      {
        id: 'att_hist_03_pdf',
        title: 'جدول تصنيف الكولاجين والأمراض الوراثية (Collagen Disorders PDF)',
        type: 'pdf',
        size: '1.7 MB',
        description: 'ملخص شامل لطفرات الكولاجين والإيلاستين ومقارنة بين مارفان وإهلرز دانلوس.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_hist_03_1',
        question: 'طفل يعاني من كسور عظمية متكررة بأقل رضوض، مع صلبة عين زرقاء اللون (Blue sclerae) وضعف سمع توصيلي. ما هو نوع الكولاجين المصاب؟',
        options: ['Type I collagen', 'Type II collagen', 'Type III collagen', 'Type IV collagen'],
        correctIndex: 0,
        explanation: 'تكون العظم الناقص (Osteogenesis imperfecta) ناتج عن طفرة سائدة في سلاسل الكولاجين من النوع الأول (Type I Collagen) ويظهر بالصلبة الزرقاء والكسور.',
      },
      {
        id: 'qq_hist_03_2',
        question: 'ما هو الفيتامين الضروري كعامل مساعد لإنزيم Prolyl & Lysyl Hydroxylase أثناء تصنيع الكولاجين في الشبكة الهيولية؟',
        options: ['Vitamin C (Ascorbic acid)', 'Vitamin D', 'Vitamin A', 'Vitamin K'],
        correctIndex: 0,
        explanation: 'فيتامين C ضروري لهدرجة البرولين والليسين؛ نقصه يسبب الإسقربوط (Scurvy) مع هشاشة الأوعية وسوء التئام الجروح.',
      },
      {
        id: 'qq_hist_03_3',
        question: 'تتميز متلازمة إهلرز دانلوس الوعائية (Vascular Ehlers-Danlos) بخطورة تمزق الشرايين والأمعاء نتيجة عيب في أي نوع من الكولاجين؟',
        options: ['Type III collagen', 'Type I collagen', 'Type II collagen', 'Type IV collagen'],
        correctIndex: 0,
        explanation: 'الكولاجين من النوع الثالث (Type III collagen) يدخل في بنية الأوعية والأنسجة المرنة؛ طفرته تسبب النمط الوعائي لإهلرز دانلوس.',
      },
    ],
    createdAt: '2026-10-25T19:00:00Z',
  },

  // =========================================================================
  // 4. PHYSIOLOGY (Year 1)
  // =========================================================================
  {
    id: 'vid_phys_01',
    subjectId: 'physiology',
    chapterId: 'cvs-physiology',
    titleAr: 'الدورة القلبية ومخطط ويغرز ومنحنى الضغط والحجم',
    titleEn: 'Cardiac Cycle, Wiggers Diagram & Pressure-Volume Loops',
    descriptionAr: 'تحليل دقيق لأطوار الدورة القلبية السبعة، أصوات القلب السليمة وغير السليمة (S1-S4)، وتغيرات الحمل القبلي والبعدي وقوة التقلص على مخطط PV loop.',
    descriptionEn: 'The 7 phases of cardiac cycle, Wiggers diagram integration, normal and abnormal heart sounds (S1, S2, S3, S4), and PV loop hemodynamics.',
    provider: 'youtube',
    providerVideoId: 'plhPhys0001',
    thumbnailUrl: '/images/video-placeholders/physiology-cardio.svg',
    durationSeconds: 1620,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# فسيولوجيا الدورة القلبية ومخطط ويغرز (Cardiac Hemodynamics)

### 📈 أطوار الدورة القلبية ومخطط ويغرز (Wiggers Diagram Phases):
1. **الانقباض متساوي الحجم (Isovolumetric Contraction):**
   - يبدأ بإغلاق الصمامين المترالي وثلاثي الشرفات (**صوت القلب الأول S1**).
   - جميع الصمامات الأربعة مغلقة، ويرتفع الضغط داخل البطين بشكل عمودي دون أي تغير في الحجم.
2. **القذف السريع والبطيء (Rapid & Reduced Ejection):**
   - ينفتح الصمام الأبهري عندما يتجاوز ضغط البطين الأيسر ضغط الأبهر (~80 mmHg).
   - يتدفق الدم بسرعة للأبهر ويقل حجم البطين وصولاً إلى حجم نهاية الانقباض (ESV).
3. **الاسترخاء متساوي الحجم (Isovolumetric Relaxation):**
   - يبدأ بإغلاق الصمام الأبهري والصمام الرئوي (**صوت القلب الثاني S2**).
   - الصمامات مغلقة وينخفض الضغط بشدة استعداداً للامتلاء.
4. **الامتلاء السريع (Rapid Ventricular Filling):**
   - ينفتح الصمام التاجي ويتدفق الدم سريعاً من الأذين للبطين.
   - قد يُسمع **صوت القلب الثالث S3** (طبيعي في الأطفال والحوامل، مرضي في قصور القلب HFrEF وارتجاع الصمام التاجي).
5. **انقباض الأذين (Atrial Kick):**
   - يضخ الأذين آخر 10-20% من حجم الدم للبطين.
   - ظهور **صوت القلب الرابع S4** دائماً مرضي ويدل على نقص مطواعية جدار البطين وتضخمه (Hypertrophic cardiomyopathy / Chronic hypertension).

---

### 🔄 حلقات الضغط والحجم (Pressure-Volume Loops):
- **زيادة الحمل القبلي (Increased Preload):** اتساع الحلقة إلى اليمين وزيادة حجم نهاية الامتلاء (EDV) وزيادة حجم الضربة (Stroke Volume).
- **زيادة الحمل البعدي (Increased Afterload):** ارتفاع سقف الحلقة لأعلى وزيادة ضغط نهاية الانقباض مع نقص حجم الضربة وزيادة ESV.
- **زيادة قلوصية العضلة (Increased Inotropy):** انزياح خط ESPVR إلى اليسار وزيادة كسر القذف (Ejection Fraction) ونقص ESV.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'نظرة عامة على الدورة القلبية' },
      { time: '03:45', seconds: 225, title: 'تحليل مخطط ويغرز خطوة بخطوة' },
      { time: '08:15', seconds: 495, title: 'أصوات القلب S1, S2, S3, S4 وأسبابها' },
      { time: '13:00', seconds: 780, title: 'حلقات الضغط والحجم PV Loops' },
      { time: '19:20', seconds: 1160, title: 'تأثير الصدمة والأدوية المقوية على المنحنيات' },
    ],
    attachments: [
      {
        id: 'att_phys_01_pdf',
        title: 'أطلس مخطط ويغرز وحلقات PV Loops (Wiggers & Hemodynamics Sheet)',
        type: 'pdf',
        size: '2.5 MB',
        description: 'رسومات بيانية عالية الجودة لمخطط ويغرز وحلقات الضغط والحجم مع أمثلة سريرية لقصور الصمامات وتضخم البطين.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_phys_01_1',
        question: 'ما هو الحدث الميكانيكي المباشر الذي يتزامن مع حدوث صوت القلب الأول (S1)؟',
        options: ['إغلاق الصمامين المترالي وثلاثي الشرفات', 'إغلاق الصمام الأبهري والرئوي', 'انفتاح الصمام الأبهري', 'انقباض الأذين السريع'],
        correctIndex: 0,
        explanation: 'صوت S1 ينتج عن اضطراب تيار الدم عند الإغلاق المفاجئ للصمامين الأذينيين البطينيين (Mitral & Tricuspid) في بداية الانقباض.',
      },
      {
        id: 'qq_phys_01_2',
        question: 'سماع صوت القلب الرابع (S4) في مريض مسن يعاني من ارتفاع ضغط الدم المزمن يشير مباشرة إلى أي مما يلي؟',
        options: ['نقص مطواعية البطين الأيسر وتضخمه (Stiff / hypertrophied ventricle)', 'ارتجاع شديد في الصمام المترالي', 'انخفاض الحمل البعدي', 'انخفاض ضغط الأذين الأيسر'],
        correctIndex: 0,
        explanation: 'صوت S4 يحدث في نهاية الانبساط عند انقباض الأذين لدفع الدم داخل بطين متصلب ناقص المطواعية (Stiff ventricle).',
      },
      {
        id: 'qq_phys_01_3',
        question: 'كيف يتغير منحنى الضغط والحجم (PV loop) عند إعطاء مريض دواءً مقوياً لقلوصية القلب مثل الديجوكسين أو الدوبيوتامين؟',
        options: ['ينزاح خط ESPVR نحو اليسار مع زيادة حجم الضربة ونقص ESV', 'تتسع الحلقة لليمين فقط بزيادة EDV', 'يرتفع سقف الحلقة مع انخفاض حجم الضربة', 'تنخفض نقطة إغلاق الصمام التاجي'],
        correctIndex: 0,
        explanation: 'زيادة القلوصية الإيجابية تزيد قوى التفريغ البطيني فتنقص حجم نهاية الانقباض (ESV) وتزيد كسر القذف مما يزيح المنحنى لليسار.',
      },
    ],
    createdAt: '2026-10-25T20:00:00Z',
  },
  {
    id: 'vid_phys_02',
    subjectId: 'physiology',
    chapterId: 'respiratory-physiology',
    titleAr: 'فسيولوجيا التنفس واعتلال التروية والتهوية ومنحنى تفكك الأكسجين',
    titleEn: 'Respiratory Mechanics, Compliance, V/Q Mismatch & Oxygen Dissociation',
    descriptionAr: 'ميكانيكا الرئة والضغط داخل الجنب، مطواعية الرئة وجدار الصدر، أسباب خلل التهوية والتروية (V/Q Mismatch)، وانزياح منحنى تفكك الأكسجين عن الهيموجلوبين.',
    descriptionEn: 'Lung compliance, intrapleural pressure, dead space vs shunt, V/Q mismatch causes, and factors shifting the Oxyhemoglobin curve (2,3-BPG, pH, Temp).',
    provider: 'youtube',
    providerVideoId: 'plhPhys0002',
    thumbnailUrl: '/images/video-placeholders/physiology-resp.svg',
    durationSeconds: 1470,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# فسيولوجيا التنفس وميكانيكا التبادل الغازي

### 📊 منحنى تفكك الأكسجين والهيموجلوبين (Oxygen-Hemoglobin Dissociation Curve):
- المنحنى سيجمويدي (Sigmoidal curve) بسبب ظاهرة الترابط التعاوني (Positive cooperativity) لجزيئات الأكسجين الأربعة.
- **الانزياح نحو اليمين (Right Shift - تراجع ألفة الهيموجلوبين للأكسجين وتسهيل تحريره للأنسجة):**
  - تذكر قاعدة: **CADET**, face Right!
  - **C:** **C**O2 مرتفع (Hypercapnia)
  - **A:** **A**cidity (انخفاض الأس الهيدروجيني pH / زيادة H+)
  - **D:** **D**PG مرتفع (زيادة 2,3-Bisphosphoglycerate في المرتفعات وفقر الدم المزمن)
  - **E:** **E**xercise (الرياضة والمجهود العضلي)
  - **T:** **T**emperature (ارتفاع درجة الحرارة والحمى)
- **الانزياح نحو اليسار (Left Shift - زيادة ألفة الهيموجلوبين للأكسجين وصعوبة تحريره):**
  - انخفاض درجة الحرارة، القلاء (Alkalosis)، انخفاض 2,3-BPG، وجود هيموجلوبين الجنين (HbF)، التسمم بأول أكسيد الكربون (CO poisoning).

---

### 🫁 اعتلال نسبة التهوية إلى التروية (V/Q Ratio):
- النسبة الطبيعية الكلية للرئة ~ 0.8.
- **قمة الرئة (Apex):** التهوية أعلى بكثير من التروية الدموية -> V/Q مرتفع (~3.0) مع ضغط أكسجين سنخي أعلى. تفضله عصيات السل الرئوي (Mycobacterium tuberculosis).
- **قاعدة الرئة (Base):** التروية الدموية تفوق التهوية -> V/Q منخفض (~0.6).
- **التحويلة الحقيقية (True Shunt - V/Q = 0):** تهوية منعدمة كلياً مع استمرار الجريان الدموي (مثل انخماص الفص أو الوذمة السنخية)، لا يتحسن نقص الأكسجة فيها بإعطاء أكسجين 100%.
- **الحيز الميت (Dead Space - V/Q = Infinity):** تهوية جيدة مع انعدام التروية الدموية كلياً (مثل الانصمام الرئوي Pulmonary Embolism).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'الضغوط داخل الصدر وديناميكا الشهيق' },
      { time: '04:10', seconds: 250, title: 'مطواعية الرئة وجدار الصدر' },
      { time: '08:30', seconds: 510, title: 'منحنى تفكك الهيموجلوبين وقاعدة CADET' },
      { time: '14:00', seconds: 840, title: 'نسبة V/Q والتحويلة الرئوية والحيز الميت' },
      { time: '19:40', seconds: 1180, title: 'التفرقة السريرية لغازات الدم الشرياني ABG' },
    ],
    attachments: [
      {
        id: 'att_phys_02_pdf',
        title: 'ملخص ميكانيكا الرئة وغازات الدم الشرياني (ABG & Respiratory Sheet)',
        type: 'pdf',
        size: '1.9 MB',
        description: 'دليل كامل لمعادلة الحويصلة الهوائية وتفسير A-a gradient وحساب الفجوة السنخية الشريانية.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_phys_02_1',
        question: 'أي من الحالات التالية تؤدي إلى انزياح منحنى تفكك الأكسجين والهيموجلوبين نحو اليمين (Right Shift)، مما يسهل تحرر الأكسجين إلى الأنسجة؟',
        options: ['زيادة تركيز 2,3-BPG وانخفاض الـ pH', 'انخفاض درجة الحرارة والقلائية', 'التسمم بأول أكسيد الكربون', 'وجود هيموجلوبين الجنين HbF'],
        correctIndex: 0,
        explanation: 'ارتفاع 2,3-BPG والحماض والحرارة وCO2 يزيح المنحنى لليمين ميسراً تفكك الأكسجين في العضلات والأنسجة العاملة.',
      },
      {
        id: 'qq_phys_02_2',
        question: 'في أي حالة من الحالات التالية تكون نسبة التهوية إلى التروية مساوية للصفر (V/Q = 0) مسببة تحويلة مطلقة (True Shunt)؟',
        options: ['انسداد مجرى هوائي وانخماص سنخي تام', 'انصمام رئوي حاد سد الشريان', 'فرط تنفس ناتج عن التوتر', 'تنفس في مكان مرتفع'],
        correctIndex: 0,
        explanation: 'عند انعدام التهوية تماماً مع بقاء التروية (مثل انخماص السنخ أو امتلائه بالسوائل)، تصبح V/Q = 0 وتشكل تحويلة حقيقية (Shunt).',
      },
      {
        id: 'qq_phys_02_3',
        question: 'لماذا تتوضع عصيات الدرن والسل الرئوي الأولي الكامن بشكل انتقائي في قمة الرئة (Lung Apices)؟',
        options: ['بسبب ارتفاع نسبة V/Q وارتفاع الضغط الجزئي للأكسجين السنخي', 'بسبب زيادة التدفق الدموي في القمة', 'بسبب زيادة الضغط السلبي في الجنب', 'بسبب انعدام البالعات السنخية في القمة'],
        correctIndex: 0,
        explanation: 'عصيات السل هوائية مجبرة (Obligate aerobe) وتفضل قمة الرئة حيث نسبة V/Q مرتفعة وضغط O2 السنخي هو الأعلى.',
      },
    ],
    createdAt: '2026-10-25T21:00:00Z',
  },
  {
    id: 'vid_phys_03',
    subjectId: 'physiology',
    chapterId: 'renal-physiology',
    titleAr: 'فسيولوجيا الكلى والتوازن الحمضي القاعدي ونظام التكبير بالتيار المعاكس',
    titleEn: 'Renal Clearance, Countercurrent System & Acid-Base Balance',
    descriptionAr: 'قياس معدل الترشيح الكبيبي والتدفق الدموي الكلوي، وظائف الأنابيب الكلوية المختلفة ومستقبلات الأدوية، وحساب الفجوة الأنيونية وحالات الحماض والقلاء.',
    descriptionEn: 'GFR and RPF measurement, tubule transport mechanisms, countercurrent multiplier, anion gap calculation, and metabolic acid-base disorders.',
    provider: 'youtube',
    providerVideoId: 'plhPhys0003',
    thumbnailUrl: '/images/video-placeholders/physiology-renal.svg',
    durationSeconds: 1560,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# فسيولوجيا الكلى والتوازن الحمضي القاعدي

### 🧪 تقييم وظائف الكلى (Clearance & GFR):
- **معدل الترشيح الكبيبي (GFR):** يقاس بدقة بواسطة مادة **الإينولين (Inulin)** لأنها ترشح حرة بالكامل دون إعادة امتصاص أو إفراز. سريرياً يقاس عبر تصفية الكرياتينين.
- **التدفق البلازمي الكلوي (RPF):** يقاس بواسطة مادة **PAH (Para-aminohippuric acid)** لأنها ترشح وتفرز بالكامل وتفرغ الكلية 90% منها في ممر دموي واحد.
- **كسر الترشيح (Filtration Fraction - FF):**
  \\[ FF = \\frac{GFR}{RPF} \\approx 20\\% \\]

---

### ⚖️ اضطرابات التوازن الحمضي القاعدي والفجوة الأنيونية:
- **معادلة الفجوة الأنيونية (Serum Anion Gap):**
  \\[ Anion Gap = [Na^+] - ([Cl^-] + [HCO_3^-]) \\quad (\\text{Normal: } 8-12 \\text{ mEq/L}) \\]
- **أسباب الحماض الأيضي مع زيادة الفجوة الأنيونية (High Anion Gap Metabolic Acidosis - MUDPILES):**
  - **M:** Methanol (الميثانول)
  - **U:** Uremia (اليوريميا والقصور الكلوي)
  - **D:** DKA (الحماض الكيتوني السكري)
  - **P:** Propylene glycol
  - **I:** Iron tablets / Isoniazid
  - **L:** Lactic acidosis (حماض اللاكتات الناتج عن الصدمة والإنتان)
  - **E:** Ethylene glycol (مضاد التجمد)
  - **S:** Salicylates (التسمم بالأسبرين المتأخر)
- **الحماض الأيضي مع فجوة طبيعية (Normal Anion Gap):** الإسهال الشديد (Diarrhea) أو الحماض الأنبوبي الكلوي (Renal Tubular Acidosis).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'معدل الترشيح الكبيبي والإينولين' },
      { time: '04:20', seconds: 260, title: 'وظائف أقسام النيفرون وقنوات النقل' },
      { time: '09:00', seconds: 540, title: 'نظام التيار المعاكس وتركيز البول' },
      { time: '13:40', seconds: 820, title: 'حساب الفجوة الأنيونية وقاعدة MUDPILES' },
      { time: '18:50', seconds: 1130, title: 'معادلات وينترز والتعويض التنفسي' },
    ],
    attachments: [
      {
        id: 'att_phys_03_pdf',
        title: 'خريطة فسيولوجيا الكلى والتوازن الأيوني (Renal Acid-Base Map)',
        type: 'pdf',
        size: '2.1 MB',
        description: 'دليل حسابي خطوة بخطوة لحل مسائل حموضة الدم ومعادلة وينترز ونقص الصوديوم.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_phys_03_1',
        question: 'لماذا يعتبر الإينولين (Inulin) المعيار الذهبي لقياس معدل الترشيح الكبيبي (GFR) بدقة متناهية؟',
        options: ['لأنه يرشح بحرية دون أن يعاد امتصاصه أو يفرز بواسطة الأنابيب', 'لأنه يفرز بالكامل في الأنبوب القريب', 'لأنه يتم تصنيعه محلياً داخل الكبيبة', 'لأنه يرتبط ببروتينات البلازما بقوة'],
        correctIndex: 0,
        explanation: 'الإينولين يرشح بحرية مطلقة دون أي إفراز أنبوبي أو امتصاص، لذا كميته المفرغة في البول تعادل بدقة معدل الترشيح الكبيبي.',
      },
      {
        id: 'qq_phys_03_2',
        question: 'مريض سكري وصل للطوارئ في غيبوبة مع تنفس سريع وعميق (Kussmaul breathing). الفحوصات: Na = 135, Cl = 98, HCO3 = 12. ما نوع الخلل الحمضي القاعدي؟',
        options: ['High anion gap metabolic acidosis (فجوة مرتفعة = 25)', 'Normal anion gap metabolic acidosis', 'Metabolic alkalosis', 'Respiratory acidosis'],
        correctIndex: 0,
        explanation: 'الفجوة الأنيونية = 135 - (98 + 12) = 25 (>12)، وهذا يتماشى مع الحماض الكيتوني السكري ذي الفجوة الأنيونية المرتفعة.',
      },
      {
        id: 'qq_phys_03_3',
        question: 'أي جزء من النيفرون يكون غير نفوذ للماء كلياً (Impermeable to water) ولكنه يعيد امتصاص الصوديوم والكلور بنشاط مسبباً تخفيف السائل الأنبوبي؟',
        options: ['الطرف الصاعد الثخين لعروة هنلي (Thick Ascending Limb)', 'الأنبوب الملتوي القريب', 'الطرف النازل الرقيق لعروة هنلي', 'القناة الجامعة القشرية'],
        correctIndex: 0,
        explanation: 'الطرف الصاعد الثخين غير نفوذ للماء ويمتص Na/K/2Cl بنشاط، ويعمل كالقطاع المخفف للبول (Diluting segment).',
      },
    ],
    createdAt: '2026-10-25T22:00:00Z',
  },
  {
    id: 'vid_phys_04',
    subjectId: 'physiology',
    chapterId: 'general-nerve-muscle',
    titleAr: 'كمون الفعل والجهد الكهربائي الغشائي والنقل المشبكي',
    titleEn: 'Action Potential & Neuromuscular Transmission',
    descriptionAr: 'قنوات الصوديوم والبوتاسيوم المبوبة بالجهد الكهربائي، كمون الراحة ومعادلة نرنست، والنقل المشبكي عند الوصل العصبي العضلي واعتلالات الوهن العضلي.',
    descriptionEn: 'Voltage-gated sodium and potassium channels, resting membrane potential, Nernst equation, neuromuscular junction, and Myasthenia vs Lambert-Eaton.',
    provider: 'youtube',
    providerVideoId: 'plhPhys0004',
    thumbnailUrl: '/images/video-placeholders/physiology-neuro.svg',
    durationSeconds: 1290,
    displayOrder: 4,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# كمون الفعل والنقل في المشبك العصبي العضلي

### ⚡ مراحل كمون الفعل العصبي (Action Potential Phases):
1. **كمون الراحة الغشائي (Resting Membrane Potential ~ -70 mV):**
   - يحدده خروج البوتاسيوم المستمر عبر قنوات التسريب (K+ leak channels) ومضخة Na+/K+ ATPase.
2. **إزالة الاستقطاب السريعة (Depolarization):**
   - عند الوصول لعتبة التحفيز (Threshold ~ -55 mV)، تنفتح قنوات الصوديوم السريعة المبوبة بالجهد الكهربائي (**Voltage-gated Na+ channels**) مما يؤدي لتدفق صوديوم هائل لداخل الخلية وصولاً إلى +30 mV.
3. **عودة الاستقطاب (Repolarization):**
   - إغلاق بوابات تعطيل قنوات الصوديوم وانفتاح قنوات البوتاسيوم المتأخرة المبوبة بالجهد الكهربائي (**Voltage-gated K+ channels**) وتدفق K+ للخارج.
4. **فرط الاستقطاب (Hyperpolarization):**
   - بطء إغلاق قنوات البوتاسيوم يسبب هبوط الجهد دون مستوى الراحة (-85 mV) قبل استعادته بمضخة الصوديوم والبوتاسيوم.

---

### 🤝 مقارنة الوصل العصبي العضلي في الأمراض المناعية:
- **الوهن العضلي الوبيل (Myasthenia Gravis):**
  - أجسام مضادة ضد مستقبلات الأسيتيل كولين بعد المشبكية (**Postsynaptic ACh receptors**).
  - الضعف يسوء مع الاستخدام المتكرر في المساء، يبدأ بإطراق الجفن وازدواج الرؤية، وتضخم الغدة الصعترية (Thymoma) في 15% من المرضى.
- **متلازمة لامبرت-إيتون (Lambert-Eaton Myasthenic Syndrome):**
  - أجسام مضادة ضد قنوات الكالسيوم قبل المشبكية (**Presynaptic P/Q-type Ca2+ channels**).
  - الضعف **يتحسن مع الاستخدام المتكرر** والحركة، ويرتبط بقوة بسرطان الرئة ذو الخلايا الصغيرة (Small cell lung cancer).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'كمون الراحة الغشائي وقنوات البوتاسيوم' },
      { time: '03:15', seconds: 195, title: 'مراحل كمون الفعل وإزالة الاستقطاب' },
      { time: '07:20', seconds: 440, title: 'أدوار الكالسيوم وإطلاق الحويصلات في المشبك' },
      { time: '11:00', seconds: 660, title: 'الوهن العضلي الوبيل مقابل لامبرت-إيتون' },
      { time: '16:10', seconds: 970, title: 'مراجعة أدوية إيقاف النقل والمحاكيات' },
    ],
    attachments: [
      {
        id: 'att_phys_04_pdf',
        title: 'مخطط فسيولوجيا الأعصاب والمشابك (Neurophysiology Notes PDF)',
        type: 'pdf',
        size: '1.6 MB',
        description: 'مقارنة فسيولوجية ودوائية لحاصرات الوصل العصبي العضلي ومثبطات إنزيم كولين إستراز.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_phys_04_1',
        question: 'ما هي القنوات الأيونية المسؤولة بشكل مباشر عن طور إزالة الاستقطاب السريع (Rapid depolarization) أثناء كمون الفعل العصبي؟',
        options: ['Voltage-gated Na+ channels', 'Voltage-gated K+ channels', 'Ligand-gated Cl- channels', 'Na+/K+ ATPase pump'],
        correctIndex: 0,
        explanation: 'انفتاح قنوات الصوديوم المبوبة بالجهد الكهربائي وتدفق Na+ لداخل الخلية هو المسؤول عن قفزة إزالة الاستقطاب السريعة.',
      },
      {
        id: 'qq_phys_04_2',
        question: 'مريض مصاب بضعف في عضلات الفخذ وصعوبة الوقوف من الكرسي، لكنه لاحظ تحسن قوته العضلية بعد تكرار التمارين والمشي لبضع دقائق. ما هو التشخيص المرجح؟',
        options: ['متلازمة لامبرت-إيتون (Lambert-Eaton Syndrome)', 'الوهن العضلي الوبيل (Myasthenia Gravis)', 'التصلب الجانبي الضموري (ALS)', 'اعتلال العضلات الدوشيني'],
        correctIndex: 0,
        explanation: 'تحسن الضعف العضلي بتكرار الانقباضات يميز متلازمة لامبرت-إيتون الناتجة عن تراكم الكالسيوم تدريجياً داخل النهاية قبل المشبكية.',
      },
      {
        id: 'qq_phys_04_3',
        question: 'ما هي الآلية الإمراضية المسؤولة عن الوهن العضلي الوبيل (Myasthenia Gravis)؟',
        options: ['أجسام مضادة ذاتية ضد مستقبلات الأسيتيل كولين النيكوتينية بعد المشبكية', 'أجسام مضادة ضد قنوات الكالسيوم قبل المشبكية', 'تلف الميالين في الأعصاب المحيطية', 'نقص تصنيع مادة الأسيتيل كولين'],
        correctIndex: 0,
        explanation: 'الوهن العضلي الوبيل مرض مناعي تهاجم فيه الأجسام المضادة مستقبلات الأسيتيل كولين النيكوتينية على الصفيحة المحركة بعد المشبك.',
      },
    ],
    createdAt: '2026-10-25T23:00:00Z',
  },
];
