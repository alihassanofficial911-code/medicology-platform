import { Video } from '../src/lib/types';

// Year 2: Microbiology, Parasitology, Pathology, Pharmacology (14 Lectures)
export const year2Videos: Video[] = [
  // =========================================================================
  // 5. MICROBIOLOGY (Year 2)
  // =========================================================================
  {
    id: 'vid_micro_01',
    subjectId: 'microbiology',
    chapterId: 'systemic-bacteriology',
    titleAr: 'المكورات العنقودية والعقدية والسموم الخارجية البكتيرية',
    titleEn: 'Staphylococcus, Streptococcus & Bacterial Exotoxins',
    descriptionAr: 'التفريق المخبري بين العنقوديات والعقديات عبر الكاتالاز والكوآغيولاز وأنماط التحلل الدموي والسموم الخارجية الفائقة (Superantigens) ومتلازمة الصدمة السمية.',
    descriptionEn: 'Laboratory differentiation of Gram-positive cocci (Catalase, Coagulase, Hemolysis), superantigen exotoxins, and toxic shock syndrome.',
    provider: 'youtube',
    providerVideoId: 'plhMicro001',
    thumbnailUrl: '/images/video-placeholders/micro-staph.svg',
    durationSeconds: 1350,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# المكورات الموجبة لصبغة غرام والسموم البكتيرية

### 🧫 شجرة التفرقة المخبرية (Gram-Positive Cocci):
1. **اختبار الكاتالاز (Catalase Test):**
   - **موجب (Catalase +):** المكورات العنقودية (*Staphylococci*) - تفرز فقاعات أكسجين مع H2O2.
     - **Coagulase +:** *Staphylococcus aureus* (تخثر البلازما، مستعمرات ذهبية، تفرز TSST-1، تسمم غذائي معوي سريع).
     - **Coagulase -:**
       - حساس للـ Novobiocin: *Staphylococcus epidermidis* (إصابة القساطر والأجهزة الصناعية عبر تشكيل Biofilm).
       - مقاوم للـ Novobiocin: *Staphylococcus saprophyticus* (التهاب مجاري بولية في الشابات النشطات جنسياً).
   - **سالب (Catalase -):** المكورات العقدية (*Streptococci*).
     - **Beta-hemolytic (تحلل دم كامل شفاف):**
       - حساس للـ Bacitracin (Group A): *Streptococcus pyogenes* (التهاب الحلق، الحمى القرمزية، الحمى الرثوية).
       - مقاوم للـ Bacitracin (Group B): *Streptococcus agalactiae* (التهاب السحايا وإنتان حديثي الولادة).
     - **Alpha-hemolytic (تحلل دم جزئي مخضر):**
       - حساس للـ Optochin ومذاب بالصفراء: *Streptococcus pneumoniae* (ذات الرئة، السحايا، التهاب الأذن).
       - مقاوم للـ Optochin: *Viridans streptococci* (تسوس الأسنان، التهاب شغاف القلب تحت الحاد بعد إجراءات الأسنان).

---

### 💥 السموم الخارقة (Superantigens):
- ترتبط مباشرة بالمنطقة المحيطة بـ **MHC class II** على الخلية المقدمة للمستضد ومستقبل الخلايا التائية **TCR V-beta chain** دون معالجة داخلية.
- تؤدي إلى تنشيط عاصف وغير نوعي لـ 20% من الخلايا التائية وإفراز هائل لـ **IL-1, IL-2, TNF-alpha, IFN-gamma**.
- **المظهر السريري:** حمى شديدة، طفح جلدي حمامي مقشر في الراحتين والأخمصين، هبوط ضغط حاد وفشل متعدد الأعضاء (Toxic Shock Syndrome).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'التصنيف الشجري للمكورات الإيجابية' },
      { time: '04:10', seconds: 250, title: 'العنقودية الذهبية وأنواع السموم الخارجية' },
      { time: '08:40', seconds: 520, title: 'العقديات القيحية وعواقب الحمى الرثوية' },
      { time: '13:30', seconds: 810, title: 'آلية عمل المستضدات الفائقة وعاصفة السيتوكينات' },
      { time: '18:00', seconds: 1080, title: 'الأسئلة السريرية الأكثر تكراراً' },
    ],
    attachments: [
      {
        id: 'att_micro_01_pdf',
        title: 'شجرة التعرف البكتيري المخبري الكاملة (Bacteriology Flowchart PDF)',
        type: 'pdf',
        size: '1.8 MB',
        description: 'مخططات التفرقة بين البكتيريا الموجبة والسالبة لصبغة غرام واختبارات الحساسية الحيوية.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_micro_01_1',
        question: 'ما هو الاختبار الأولي الحاسم للتفريق بين جنس المكورات العنقودية (Staphylococcus) والمكورات العقدية (Streptococcus)؟',
        options: ['اختبار الكاتالاز (Catalase test)', 'اختبار التخثر (Coagulase test)', 'اختبار الحساسية للباستراسين', 'صبغة غرام'],
        correctIndex: 0,
        explanation: 'اختبار الكاتالاز يميز العنقوديات (موجبة الكاتالاز وتنتج فقاعات O2) عن العقديات (سالبة الكاتالاز).',
      },
      {
        id: 'qq_micro_01_2',
        question: 'كيف يتسبب سم متلازمة الصدمة السمية (TSST-1) في حدوث عاصفة السيتوكينات وهبوط الضغط الحاد؟',
        options: ['بالربط المباشر غير النوعي بين MHC-II ومستقبل الخلية التائية TCR', 'بتثبيط تصنيع البروتين في الريبوسوم 60S', 'بزيادة مستويات cGMP المعوية', 'بتحطيم أغشية الخلايا عبر إنزيم الليسيثيناز'],
        correctIndex: 0,
        explanation: 'سم TSST-1 يعمل كمستضد فائق (Superantigen) يربط مباشرة بين MHC class II و TCR مما ينشط أعداداً ضخمة من الخلايا التائية.',
      },
      {
        id: 'qq_micro_01_3',
        question: 'مريضة زرعت صمام قلب صنعي، أصيبت بعد 6 أشهر بالتهاب شغاف القلب. أظهرت المزارع مكورات موجبة غرام سالبة الكوآغيولاز حساسة للـ Novobiocin وتفرز غشاءً حيوياً (Biofilm). ما هي البكتيريا؟',
        options: ['Staphylococcus epidermidis', 'Staphylococcus saprophyticus', 'Streptococcus viridans', 'Enterococcus faecalis'],
        correctIndex: 0,
        explanation: 'العنقودية البشروية (Staphylococcus epidermidis) هي السبب الرئيسي لعدوى الأجهزة المزروعة لتشكيلها للغشاء الحيوي (Biofilm).',
      },
    ],
    createdAt: '2026-10-26T00:00:00Z',
  },
  {
    id: 'vid_micro_02',
    subjectId: 'microbiology',
    chapterId: 'virology',
    titleAr: 'فيروسات الكبد الوبائية وآليات التكاثر والمناعة',
    titleEn: 'Hepatitis Viruses A-E & Viral Pathogenesis',
    descriptionAr: 'المقارنة الفيروسية بين التهاب الكبد A, B, C, D, E، قراءة دلالات ومستضدات فيروس B (HBsAg, HBeAg, Anti-HBc)، وبروتوكولات العلاج والمناعة.',
    descriptionEn: 'Virology and transmission of Hepatitis A through E, detailed serological window interpretation for HBV, and chronic risk of HCV.',
    provider: 'youtube',
    providerVideoId: 'plhMicro002',
    thumbnailUrl: '/images/video-placeholders/micro-hep.svg',
    durationSeconds: 1420,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# فيروسات الكبد الوبائية والمصليات السريرية (Viral Hepatitis)

### 📊 مقارنة فيروسات الكبد (Hepatitis A to E):
- **HAV (Picornavirus - RNA):** ينتقل فموياً برازياً (Fecal-oral)، دورة حادة محددة ذاتياً، لا يسبب إزماناً أو تشمعاً.
- **HBV (Hepadnavirus - dsDNA جزئي):** ينتقل حقنياً وجنسياً وعمودياً عند الولادة. يملك إنزيم Reverse Transcriptase. يسبب إزماناً في 90% من حديثي الولادة و 5-10% من البالغين.
- **HCV (Flavivirus - RNA):** ينتقل بالدم والحقن الوريدي. يتصف بنقص تدقيق البوليميراز (Lack of 3' to 5' exonuclease) مما يخلق طفرات هائلة ومستضدات متغيرة (Hypervariable regions). يسبب إزماناً في 80% من المصابين وتشمعاً وسرطان كبد (HCC).
- **HDV (Deltavirus - Circular RNA):** فيروس ناقص يعتمد على غلاف **HBsAg** للعدوى. الإصابة المتزامنة (Coinfection) أو الفوقية (Superinfection) تزيد خطر التهاب الكبد الصاعق.
- **HEV (Hepevirus - RNA):** ينتقل فموياً برازياً. خطير جداً ونسبة وفياته تصل لـ 20% في النساء الحوامل (Fulminant hepatic failure in pregnancy).

---

### 🧬 فك شفرة مصليات فيروس الكبد B (HBV Serology Window):
| الحالة السريرية | HBsAg | Anti-HBs | HBeAg | Anti-HBe | Anti-HBc IgM | Anti-HBc IgG |
|---|---|---|---|---|---|---|
| **التهاب حاد (Acute HBV)** | **(+)** | (-) | **(+)** | (-) | **(+)** | (-) |
| **فترة النافذة (Window Period)** | (-) | (-) | (-) | **(+)** | **(+)** | (-) |
| **التهاب مزمن عالي الفوعة** | **(+)** | (-) | **(+)** | (-) | (-) | **(+)** |
| **تعافي بعد إصابة طبيعية** | (-) | **(+)** | (-) | **(+)** | (-) | **(+)** |
| **مناعة بالتطعيم (Vaccination)** | (-) | **(+)** | (-) | (-) | (-) | (-) |`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'خصائص الفيروسات الخمسة ومسارات الانتقال' },
      { time: '03:40', seconds: 220, title: 'تركيب فيروس B وإنزيم النسخ العكسي' },
      { time: '07:30', seconds: 450, title: 'جدول الدلالات المصلية وتفسير فترة النافذة' },
      { time: '12:15', seconds: 735, title: 'فيروس C والتنوع المستضدي الفائق' },
      { time: '16:40', seconds: 1000, title: 'فيروس D الناقص وفيروس E في الحمل' },
    ],
    attachments: [
      {
        id: 'att_micro_02_pdf',
        title: 'دليل قراءة مصليات فيروسات الكبد (HBV Serology Decoded PDF)',
        type: 'pdf',
        size: '1.5 MB',
        description: 'مسائل تدريبية وحالات إكلينيكية لقراءة تحاليل HBsAg و Anti-HBs و Anti-HBc بدقة.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_micro_02_1',
        question: 'شاب أجرى تحليلاً وقائياً فكانت النتيجة: HBsAg سلبي، Anti-HBs إيجابي، Anti-HBc سلبي. ما هي دلالة هذه التحاليل؟',
        options: ['المريض محصن عن طريق التطعيم باللقاح (Vaccinated)', 'المريض تعافى من إصابة قديمة بفيروس B', 'المريض في فترة النافذة (Window Period)', 'المريض مصاب بالتهاب مزمن كامن'],
        correctIndex: 0,
        explanation: 'وجود Anti-HBs منفرداً مع سلبية Anti-HBc يدل على أخذ لقاح فيروس B المحتوي فقط على مستضد السطح دون تعرض للفيروس الحقيقي.',
      },
      {
        id: 'qq_micro_02_2',
        question: 'في أي فترة من مراحل التهاب الكبد B الحاد يكون الدليل المصلي الإيجابي الوحيد في دم المريض هو Anti-HBc IgM؟',
        options: ['فترة النافذة المصلية (Window Period)', 'فترة الحضانة الأولى', 'فترة التعافي التام', 'فترة الإزمان المستقر'],
        correctIndex: 0,
        explanation: 'في فترة النافذة، يختفي HBsAg ولم يظهر بعد Anti-HBs الحر، ويكون Anti-HBc IgM هو الدلالة المشخصة الوحيدة.',
      },
      {
        id: 'qq_micro_02_3',
        question: 'فيروس الكبد الوبائي E (HEV) يمثل خطورة استثنائية تؤدي للقصور الكبدي الصاعق والوفاة بنسبة 20% عند إصابة أي فئة؟',
        options: ['النساء الحوامل في الثلث الثالث (Pregnant women)', 'مرضى السكري المسنين', 'الأطفال الرضع دون سن سنة', 'المرضى الخاضعين لغسيل الكلى'],
        correctIndex: 0,
        explanation: 'فيروس التهاب الكبد E يتميز بإحداث فشل كبدي صاعق ووفيات مرتفعة جداً لدى الحوامل في الثلث الثالث من الحمل.',
      },
    ],
    createdAt: '2026-10-26T01:00:00Z',
  },
  {
    id: 'vid_micro_03',
    subjectId: 'microbiology',
    chapterId: 'immunology',
    titleAr: 'آليات فرط الحساسية المناعية من النوع الأول إلى الرابع',
    titleEn: 'Hypersensitivity Reactions Types I-IV (Gell & Coombs)',
    descriptionAr: 'تصنيف جيل وكومبس للتفاعلات التحسسية: تفاعلات IgE التأقية، التفاعلات السامة للخلايا بواسطة الأجسام المضادة، المعقدات المناعية، والمناعة الخلوية المتأخرة.',
    descriptionEn: 'Gell and Coombs classification: Type I (Anaphylaxis), Type II (Cytotoxic), Type III (Immune complex), Type IV (Cell-mediated delayed).',
    provider: 'youtube',
    providerVideoId: 'plhMicro003',
    thumbnailUrl: '/images/video-placeholders/micro-immuno.svg',
    durationSeconds: 1380,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# أنماط فرط الحساسية المناعية الأربعة (Hypersensitivity Types)

### 🏷️ قاعدة التذكر الذهبية (ACID):
- **Type I:** **A**llergy / Anaphylaxis (تأقي وتحسس مباشر)
- **Type II:** **C**ytotoxic (مضاد للخلايا بواسطة الأجسام المضادة)
- **Type III:** **I**mmune Complex (معقدات مناعية مترسبة)
- **Type IV:** **D**elayed (خلوي متأخر بالخلايا التائية)

---

### 🔬 التحليل السريري للأنواع الأربعة:
1. **Type I Hypersensitivity (IgE mediated):**
   - ارتباط المستضد بجزيئات IgE المثبتة مسبقاً على الخلايا البدينة (Mast cells) وقاعديات الدم وإحداث ارتباط متصالب (Cross-linking).
   - إفراز فوري للهيستامين وإفراز متأخر لليوكوترايينات (LTC4, LTD4, LTE4).
   - *أمثلة:* صدمة الحساسية (Anaphylaxis)، الربو القصبي التأتبي، الشرى والحساسية الغذائية.
2. **Type II Hypersensitivity (Antibody-mediated cytotoxic):**
   - ارتباط IgG أو IgM بمستضدات ثابتة على أسطح الخلايا أو الأنسجة.
   - تدمير الخلايا بتفعيل المتممة (MAC)، أو الطهاية والبلعمة، أو تحريض السمية الخلوية المعتمدة على الأجسام المضادة (ADCC).
   - *أمثلة:* انحلال الدم الوراثي للجنين (Rh incompatibility)، داء غريفز، الوهن العضلي الوبيل، فقر الدم الانحلالي المناعي.
3. **Type III Hypersensitivity (Immune Complex):**
   - التقاء الأجسام المضادة (IgG) مع مستضدات ذائبة في الدم وتشكيل معقدات مناعية تترسب في الأوعية الدقيقة والكبيبات والمفاصل مما يجذب العدلات عبر C5a.
   - *أمثلة:* الذئبة الحمراء الجهازية (SLE)، داء المصل (Serum sickness)، التهاب الكبيبات والكلية بعد العقديات (PSGN).
4. **Type IV Hypersensitivity (Delayed-type T-cell mediated):**
   - لا يتضمن أي أجسام مضادة؛ يتم بوساطة الخلايا التائية المفرزة للسيتوكينات (CD4+ Th1) أو القاتلة المباشرة (CD8+ CTLs).
   - *أمثلة:* اختبار التوبركولين الجلدي للسل (PPD test)، التهاب الجلد التماسي باللبلاب السام أو النيكل، ورفض الطعوم الخلوي.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'المقدمة وقاعدة ACID الأبجدية' },
      { time: '02:40', seconds: 160, title: 'النمط 1 وإفراز الهيستامين واليوكوترايين' },
      { time: '06:30', seconds: 390, title: 'النمط 2 وتخريب الخلايا المستهدفة' },
      { time: '10:15', seconds: 615, title: 'النمط 3 والمعقدات المناعية والذئبة' },
      { time: '14:20', seconds: 860, title: 'النمط 4 واختبار PPD لمرض الدرن' },
    ],
    attachments: [
      {
        id: 'att_micro_03_pdf',
        title: 'جدول مقارنة تفاعلات فرط الحساسية الشامل (Hypersensitivity Summary)',
        type: 'pdf',
        size: '1.4 MB',
        description: 'مقارنة دقيقة بين آليات Gell & Coombs مع أمثلة سريرية لأسئلة امتحانات البورد.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_micro_03_1',
        question: 'أي نوع من تفاعلات فرط الحساسية يتميز بعدم مشاركة الأجسام المضادة ويعتمد كلياً على الخلايا التائية اللمفاوية؟',
        options: ['Type IV (Delayed-type)', 'Type I (Immediate)', 'Type II (Cytotoxic)', 'Type III (Immune complex)'],
        correctIndex: 0,
        explanation: 'النمط الرابع (Type IV) هو التفاعل الوحيد المتواسط بالخلايا (Cell-mediated) دون تدخل الأجسام المضادة (مثل اختبار PPD والتهاب الجلد التماسي).',
      },
      {
        id: 'qq_micro_03_2',
        question: 'مريض يعاني من الذئبة الحمراء الجهازية (SLE) ويظهر التهاب كبيبات الكلى مع انخفاض مستويات المتممة C3 و C4. ما هو نوع فرط الحساسية المسبب لتلف الكلى؟',
        options: ['Type III Hypersensitivity', 'Type I Hypersensitivity', 'Type II Hypersensitivity', 'Type IV Hypersensitivity'],
        correctIndex: 0,
        explanation: 'الذئبة الحمامية الجهازية تمثل النموذج الكلاسيكي للنمط الثالث (Type III) حيث تترسب المعقدات المناعية في الشعيرات الكبيبية وتفعل المتممة.',
      },
      {
        id: 'qq_micro_03_3',
        question: 'طفل تعرض للسعة نحلة، وخلال دقيقتين أصيب بانتفاخ الشفاه وأزيز تنفسي وهبوط ضغط الدم. ما هي الوسائط الكيميائية المسؤولة عن الطور المتأخر للربو؟',
        options: ['اليوكوترايينات (Leukotrienes LTC4, LTD4, LTE4)', 'الهيستامين المخزن مسبقاً', 'الثرومبوكسان A2', 'الإنترفيرون غاما'],
        correctIndex: 0,
        explanation: 'اليوكوترايينات (C4, D4, E4) هي التي تتصنع حديثاً بعد تحفيز الخلايا البدينة وتسبب تشنج القصبات والوذمة في الطور المتأخر من النمط الأول.',
      },
    ],
    createdAt: '2026-10-26T02:00:00Z',
  },

  // =========================================================================
  // 6. PARASITOLOGY (Year 2)
  // =========================================================================
  {
    id: 'vid_para_01',
    subjectId: 'parasitology',
    chapterId: 'trematodes',
    titleAr: 'ديدان البلهارسيا البولية والمعوية في مصر والتليف الكبدي',
    titleEn: 'Schistosomiasis: S. haematobium, S. mansoni & Pipestem Fibrosis',
    descriptionAr: 'دورة حياة البلهارسيا، العائل الوسيط (قواقع بولينوس وبايومفلاريا)، البلهارسيا البولية وسرطان المثانة الحرشفي، والبلهارسيا المعوية وتليف سيمرز الكبدي.',
    descriptionEn: 'Life cycle of Schistosoma, intermediate snail hosts, S. haematobium and Squamous Cell Carcinoma of bladder, and S. mansoni pipestem fibrosis.',
    provider: 'youtube',
    providerVideoId: 'plhPara001',
    thumbnailUrl: '/images/video-placeholders/para-schisto.svg',
    durationSeconds: 1320,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# ديدان البلهارسيا (Schistosomiasis / Bilharziasis)

### 🐌 دورة الحياة والعائل الوسيط:
- **الطور المعدي للإنسان:** المذنبة المشوكة الذيل (**Cercaria**) التي تخترق الجلد السليم أثناء السباحة في المياه العذبة.
- **العائل الوسيط (قواقع المياه العذبة):**
  - *Schistosoma mansoni:* قوقعة **Biomphalaria**.
  - *Schistosoma haematobium:* قوقعة **Bulinus**.

---

### ⚖️ مقارنة النوعين الأساسيين في مصر:
1. **البلهارسيا البولية (Schistosoma haematobium):**
   - **الموطن:** أوردة الضفيرة الوريدية المثانية (Vesical venous plexus).
   - **شكل البيضة:** بيضة بيضاوية ذات شوكة طرفية نهائية (**Terminal spine**).
   - **المظاهر السريرية:** بيلة دموية غير مؤلمة في نهاية التبول (Terminal painless hematuria)، وتكلس جدار المثانة، واستسقاء الكلية.
   - **الورم المرتبط:** **سرطان المثانة حرشفي الخلايا (Squamous Cell Carcinoma of the urinary bladder)** نتيجة التخريش المزمن.
2. **البلهارسيا المعوية (Schistosoma mansoni):**
   - **الموطن:** أوردة المساريقي السفلي (Inferior mesenteric venules).
   - **شكل البيضة:** بيضة بيضاوية ذات شوكة جانبية بارزة ضخمة (**Prominent lateral spine**).
   - **المظاهر السريرية:** إسهال مدمى ومخاطي، زحير، وتسلل البيض عبر الدوران البابي إلى الكبد.
   - **النتيجة الكبدية:** ورم حبيبي حول الأوردة البابية وتليف حول بابي دون تخريب البنية الفصيصية للكبد (**Symmers pipestem periportal fibrosis**)، مما يؤدي إلى فرط ضغط وريد الباب الشديد وتضخم الطحال ودوالي المريء مع احتفاظ خلايا الكبد بوظائفها المصنعة سليمة.

---

### 💊 العلاج المعتمد:
- الدواء المفضل لجميع أنواع البلهارسيا هو **Praziquantel** (يزيد نفاذية غشاء الدودة للكالسيوم مسبباً شللاً تقلصياً وموت الدودة).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'الأهمية التاريخية والوبائية في مصر' },
      { time: '03:10', seconds: 190, title: 'دورة الحياة والقواقع واختراق السركاريا' },
      { time: '06:50', seconds: 410, title: 'البلهارسيا البولية والشوكة الطرفية وسرطان المثانة' },
      { time: '11:15', seconds: 675, title: 'البلهارسيا المعوية وتليف سيمرز ودوالي المريء' },
      { time: '15:40', seconds: 940, title: 'عقار البرازيكوانتيل وجرعات الاستئصال' },
    ],
    attachments: [
      {
        id: 'att_para_01_pdf',
        title: 'ملخص البلهارسيا السريري والتشخيصي (Schistosomiasis Guide PDF)',
        type: 'pdf',
        size: '1.7 MB',
        description: 'صور مجهرية للأشواك الطرفية والجانبية وعلامات الفحص بالموجات الصوتية للكبد والمثانة.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_para_01_1',
        question: 'فلاح مصري يبلغ 45 عاماً يعاني من بيلة دموية متكررة في نهاية التبول. أظهر تحليل البول بيوضاً طفيلية ذات شوكة طرفية نهائية (Terminal spine). ما هو الخطر الأورامي الأكثر ارتباطاً بحالته؟',
        options: ['Squamous cell carcinoma of bladder', 'Transitional cell carcinoma', 'Renal cell carcinoma', 'Adenocarcinoma of prostate'],
        correctIndex: 0,
        explanation: 'التهاب المثانة المزمن ببيض Schistosoma haematobium ذي الشوكة الطرفية يؤدي للتحول الحرشفية ثم سرطان المثانة حرشفي الخلايا (Squamous cell carcinoma).',
      },
      {
        id: 'qq_para_01_2',
        question: 'ما هي الخاصية المجهرية المميزة لبيضة طفيل البلهارسيا المعوية (Schistosoma mansoni) في عينة البراز؟',
        options: ['شوكة جانبية كبيرة وبارزة (Large lateral spine)', 'شوكة طرفية نهائية', 'غطاء علوي operculum', 'جدار ثنائي القطب'],
        correctIndex: 0,
        explanation: 'تتميز بيضة S. mansoni بوجود شوكة جانبية بارزة وحادة (Prominent lateral spine).',
      },
      {
        id: 'qq_para_01_3',
        question: 'ما هو الدواء المفضل (Drug of choice) لعلاج جميع أنواع البلهارسيا في البروتوكولات الطبية؟',
        options: ['Praziquantel', 'Albendazole', 'Metronidazole', 'Ivermectin'],
        correctIndex: 0,
        explanation: 'عقار البرازيكوانتيل (Praziquantel) هو العلاج القياسي لجميع أنواع الديدان المثقوبة والمنشقات (Schistosoma).',
      },
    ],
    createdAt: '2026-10-26T03:00:00Z',
  },
  {
    id: 'vid_para_02',
    subjectId: 'parasitology',
    chapterId: 'protozoa',
    titleAr: 'الملاريا والأوالي المعوية: الأميبا والجيارديا',
    titleEn: 'Malaria, Entamoeba histolytica & Giardia lamblia',
    descriptionAr: 'أنواع المتصورة (Plasmodium falciparum, vivax)، دورة حياة الملاريا ومراحل الكبد، وخراج الكبد الأميبي مقابل خراج الجيارديا ونقص IgA.',
    descriptionEn: 'Plasmodium species differentiation, hypnozoites, severe Falciparum complications, Entamoeba anchovy-sauce liver abscess, and Giardia steatorrhea.',
    provider: 'youtube',
    providerVideoId: 'plhPara002',
    thumbnailUrl: '/images/video-placeholders/para-malaria.svg',
    durationSeconds: 1410,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# طفيليات الملاريا والأوالي المعوية (Protozoology)

### 🦟 طفيليات الملاريا (Plasmodium Species):
- **الناقل:** أنثى بعوضة الأنوفيلس (**Female Anopheles mosquito**).
- **المتصورة المنجلية (Plasmodium falciparum):**
  - أخطر الأنواع؛ تهاجم كريات الدم الحمراء بجميع أعمارها.
  - كريات الدم تصبح لزجة وتلتصق بالبطانة الوعائية (Sequestration) مسببة انسداد الشعيرات الدماغية (**Cerebral Malaria**) والقصور الكلوي وفقر الدم الحاد.
  - فحص الدم: وجود حلقات رفيعة متعددة داخل الكرية مع أمشاج هلالية الشكل (Banana-shaped gametocytes).
- **المتصورة النشيطة والبيضية (P. vivax & P. ovale):**
  - تصيب الخلايا الشبكية فقط؛ تسبب حمى متقطعة كل 48 ساعة.
  - تتميز بوجود **طبيعة كامنة في الكبد (Hypnozoites)** تؤدي لانتكاسات متأخرة بعد شهور؛ تتطلب إضافة عقار **Primaquine** للقضاء على الطور الكبدي الكامن (مع فحص إنزيم G6PD أولاً لتجنب انحلال الدم).

---

### 🪱 الأوالي المعوية المسببة للإسهال:
- **المتحولة الحالة للنسج (Entamoeba histolytica):**
  - تنتقل عبر الأكياس (Cysts) في الماء الملوث.
  - الأتروفة (Trophozoite) تبتلع كريات الدم الحمراء داخل هيولاها (Erythrophagocytosis).
  - تسبب قرحات دورقية الشكل في القولون (Flask-shaped ulcers) وإسهالاً زحيرياً مدمى.
  - قد تخترق الوريد البابي وتشكل **خراج الكبد الأميبي (Amoebic Liver Abscess)** ذي القيح البني الشبيه بصلصة الأنشوفة (Anchovy paste pus).
  - العلاج: **Metronidazole** يليه مطهر لمعة الأمعاء (Paromomycin).
- **الجيارديا اللمبلية (Giardia lamblia):**
  - تلتصق بالظهارة المعوية للاثني عشر بواسطة قرص لاصق بطني دون غزو الأنسجة.
  - تسبب سوء امتصاص دهني وإسهالاً دهنياً رغوياً كريه الرائحة (Steatorrhea) وغازات بطنية. شائعة في المخيمين ومرضى عوز IgA.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'أنواع الملاريا الأربعة وأطوار الحمى' },
      { time: '04:15', seconds: 255, title: 'الملاريا المنجلية والتعقيدات الدماغية' },
      { time: '08:30', seconds: 510, title: 'الأطوار الكبدية الكامنة وعقار البريماكين' },
      { time: '12:00', seconds: 720, title: 'الأميبا وخراج الكبد ذو صلصة الأنشوفة' },
      { time: '16:20', seconds: 980, title: 'الجيارديا والإسهال الدهني وعوز المناعة' },
    ],
    attachments: [
      {
        id: 'att_para_02_pdf',
        title: 'أطلس الأوالي المعوية والملاريا (Protozoa Atlas PDF)',
        type: 'pdf',
        size: '2.2 MB',
        description: 'صور مجهرية لتروفوزويت الأميبا وابتلاع الكريات الحمراء ولطاخة دم الملاريا.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_para_02_1',
        question: 'لماذا يجب فحص مستوى إنزيم G6PD قبل إعطاء دواء Primaquine لمريض مصاب بملاريا Plasmodium vivax؟',
        options: ['لأن البريماكين يسبب انحلال دم حاد ومميت في مرضى عوز G6PD', 'لأن نقص الإنزيم يمنع امتصاص الدواء', 'لأن الدواء يسبب فشلاً كلوياً', 'لأن نقص الإنزيم يمنع تكاثر الطفيل'],
        correctIndex: 0,
        explanation: 'عقار البريماكين مؤكسد قوي يسبب نوبة انحلال دم حادة لدى المصابين بعوز G6PD (Favism)، لذا يجب فحصه قبل استئصال الطور الكامن.',
      },
      {
        id: 'qq_para_02_2',
        question: 'أظهر الفحص المجهري لرشفة من خراج كبدي سائل بني داكن بلون صلصة الأنشوفة (Anchovy paste) مع تروفوزويت يحتوي على كريات دم حمراء مبلعمة. ما هو الطفيل؟',
        options: ['Entamoeba histolytica', 'Giardia lamblia', 'Echinococcus granulosus', 'Toxoplasma gondii'],
        correctIndex: 0,
        explanation: 'ابتلاع الكريات الحمراء (Erythrophagocytosis) مع خراج كبدي بلون الأنشوفة يميز طفيل الأميبا الحالة للنسج (Entamoeba histolytica).',
      },
      {
        id: 'qq_para_02_3',
        question: 'مريض يعاني من نقص المناعة الشائع المتغير وعوز IgA، أصيب بإسهال دهني رغوي مزمن كريه الرائحة بعد شرب ماء من نبع جبلي. ما هو الطفيل الأكثر احتمالاً؟',
        options: ['Giardia lamblia', 'Entamoeba histolytica', 'Cryptosporidium', 'Ascaris lumbricoides'],
        correctIndex: 0,
        explanation: 'الجيارديا تثبت نفسها على ظهارة الأمعاء بالقرص الماص دون غزو، ومناعة الغشاء المخاطي المعتمدة على IgA ضرورية لمنع التصاقها.',
      },
    ],
    createdAt: '2026-10-26T04:00:00Z',
  },
  {
    id: 'vid_para_03',
    subjectId: 'parasitology',
    chapterId: 'nematodes',
    titleAr: 'الديدان الخيطية المعوية: الأسكارس والدبوسية والشصية',
    titleEn: 'Intestinal Nematodes: Ascaris, Enterobius & Hookworms',
    descriptionAr: 'دورة هجرة الأسكارس ومتلازمة لوفلر الرئوية، حكة الشرج الليلية بالديدان الدبوسية واختبار الشريط اللاصق، وفقر الدم الناجم عن ديدان الشصية (الأنكلستوما).',
    descriptionEn: 'Ascaris pulmonary migration (Loeffler syndrome), Enterobius vermicularis nocturnal perianal pruritus (Scotch tape test), and Hookworm iron deficiency anemia.',
    provider: 'youtube',
    providerVideoId: 'plhPara003',
    thumbnailUrl: '/images/video-placeholders/para-worms.svg',
    durationSeconds: 1210,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# الديدان الخيطية المعوية (Intestinal Nematodes)

### 🪱 الأنواع الشائعة وأهم مظاهرها السريرية:

#### 1. الصَّفَر الخراطيني (Ascaris lumbricoides):
- أكبر الديدان الخيطية المعوية؛ تنتقل بتناول البيض الملوث في الخضار غير المغسولة.
- **دورة الهجرة الرئوية:** تخترق اليرقات جدار الأمعاء وتهاجر عبر الدم إلى الرئتين، ثم تصعد الرغامى وتُبلع لتستقر كديدان بالغة في الأمعاء الدقيقة.
- تسبب ارتشاحاً رئوياً مع فرط الحمضات الشديد (**Loeffler Syndrome**).
- قد تسبب انسداداً ميكانيكياً في الأمعاء الدقيقة أو تسد القناة الصفراوية مسببة يرقاناً انسدادياً.

#### 2. الدودة الدبوسية (Enterobius vermicularis / Pinworm):
- أكثر عدوى ديدان شائعة في الأطفال عالمياً. تنتقل عبر بلع البيض من الأصابع الملوثة.
- تهاجر إناث الدودة ليلاً إلى المنطقة حول الشرج لتضع آلاف البيوض المغلفة بمادة مهيجة مسببة **حكة شرجية ليلية شديدة (Nocturnal perianal pruritus)**.
- **التشخيص:** فحص بيوض مسطحة من جانب واحد بواسطة **اختبار الشريط اللاصق (Scotch tape test)** في الصباح الباكر قبل الاستحمام.
- **العلاج:** البندازول أو بيرانتيل باموات لجميع أفراد الأسرة في نفس الوقت.

#### 3. الدودة الشصية (Hookworms - Ancylostoma duodenale & Necator americanus):
- تخترق اليرقات الفيلارية الجلد السليم من باطن القدم عند المشي حافياً على تربة ملوثة.
- تلتصق بالصائم وتمتص دم المضيف بنشاط، وتفرز مضادات التخثر.
- تسبب **فقر دم بنقص الحديد شديد ومزمن (Microcytic hypochromic anemia)** وضعف النمو في أطفال الريف.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'مقدمة الديدان الخيطية وطرق العدوى' },
      { time: '02:50', seconds: 170, title: 'الأسكارس وهجرة الرئة ومتلازمة لوفلر' },
      { time: '06:40', seconds: 400, title: 'الدودة الدبوسية واختبار شريط السيلوتيب' },
      { time: '10:10', seconds: 610, title: 'الأنكلستوما وفقر الدم بنقص الحديد' },
      { time: '14:20', seconds: 860, title: 'بروتوكولات العلاج بالبندازول' },
    ],
    attachments: [
      {
        id: 'att_para_03_pdf',
        title: 'ملخص الديدان الخيطية والأدوية الطاردة (Nematodes Cheat Sheet)',
        type: 'pdf',
        size: '1.5 MB',
        description: 'مقارنة مسارات العدوى والتشخيص المخبري وأدوية Albendazole و Mebendazole.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_para_03_1',
        question: 'طفل يبلغ 6 سنوات يشكو من حكة شديدة ومزعجة حول الشرج تمنعه من النوم ليلاً. ما هو الاختبار التشخيصي الأنسب لتأكيد الإصابة بالدودة الدبوسية؟',
        options: ['اختبار الشريط اللاصق حول الشرج صباحاً (Scotch tape test)', 'تحليل البراز الروتيني للبحث عن البيض', 'تنظير القولون', 'فحص الدم لفرط الأجسام المضادة'],
        correctIndex: 0,
        explanation: 'إناث Enterobius vermicularis تضع البيض حول فتحة الشرج ليلاً، لذا فحص الشريط اللاصق صباحاً هو المعيار الذهبي لتشخيصها.',
      },
      {
        id: 'qq_para_03_2',
        question: 'مزارع يسير حافياً في الحقول يعاني من إجهاد وخفقان وشحوب، وأظهرت الفحوصات هيموجلوبين 7 g/dL ونقص شديد في الفيريتين. ما هو الطفيل المسبب لفقر الدم؟',
        options: ['الدودة الشصية (Ancylostoma duodenale)', 'الدودة الدبوسية (Enterobius vermicularis)', 'الدودة الشريطية العريضة', 'المتصورة الوبالية'],
        correctIndex: 0,
        explanation: 'الديدان الشصية (Hookworms) تخترق جلد القدم العاري وتلتصق بالأمعاء لامتصاص الدم، مسببة فقر دم بنقص الحديد المزمن.',
      },
      {
        id: 'qq_para_03_3',
        question: 'أي من الديدان التالية تهاجر يرقاتها عبر الرئتين مسببة سعالاً وارتشاحات سنخية وفرطاً في الحمضات (Loeffler syndrome) قبل استقرارها في الأمعاء؟',
        options: ['Ascaris lumbricoides', 'Enterobius vermicularis', 'Trichuris trichiura', 'Taenia saginata'],
        correctIndex: 0,
        explanation: 'يرقات الأسكارس تخترق الدوران لتمر بالرئتين مسببة متلازمة لوفلر التحسسية ثم تصعد للقصبات لتبتلع إلى الأمعاء.',
      },
    ],
    createdAt: '2026-10-26T05:00:00Z',
  },

  // =========================================================================
  // 7. PATHOLOGY (Year 2)
  // =========================================================================
  {
    id: 'vid_path_01',
    subjectId: 'pathology',
    chapterId: 'cell-injury',
    titleAr: 'موت الخلايا: التنخر والاستماتة والأنماط النسيجية',
    titleEn: 'Cell Injury, Necrosis Patterns & Apoptosis Pathways',
    descriptionAr: 'المقارنة بين التنخر والاستماتة، الأنماط الستة للتنخر (التخثري، التمييعي، الجبني، الدهني، الليفي، والغنغرينا)، والمسار الداخلي والخارجي للاستماتة.',
    descriptionEn: 'Necrosis vs Apoptosis, the 6 necrosis patterns (Coagulative, Liquefactive, Caseous, Fat, Fibrinoid, Gangrenous), and Caspase cascades.',
    provider: 'youtube',
    providerVideoId: 'plhPath001',
    thumbnailUrl: '/images/video-placeholders/path-necrosis.svg',
    durationSeconds: 1450,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# التنخر الخلوي والاستماتة (Cell Death Mechanisms)

### ⚖️ مقارنة التنخر مقابل الاستماتة:
- **التنخر (Necrosis):** موت خلوي غير مبرمج دائماً مرضي، يترافق مع انتفاخ الخلية وتمزق غشائها البلازمي وخروج المحتويات مما يثير **تفاعلاً التهابياً شديداً** في الأنسجة المحيطة.
- **الاستماتة (Apoptosis):** موت خلوي مبرمج قد يكون فسيولوجياً (مثل التراجع البطاني للرحم) أو مرضياً (تلف الحمض النووي غير القابل للإصلاح). تتكثف النواة وتنكمش الخلية وتتشكل أجسام استماتية تبتلعها البالعات **دون إثارة أي التهاب**.

---

### 🔬 أنماط التنخر النسيجية الستة (Patterns of Necrosis):
1. **التنخر التخثري (Coagulative Necrosis):**
   - يحدث في جميع الأعضاء المصمتة بعد نقص التروية والاحتشاء (القلب، الكلى، الطحال) **باستثناء الدماغ**.
   - يحافظ على الهيكل العام للأنسجة لأيام وتبدو الخلايا كأشباح عديمة النوى (Ghost cells).
2. **التنخر التمييعي (Liquefactive Necrosis):**
   - يحدث في **احتشاءات الدماغ والجهاز العصبي المركزي** بسبب وفرة الليبيدات والإنزيمات الحالة، وفي **الخراجات الجرثومية (Abscesses)** بسبب الإنزيمات المحللة للعدلات.
3. **التنخر الجبني (Caseous Necrosis):**
   - مظهر أبيض متجبن هش يشبه الجبن المفتت.
   - مميز لعدوى **السل (Tuberculosis)** والعدوى الفطرية الجهازية؛ محاط بخلايا طلائية وخلايا لانغرهانس متعددة النوى (Granuloma).
4. **التنخر الدهني (Fat Necrosis):**
   - تنخر النسيج الشحمي حول البنكرياس في التهاب البنكرياس الحاد، أو بعد رضوض الثدي.
   - تحرر إنزيم الليباز يحلل الدهون الثلاثية لأحماض دهنية حرة تتحد مع الكالسيوم لتشكل ترسبات كلسية بيضاء طباشيرية (**تصبن الدهون Saponification**).
5. **التنخر شبه الليفي (Fibrinoid Necrosis):**
   - ترسب معقدات مناعية مع الفيبرين المتسرب في جدران الشرايين؛ يظهر وردياً فاقعاً تحت المجهر.
   - يشاهد في التهابات الأوعية (Polyarteritis nodosa) وفرط ضغط الدم الخبيث (Malignant hypertension).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'الفرق المجهري والالتهابي بين التنخر والاستماتة' },
      { time: '03:30', seconds: 210, title: 'التنخر التخثري والتمييعي واحتشاء الدماغ' },
      { time: '07:45', seconds: 465, title: 'التنخر الجبني والدهني وتصبن الكالسيوم' },
      { time: '11:50', seconds: 710, title: 'التنخر الليفي واعتلال الأوعية الخبيث' },
      { time: '16:10', seconds: 970, title: 'مسارات الكاسبازات الداخلية والخارجية' },
    ],
    attachments: [
      {
        id: 'att_path_01_pdf',
        title: 'أطلس أنماط التنخر المرضي (Necrosis Patterns Atlas)',
        type: 'pdf',
        size: '2.4 MB',
        description: 'صور مجهرية ونسيجية عالية الدقة لجميع أنواع التنخر مع الحالات الإكلينيكية لامتحان البورد.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_path_01_1',
        question: 'ما هو النمط النسيجي للتنخر المشاهد في منطقة الاحتشاء الدماغي الحاد (Brain Infarction) بعد السكتة الدماغية الإقفارية؟',
        options: ['التنخر التمييعي (Liquefactive necrosis)', 'التنخر التخثري (Coagulative necrosis)', 'التنخر الجبني (Caseous necrosis)', 'التنخر الدهني'],
        correctIndex: 0,
        explanation: 'الاحتشاء الإقفاري يسبب تنخراً تخثرياً في كل أعضاء الجسم، ما عدا الدماغ الذي يعاني حصرياً من تنخر تمييعي (Liquefactive necrosis) لغناه بالدهون والإنزيمات الحالة.',
      },
      {
        id: 'qq_path_01_2',
        question: 'مريضة تعاني من التهاب البنكرياس الحاد، أظهر الفحص الجراحي ترسبات طباشيرية بيضاء على الثرب البريتوني. ما هي الآلية البيوكيميائية لتشكل هذه الآفات؟',
        options: ['تصبن الأحماض الدهنية باتحادها مع الكالسيوم (Fat saponification)', 'تراكم الغليكوجين في الأنسجة', 'ترسب المعقدات المناعية الحبيبية', 'انحلال الألياف المرنة بالببسين'],
        correctIndex: 0,
        explanation: 'ليباز البنكرياس المتحرر يفكك الدهون إلى أحماض دهنية تتحد مع شوارد الكالسيوم مشكلة صابون الكالسيوم الأبيض الطباشيري (Saponification).',
      },
      {
        id: 'qq_path_01_3',
        question: 'في المسار الداخلي للاستماتة الخلوية (Intrinsic Apoptosis)، ما هو البروتين الذي يتحرر من الميتوكوندريا إلى العصارة الخلوية لتنشيط الكاسبازات؟',
        options: ['Cytochrome c', 'Bcl-2', 'Bax', 'Fas ligand'],
        correctIndex: 0,
        explanation: 'تحرر السيتوكروم c من الميتوكوندريا عبر قنوات Bax/Bak هو المشغل الحاسم لمعقد Apaf-1 وتفعيل الكاسبازات في المسار الداخلي.',
      },
    ],
    createdAt: '2026-10-26T06:00:00Z',
  },
  {
    id: 'vid_path_02',
    subjectId: 'pathology',
    chapterId: 'neoplasia',
    titleAr: 'الجينات المسرطنة ومثبطات الأورام وعلامات التسرطن',
    titleEn: 'Oncogenes, Tumor Suppressor Genes & Hallmarks of Cancer',
    descriptionAr: 'تحول الجينات الأولية إلى جينات ورمية (KRAS, MYC, HER2)، فرضية الضربتين لـ Knudson لجينات TP53 و RB، وعلامات السرطان الحيوية العشر.',
    descriptionEn: 'Oncogene activation vs Tumor suppressor inactivation (two-hit hypothesis), TP53, RB, APC, and the 10 hallmarks of cancer.',
    provider: 'youtube',
    providerVideoId: 'plhPath002',
    thumbnailUrl: '/images/video-placeholders/path-cancer.svg',
    durationSeconds: 1510,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# علم الأورام الجزيئي والجينات السرطانية (Neoplasia)

### 🧬 الجينات الورمية (Proto-oncogenes vs Oncogenes):
- تحتاج **طفرة كسب وظيفة في أليل واحد فقط** (Gain-of-function mutation / dominant) لتحريض التكاثر الخلوي غير المضبوط.
- **أهم الأمثلة:**
  - **KRAS:** بروتين نقل إشارة GTPase (طفراته شائعة في سرطان القولون والبنكرياس والرئة).
  - **MYC:** عوامل نسخ نووية (*c-MYC* في ليمفوما بيركت t(8;14)، *N-MYC* في النيوروبلاستوما).
  - **ERBB2 / HER2:** مستقبل عامل نمو البشرة، فرط تعبيره في 20% من سرطانات الثدي ويستجيب لعقار Trastuzumab.
  - **ABL:** كيناز التيروزين غير المستقبلي، يندمج مع BCR في الصبغي فيلادلفيا t(9;22) لسرطان الدم CML ويستجيب لعقار Imatinib.

---

### 🛡️ الجينات المثبطة للأورام (Tumor Suppressor Genes):
- تحتاج **طفرة فقد وظيفة في كلا الأليلين** (Loss-of-function / Knudson two-hit hypothesis).
- **TP53 (حارس الجينوم Guardian of the Genome):**
  - يشفر بروتين p53 الذي يوقف دورة الخلية عند نقطة التفتيش G1/S لتحفيز إصلاح الـ DNA بواسطة p21، أو يحفز الاستماتة عبر Bax إذا تعذر الإصلاح.
  - طفرته متوارثة في **متلازمة لي-فراوميني (Li-Fraumeni Syndrome)** مسببة أوراماً سرطانية وساركوما متعددة في سن مبكرة.
- **RB (Retinoblastoma gene):**
  - البروتين غير المفسفر يمسك بعامل النسخ E2F ويمنع الانتقال من G1 إلى S. عند فسفرته بواسطة CDK4/6 يتحرر E2F لتبدأ مرحلة S.
  - طفرته تسبب ورم الأرومة الشبكية في العين وساركوما العظام (Osteosarcoma).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'مقدمة التسرطن الجزيئي وطفرات الدنا' },
      { time: '03:40', seconds: 220, title: 'الجينات الورمية الكاسبة للوظيفة (KRAS, MYC, HER2)' },
      { time: '07:50', seconds: 470, title: 'الجينات الكابحة ونظرية الضربتين لكنودسون' },
      { time: '12:10', seconds: 730, title: 'بروتين p53 ومتلازمة لي-فراوميني' },
      { time: '17:00', seconds: 1020, title: 'جين RB وسرطان الشبكية والعظام' },
    ],
    attachments: [
      {
        id: 'att_path_02_pdf',
        title: 'جدول الجينات السرطانية والواسمات الورمية (Cancer Genetics Sheet)',
        type: 'pdf',
        size: '1.9 MB',
        description: 'مقارنة شاملة لجميع الجينات الورمية والكابحة والانتقالات الصبغية ومتلازمات الأورام الوراثية.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_path_02_1',
        question: 'ما هي الوظيفة الحيوية الأساسية لبروتين p53 عند تعرض الحمض النووي للتلف بسبب الإشعاع؟',
        options: ['إيقاف دورة الخلية عند نقطة تفتيش G1/S عبر تنشيط p21 لإتاحة الفرصة للإصلاح', 'تحفيز الانقسام الخلوي السريع للتعويض', 'تثبيط بروتين Bax المحفز للاستماتة', 'تفعيل إنزيم التيلوميراز'],
        correctIndex: 0,
        explanation: 'بروتين p53 يوقف دورة الخلية عند G1/S عن طريق تحفيز مثبط الكينازات p21 للسماح بإصلاح الدنا، أو يوجه الخلية للاستماتة إن كان التلف غير قابل للإصلاح.',
      },
      {
        id: 'qq_path_02_2',
        question: 'طفل مصاب بورم أرومة الشبكية في كلتا العينين (Bilateral retinoblastoma)، خضع للعلاج بنجاح. ما هو الورم الخبيث الثانوي الذي يمتلك هذا الطفل خطورة عالية جداً للإصابة به في سن المراهقة؟',
        options: ['ساركوما العظام (Osteosarcoma)', 'سرطان الغدة الدرقية الحليمي', 'سرطان الخلية الكلوية', 'سرطان البنكرياس الغدي'],
        correctIndex: 0,
        explanation: 'طفرة الخط الجنسي المتوارثة في جين RB تهيئ المريض للإصابة بساركوما العظام (Osteosarcoma) بمعدلات مرتفعة في العقد الثاني من العمر.',
      },
      {
        id: 'qq_path_02_3',
        question: 'الانتقال الصبغي t(9;22) المعروف بصبغي فيلادلفيا يؤدي إلى اندماج جيني شاذ BCR-ABL يمتلك نشاطاً إنزيمياً مفرطاً من أي نوع؟',
        options: ['Tyrosine kinase نشط باستمرار', 'Serine protease', 'GTPase خامل', 'RNA polymerase'],
        correctIndex: 0,
        explanation: 'اندماج BCR-ABL يشكل كيناز تيروزين نشطاً دائماً دون حاجة لروابط تنشيطية، ويثبط بعقار Imatinib.',
      },
    ],
    createdAt: '2026-10-26T07:00:00Z',
  },
  {
    id: 'vid_path_03',
    subjectId: 'pathology',
    chapterId: 'systemic-pathology',
    titleAr: 'احتشاء عضلة القلب والتصلب العصيدي والمسار الزمني النسيجي',
    titleEn: 'Atherosclerosis & Acute Myocardial Infarction Chronology',
    descriptionAr: 'تطور العصيدة الشريانية من الخط الدهني إلى اللويحة المعقدة، والجدول الزمني النسيجي لاحتشاء القلب من أول ساعة حتى تشكل الندبة الليفية ومضاعفاتها.',
    descriptionEn: 'Atherogenesis cascade, unstable plaque rupture, and microscopic MI timeline (0-24h, 1-3d, 3-7d, >2 weeks) and lethal complications.',
    provider: 'youtube',
    providerVideoId: 'plhPath003',
    thumbnailUrl: '/images/video-placeholders/path-mi.svg',
    durationSeconds: 1580,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# التصلب العصيدي والجدول الزمني لاحتشاء القلب (MI Pathology)

### ⏱️ التغيرات النسيجية لاحتشاء عضلة القلب عبر الزمن (MI Timeline):
| التوقيت | التغيرات العيانية (Gross) | التغيرات المجهرية (Microscopic) | المضاعفات المميتة |
|---|---|---|---|
| **0 - 4 ساعات** | لا توجد تغيرات مرئية | لا تغيرات واضحة أو تلوج متموج للألياف (Wavy fibers) | اضطراب نظم بطيني قاتل (VFib) |
| **4 - 24 ساعة** | شحوب مع بقع داكنة (Dark mottling) | تنخر تخثري باكر، نزف موضعي، بدء هجرة العدلات | اضطرابات النظم القاتلة |
| **1 - 3 أيام** | مركز شاحب محاط بإطار احتقاني أحمر | **تنخر تخثري كامل** مع فقدان النوى ورشاحة كثيفة من **العدلات (Neutrophils)** | التهاب التامور الليفيني (Fibrinous pericarditis) |
| **3 - 7 أيام** | مركز شاحب أصفر رخو جداً (Soft yellow center) | تفكك العدلات الميتة ورشاحة من **البالعات (Macrophages)** لابتلاع الحطام | **تمزق جدار القلب الحر، تمزق الحاجز البطيني، تمزق العضلة الحليمية للغشاء المترالي (Rupture window)** |
| **1 - 3 أسابيع** | حواف حمراء رمادية متراجعة | أوعية دموية جديدة نابتة ونسيج حبيبي غني بالأرومات الليفية (**Granulation tissue**) | قصور القلب الانقباضي |
| **أكثر من شهرين** | ندبة بيضاء رمادية صلبة (Dense white scar) | ندبة كولاجينية كثيفة من النوع الأول (Type I collagen scar) | تمدد بطين أيسر كاذب (Ventricular aneurysm) |`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'آلية تشكل اللويحة العصيدية وتمزقها' },
      { time: '04:10', seconds: 250, title: 'أول 24 ساعة والتنخر التخثري والرجفان' },
      { time: '08:20', seconds: 500, title: 'أيام 1-3 ورشاحة العدلات والتهاب التامور' },
      { time: '12:30', seconds: 750, title: 'أيام 3-7 والبالعات وخطر تمزق جدار القلب' },
      { time: '17:40', seconds: 1060, title: 'النسيج الحبيبي والندبة الكولاجينية' },
    ],
    attachments: [
      {
        id: 'att_path_03_pdf',
        title: 'الجدول الزمني النسيجي الكامل لاحتشاء القلب (MI Chronology Sheet)',
        type: 'pdf',
        size: '2.1 MB',
        description: 'دليل مجهري زمني للمقارنة بين خلايا الالتهاب والمضاعفات الميكانيكية بعد الجلطة.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_path_03_1',
        question: 'في أي فترة زمنية بعد احتشاء عضلة القلب الحاد يكون المريض في أعلى درجات الخطورة للوفاة بسبب تمزق الجدار الحر للبطين أو العضلة الحليمية؟',
        options: ['بين اليوم الثالث واليوم السابع (Days 3-7)', 'في أول 4 ساعات', 'بين اليوم الأول والثاني', 'بعد شهرين من الاحتشاء'],
        correctIndex: 0,
        explanation: 'بين اليوم 3 و 7 تكون البالعات قد هضمت النسيج العضلي الميت دون أن يتشكل نسيج كولاجيني كافٍ بعد، مما يجعل الجدار رخواً وعرضة للتمزق الميكانيكي الحاد.',
      },
      {
        id: 'qq_path_03_2',
        question: 'أظهر الفحص النسيجي لعضلة قلب متوفى احتشاءً يتميز بركود دموي وتنخر تخثري كامل مع ارتشاح واسع وكثيف لخلايا العدلات (Neutrophils). ما هو عمر هذا الاحتشاء؟',
        options: ['1 إلى 3 أيام (Days 1-3)', 'أقل من ساعتين', 'أكثر من أسبوعين', 'شهرين مع تشكل ندبة'],
        correctIndex: 0,
        explanation: 'ارتشاح العدلات يبلغ ذروته في الأيام 1 إلى 3 بعد الاحتشاء مع وضوح التنخر التخثري.',
      },
      {
        id: 'qq_path_03_3',
        question: 'ما هو السبب الرئيسي المباشر للوفاة المفاجئة في الساعات الأربع الأولى التي تلي حدوث احتشاء الشريان التاجي الحاد؟',
        options: ['اضطراب النظم البطيني القاتل مثل الرجفان البطيني (Ventricular Fibrillation)', 'تمزق العضلة الحليمية الحاد', 'اندحاس التامور النزفي', 'قصور الصمام الأبهري'],
        correctIndex: 0,
        explanation: 'في أول 4 ساعات، يؤدي نقص التروية وعدم استقرار كهربائية القلب لحدوث رجفان بطيني مميت (Ventricular arrhythmia) قبل ظهور أي تغيرات نسيجية بارزة.',
      },
    ],
    createdAt: '2026-10-26T08:00:00Z',
  },
  {
    id: 'vid_path_04',
    subjectId: 'pathology',
    chapterId: 'systemic-pathology',
    titleAr: 'أمراض الرئة الانسدادية المزمنة والربو والتهاب القصبات',
    titleEn: 'Obstructive Lung Diseases: COPD, Emphysema & Asthma',
    descriptionAr: 'المقارنة بين انتفاخ الرئة والتهاب القصبات المزمن والربو وتوسع القصبات، التغيرات النسيجية لمؤشر ريد (Reid index)، وأجسام كروشمان وبلورات شاركوت ليدن.',
    descriptionEn: 'COPD pathology, Centriacinar vs Panacinar emphysema (Alpha-1 antitrypsin), chronic bronchitis Reid index, and Asthma histological hallmarks.',
    provider: 'youtube',
    providerVideoId: 'plhPath004',
    thumbnailUrl: '/images/video-placeholders/path-copd.svg',
    durationSeconds: 1390,
    displayOrder: 4,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# أمراض الرئة الانسدادية المزمنة (Obstructive Pulmonary Diseases)

### 🫁 الملامح الوظيفية العامة:
- انخفاض نسبة **FEV1 / FVC < 0.70 (أقل من 70%)**.
- احتباس الهواء وزيادة الحجم المتبقي (Residual Volume - RV) والسعة الكلية للرئة (TLC).

---

### ⚖️ مقارنة أنماط انتفاخ الرئة (Emphysema Subtypes):
1. **انتفاخ الرئة المركز عنيبي (Centriacinar / Centrilobular Emphysema):**
   - يصيب القصيبات التنفسية المركزية مع سلامة الأسناخ البعيدة.
   - يتوضع بشكل انتقائي في **الفصوص العلوية للرئة**.
   - السبب الرئيسي: **تدخين السجائر المزمن** (تنشيط العدلات وإفراز الإيلاستاز المفرط).
2. **انتفاخ الرئة الشامل للعنيبة (Panacinar / Panlobular Emphysema):**
   - يصيب جميع أجزاء العنيبة السنخية بانتظام.
   - يتوضع بشكل انتقائي في **الفصوص السفلية وقواعد الرئة**.
   - السبب الرئيسي: **عوز مضاد التريبسين ألفا-1 (Alpha-1 Antitrypsin Deficiency)**؛ يترافق مع تشمع الكبد نتيجة تراكم البروتين المشوه في خلايا الكبد (PAS-positive diastase-resistant globules).

---

### 🔬 العلامات النسيجية الخاصة:
- **التهاب القصبات المزمن (Chronic Bronchitis):**
  - تضخم الغدد المخاطية تحت المخاطية؛ يقاس بـ **Reid Index** (نسبة سماكة الغدد المخاطية إلى سماكة جدار القصبة من الظهارة للغضروف)؛ القيمة الطبيعية < 0.4، وتتجاوز 0.5 في المرضى.
- **الربو القصبي (Bronchial Asthma):**
  - وذمة ورشاحة غنية بالحمضات (Eosinophils).
  - **أجسام كروشمان (Curschmann spirals):** قوالب مخاطية ملتوية تحوي حطام الظهارة المنقشعة.
  - **بلورات شاركوت-ليدن (Charcot-Leyden crystals):** بلورات سداسية الشكل ناتجة عن بروتينات الحمضات الميتة.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'وظائف الرئة والتمييز بين الانسدادي والمحدد' },
      { time: '03:40', seconds: 220, title: 'انتفاخ الرئة المركز عنيبي والتدخين' },
      { time: '07:15', seconds: 435, title: 'عوز ألفا-1 أنتيتريبسين والنمط الشامل' },
      { time: '11:00', seconds: 660, title: 'التهاب القصبات المزمن ومؤشر ريد' },
      { time: '15:20', seconds: 920, title: 'الربو القصبي وبلورات شاركوت ليدن' },
    ],
    attachments: [
      {
        id: 'att_path_04_pdf',
        title: 'دليل أمراض الجهاز التنفسي النسيجي (Pulmonary Pathology Notes)',
        type: 'pdf',
        size: '1.8 MB',
        description: 'مخططات مقارنة بين انتفاخ الرئة والتليف الرئوي واختبارات قياس التنفس Spirometry.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_path_04_1',
        question: 'شاب غير مدخن يبلغ 34 عاماً يعاني من ضيق تنفس مترقٍ، أظهرت الأشعة انتفاخاً رئوياً شديداً متمركزاً في الفصوص السفلية مع ارتفاع إنزيمات الكبد. ما هو الخلل الوراثي المرجح؟',
        options: ['عوز إنزيم ألفا-1 أنتيتريبسين (Alpha-1 Antitrypsin Deficiency)', 'طفرة جين CFTR للتليف الكيسي', 'خلل حركة الأهداب البدئي (Kartagener)', 'عوز المناعة المشترك الشديد'],
        correctIndex: 0,
        explanation: 'عوز Alpha-1 Antitrypsin يسبب انتفاخ رئة شامل (Panacinar) في القواعد السفلية لدى الشباب غير المدخنين مع مرض كبدي PAS-positive.',
      },
      {
        id: 'qq_path_04_2',
        question: 'ما هو التعريف النسيجي لمؤشر ريد (Reid Index) المستخدم لتقييم شدة التهاب القصبات المزمن؟',
        options: ['نسبة سماكة الغدد المخاطية تحت المخاطية إلى سماكة الجدار بين الظهارة والغضروف', 'نسبة الخلايا الكأسية إلى الخلايا المهدبة', 'قطر لمعة القصبة إلى قطر الشريان المجاور', 'سماكة الغشاء القاعدي بالنسبة للظهارة'],
        correctIndex: 0,
        explanation: 'مؤشر ريد يقيس سماكة طبقة الغدد المخاطية مقارنة بالسماكة الكلية للجدار القصبي وصولاً للغضروف (القيمة الطبيعية < 40%).',
      },
      {
        id: 'qq_path_04_3',
        question: 'ما هي بلورات شاركوت-ليدن (Charcot-Leyden crystals) التي تشاهد في بلغم مرضى الربو القصبي؟',
        options: ['بلورات سداسية ناتجة عن تفكك بروتينات الحبيبات الإيوزينية (Eosinophils)', 'قوالب كولاجينية من النمط الثالث', 'ترسبات الكالسيوم الفوسفاتية', 'تجمعات الميوغلوبين المهضوم'],
        correctIndex: 0,
        explanation: 'بلورات شاركوت ليدن السداسية تتكون من تحلل إنزيم Galectin-10 الموجود في الحمضات (Eosinophils).',
      },
    ],
    createdAt: '2026-10-26T09:00:00Z',
  },

  // =========================================================================
  // 8. PHARMACOLOGY (Year 2)
  // =========================================================================
  {
    id: 'vid_pharm_01',
    subjectId: 'pharmacology',
    chapterId: 'ans-pharmacology',
    titleAr: 'أدوية الجهاز العصبي الذاتي: المستقبلات الكولينيرجية والأدرينرجية',
    titleEn: 'Autonomic Nervous System Pharmacology',
    descriptionAr: 'المستقبلات الكولينيرجية (الموسكارينيك والنيكوتينيك)، منبهات وحاصرات بيتا وألفا، وعلاج متلازمات التسمم بمثبطات الكولين إستراز والجرعة الزائدة من الأتروبين.',
    descriptionEn: 'Sympathetic and Parasympathetic receptors (Alpha, Beta, Muscarinic), G-protein signaling, and clinical poisoning antidotes (Atropine vs Pralidoxime).',
    provider: 'youtube',
    providerVideoId: 'plhPharm001',
    thumbnailUrl: '/images/video-placeholders/pharm-autonomic.svg',
    durationSeconds: 1540,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# علم أدوية الجهاز العصبي الذاتي (Autonomic Pharmacology)

### ⚡ منظومة بروتينات G للمستقبلات الذاتية:
- **قاعدة HAVe 1 M&M (Gq coupled -> PLC -> IP3 / DAG -> Ca2+):**
  - **H1, A1 (Alpha-1), V1, M1, M3**.
- **قاعدة MAD 2s (Gi coupled -> Inhibit Adenylyl Cyclase -> Decrease cAMP):**
  - **M2, A2 (Alpha-2), D2**.
- **جميع الباقي (Gs coupled -> Stimulate Adenylyl Cyclase -> Increase cAMP):**
  - **Beta-1, Beta-2, Beta-3, D1, H2, V2**.

---

### 🫀 الأدوية الأدرينرجية وانعكاسات ضغط الدم (Reflex Hemodynamics):
- **الإبينفرين (Epinephrine):** منبه غير نوعي لكل المستقبلات (Alpha-1, Alpha-2, Beta-1, Beta-2).
  - الجرعات المنخفضة: تأثير Beta-2 يسود ويخفض الضغط الانبساطي.
  - الجرعات العالية: تأثير Alpha-1 يسود ويرفع المقاومة الوعائية الكلية وضغط الدم.
- **النورإبينفرين (Norepinephrine):** Alpha-1 > Alpha-2 > Beta-1 (تأثير معدوم على Beta-2).
  - يرفع الضغط الانقباضي والانبساطي بقوة ويؤدي إلى تباطؤ قلب انعكاسي (**Reflex Bradycardia**) عبر المستقبلات الضغطية المبهمية.
- **الإيزوبروتيرينول (Isoproterenol):** Beta-1 = Beta-2 نقي.
  - يرفع الضغط النبضي، ويسرع القلب مباشرة، ويخفض المقاومة الوعائية والضغط الانبساطي.

---

### 🧪 متلازمة التسمم بالكولينيات ومضادات التسمم:
- **التسمم بالمركبات الفوسفورية العضوية (Organophosphates / DUMBBELLS):**
  - Diarrhea, Urination, Miosis, Bronchospasm, Bradycardia, Emesis, Lacrimation, Salivation.
- **العلاج المزدوج الحاسم:**
  1. **Atropine:** مضاد تنافسي للمستقبلات الموسكارينيكية لعلاج الأعراض المركزية والتنفسية فوراً.
  2. **Pralidoxime (2-PAM):** مجدد إنزيم الكولين إستراز؛ ينزع الفسفور عن الإنزيم قبل حدوث الشيخوخة (Aging)، وهو الدواء الوحيد الذي يعالج الشلل العضلي وضعف الحجاب الحاجز الناجم عن المستقبلات النيكوتينية.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'خريطة المستقبلات الذاتية وإشارات G-proteins' },
      { time: '04:15', seconds: 255, title: 'تأثيرات الإبينفرين والنورإبينفرين على الضغط والنبض' },
      { time: '09:00', seconds: 540, title: 'حاصرات بيتا النوعية وغير النوعية وأدوية ألفا' },
      { time: '13:40', seconds: 820, title: 'التسمم بالمبيدات الحشرية الفوسفورية' },
      { time: '18:50', seconds: 1130, title: 'أدوية الطوارئ والأتروبين والبراليدوكسيم' },
    ],
    attachments: [
      {
        id: 'att_pharm_01_pdf',
        title: 'مخطط مستقبلات الجهاز العصبي الذاتي الشامل (Autonomic Cheat Sheet)',
        type: 'pdf',
        size: '1.9 MB',
        description: 'جداول تفصيلية لجميع أدوية ألفا وبيتا ومستقبلات الأستيل كولين وتأثيراتها القلبية والوعائية.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_pharm_01_1',
        question: 'أي بروتين G يقترن مع مستقبلات ألفا-1 الأدرينرجية (Alpha-1) لإحداث تضيق الأوعية عبر مسار IP3 و DAG وزيادة الكالسيوم؟',
        options: ['Gq protein', 'Gs protein', 'Gi protein', 'Gt protein'],
        correctIndex: 0,
        explanation: 'مستقبلات Alpha-1 تقترن ببروتين Gq الذي ينشط فوسفوليباز C (PLC) لإنتاج IP3 و DAG وزيادة الكالسيوم داخل الخلايا العضلية الملساء.',
      },
      {
        id: 'qq_pharm_01_2',
        question: 'لماذا يعتبر إعطاء دواء Pralidoxime (2-PAM) ضرورياً بجانب الأتروبين في علاج التسمم بالمبيدات الحشرية الفوسفورية العضوية؟',
        options: ['لأنه الدواء الوحيد القادر على تجديد الإنزيم واستعادة وظيفة المستقبلات النيكوتينية في العضلات الهيكلية', 'لأنه يعالج بطء القلب والمفرزات اللعابية', 'لأنه يخترق الحاجز الدموي الدماغي أسرع من الأتروبين', 'لأنه يمنع امتصاص السم من الأمعاء'],
        correctIndex: 0,
        explanation: 'الأتروبين يعاكس التأثيرات الموسكارينيكية فقط، بينما البراليدوكسيم يجدد إنزيم أستيل كولين إستراز ليعالج الشلل النيكوتيني في عضلات التنفس.',
      },
      {
        id: 'qq_pharm_01_3',
        question: 'ما هو التغير القلبي الملاحظ عند إعطاء وريدي سريع لدواء النورإبينفرين (Norepinephrine) في إنسان سليم؟',
        options: ['ارتفاع حاد في ضغط الدم مع تباطؤ انعكاسي في نبض القلب (Reflex Bradycardia)', 'هبوط في ضغط الدم مع تسرع القلب', 'تسرع جيبي شديد مع انخفاض المقاومة الوعائية', 'لا يتغير النبض ولا الضغط'],
        correctIndex: 0,
        explanation: 'النورإبينفرين يقبض الأوعية بقوة عبر Alpha-1 رافعاً الضغط، مما يحفز المنعكس الضغطي للمبهم ليحدث تباطؤ قلب انعكاسي يتغلب على تأثير Beta-1 الخفيف.',
      },
    ],
    createdAt: '2026-10-26T10:00:00Z',
  },
  {
    id: 'vid_pharm_02',
    subjectId: 'pharmacology',
    chapterId: 'cvs-pharmacology',
    titleAr: 'أدوية ارتفاع ضغط الدم والقصور القلبي وبروتوكول GDMT',
    titleEn: 'Antihypertensives & Heart Failure GDMT Protocol',
    descriptionAr: 'الأدوية الأربعة الأساسية لهبوط القلب (ARNI/ACEi, Beta-blockers, MRA, SGLT2i)، حاصرات قنوات الكالسيوم ثنائية وهيدروبيريدينية، ومدرات البول العروية والثيازيدية.',
    descriptionEn: 'The 4 pillars of HFrEF guideline-directed therapy, Dihydropyridine vs Non-dihydropyridine CCBs, Loop vs Thiazide diuretics, and hypertensive crisis drugs.',
    provider: 'youtube',
    providerVideoId: 'plhPharm002',
    thumbnailUrl: '/images/video-placeholders/pharm-cardio.svg',
    durationSeconds: 1610,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# أدوية القلب والأوعية وهبوط القلب الانقباضي (Cardiovascular Pharmacology)

### 🫀 الأركان الأربعة لعلاج هبوط القلب منخفض الكسر القذفي (HFrEF GDMT):
1. **مثبطات النبريلايسين ومستقبلات الأنجيوتنسين (ARNI - Sacubitril/Valsartan) أو مثبطات ACE:**
   - يمنع الساكوبيتريل تفكيك الببتيدات الأذينية المدرة للصوديوم (BNP/ANP) مما يعزز توسع الأوعية وإدرار الصوديوم.
   - يمنع الأنجيوتنسين 2 من إحداث التليف القلبي وإعادة التشكيل السيء (Remodeling).
2. **حاصرات بيتا المعتمدة للوفيات (Mortality-reducing Beta-blockers):**
   - ثلاثة أدوية فقط أثبتت خفض الوفيات: **Carvedilol, Bisoprolol, Metoprolol Succinate** (ممتد المفعول فقط).
3. **مضادات مستقبلات القشرانيات المعدنية (Mineralocorticoid Receptor Antagonists - MRA):**
   - **Spironolactone** أو **Eplerenone** (يمنعان التليف القلبي الناجم عن الألدوستيرون؛ خطر فرط البوتاسيوم).
4. **مثبطات ناقل الصوديوم والجلوكوز 2 (SGLT2 Inhibitors):**
   - **Dapagliflozin** أو **Empagliflozin** (تخفض وفيات القلب والاستشفاء بشكل مستقل عن وجود مرض السكري).

---

### 💧 مقارنة مدرات البول (Diuretics):
- **مدرات عروة هنلي (Loop Diuretics - Furosemide):**
  - تثبط ناقل Na+/K+/2Cl- في الطرف الصاعد الثخين.
  - أقوى المدرات لفقد السوائل وإزالة الاحتقان الرئوي. تسبب نقص البوتاسيوم ونقص الكالسيوم (Loops lose Calcium) وتسمم الأذن.
- **مدرات الثيازيد (Thiazides - Hydrochlorothiazide, Chlorthalidone):**
  - تثبط ناقل Na+/Cl- في الأنبوب الملتوي البعيد.
  - تستخدم كعلاج أولي لارتفاع ضغط الدم. تسبب نقص البوتاسيوم ولكنها **تزيد امتصاص الكالسيوم في الدم (Hypercalcemia)** وتفيد في هشاشة العظام وحصوات الكالسيوم.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'الأركان الأربعة لخفض وفيات هبوط القلب' },
      { time: '04:30', seconds: 270, title: 'مركب الساكوبيتريل وفالسارتان (ARNI)' },
      { time: '08:45', seconds: 525, title: 'حاصرات بيتا الثلاثة المعتمدة سريرياً' },
      { time: '13:00', seconds: 780, title: 'مدرات البول العروية والثيازيدية وتوازن الكالسيوم' },
      { time: '18:15', seconds: 1095, title: 'حاصرات الكالسيوم وأدوية الطوارئ الهيدرالازين والنترات' },
    ],
    attachments: [
      {
        id: 'att_pharm_02_pdf',
        title: 'دليل أدوية هبوط القلب وضغط الدم (Cardio Pharmacotherapy PDF)',
        type: 'pdf',
        size: '2.3 MB',
        description: 'جداول المقارنة الدوائية وموانع الاستعمال وتداخلات الستاتينات ومضادات التخثر الحديثة NOACs.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_pharm_02_1',
        question: 'أي من حاصرات بيتا التالية ثبت بالدليل القاطع قدرتها على خفض الوفيات في مرضى هبوط القلب الانقباضي (HFrEF)؟',
        options: ['Carvedilol, Bisoprolol, Metoprolol Succinate', 'Atenolol, Propranolol, Esmolol', 'Labetalol, Sotalol', 'Timolol, Nebivolol'],
        correctIndex: 0,
        explanation: 'الأدوية الثلاثة المعتمدة لخفض الوفيات في قصور القلب هي Carvedilol و Bisoprolol و Metoprolol succinate فقط.',
      },
      {
        id: 'qq_pharm_02_2',
        question: 'مريض يعاني من ارتفاع ضغط الدم وتاريخ لتشكل حصيات كلوية متكررة من أكسالات الكالسيوم. ما هو المدر البولي الأفضل لخفض ضغطه وتقليل إفراز الكالسيوم في البول؟',
        options: ['Hydrochlorothiazide', 'Furosemide', 'Spironolactone', 'Acetazolamide'],
        correctIndex: 0,
        explanation: 'مدرات الثيازيد تعيد امتصاص الكالسيوم في الأنبوب البعيد، مما يخفض تركيز الكالسيوم في البول ويمنع تكرار الحصوات الكلوية الكلسية.',
      },
      {
        id: 'qq_pharm_02_3',
        question: 'ما هو الأثر الجانبي الكلاسيكي الخطير المشترك بين مثبطات ACE ومضادات مستقبلات الألدوستيرون (Spironolactone)؟',
        options: ['فرط بوتاسيوم الدم (Hyperkalemia)', 'نقص حاد في البوتاسيوم', 'نقص الكالسيوم وتكزز العضلات', 'النقرس الحاد'],
        correctIndex: 0,
        explanation: 'كلا الدواءين يثبطان تأثير الألدوستيرون المسؤول عن إفراز البوتاسيوم في القناة الجامعة، مما يؤدي لتراكمه وحدوث فرط البوتاسيوم.',
      },
    ],
    createdAt: '2026-10-26T11:00:00Z',
  },
  {
    id: 'vid_pharm_03',
    subjectId: 'pharmacology',
    chapterId: 'antimicrobials',
    titleAr: 'الصادات الحيوية: البنسلينات والسيفالوسبورينات وآليات المقاومة',
    titleEn: 'Beta-lactam Antibiotics, Cephalosporins & Resistance',
    descriptionAr: 'آلية عمل مثبطات الجدار الخلوي البكتيري والبروتينات الرابطة للبنسلين (PBPs)، أجيال السيفالوسبورينات الخمسة، وإنزيمات البيتالاكتاماز ومقاومة MRSA و Pseudomonas.',
    descriptionEn: 'Cell wall synthesis inhibitors, PBP binding, Cephalosporin generations (1st to 5th), Beta-lactamase inhibitors, and MRSA/Pseudomonas coverage.',
    provider: 'youtube',
    providerVideoId: 'plhPharm003',
    thumbnailUrl: '/images/video-placeholders/pharm-antibiotics.svg',
    durationSeconds: 1530,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# المضادات الحيوية ومثبطات جدار الخلية البكتيرية

### 🧱 آلية عمل البيتالاكتام (Beta-Lactam Mechanism):
- تشابه بنيوي مع ثنائي الببتيد D-Ala-D-Ala.
- ترتبط تنافسياً وتثبط إنزيمات الترانس بيبتيداز (**Transpeptidases / Penicillin-Binding Proteins - PBPs**).
- تمنع تشكيل الروابط المتصالبة في ببتيدوغليكان جدار الخلية مما يؤدي لانحلال البكتيريا الأسموزي.

---

### 🛡️ أجيال السيفالوسبورينات الخمسة (Cephalosporin Generations):
1. **الجيل الأول (Cefazolin, Cephalexin):**
   - تغطية ممتازة للموجبات (Staph, Strep) وقليل من السوالب (PEcK: Proteus, E. coli, Klebsiella). سيفازولين هو الدواء المفضل للوقاية الجراحية.
2. **الجيل الثاني (Cefuroxime, Cefoxitin):**
   - زيادة تغطية السوالب (H. influenzae, Enterobacter, Neisseria).
3. **الجيل الثالث (Ceftriaxone, Ceftazidime):**
   - اختراق ممتاز للحاجز الدموي الدماغي (علاج السحايا)، ومقاوم لمعظم البيتالاكتامازات.
   - **Ceftazidime:** يغطي بكتيريا الزائفة الزنجارية (**Pseudomonas aeruginosa**).
4. **الجيل الرابع (Cefepime):**
   - طيف واسع جداً يشمل Pseudomonas والمكورات موجبة غرام.
5. **الجيل الخامس (Ceftaroline):**
   - السيفالوسبورين الوحيد الفعال ضد **العنقوديات الذهبية المقاومة للميثيسيلين (MRSA)** لأنه يرتبط بالـ PBP2a المعدل.

---

### 🧬 آليات المقاومة البكتيرية:
- **إفراز إنزيمات البيتالاكتاماز:** تحطم حلقة البيتالاكتام؛ تُعالج بإضافة مثبط مثل Clavulanic acid أو Tazobactam.
- **تعديل البروتينات الرابطة للبنسلين (Altered PBPs):** كما في بكتيريا **MRSA** (طفرة جين *mecA* تشفر PBP2a قليل الألفة للبنسلينات).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'تركيب الجدار البكتيري والـ D-Ala-D-Ala' },
      { time: '03:40', seconds: 220, title: 'البنسلينات وأنواعها ومثبطات البيتالاكتاماز' },
      { time: '08:10', seconds: 490, title: 'أجيال السيفالوسبورينات الخمسة وقواعد التغطية' },
      { time: '13:00', seconds: 780, title: 'أدوية علاج الزائفة الزنجارية (Pseudomonas)' },
      { time: '17:20', seconds: 1040, title: 'الكاربابينيمات والفانكومايسين ومقاومة MRSA' },
    ],
    attachments: [
      {
        id: 'att_pharm_03_pdf',
        title: 'دليل المضادات الحيوية السريري (Antibiotics Coverage Chart)',
        type: 'pdf',
        size: '2.5 MB',
        description: 'مصفوفة اختيار المضاد الحيوي حسب نوع البكتيريا (Gram +, Gram -, Anaerobes, Atypicals).',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_pharm_03_1',
        question: 'ما هي الآلية الجزيئية الدقيقة التي تكتسب بها بكتيريا MRSA مقاومتها ضد الميثيسيلين ومعظم عائلة البيتالاكتام؟',
        options: ['تعديل موقع الارتباط بإنتاج بروتين PBP2a جديد عبر جين mecA', 'إفراز مضخات دفق غشائية متطورة', 'تعديل جدار الخلية بإضافة D-Ala-D-Lac', 'إنزيمات أستلة أمينوغليكوزيدية'],
        correctIndex: 0,
        explanation: 'مقاومة MRSA لا تنتج عن البيتالاكتاماز بل عن جين mecA الذي يشفر PBP2a ذو ألفة منخفضة جداً للارتباط بالبيتالاكتام.',
      },
      {
        id: 'qq_pharm_03_2',
        question: 'أي من السيفالوسبورينات التالية يمتلك قدرة فريدة ومثبتة على القضاء على بكتيريا MRSA؟',
        options: ['Ceftaroline (الجيل الخامس)', 'Ceftriaxone (الجيل الثالث)', 'Cefazolin (الجيل الأول)', 'Cefepime (الجيل الرابع)'],
        correctIndex: 0,
        explanation: 'سيفارولين (Ceftaroline) هو السيفالوسبورين الوحيد المصمم للارتباط بـ PBP2a وتغطية MRSA.',
      },
      {
        id: 'qq_pharm_03_3',
        question: 'أي من الصادات الحيوية التالية يعد خياراً ممتازاً لتغطية بكتيريا Pseudomonas aeruginosa في مريض مصاب بذات رئة استشفائية؟',
        options: ['Cefepime أو Ceftazidime', 'Ceftriaxone', 'Cefazolin', 'Amoxicillin'],
        correctIndex: 0,
        explanation: 'سيفيبيم وسيفتازيديم وبيبراسيلين/تازوباكتام والكاربابينيمات (عدا إرتابينيم) هي الأدوية الفعالة ضد السودوموناس.',
      },
    ],
    createdAt: '2026-10-26T12:00:00Z',
  },
  {
    id: 'vid_pharm_04',
    subjectId: 'pharmacology',
    chapterId: 'general-pharmacology',
    titleAr: 'أدوية السكري الحديثة: الميتفورمين ومثبطات SGLT2 ومنبهات GLP-1',
    titleEn: 'Modern Antidiabetic Agents: Metformin, SGLT2i & GLP-1 RAs',
    descriptionAr: 'آليات عمل الميتفورمين والتحذير من الحماض اللبني، منبهات مستقبلات GLP-1 وخفض الوزن والفوائد القلبية، ومثبطات SGLT2 والتهابات البول الفطرية والحماض الكيتوني.',
    descriptionEn: 'Metformin AMPK activation, GLP-1 Receptor Agonists weight loss & CV benefits, SGLT2 inhibitors mechanism, mycotic infections, and euglycemic DKA.',
    provider: 'youtube',
    providerVideoId: 'plhPharm004',
    thumbnailUrl: '/images/video-placeholders/pharm-diabetes.svg',
    durationSeconds: 1480,
    displayOrder: 4,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# أدوية السكري الحديثة والوقاية القلبية الكلوية

### 💊 تصنيف أدوية السكري من النمط الثاني (Type 2 Diabetes Therapeutics):

#### 1. البيغوانيد - الميتفورمين (Metformin):
- **الآلية:** ينشط إنزيم **AMPK** ويثبط إنزيم glycerol-3-phosphate dehydrogenase في الميتوكوندريا؛ مما يؤدي لتثبيط استحداث السكر الكبدي (Hepatic gluconeogenesis) وزيادة حساسية الأنسجة المحيطية للإنسولين.
- **المزايا:** لا يسبب هبوط السكر (No hypoglycemia)، لا يسبب زيادة الوزن.
- **الآثار الجانبية وموانع الاستعمال:** اضطرابات هضمية شائعة، وعوز فيتامين B12 المزمن. الخطر الأكبر هو **الحماض اللبني (Lactic acidosis)**؛ لذا يمنع استخدامه إذا كان معدل الترشيح الكبيبي **eGFR < 30 mL/min**.

#### 2. منبهات مستقبلات GLP-1 (GLP-1 Receptor Agonists - Semaglutide, Liraglutide):
- **الآلية:** تزيد إفراز الأنسولين المعتمد على الجلوكوز، وتثبط إفراز الجلوكاجون، وتبطئ إفراغ المعدة وتزيد الشبع المركزي.
- **المزايا:** **فقدان وزن ملحوظ جداً**، وخفض مثبت للوفيات وحوادث الشرايين التاجية في مرضى القلب (Cardiovascular protection).
- **التحذير:** خطر التهاب البنكرياس الحاد، وتاريخ عائلي لسرطان الغدة الدرقية النخاعي (Medullary thyroid cancer / MEN 2).

#### 3. مثبطات ناقل SGLT2 (SGLT2 Inhibitors - Empagliflozin, Dapagliflozin):
- **الآلية:** تثبط ناقل الصوديوم والجلوكوز 2 في الأنبوب القريب للكلية مسببة بيلة سكرية مدرة للصوديوم.
- **المزايا:** خفض ضغط الدم، تحسن هائل في مرضى قصور القلب والاعتلال الكلوي السكري.
- **الآثار الجانبية:** عدوى الجهاز التناسلي الفطرية (Vulvovaginal candidiasis)، وخطر نادر لحماض كيتوني سكري طبيعي السكر (**Euglycemic DKA**).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'الأهداف العلاجية وخريطة أدوية السكري' },
      { time: '03:20', seconds: 200, title: 'الميتفورمين والـ AMPK والحماض اللبني' },
      { time: '07:30', seconds: 450, title: 'أدوية GLP-1 وإنقاص الوزن والوقاية القلبية' },
      { time: '12:00', seconds: 720, title: 'مثبطات SGLT2 وحماية الكلى والقلب' },
      { time: '17:10', seconds: 1030, title: 'السلفونيل يوريا والـ DPP-4 ومقارنة الامتحانات' },
    ],
    attachments: [
      {
        id: 'att_pharm_04_pdf',
        title: 'دليل الجمعية الأمريكية للسكري لإدارة السكري (ADA Guidelines Chart)',
        type: 'pdf',
        size: '1.9 MB',
        description: 'خوارزمية اختيار أدوية السكري بناءً على وجود اعتلال الكلى أو القصور القلبي أو السمنة.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_pharm_04_1',
        question: 'مريض سكري يعاني من قصور قلبي مزمن مع انخفاض الكسر القذفي (HFrEF). ما هي فئة أدوية السكري التي أثبتت الدراسات خفضها لدخول المستشفى والوفيات القلبية؟',
        options: ['مثبطات SGLT2 (مثل Dapagliflozin أو Empagliflozin)', 'السلفونيل يوريا (Glimepiride)', 'مضادات ألفا جلوكوزيداز (Acarbose)', 'الميغليتينيد'],
        correctIndex: 0,
        explanation: 'مثبطات SGLT2 أحدثت ثورة في علاج هبوط القلب المستقل، حيث تخفض الضغط الوريدي والوفيات القلبية وتدهور الكلى.',
      },
      {
        id: 'qq_pharm_04_2',
        question: 'متى يجب إيقاف دواء الميتفورمين فوراً وتجنب وصفه لمريض السكري؟',
        options: ['عندما ينخفض معدل الترشيح الكبيبي eGFR دون 30 mL/min', 'عند ارتفاع ضغط الدم', 'عند حدوث سمنة مفرطة', 'عند وجود ارتفاع خفيف في الكوليسترول'],
        correctIndex: 0,
        explanation: 'الميتفورمين يطرح كلوياً؛ تراجع وظائف الكلى (eGFR < 30) يسبب تراكمه ويزيد خطر الحماض اللبني (Lactic acidosis) المميت.',
      },
      {
        id: 'qq_pharm_04_3',
        question: 'ما هي المضاعفة غير المعتادة والنادرة المرتبطة بمثبطات SGLT2 والتي قد تحدث حتى مع مستويات سكر دم شبه طبيعية (<250 mg/dL)؟',
        options: ['Euglycemic Diabetic Ketoacidosis (حماض كيتوني طبيعي السكر)', 'التهاب البنكرياس الصاعق', 'اعتلال العصب البصري', 'تضخم الغدة الدرقية'],
        correctIndex: 0,
        explanation: 'مثبطات SGLT2 قد تحرض حماضاً كيتونياً مع سكر دم طبيعي أو مرتفع قليلاً (Euglycemic DKA) بسبب زيادة إفراز الجلوكاجون وفقدان السكر الكلوي.',
      },
    ],
    createdAt: '2026-10-26T13:00:00Z',
  },
];
