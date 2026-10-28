import { Video } from '../src/lib/types';

// Year 3 & 4: Community Medicine, Forensic & Toxicology, ENT, Ophthalmology (12 Lectures)
export const year3And4Videos: Video[] = [
  // =========================================================================
  // 9. COMMUNITY MEDICINE (Year 3)
  // =========================================================================
  {
    id: 'vid_comm_01',
    subjectId: 'community-medicine',
    chapterId: 'epidemiology',
    titleAr: 'تصاميم الدراسات الوبائية ومقاييس الخطورة وأنواع الانحياز',
    titleEn: 'Epidemiological Study Designs, Risk Measures & Bias',
    descriptionAr: 'المقارنة بين دراسات الحالات والشواهد والدراسات الأترابية والتجارب المعشاة، حساب نسبة الأرجحية (Odds Ratio) والخطورة النسبية (Relative Risk)، وأنواع Confounding و Selection Bias.',
    descriptionEn: 'Case-control vs Cohort vs RCT designs, calculating OR and RR, selection and recall bias, confounding control, and Hill criteria of causality.',
    provider: 'youtube',
    providerVideoId: 'plhComm001',
    thumbnailUrl: '/images/video-placeholders/comm-epi.svg',
    durationSeconds: 1410,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# تصاميم الدراسات الوبائية ومقاييس الارتباط (Epidemiology)

### 📊 أنواع الدراسات الوبائية الأساسية:
1. **دراسة الحالات والشواهد (Case-Control Study):**
   - **الاتجاه:** استعادي (Retrospective).
   - نختار مجموعة مرضى (Cases) ومجموعة أصحاء (Controls)، ثم نسأل عن التعرض السابق لعامل الخطر.
   - ممتازة للأمراض النادرة أو الأمراض ذات فترة الحضانة الطويلة. عرضة لـ **Recall Bias** (انحياز التذكر).
   - مقياس الارتباط: **نسبة الأرجحية (Odds Ratio - OR)**.
2. **الدراسة الأترابية (Cohort Study):**
   - **الاتجاه:** تطلعي مستقبلي (Prospective) غالباً، أو استعادي أحياناً.
   - نختار مجموعة تعرضت لعامل الخطر وأخرى لم تتعرض، ونتابعهم عبر الزمن لتسجيل حدوث المرض (Incidence).
   - ممتازة لعوامل الخطر النادرة، تحدد التسلسل الزمني بوضوح، ولكنها مكلفة وعرضة لـ **Loss to follow-up**.
   - مقياس الارتباط: **الخطورة النسبية (Relative Risk - RR)**.
3. **التجربة السريرية المعشاة ذات الشواهد (Randomized Controlled Trial - RCT):**
   - المعيار الذهبي لتحديد العلاقة السببية وتأثير العلاجات. التعشية العشوائية (Randomization) تلغي تأثير العوامل المربكة (Confounding factors).

---

### ⚖️ حساب نسبة الأرجحية والخطورة النسبية (2x2 Table):
| التعرض / المرض | المرضى (Disease +) | الأصحاء (Disease -) |
|---|---|---|
| **التعرض موجود (Exposed)** | **a** | **b** |
| **غير معرّض (Unexposed)** | **c** | **d** |

- **نسبة الأرجحية (Odds Ratio):**
  \\[ OR = \\frac{a \\times d}{b \\times c} \\]
- **الخطورة النسبية (Relative Risk):**
  \\[ RR = \\frac{a / (a + b)}{c / (c + d)} \\]
- **انخفاض الخطورة المطلق (Absolute Risk Reduction - ARR):**
  \\[ ARR = \\frac{c}{c + d} - \\frac{a}{a + b} \\]
- **العدد المطلوب علاجه لمنع حدوث إصابة واحدة (NNT):**
  \\[ NNT = \\frac{1}{ARR} \\]`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'التسلسل الهرمي للأدلة الطبية' },
      { time: '03:40', seconds: 220, title: 'دراسة الحالات والشواهد وانحياز التذكر' },
      { time: '07:30', seconds: 450, title: 'الدراسة الأترابية وحساب الخطورة النسبية RR' },
      { time: '11:50', seconds: 710, title: 'حساب NNT و ARR للأدوية' },
      { time: '16:00', seconds: 960, title: 'الفرق بين المربك (Confounding) وتعديل التأثير' },
    ],
    attachments: [
      {
        id: 'att_comm_01_pdf',
        title: 'قوانين الإحصاء الوبائي وحساب المعادلات (Epidemiology Equations PDF)',
        type: 'pdf',
        size: '1.6 MB',
        description: 'دليل ملخص لجميع معادلات NNT و RR و OR وحساسية ونوعية الاختبارات التشخيصية.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_comm_01_1',
        question: 'أي تصميم دراسة وبائية يعد الأمثل والأكثر كفاءة لدراسة مرض نادر جداً مثل التصلب الجانبي الضموري (ALS)؟',
        options: ['دراسة الحالات والشواهد (Case-Control Study)', 'دراسة أترابية مستقبلية (Prospective Cohort)', 'دراسة مقطعية (Cross-Sectional)', 'دراسة بيئية (Ecological study)'],
        correctIndex: 0,
        explanation: 'دراسات الحالات والشواهد (Case-control) هي الأنسب للأمراض النادرة لأننا نبدأ باختيار المرضى المصابين فعلياً ونقارن تعرضهم السابق.',
      },
      {
        id: 'qq_comm_01_2',
        question: 'في تجربة سريرية لدواء جديد لخفض الجلطات، كانت نسبة الحوادث في مجموعة العلاج 2% وفي مجموعة الدواء الوهمي 6%. ما هو العدد المطلوب علاجه (NNT) لمنع جلطة واحدة؟',
        options: ['25 مريضاً', '50 مريضاً', '10 مرضى', '4 مرضى'],
        correctIndex: 0,
        explanation: 'ARR = 0.06 - 0.02 = 0.04 (4%). و NNT = 1 / ARR = 1 / 0.04 = 25 مريضاً.',
      },
      {
        id: 'qq_comm_01_3',
        question: 'ما هي الطريقة المنهجية الأقوى أثناء مرحلة تصميم الدراسة السريرية لإلغاء تأثير جميع العوامل المربكة المعروفة وغير المعروفة؟',
        options: ['التعشية العشوائية (Randomization)', 'المطابقة (Matching)', 'التحليل الطبقي المتعدد', 'التعمية المزدوجة (Blinding)'],
        correctIndex: 0,
        explanation: 'التعشية العشوائية (Randomization) توزع المتغيرات المعروفة والمجهولة بالتساوي بين المجموعتين مانعة الخلط المربك (Confounding).',
      },
    ],
    createdAt: '2026-10-26T14:00:00Z',
  },
  {
    id: 'vid_comm_02',
    subjectId: 'community-medicine',
    chapterId: 'biostatistics',
    titleAr: 'الإحصاء الحيوي الطبي: الحساسية والنوعية والقيم التنبؤية',
    titleEn: 'Biostatistics: Sensitivity, Specificity, PPV, NPV & ROC Curve',
    descriptionAr: 'قراءة جدول 2x2 للاختبارات التشخيصية، الفرق الجوهري بين الحساسية والنوعية وتأثير انتشار المرض (Prevalence) على PPV و NPV، ومنحنى ROC التشخيصي.',
    descriptionEn: 'Diagnostic accuracy, Sensitivity (SnNOut), Specificity (SpPIn), Prevalence impact on predictive values, and Receiver Operating Characteristic curves.',
    provider: 'youtube',
    providerVideoId: 'plhComm002',
    thumbnailUrl: '/images/video-placeholders/comm-stats.svg',
    durationSeconds: 1370,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# الإحصاء الحيوي والاختبارات التشخيصية (Biostatistics & Diagnostics)

### 🎯 الحساسية مقابل النوعية:
- **الحساسية (Sensitivity - TP / (TP + FN)):**
  - قدرة الاختبار على اكتشاف المصابين بالمرض بنجاح.
  - نسبة النتائج الإيجابية بين جميع المرضى الحقيقيين.
  - الاختبار عالي الحساسية نادراً ما يعطي سلبية كاذبة؛ لذا إذا كانت النتيجة سلبية فإنه يستبعد المرض قطعاً (**قاعدة SnNOut:** **S**ensitivity, **N**egative rule **OUT**).
  - مثالي **لاختبارات المسح الشامل (Screening Tests)**.
- **النوعية (Specificity - TN / (TN + FP)):**
  - قدرة الاختبار على التعرف على الأصحاء السليمين وتبرئتهم.
  - الاختبار عالي النوعية نادراً ما يعطي إيجابية كاذبة؛ لذا إذا كانت النتيجة إيجابية فإنه يؤكد المرض قطعاً (**قاعدة SpPIn:** **S**pecificity, **P**ositive rule **IN**).
  - مثالي **للاختبارات التأكيدية (Confirmatory Tests)**.

---

### 📈 تأثير انتشار المرض (Prevalence) على القيم التنبؤية:
- **القيمة التنبؤية الإيجابية (PPV):** احتمال أن يكون الشخص إيجابي الفحص مريضاً حقيقة.
  - **ترتفع طردياً مع زيادة انتشار المرض (Prevalence)** في المجتمع المفحوص.
- **القيمة التنبؤية السلبية (NPV):** احتمال أن يكون الشخص سلبي الفحص معافى حقيقة.
  - **تنخفض مع زيادة انتشار المرض**، وترتفع عندما يكون المرض نادراً.
- **ملاحظة ذهبية:** الحساسية والنوعية ثابتتان وملازمتان لخصائص كاشف الفحص ولا تتغيران بتغير معدل انتشار المرض في المجتمع.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'جدول الحقيقة 2x2 للتشخيص المخبري' },
      { time: '03:15', seconds: 195, title: 'الحساسية وقاعدة SnNOut للمسح الشامل' },
      { time: '07:20', seconds: 440, title: 'النوعية وقاعدة SpPIn للتأكيد الحاسم' },
      { time: '11:00', seconds: 660, title: 'تأثير معدل الانتشار على PPV و NPV' },
      { time: '15:10', seconds: 910, title: 'منحنى ROC ونقطة القطع المثلى Cutoff' },
    ],
    attachments: [
      {
        id: 'att_comm_02_pdf',
        title: 'دليل حساب الحساسية والقيم التنبؤية (Diagnostic Accuracy Worksheet)',
        type: 'pdf',
        size: '1.4 MB',
        description: 'تمارين إحصائية محلولة لحساب الحساسية والنوعية ونسب الأرجحية التشخيصية Likelihood Ratios.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_comm_02_1',
        question: 'إذا ارتفع معدل انتشار مرض معين (Prevalence) في مجتمع ما من 2% إلى 15%، كيف ستتأثر القيمة التنبؤية الإيجابية (PPV) لنفس الفحص؟',
        options: ['سترتفع القيمة التنبؤية الإيجابية (PPV)', 'ستنخفض القيمة التنبؤية الإيجابية', 'ستبقى ثابتة دون تغير', 'ستنخفض الحساسية والنوعية'],
        correctIndex: 0,
        explanation: 'القيمة التنبؤية الإيجابية (PPV) تعتمد مباشرة على معدل الانتشار وترتفع طردياً معه، بينما الحساسية والنوعية تظلان ثابتتين.',
      },
      {
        id: 'qq_comm_02_2',
        question: 'ما هي الخاصية التشخيصية الأهم الواجب توافرها في فحص يهدف إلى إجراء مسح جماهيري مبكر (Screening test) لمرض مميت؟',
        options: ['حساسية عالية جداً (High Sensitivity / SnNOut)', 'نوعية عالية جداً وقيمة PPV منخفضة', 'أقل نسبة إيجابية حقيقية', 'تكلفة مخبرية مرتفعة'],
        correctIndex: 0,
        explanation: 'فحوصات المسح الشامل تتطلب حساسية قصوى (High sensitivity) لتقليل النتائج السلبية الكاذبة واستبعاد المرضى غير المصابين.',
      },
      {
        id: 'qq_comm_02_3',
        question: 'ماذا تمثل المساحة تحت منحنى خصائص التشغيل للمستقبل (Area Under the ROC Curve - AUC)؟',
        options: ['الدقة التشخيصية الإجمالية للاختبار (Overall diagnostic accuracy)', 'معدل الحالات السلبية الكاذبة فقط', 'نسبة انتشار المرض', 'حجم العينة الإحصائي'],
        correctIndex: 0,
        explanation: 'مساحة AUC تعكس دقة الفحص الإجمالية وكلما اقتربت من 1.0 كان الاختبار أكثر قدرة على التمييز بين المريض والسليم.',
      },
    ],
    createdAt: '2026-10-26T15:00:00Z',
  },
  {
    id: 'vid_comm_03',
    subjectId: 'community-medicine',
    chapterId: 'vaccination-schedule',
    titleAr: 'جدول التطعيمات الوطني والتحصين والتحري الوبائي عن الفاشيات',
    titleEn: 'National Immunization Program, Herd Immunity & Outbreak Investigation',
    descriptionAr: 'أنواع اللقاحات (الحية المضعفة والميتة والسمية ومكونات الحمض النووي)، جدول التطعيمات في مصر، مناعة القطيع (Herd Immunity)، وخطوات التحقيق في الأوبئة.',
    descriptionEn: 'Live attenuated vs Killed vs Toxoid vaccines, Egypt national vaccination schedule, herd immunity threshold formula, and 10 steps of outbreak investigation.',
    provider: 'youtube',
    providerVideoId: 'plhComm003',
    thumbnailUrl: '/images/video-placeholders/comm-vaccines.svg',
    durationSeconds: 1290,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# التطعيمات ومناعة القطيع والاستقصاء الوبائي

### 💉 تصنيف اللقاحات الطبية (Vaccine Types):
- **اللقاحات الحية المضعفة (Live Attenuated Vaccines):**
  - تحفز مناعة خلوية قوية (CD8+ CTLs) ومناعة خلطية (IgA & IgG).
  - لا تحتاج معززات كثيرة، لكنها **ممنوعة منعاً باتاً للحوامل ومرضى نقص المناعة الشديد**.
  - *تذكر:* **MMR, Sabin (OPV), Varicella, Yellow Fever, Rotavirus, BCG, Intranasal Influenza**.
- **اللقاحات الميتة / المعطلة (Killed / Inactivated Vaccines):**
  - تحفز مناعة خلطية رئيسية (Humoral antibodies فقط). آمنة لضعاف المناعة ولكنها تحتاج جرعات منشطة.
  - *تذكر (RIP Always):* **R**abies, **I**nfluenza (injected), **P**olio (Salk IPV), Hepatitis **A**.
- **اللقاحات المذيفنة (Toxoids):** سموم بكتيرية معطلة (Tetanus & Diphtheria).
- **اللقاحات المقترنة (Conjugate Vaccines):** ربط عديد السكاريد الكبسولي ببروتين حامل (Diphtheria toxoid) لتحفيز الخلايا التائية والمناعة الطويلة في الرضع دون سن السنتين (*S. pneumoniae, N. meningitidis, Hib*).

---

### 🛡️ مناعة القطيع (Herd Immunity Threshold):
- النسبة المئوية من المجتمع الواجب تحصينها لمنع استمرار تفشي الوباء:
  \\[ H = 1 - \\frac{1}{R_0} \\]
  حيث \\( R_0 \\) هو عدد التكاثر الأساسي (Basic reproduction number).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'أنواع اللقاحات وموانع الاستعمال في الحوامل' },
      { time: '03:40', seconds: 220, title: 'اللقاحات المقترنة والكبسولة البكتيرية' },
      { time: '07:15', seconds: 435, title: 'جدول التطعيمات الإلزامي من الولادة للعامين' },
      { time: '11:00', seconds: 660, title: 'معادلة مناعة القطيع و R0' },
      { time: '15:20', seconds: 920, title: 'خطوات التحري الوبائي عن فاشية التسمم الغذائي' },
    ],
    attachments: [
      {
        id: 'att_comm_03_pdf',
        title: 'جدول التطعيمات وموانع اللقاحات الحية (Vaccines & Immunity Guide)',
        type: 'pdf',
        size: '1.7 MB',
        description: 'ملخص شامل لجميع اللقاحات الطبية ومواعيدها وآثارها الجانبية والحالات الخاصة.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_comm_03_1',
        question: 'سيدة حامل في أسبوعها العاشر راجعت المركز الصحي، أي من اللقاحات التالية يمنع إعطاؤها إياه منعاً باتاً خلال فترة الحمل؟',
        options: ['لقاح الحصبة والنكاف والحصبة الألمانية (MMR)', 'لقاح الإنفلونزا العضلي المعطل', 'لقاح الكزاز المذيفن (Tetanus toxoid)', 'لقاح السعال الديكي اللاخلوي (Tdap)'],
        correctIndex: 0,
        explanation: 'لقاح MMR هو لقاح حي مضعف (Live attenuated) ممنوع إعطاؤه للحوامل نظراً لخطر إصابة الجنين بمتلازمة الحصبة الألمانية الخلقية.',
      },
      {
        id: 'qq_comm_03_2',
        question: 'لماذا يتم ربط كبسولة السكريات لجرثومة المستدمية النزلية (Hib) ببروتين ناقل (Toxoid protein) في اللقاح المقترن المخصص للرضع؟',
        options: ['لتحويل الاستجابة المناعية من غير معتمدة على الخلايا التائية إلى استجابة معتمدة تفرز IgG وتشكل خلايا ذاكرة', 'لتقليل التكلفة الدوائية', 'لقتل البكتيريا الحية', 'لزيادة مدة صلاحية اللقاح'],
        correctIndex: 0,
        explanation: 'عديدات السكاريد وحدها لا تحفز الخلايا التائية لدى الأطفال الرضع دون سن السنتين؛ ربطها ببروتين يحولها لمستضد معتمد على التائية يولد ذاكرة مناعية طويلة.',
      },
      {
        id: 'qq_comm_03_3',
        question: 'إذا كان مرض الحصبة يمتلك رقم تكاثر أساسي R0 = 15، فما هي نسبة التغطية التحصينية المطلوبة لتحقيق مناعة القطيع في المجتمع؟',
        options: ['أكثر من 93% (H = 1 - 1/15)', 'أكثر من 50%', 'حوالي 75%', '100% تماماً'],
        correctIndex: 0,
        explanation: 'عتبة مناعة القطيع = 1 - (1 / 15) = 14 / 15 ≈ 93.3%، ولذا تحتاج الحصبة تغطية لقاحية واسعة جداً لمنع تفشيها.',
      },
    ],
    createdAt: '2026-10-26T16:00:00Z',
  },

  // =========================================================================
  // 10. FORENSIC MEDICINE & TOXICOLOGY (Year 3)
  // =========================================================================
  {
    id: 'vid_forensic_01',
    subjectId: 'forensic-toxicology',
    chapterId: 'drugs-abuse-overdose',
    titleAr: 'علم التسمم السريري: الباراسيتامول ومثبطات الكولين ومضادات السموم',
    titleEn: 'Clinical Toxicology: Acetaminophen, Toxins & Antidotes',
    descriptionAr: 'آلية تسمم الكبد بالباراسيتامول ونفاذ الجلوتاثيون وعقار N-Acetylcysteine، مخطط روماك-ماثيو، والتسمم بالأسبرين والحديد وأول أكسيد الكربون ومضاداتها النوعية.',
    descriptionEn: 'Acetaminophen NAPQI hepatotoxicity and NAC therapy, Rumack-Matthew nomogram, Salicylate mixed acid-base disorder, Carbon monoxide, and emergency antidotes.',
    provider: 'youtube',
    providerVideoId: 'plhForensic01',
    thumbnailUrl: '/images/video-placeholders/forensic-tox.svg',
    durationSeconds: 1460,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# علم التسمم السريري ومضادات السموم النوعية (Toxicology & Antidotes)

### 💊 التسمم الحاد بالباراسيتامول (Acetaminophen Toxicity):
- **الآلية:** المستقلب السام **NAPQI** (N-acetyl-p-benzoquinone imine) يتشكل بواسطة سيتوكروم P450 (CYP2E1).
- في الجرعات العلاجية، يتم إبطال مفعوله سريعاً بواسطة الجلوتاثيون الكبدي (**Glutathione**).
- في الجرعات السامة (>150 mg/kg)، ينفد الجلوتاثيون ويرتبط NAPQI ببروتينات خلايا الكبد مسبباً **تنخراً كبدياً مركزياً صاعقاً (Centrilobular hepatic necrosis)**.
- **الترياق النوعي:** **N-Acetylcysteine (NAC)**:
  - يعمل كمانح لمجموعات السلفهيدريل لتجديد مخزون الجلوتاثيون والارتباط بـ NAPQI.
  - يعطى بناءً على قياس تركيز الباراسيتامول في مصل الدم بعد 4 ساعات باستخدام **مخطط روماك-ماثيو (Rumack-Matthew Nomogram)**.

---

### 🧪 جدول مضادات السموم الطارئة (Emergency Antidotes Master Table):
| المادة السامة | الترياق النوعي (Specific Antidote) | الآلية السريرية |
|---|---|---|
| **Acetaminophen** | **N-Acetylcysteine (NAC)** | يعوض الجلوتاثيون الكبدي |
| **Opioids (Morphine, Heroin)** | **Naloxone** | مضاد تنافسي لمستقبلات مو الأفيونية |
| **Benzodiazepines** | **Flumazenil** | مضاد تنافسي لموقع البنزوديازيبين على GABA-A |
| **Carbon Monoxide (CO)** | **100% Hyperbaric Oxygen** | يسرع تفكك كربوكسي هيموجلوبين |
| **Methanol & Ethylene glycol** | **Fomepizole** | يثبط إنزيم Alcohol dehydrogenase |
| **Beta-blockers** | **Glucagon** | يزيد cAMP مستقلاً عن مستقبلات بيتا |
| **Digoxin** | **Digoxin-specific Fab fragments** | يرتبط بالديجوكسين الحر ويعادله |
| **Iron overload** | **Deferoxamine** | خالب حديد يفرزه بالبول بلون وردي |
| **Cyanide** | **Hydroxocobalamin / Nitrites** | يرتبط بالسيانيد لتشكيل سيانوكوبالامين |`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'التقييم الأولي لمريض التسمم الحاد' },
      { time: '03:40', seconds: 220, title: 'آلية استقلاب الباراسيتامول ومركب NAPQI' },
      { time: '07:30', seconds: 450, title: 'مخطط روماك-ماثيو ودور عقار NAC' },
      { time: '11:20', seconds: 680, title: 'التسمم بالأسبرين والاضطراب الحمضي المختلط' },
      { time: '15:40', seconds: 940, title: 'جدول الترياقات الذهبية لحالات الطوارئ' },
    ],
    attachments: [
      {
        id: 'att_forensic_01_pdf',
        title: 'جدول مضادات السموم للطوارئ (Emergency Antidotes Master Chart)',
        type: 'pdf',
        size: '1.8 MB',
        description: 'بطاقة جيب سريعة لترياقات السموم الشائعة وجرعات التدخل الإسعافي.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_forensic_01_1',
        question: 'ما هي الآلية الحيوية التي يحمي بها دواء N-Acetylcysteine خلايا الكبد من التلف أثناء التسمم الحاد بالباراسيتامول؟',
        options: ['تجديد مخزون الجلوتاثيون الكبدي والارتباط بالمستقلب السام NAPQI', 'تثبيط امتصاص الباراسيتامول من المعدة', 'تثبيط مستقبلات الأفيون', 'إدرار البول القلوي'],
        correctIndex: 0,
        explanation: 'عقار NAC يزود الكبد بمجموعات السلفهيدريل لتصنيع الجلوتاثيون والارتباط بـ NAPQI السام قبل أن يدمر خلايا الكبد.',
      },
      {
        id: 'qq_forensic_01_2',
        question: 'طفل تناول بالخطأ كمية كبيرة من أقراص حديد متعدد الفيتامينات، أصيب بقيء مدمى وحماض أيضي وصدمة. ما هو الترياق الخالب للحديد الموصى به؟',
        options: ['Deferoxamine', 'Dimercaprol (BAL)', 'EDTA', 'Penicillamine'],
        correctIndex: 0,
        explanation: 'عقار ديفيروكسامين (Deferoxamine) هو الخالب النوعي للتسمم الحاد بالحديد ويطرح الحديد في البول بلون وردي مميز (Vin-rosé urine).',
      },
      {
        id: 'qq_forensic_01_3',
        question: 'مريض يعاني من بطء قلب شديد وهبوط ضغط دم حاد نتيجة تناول جرعة زائدة ضخمة من دواء Propranolol ولم يستجب للأتروبين. ما هو الترياق الأنسب لإنعاش قلبه؟',
        options: ['Glucagon', 'Fomepizole', 'Naloxone', 'Flumazenil'],
        correctIndex: 0,
        explanation: 'الجلوكاجون (Glucagon) هو الترياق المفضل لجرعة حاصرات بيتا المفرطة، حيث ينشط إنزيم Adenylyl cyclase لزيادة cAMP متجاوزاً مستقبلات بيتا المقفلة.',
      },
    ],
    createdAt: '2026-10-26T17:00:00Z',
  },
  {
    id: 'vid_forensic_02',
    subjectId: 'forensic-toxicology',
    chapterId: 'thanatology',
    titleAr: 'التغيرات بعد الوفاة: التيبس الرمي والرسوب الدموي وتقدير زمن الوفاة',
    titleEn: 'Postmortem Changes: Rigor Mortis, Livor Mortis & Algor Mortis',
    descriptionAr: 'برودة الجثة والرسوب الدموي وتثبته، التيبس الرمي وفقدان ATP وقانون نيستن (Nysten rule)، وعلامات التعفن والتفسخ وتقدير زمن الوفاة (PMI).',
    descriptionEn: 'Algor, Livor, and Rigor mortis biochemical progression, ATP depletion, postmortem interval (PMI) estimation, and putrefaction timeline.',
    provider: 'youtube',
    providerVideoId: 'plhForensic02',
    thumbnailUrl: '/images/video-placeholders/forensic-death.svg',
    durationSeconds: 1280,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# التغيرات الرمية وتقدير زمن الوفاة (Thanatology)

### ⏱️ التغيرات الفيزيائية والحيوية بعد الوفاة (Postmortem Changes):
1. **برودة الجثة (Algor Mortis):**
   - هبوط حرارة الجثة لتتوازن مع حرارة البيئة المحيطة.
   - ينخفض بمعدل تقريبي 1 إلى 1.5 درجة مئوية كل ساعة في الساعات الأولى في الظروف المعتدلة.
2. **الرسوب الدموي الرمي (Livor Mortis / Hypostasis):**
   - تجمع الدم في الأوعية الشعرية المنخفضة بفعل الجاذبية بلون أحمر قرمزي/بنفسجي، مع بياض المناطق المضغوطة (Contact flattening).
   - يبدأ بعد 30 دقيقة إلى ساعتين، ويصبح **ثابتاً غير قابل للتغير بالضغط (Fixed)** بعد 8 إلى 12 ساعة نتيجة انحلال الدم وتصبغ الأنسجة. يفيد في تحديد وضعية الجثة وهل تم تحريكها بعد الوفاة.
   - *ألوان خاصة:* أحمر كرزي زاهي في التسمم بـ **Carbon Monoxide أو Cyanide**؛ بني شوكولاتي في التسمم بمولدات الميتهيموغلوبين.
3. **التيبس الرمي (Rigor Mortis):**
   - تصلب عضلات الجثة نتيجة **نفاد مركب ATP**؛ حيث يعجز رؤوس الميوسين عن الانفصال عن الأكتين.
   - يبدأ في العضلات الصغيرة أولاً (الفك والجفون) ثم ينتشر للعضلات الكبيرة (**قانون نيستن Nysten law**).
   - يبدأ بعد ساعتين، يكتمل بعد 12 ساعة، ويزول تلقائياً بعد 24 إلى 36 ساعة مع بدء التحلل الذاتي البروتيني للأنزيمات.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'علامات الوفاة الحقيقية والأولية' },
      { time: '03:15', seconds: 195, title: 'الرسوب الدموي وتحديد تحريك الجثة' },
      { time: '06:50', seconds: 410, title: 'التيبس الرمي وفقدان جزيئات ATP' },
      { time: '10:30', seconds: 630, title: 'التفسخ والتعفن وعلامات الرخام الجلدية' },
      { time: '14:20', seconds: 860, title: 'معادلات تقدير زمن الوفاة التقريبي PMI' },
    ],
    attachments: [
      {
        id: 'att_forensic_02_pdf',
        title: 'دليل الطب الشرعي لتقدير زمن الوفاة (PMI Forensic Guide)',
        type: 'pdf',
        size: '1.6 MB',
        description: 'مخططات زمنية لحساب وقت الوفاة من حرارة الجثة وتيبس العضلات وحشرات الرمم.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_forensic_02_1',
        question: 'ما هو التفسير الكيميائي الحيوي المباشر لحدوث التيبس الرمي (Rigor Mortis) في عضلات الجثة بعد الوفاة؟',
        options: ['النفاد التام لمركب ATP مما يمنع انفصال رؤوس الميوسين عن الأكتين', 'تراكم حمض اللاكتيك المفرط', 'تجلط الدم داخل الأوعية العضلية', 'زيادة نشاط قنوات الكالسيوم النشطة'],
        correctIndex: 0,
        explanation: 'انفصال الميوسين عن الأكتين يتطلب ارتباط جزيء ATP جديد؛ مع الوفاة ونفاد ATP تبقى الجسور المتصالبة مقفلة في حالة تصلب.',
      },
      {
        id: 'qq_forensic_02_2',
        question: 'جثة عُثر عليها مستلقية على الظهر، ولوحظ وجود رسوب دموي رمي ثابت تماماً بلون أحمر كرزي زاهي (Cherry-red lividity). ما هو سبب الوفاة الأكثر احتمالاً؟',
        options: ['التسمم بغاز أول أكسيد الكربون (Carbon Monoxide) أو السيانيد', 'الموت غرقاً في ماء عذب', 'الصعق الكهربائي', 'التسمم بالزرنيخ'],
        correctIndex: 0,
        explanation: 'اللون الأحمر الكرزي للرسوب الدموي والأنسجة يميز التسمم بأول أكسيد الكربون (HbCO) والسيانيد نتيجة تشبع الدم بالأكسجين أو عجز الأنسجة عن استهلاكه.',
      },
      {
        id: 'qq_forensic_02_3',
        question: 'إذا وُجدت بقع الرسوب الدموي (Livor mortis) على بطن وصدر الجثة بينما كانت الجثة ملقاة على ظهرها عند وصول الطبيب الشرعي، ماذا يستنتج من ذلك؟',
        options: ['أن الجثة كانت بوضعية الانبطاح على البطن لساعات بعد الوفاة ثم تم تحريكها وقلبها', 'أن المتوفى مات بجلطة دماغية', 'أن الوفاة حدثت قبل أقل من نصف ساعة', 'أن الوفاة بسبب انخفاض حرارة الجسم'],
        correctIndex: 0,
        explanation: 'الرسوب الدموي يتشكل في الأجزاء السفلية ويثبت بعد 8-12 ساعة؛ وجوده في غير الأماكن المنخفضة الحالية يثبت قطعاً تحريك الجثة بعد تثبت الرسوب.',
      },
    ],
    createdAt: '2026-10-26T18:00:00Z',
  },
  {
    id: 'vid_forensic_03',
    subjectId: 'forensic-toxicology',
    chapterId: 'traumatology',
    titleAr: 'الجروح الميكانيكية وإصابات الأعيرة النارية والطب الشرعي',
    titleEn: 'Mechanical Wounds, Firearm Ballistics & Forensic Traumatology',
    descriptionAr: 'التفريق بين السحجات والكدمات والجروح القطعية والرضية، تحديد مدى إطلاق النار (الملامس، القريب، والبعيد) من خلال حلقة الحرق والتطريز البارودي وعلامات الدخول والخروج.',
    descriptionEn: 'Lacerations vs Incised wounds, Firearm entry vs exit wounds, muzzle-to-target distance indicators (Stippling, Soot, Tattooing), and hesitation marks.',
    provider: 'youtube',
    providerVideoId: 'plhForensic03',
    thumbnailUrl: '/images/video-placeholders/forensic-wounds.svg',
    durationSeconds: 1340,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# الجروح الجنائية والمقذوفات النارية (Forensic Traumatology)

### 🔪 التفرقة الشرعية بين الجروح القطعية والرضية:
| المعيار | الجرح الرضي (Laceration) | الجرح القطعي (Incised Wound) |
|---|---|---|
| **الأداة المسببة** | أداة راضة صلبة كليلة (عصا، حجر، اصطدام) | أداة حادة قاطعة (سكين، شفرة، زجاج) |
| **الحواف (Edges)** | غير منتظمة وممزقة ومكدمة ومسحوجة | منتظمة ونظيفة وحادة جداً |
| **الجسور النسيجية (Tissue Bridges)** | **موجودة** (أوعية وأعصاب تمتد عبر عمق الجرح دون انقطاع) | **معدومة كلياً** (جميع الأنسجة مقطوعة بالتساوي) |
| **الشعر في منطقة الجرح** | مسحوق ومبتور رضحياً عند الجذور | مقطوع بنظافة بواسطة الشفرة الحادة |

---

### 🔫 تحديد مسافة إطلاق العيار الناري (Firearm Wound Ballistics):
1. **الإطلاق الملامس (Contact Wound):**
   - فوهة السلاح ملامسة للجلد تماماً.
   - تمزق نجمي الشكل للجرح فوق العظام (Stellate laceration) بسبب ارتداد الغازات الساخنة المتمددة تحت السمحاق؛ وجود السخام والبارود داخل قاع الجرح.
2. **الإطلاق القريب (Close Range - أقل من 30-50 سم):**
   - **التطريز البارودي (Powder Tattooing / Stippling):** انغراس حبيبات البارود غير المحترق في الأدمة مشكلة نقاطاً بنية حمراء لا تزول بالمسح أو الغسيل.
   - **الهباب / السخام (Soot):** هباب أسود سطحي يمكن مسحه بالماء.
3. **الإطلاق البعيد (Distant Range - أكثر من متر):**
   - لا يوجد حرق ولا سخام ولا تطريز بارودي؛ فقط ثقب دخول دائري محاط بطوق مسحوج (**Abrasion collar**) وطوق شحمي ناتج عن احتكاك الرصاصة.
4. **مقارنة فتحة الدخول بفتحة الخروج:**
   - **فتحة الدخول (Entry):** دائرية منتظمة، حواف مقلوبة للداخل (Inverted edges)، محاطة بطوق سحجي.
   - **فتحة الخروج (Exit):** أكبر حجماً، غير منتظمة، ممزقة، حواف مقلوبة للخارج (Everted edges)، **خالية تماماً من أطواق السحج أو البارود**.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'تصنيف الإصابات الميكانيكية الحيوية' },
      { time: '03:10', seconds: 190, title: 'الفرق الحاسم بين الجرح الرضي والقطعي' },
      { time: '06:40', seconds: 400, title: 'الجروح الطعنية وعمق النصل والتردد' },
      { time: '10:00', seconds: 600, title: 'فتحات الأعيرة النارية وتحديد المسافة' },
      { time: '14:30', seconds: 870, title: 'التفرقة الشرعية بين القتل والانتحار' },
    ],
    attachments: [
      {
        id: 'att_forensic_03_pdf',
        title: 'أطلس الجروح الجنائية والأعيرة النارية (Forensic Ballistics Atlas)',
        type: 'pdf',
        size: '2.1 MB',
        description: 'صور توضيحية لفتحات الدخول والخروج والتطريز البارودي ومقارنة حواف الجروح.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_forensic_03_1',
        question: 'ما هي العلامة النسيجية السريرية الحاسمة التي تؤكد أن الجرح رضي (Laceration) ناتج عن أداة كليلة وليس جرحاً قطعياً بأداة حادة؟',
        options: ['وجود جسور نسيجية سليمة من الأوعية والألياف ممتدة عبر قاع الجرح (Tissue bridges)', 'حواف نظيفة وحادة دون كدمات', 'عمق الجرح أكبر من طوله', 'غياب النزف'],
        correctIndex: 0,
        explanation: 'الجسور النسيجية (Tissue bridges) تميز الجروح الرضية حيث تقاوم الأوعية والألياف المرنة التمزق وتظل معلقة في عمق الجرح.',
      },
      {
        id: 'qq_forensic_03_2',
        question: 'فحصت جثة مصابة بطلق ناري فوجدت فتحة دخول محاطة بنقاط بنية محمرة مغروسة بعمق في الجلد لا تزول بالمسح (Tattooing / Stippling). ما هو مدى الإطلاق؟',
        options: ['إطلاق من مسافة قريبة (Close range)', 'إطلاق ملامس تماماً', 'إطلاق بعيد المدى يتجاوز عدة أمتار', 'إصابة بشظية ارتدادية'],
        correctIndex: 0,
        explanation: 'التطريز البارودي (Powder tattooing) ينتج عن انغراس حبيبات البارود غير المحترق ويميز الإطلاق من مسافة قريبة (Intermediary / Close range).',
      },
      {
        id: 'qq_forensic_03_3',
        question: 'ما هي الميزة التشريحية التي تفرق فتحة خروج العيار الناري (Exit wound) عن فتحة الدخول؟',
        options: ['فتحة الخروج ذات حواف مقلوبة للخارج (Everted) وخالية من طوق السحج أو السخام', 'فتحة الخروج محاطة بحلقة حرق دائرية', 'فتحة الخروج أصغر حجماً من فوهة المقذوف دائماً', 'حواف فتحة الخروج مقلوبة للداخل'],
        correctIndex: 0,
        explanation: 'فتحة الخروج تمزق الجلد من الداخل للخارج فتكون حوافها مقلوبة للخارج (Everted) وخالية من الأطواق السحجية والتطريز البارودي.',
      },
    ],
    createdAt: '2026-10-26T19:00:00Z',
  },

  // =========================================================================
  // 11. ENT (Year 4)
  // =========================================================================
  {
    id: 'vid_ent_01',
    subjectId: 'ent',
    chapterId: 'otology',
    titleAr: 'اعتلالات الأذن الوسطى والتهاب الخشاء وفقدان السمع',
    titleEn: 'Otitis Media, Mastoiditis & Conductive vs Sensorineural Hearing Loss',
    descriptionAr: 'اختبارات الشوكة الرنانة (Weber & Rinne)، التهاب الأذن الوسطى الحاد ومضاعفاته (التهاب الخشاء والورم الكوليسترولي Cholesteatoma)، وداء مينيير.',
    descriptionEn: 'Rinne & Weber tuning fork interpretation, Acute Otitis Media vs Serous OM, Cholesteatoma, Mastoiditis, and Meniere disease triad.',
    provider: 'youtube',
    providerVideoId: 'plhEnt00001',
    thumbnailUrl: '/images/video-placeholders/ent-ear.svg',
    durationSeconds: 1390,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# طب وجراحة الأذن واعتلالات السمع (Otology)

### 🎵 فك شفرة اختبارات الشوكة الرنانة (Weber & Rinne Tests):
- **اختبار رينيه (Rinne Test - وضع الشوكة على الناتئ الحلمي ثم أمام فتحة الأذن):**
  - **طبيعي / عصبي (Normal / Sensorineural):** التوصيل الهوائي أفضل من العظمي (Air Conduction > Bone Conduction -> **Rinne Positive**).
  - **ضعف سمع توصيلي (Conductive Hearing Loss):** التوصيل العظمي يتفوق على الهوائي (BC > AC -> **Rinne Negative**).
- **اختبار ويبر (Weber Test - وضع الشوكة على منتصف الجبهة):**
  - **طبيعي:** يسمع في المنتصف بالتساوي.
  - **ضعف سمع توصيلي (Conductive):** ينحرف الصوت نحو **الأذن المصابة المريضة** (لأن الضجيج البيئي محجوب عنها).
  - **ضعف سمع حسي عصبي (Sensorineural):** ينحرف الصوت نحو **الأذن السليمة الطبيعية** (لأن عصب الأذن المصابة عاجز عن التقاطه).

---

### 👂 أمراض الأذن الوسطى الكلاسيكية:
1. **التهاب الأذن الوسطى الحاد (Acute Otitis Media):**
   - أكثر بكتيريا مسببة: *Streptococcus pneumoniae, non-typeable H. influenzae, Moraxella catarrhalis*.
   - فحص طبلة الأذن: غشاء طبلة محمر، منتفخ ومتبارز للخارج (Bulging red tympanic membrane) مع نقص حركيته.
   - العلاج الأولي: **Amoxicillin** بجرعة عالية (أو Amoxicillin-Clavulanate في حال فشل العلاج).
2. **الورم الكوليسترولي (Cholesteatoma):**
   - نمو كيسي غير سرطاني لظهارة حرشفية متقرنة داخل الأذن الوسطى والخشاء نتيجة ضغط سلبي مزمن لقناة استاكيوس.
   - إفرازات أذنية مزمنة كريهة الرائحة، وتآكل العظيمات السمعية مسبباً فقد سمع توصيلي، مع خطر تآكل العظم الصخري وشلل العصب السابع السطحي.
3. **داء مينيير (Ménière Disease):**
   - استسقاء اللمف الداخلي (Endolymphatic hydrops).
   - ثلاثي أعراض دوري: **دوار حركي نوبي (Episodic vertigo) + طنين أذن (Tinnitus) + فقدان سمع حسي عصبي في الترددات المنخفضة**.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'تشريح الأذن الخارجية والوسطى والداخلية' },
      { time: '03:40', seconds: 220, title: 'تفسير اختبار رينيه وويبر وقواعد الامتحانات' },
      { time: '07:30', seconds: 450, title: 'التهاب الأذن الوسطى ومضاعفاته والتهاب الخشاء' },
      { time: '11:45', seconds: 705, title: 'الورم الكوليسترولي وتآكل عظيمات السمع' },
      { time: '15:20', seconds: 920, title: 'داء مينيير والدوار الموضعي السليم BPPV' },
    ],
    attachments: [
      {
        id: 'att_ent_01_pdf',
        title: 'دليل اختبارات السمع واعتلالات الأذن (Hearing Tests Decoded)',
        type: 'pdf',
        size: '1.7 MB',
        description: 'جداول تفسير مخطط السمع النغمي Audiogram واختبارات رينيه وويبر وحالات الدوار.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_ent_01_1',
        question: 'مريض يعاني من نقص سمع في الأذن اليمنى. أظهر اختبار رينيه BC > AC في الأذن اليمنى (Rinne negative)، وانحرف اختبار ويبر إلى الأذن اليمنى. ما هو نوع فقدان السمع؟',
        options: ['فقدان سمع توصيلي في الأذن اليمنى (Right conductive hearing loss)', 'فقدان سمع حسي عصبي في الأذن اليمنى', 'فقدان سمع حسي عصبي في الأذن اليسرى', 'سمع طبيعي في الأذنين'],
        correctIndex: 0,
        explanation: 'رينيه سلبي (BC > AC) مع انحراف ويبر لنفس الأذن المصابة يشخص بشكل قاطع ضعف سمع توصيلي في تلك الأذن.',
      },
      {
        id: 'qq_ent_01_2',
        question: 'ما هو العلاج الدوائي الأولي المفضل لالتهاب الأذن الوسطى الجرثومي الحاد (AOM) في الأطفال؟',
        options: ['Amoxicillin فموي بجرعة عالية', 'Ciprofloxacin قطرات أذنية', 'Erythromycin', 'Vancomycin وريدي'],
        correctIndex: 0,
        explanation: 'أموكسيسيلين بجرعة عالية (80-90 mg/kg/day) هو الخط العلاجي الأول المعتمد لمكافحة المكورات الرئوية في التهاب الأذن الوسطى.',
      },
      {
        id: 'qq_ent_01_3',
        question: 'شاب يشكو من سيلان أذني مزمن كريه الرائحة مع ضعف سمع توصيلي. أظهر الفحص بالتنظير الأذني كتلة بيضاء تشبه قشور البصل في الجزء العلوي للغشاء الطبلي. ما هو التشخيص؟',
        options: ['الورم الكوليسترولي (Cholesteatoma)', 'تصلب الأذن (Otosclerosis)', 'ورم العصب السمعي (Vestibular schwannoma)', 'التهاب الأذن الخارجية الفطري'],
        correctIndex: 0,
        explanation: 'وجود كتلة بيضاء متقرنة مع سيلان كريه الرائحة وضعف سمع توصيلي يميز الورم الكوليسترولي (Cholesteatoma).',
      },
    ],
    createdAt: '2026-10-26T20:00:00Z',
  },
  {
    id: 'vid_ent_02',
    subjectId: 'ent',
    chapterId: 'rhinology',
    titleAr: 'التهاب الجيوب الأنفية والرعاف الأنفي الحاد وتشريح الأنف',
    titleEn: 'Sinusitis, Epistaxis & Kiesselbach Plexus Management',
    descriptionAr: 'تصريف الجيوب الأنفية الأربعة في الصماخات الأنفية، الرعاف الأمامي في ضفيرة كيسلباخ مقابل الرعاف الخلفي الشرياني الوتدي الحنكي، والتهاب الجيوب الأنفية الجرثومي الحاد.',
    descriptionEn: 'Paranasal sinus drainage, Kiesselbach plexus anterior epistaxis vs Sphenopalatine posterior bleed, and Acute bacterial rhinosinusitis.',
    provider: 'youtube',
    providerVideoId: 'plhEnt00002',
    thumbnailUrl: '/images/video-placeholders/ent-sinus.svg',
    durationSeconds: 1220,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# علم الأنف والجيوب والرعاف (Rhinology & Epistaxis)

### 👃 تصريف الجيوب الأنفية (Paranasal Sinus Drainage):
- **الصماخ الأوسط (Middle Meatus):** يصرف الجيب الفكي (Maxillary sinus)، الجيب الجبهي (Frontal sinus)، والخلايا الغربالية الأمامية. هذا الموقع هو الأكثر عرضة للانسداد والالتهاب.
- **الصماخ العلوي (Superior Meatus):** يصرف الخلايا الغربالية الخلفية.
- **الردب الوتدي الغربالي (Sphenoethmoidal Recess):** يصرف الجيب الوتدي (Sphenoid sinus).
- **الصماخ السفلي (Inferior Meatus):** تصب فيه **القناة الأنفية الدمعية (Nasolacrimal duct)**؛ يفسر سيلان الأنف أثناء البكاء.

---

### 🩸 الرعاف الأنفي (Epistaxis):
1. **الرعاف الأمامي (Anterior Epistaxis - 90% من الحالات):**
   - مصدره: **ضفيرة كيسلباخ (Kiesselbach Plexus / Little's area)** على الوجه الأمامي السفلي لوتيرة الأنف.
   - الشرايين المشاركة: Anterior ethmoidal, Superior labial, Sphenopalatine, Greater palatine.
   - شائع في الأطفال وتخريش الأظافر والطقس الجاف؛ يسيطر عليه بالضغط المباشر على الأنف للأمام أو الكي بنترات الفضة.
2. **الرعاف الخلفي (Posterior Epistaxis - 10% من الحالات):**
   - مصدره: الشريان الوتدي الحنكي (**Sphenopalatine Artery**) أو الشريان الحنكي الكبير.
   - شائع في المسنين ومرضى ارتفاع ضغط الدم وتصلب الشرايين.
   - نزف غزير لا يتوقف بالضغط الأمامي ويتدفق للحلق؛ يتطلب دكاً أنفياً خلفياً (Posterior nasal packing) أو ربط الشريان عبر القسطرة.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'تشريح التجويف الأنفي والصماخات الأربعة' },
      { time: '03:15', seconds: 195, title: 'التهاب الجيوب الأنفية الفكي والجبهي' },
      { time: '06:40', seconds: 400, title: 'ضفيرة كيسلباخ والرعاف الأمامي البسيط' },
      { time: '10:00', seconds: 600, title: 'الرعاف الخلفي الشرياني والتدخل الجراحي' },
      { time: '13:40', seconds: 820, title: 'الورم الليفي الوعائي اليفعي في الذكور' },
    ],
    attachments: [
      {
        id: 'att_ent_02_pdf',
        title: 'بروتوكول تدبير الرعاف الأنفي الحاد (Epistaxis Management Flowchart)',
        type: 'pdf',
        size: '1.5 MB',
        description: 'خطوات إيقاف الرعاف خطوة بخطوة من الضغط الموضعي للكي والدك الأنفي.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_ent_02_1',
        question: 'أين تصب القناة الأنفية الدمعية (Nasolacrimal Duct) المسؤولة عن تصريف الدموع من كيس الدمع إلى التجويف الأنفي؟',
        options: ['في الصماخ الأنفي السفلي (Inferior Meatus)', 'في الصماخ الأنفي الأوسط', 'في الصماخ الأنفي العلوي', 'في الردب الوتدي الغربالي'],
        correctIndex: 0,
        explanation: 'القناة الأنفية الدمعية تفتح حصرياً في الصماخ السفلي (Inferior meatus) تحت المحارة السفلية.',
      },
      {
        id: 'qq_ent_02_2',
        question: 'ما هو الموقع التشريحي الأكثر شيوعاً لنزيف الرعاف الأنفي الأمامي عند الأطفال والشبان؟',
        options: ['ضفيرة كيسلباخ في منطقة ليتل (Kiesselbach Plexus)', 'الشريان الوتدي الحنكي في الجدار الخلفي', 'الشريان السباتي الباطن', 'المحارة الأنفية العليا'],
        correctIndex: 0,
        explanation: 'ضفيرة كيسلباخ (Kiesselbach plexus) في الجزء الأمامي السفلي من حاجز الأنف هي مصدر أكثر من 90% من حالات الرعاف.',
      },
      {
        id: 'qq_ent_02_3',
        question: 'شاب مراهق يبلغ 15 عاماً يشكو من انسداد أنفي متكرر في جهة واحدة مع نوبات رعاف غزيرة متكررة. أظهر التنظير كتلة وعائية حمراء في البلعوم الأنفي. ما هو التشخيص المرجح؟',
        options: ['الورم الليفي الوعائي البلعومي الأنفي اليفعي (Juvenile Nasopharyngeal Angiofibroma)', 'سرطان الخلايا الحرشفية الأنفي', 'سلائل أنفية تحسسية', 'ورم الحبيبات الفطرية'],
        correctIndex: 0,
        explanation: 'الورم الليفي الوعائي اليفعي ورم حميد غني بالأوعية الدموية يصيب المراهقين الذكور حصرياً ويسبب رعافاً غزيراً متكرراً.',
      },
    ],
    createdAt: '2026-10-26T21:00:00Z',
  },
  {
    id: 'vid_ent_03',
    subjectId: 'ent',
    chapterId: 'larynx-stridor',
    titleAr: 'بحة الصوت وأورام الحنجرة والصرير التنفسي عند الأطفال',
    titleEn: 'Hoarseness, Vocal Cord Pathology & Pediatric Stridor',
    descriptionAr: 'عقيدات الحبال الصوتية للمغنين، السلائل والورم الحليمي الحنجري (HPV 6, 11)، شلل العصب الحنجري الراجع، وتدبير الصرير عند الأطفال (الخناق Croup والتهاب لسان المزمار Epiglottitis).',
    descriptionEn: 'Vocal cord nodules vs polyps, Recurrent Laryngeal Nerve palsy, Laryngeal papillomatosis, and Croup vs Epiglottitis clinical differentiation.',
    provider: 'youtube',
    providerVideoId: 'plhEnt00003',
    thumbnailUrl: '/images/video-placeholders/ent-larynx.svg',
    durationSeconds: 1330,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# أمراض الحنجرة والصوت والصرير التنفسي (Laryngology)

### 🎙️ أمراض الأحبال الصوتية (Vocal Cord Lesions):
- **عقيدات الأحبال الصوتية (Vocal Cord Nodules / Singer's Nodules):**
  - آفات ثنائية الجانب متناظرة (Bilateral) تقع عند نقطة التقاء الثلث الأمامي مع الثلثين الخلفيين للحبل الصوتي.
  - تنجم عن سوء استخدام الصوت المزمن والصراخ؛ تعالج بـ **إعادة تأهيل الصوت والراحة الصوتية**.
- **سلائل الحبل الصوتي (Vocal Cord Polyps):**
  - عادة أحادية الجانب (Unilateral)، غنية بالأوعية، شائعة في المدخنين.
- **شلل العصب الحنجري الراجع (Recurrent Laryngeal Nerve Injury):**
  - يعصب جميع عضلات الحنجرة الذاتية **باستثناء العضلة الحلقية الدرقية** (يعصبها العصب الحنجري العلوي الخارجي).
  - الأيسر يلتف حول قوس الأبهر (أكثر عرضة للأذى بتمدد الأبهر أو سرطان الرئة)؛ الأيمن يلتف حول الشريان تحت الترقوة.
  - إصابته شائعة في جراحات الغدة الدرقية مسببة بحة صوت مستمرة.

---

### 👶 مقارنة الصرير التنفسي الحاد في الأطفال (Stridor):
| المرض | الخناق (Croup / Laryngotracheobronchitis) | التهاب لسان المزمار الحاد (Acute Epiglottitis) |
|---|---|---|
| **العامل المسبب** | فيروس نظير الإنفلونزا (**Parainfluenza virus**) | *Haemophilus influenzae type b (Hib)* |
| **البدء والمظهر** | تدريجي، سعال نباحي كالكلب، صرير شهيقي، حمى خفيفة | **صاعق مفاجئ، حمى شديدة، سيلان اللعاب (Drooling)، وضعية الجلوس ثلاثية القوائم (Tripod)** |
| **علامة الأشعة** | **علامة برج الكنيسة (Steeple Sign)** في الأشعة الأمامية | **علامة بصمة الإبهام (Thumbprint Sign)** في الأشعة الجانبية للعنق |
| **التدبير الأولي** | ديكساميثازون فموي ورذاذ إبينفرين استنشاقي | **تأمين مجرى الهواء فوراً بالتنبيب في غرفة العمليات**؛ يمنع فحص الفم بالخافض |`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'تشريح الحنجرة والغضاريف والأعصاب المعصبة' },
      { time: '03:15', seconds: 195, title: 'عقيدات المغنين وسلائل الأحبال الصوتية' },
      { time: '06:50', seconds: 410, title: 'شلل العصب الحنجري الراجع وجراحة الدرقية' },
      { time: '10:20', seconds: 620, title: 'المقارنة الحاسمة بين الخناق والتهاب لسان المزمار' },
      { time: '14:40', seconds: 880, title: 'الورم الحليمي الحنجري بفيروس HPV' },
    ],
    attachments: [
      {
        id: 'att_ent_03_pdf',
        title: 'دليل أمراض الحنجرة والصرير التنفسي (Pediatric Airway Guide)',
        type: 'pdf',
        size: '1.8 MB',
        description: 'صور أشعة لعلامة برج الكنيسة وبصمة الإبهام وخوارزمية مجرى الهواء الطارئ للأطفال.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_ent_03_1',
        question: 'طفل يبلغ 3 سنوات غير مطعم وصل للطوارئ بحمى 39.5، وسيلان اللعاب من الفم وصعوبة بلع، ويجلس منحنياً للأمام في وضعية القوائم الثلاثية (Tripod position). ما هو الإجراء الأول الأكثر أهمية وأماناً؟',
        options: ['تجهيز التنبيب الرغامي الفوري في غرفة العمليات دون إزعاج الطفل أو فحص فمه', 'فحص الحلق بخافض اللسان الخشبي فوراً', 'إعطاء رذاذ محلول ملحي', 'أخذ مسحة من الحلق للمزرعة'],
        correctIndex: 0,
        explanation: 'التهاب لسان المزمار الحاد (Epiglottitis) حالة إسعافية مميتة؛ أي محاولة لفحص الحلق بخافض اللسان قد تحفز تشنج حنجرة صاعق وانغلاق تام لمجرى الهواء.',
      },
      {
        id: 'qq_ent_03_2',
        question: 'مريضة خضعت لجراحة استئصال الغدة الدرقية التام، واشتكت بعد الإفاقة من بحة صوت مستمرة وضعف في نبرة الصوت. ما هو العصب الأكثر احتمالاً للإصابة؟',
        options: ['Recurrent Laryngeal Nerve (العصب الحنجري الراجع)', 'Superior Laryngeal Nerve فرع باطن', 'Glossopharyngeal Nerve', 'Hypoglossal Nerve'],
        correctIndex: 0,
        explanation: 'العصب الحنجري الراجع يمر ملاصقاً للوجه الخلفي للغدة الدرقية والشريان الدرقي السفلي، وإصابته تسبب شلل الحبل الصوتي وبحة الصوت.',
      },
      {
        id: 'qq_ent_03_3',
        question: 'ما هي الخاصية المجهرية لموقع توضع عقيدات الأحبال الصوتية (Vocal cord nodules) في المغنين؟',
        options: ['آفات ثنائية الجانب متناظرة عند ملتقى الثلث الأمامي مع الثلثين الخلفيين للحبل الصوتي', 'آفة أحادية الجانب في الثلث الخلفي', 'كتلة في البطين الحنجري', 'تقرح في لسان المزمار'],
        correctIndex: 0,
        explanation: 'عقيدات الأحبال الصوتية ثنائية الجانب وتتوضع كلاسيكياً عند ملتقى الثلث الأمامي مع الثلثين الخلفيين حيث يكون الاحتكاك الصوتي الميكانيكي في أقصاه.',
      },
    ],
    createdAt: '2026-10-26T22:00:00Z',
  },

  // =========================================================================
  // 12. OPHTHALMOLOGY (Year 4)
  // =========================================================================
  {
    id: 'vid_opht_01',
    subjectId: 'ophthalmology',
    chapterId: 'cornea-conjunctiva',
    titleAr: 'العين الحمراء الحادة والتهابات القرنية والملتحمة',
    titleEn: 'Acute Red Eye, Conjunctivitis & Corneal Ulcers',
    descriptionAr: 'التفريق السريري بين التهاب الملتحمة الفيروسي والبكتيري والتحسسي، قرحة القرنية الشجيرية بالهربس (Dendritic ulcer)، والتهاب العنبية الأمامي (Anterior Uveitis).',
    descriptionEn: 'Differential diagnosis of red eye, Viral vs Bacterial vs Allergic conjunctivitis, HSV dendritic keratitis with fluorescein stain, and Anterior Uveitis hypopyon.',
    provider: 'youtube',
    providerVideoId: 'plhOpht0001',
    thumbnailUrl: '/images/video-placeholders/opht-redeye.svg',
    durationSeconds: 1360,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# متلازمة العين الحمراء الحادة والتهابات القرنية (Red Eye & Cornea)

### 👁️ التفرقة بين أنماط التهاب الملتحمة (Conjunctivitis Differential):
1. **التهاب الملتحمة الفيروسي (Viral Conjunctivitis):**
   - السبب الأكثر شيوعاً: **Adenovirus** (حمى البلعوم والملتحمة Pharyngoconjunctival fever).
   - إفرازات مائية مصلية (Watery discharge)، حكة خفيفة، إحساس بجسم غريب، و **تضخم مؤلم في العقدة اللمفاوية أمام الأذن (Preauricular lymphadenopathy)**. شديد العدوى.
2. **التهاب الملتحمة البكتيري (Bacterial Conjunctivitis):**
   - إفرازات قيحية صديدية سميكة ملتصقة بالجفون صباحاً (Purulent discharge with crusting).
   - البكتيريا الشائعة: *S. aureus, S. pneumoniae, H. influenzae*.
   - *حالة طارئة:* **Neisseria gonorrhoeae** تسبب إفرازات قيحية فائقة صاعقة مع خطر ثقب القرنية السريع؛ تتطلب سيفترياكسون وريدي فوراً.
3. **التهاب الملتحمة التحسسي (Allergic Conjunctivitis):**
   - حكة شديدة جداً (Itching is hallmark)، إفرازات مائية حبلية مخاطية، وذمة ملتحمة ثنائية الجانب مع حليمات مرصوفة (Cobblestone papillae).

---

### 🌿 قرحة القرنية الهربسية (Herpes Simplex Keratitis):
- إعادة تنشيط لفيروس HSV-1 الكامن في عقدة العصب الثلاثي التوائم (Trigeminal ganglion).
- فحص القرنية بصبغة الفلورسين تحت الضوء الأزرق يظهر **قرحة شجيرية متفرعة ذات نهايات بصلية (Dendritic ulcer with terminal bulbs)** مع نقص حساسية القرنية.
- **تحذير مطلق:** **يمنع استخدام قطرات الكورتيزون الموضعية منعاً باتاً** لأنها تؤدي لتفشي الفيروس وانثقاب القرنية الجغرافي.
- العلاج: مضاد فيروسي موضعي (Ganciclovir أو Trifluridine أو Acyclovir فموي).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'الخوارزمية الشاملة لتشخيص العين الحمراء' },
      { time: '03:40', seconds: 220, title: 'التهاب الملتحمة الفيروسي والبكتيري والتحسسي' },
      { time: '07:30', seconds: 450, title: 'التهاب القرنية الهربسي والقرحة الشجيرية' },
      { time: '11:15', seconds: 675, title: 'خطورة الكورتيزون الموضعي في قرح القرنية' },
      { time: '15:00', seconds: 900, title: 'التهاب العنبية الأمامي والهايبوبيون' },
    ],
    attachments: [
      {
        id: 'att_opht_01_pdf',
        title: 'دليل تشخيص العين الحمراء السريري (Acute Red Eye Flowchart)',
        type: 'pdf',
        size: '1.9 MB',
        description: 'مقارنة ملونة لحالات احمرار العين الطارئة وتحديد علامات الخطر التي تتطلب تحويلاً عاجلاً.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_opht_01_1',
        question: 'مريض يشتكي من ألم واحمرار في عينه اليمنى. أظهر فحص القرنية بصبغة الفلورسين قرحة متفرعة تشبه أغصان الشجرة (Dendritic ulcer). ما هو الدواء الممنوع قطعياً وصفه لهذا المريض؟',
        options: ['قطرات الكورتيكوستيرويد الموضعية (Topical Corticosteroids)', 'قطرات الأسيكلوفير أو الغانسيكلوفير', 'الدموع الاصطناعية المرطبة', 'المسكنات الفموية'],
        correctIndex: 0,
        explanation: 'الكورتيزون الموضعي في التهاب القرنية بالهربس البسيط يثبط المناعة الموضعية ويسمح بتكاثر الفيروس وتدمير القرنية وتحولها لقرحة جغرافية مثقوبة.',
      },
      {
        id: 'qq_opht_01_2',
        question: 'ما هي العلامة السريرية المميزة التي ترجح بقوة التهاب الملتحمة الفيروسي الناجم عن الفيروس الغدي (Adenovirus)؟',
        options: ['تضخم مؤلم في العقدة اللمفية أمام الأذن (Preauricular lymphadenopathy)', 'إفرازات صديدية صفراء غزيرة تجعل الجفون تلتصق', 'فقدان الرؤية التام', 'انعدام رد الفعل الحدقي للضوء'],
        correctIndex: 0,
        explanation: 'التهاب العقد أمام الأذن (Preauricular lymphadenopathy) مع إفرازات مائية وإحساس بالرمل يميز التهاب الملتحمة الفيروسي بالأدينوفيروس.',
      },
      {
        id: 'qq_opht_01_3',
        question: 'مريض مصاب بالتهاب الفقار المقسط (Ankylosing Spondylitis B27+) يشكو من ألم حاد في العين مع خوف شديد من الضوء (Photophobia). أظهر الفحص تجمع قيح أبيض في أسفل الحجرة الأمامية (Hypopyon). ما هو التشخيص؟',
        options: ['التهاب العنبية الأمامي الحاد (Acute Anterior Uveitis / Iritis)', 'الجلوكوما مغلقة الزاوية', 'التهاب الملتحمة البكتيري', 'انفصال الشبكية'],
        correctIndex: 0,
        explanation: 'التهاب العنبية الأمامي (Iritis/Uveitis) يرتبط بقوة بـ HLA-B27 ويتميز بوجود خلايا التهابية وهايبوبيون في الحجرة الأمامية مع ألم وخوف من الضوء.',
      },
    ],
    createdAt: '2026-10-26T23:00:00Z',
  },
  {
    id: 'vid_opht_02',
    subjectId: 'ophthalmology',
    chapterId: 'glaucoma',
    titleAr: 'الجلوكوما مغلقة الزاوية الحادة ومفتوحة الزاوية وضغط العين',
    titleEn: 'Glaucoma: Acute Angle-Closure vs Open-Angle & Tonometry',
    descriptionAr: 'مسار تصريف الخلط المائي وشبكة التربيق، نوبة الجلوكوما الحادة مغلقة الزاوية وأعراضها الإسعافية وتدبيرها، والجلوكوما مفتوحة الزاوية المزمنة وتغيرات القرص البصري (Cupping).',
    descriptionEn: 'Aqueous humor dynamics, Acute Angle-Closure Glaucoma emergency management, Open-angle progressive cupping, and IOP-lowering drugs.',
    provider: 'youtube',
    providerVideoId: 'plhOpht0002',
    thumbnailUrl: '/images/video-placeholders/opht-glaucoma.svg',
    durationSeconds: 1440,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# علم الجلوكوما وضغط العين الداخلي (Glaucoma Therapeutics)

### 🌊 ديناميكية الخلط المائي (Aqueous Humor Dynamics):
- **الإفراز:** يفرز الخلط المائي بواسطة الظهارة غير المصطبغة للجسم الهدبي (Ciliary body epithelium) بتأثير إنزيم Carbonic Anhydrase ومستقبلات بيتا.
- **التصريف:**
  1. المسار التقليدي (90%): عبر شبكة التربيق (Trabecular meshwork) إلى قناة شليم (Schlemm canal).
  2. المسار العنبي الصلبي (10% - Uveoscleral pathway): يزيد تصريفه بمضاهئات البروستاغلاندين.

---

### 🚨 نوبة الجلوكوما الحادة مغلقة الزاوية (Acute Angle-Closure Glaucoma):
- **الآلية:** انغلاق زاوية الحجرة الأمامية نتيجة حصار حدقي وتلامس القزحية مع القرنية والتربيق، غالباً بعد توسع الحدقة في الظلام أو بأدوية مضادات الكولين.
- **المظاهر السريرية الإسعافية:**
  - ألم عيني وصداعي شديد ومفاجئ مع غثيان وقيء.
  - تشوش الرؤية ورؤية هالات ملونة حول الأضواء (Halos around lights).
  - حدقة متوسعة جزئياً، غير متفاعلة للضوء وشبه بيضاوية (Mid-dilated, fixed, non-reactive pupil).
  - القرنية معتمة وذمية كالبخار، وملمس مقلة العين قاسي كالحجر (Rock-hard globe) مع ضغط عين > 50 mmHg.
- **العلاج الإسعافي الفوري:**
  - خفض الضغط سريعاً: **Acetazolamide** وريدياً + **Timolol** قطرة موضعية + **Apraclonidine**.
  - تقبيض الحدقة لفتح الزاوية: قطرة **Pilocarpine** الموضعية.
  - الحل الجذري النهائي للوقاية من التكرار: **خزع القزحية بالليزر (Laser peripheral iridotomy)** لكلتا العينين.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'فسيولوجيا إفراز وتصريف الخلط المائي' },
      { time: '03:40', seconds: 220, title: 'نوبة الجلوكوما الحادة مغلقة الزاوية وأعراضها' },
      { time: '07:50', seconds: 470, title: 'التدخل الدوائي الإسعافي الفوري وخزع القزحية' },
      { time: '12:00', seconds: 720, title: 'الجلوكوما المزمنة مفتوحة الزاوية وفقدان المجال المحيطي' },
      { time: '16:15', seconds: 975, title: 'فئات قطرات ضغط العين وآليات عملها' },
    ],
    attachments: [
      {
        id: 'att_opht_02_pdf',
        title: 'دليل قطرات ضغط العين والجلوكوما (Glaucoma Pharmacology Sheet)',
        type: 'pdf',
        size: '1.7 MB',
        description: 'مقارنة كاملة بين قطرات البروستاغلاندين (Latanoprost) وحاصرات بيتا ومثبطات الأنهيدراز.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_opht_02_1',
        question: 'سيدة مسنة دخلت صالة السينما المظلمة، وبعد ساعة أصيبت بألم عيني شديد وصداع وغثيان مع رؤية هالات ملونة حول المصابيح. كانت الحدقة متوسعة جزئياً وثابتة. ما هو التشخيص؟',
        options: ['Acute Angle-Closure Glaucoma (جلوكوما مغلقة الزاوية الحادة)', 'انفصال الشبكية الحاد', 'الشقيقة المصحوبة بأورة', 'التهاب العصب البصري'],
        correctIndex: 0,
        explanation: 'توسع الحدقة في الظلام يغلق الزاوية الضيقة مسبباً ارتفاعاً صاعقاً في ضغط العين مع ألم وهالات وحدقة متوسطة الاتساع غير متفاعلة.',
      },
      {
        id: 'qq_opht_02_2',
        question: 'ما هي الفئة الدوائية الأولى الموصى بها كخط علاجي أولي لخفض ضغط العين في الجلوكوما مفتوحة الزاوية عبر زيادة التصريف العنبي الصلبي؟',
        options: ['مضاهئات البروستاغلاندين الموضعية (Prostaglandin analogues مثل Latanoprost)', 'المدرات العروية الفموية', 'المسكنات المركزية', 'قطرات الأتروبين الموسعة'],
        correctIndex: 0,
        explanation: 'مشابهات البروستاغلاندين (Latanoprost) هي الخط الأول لفعاليتها العالية في خفض الضغط عبر فتح مسار التصريف العنبي الصلبي بجرعة واحدة يومياً.',
      },
      {
        id: 'qq_opht_02_3',
        question: 'ما هو الإجراء الجراحي بالليزر الذي يمثل العلاج الوقائي النهائي الجذري لمرضى الجلوكوما مغلقة الزاوية لمنع تكرار النوبات؟',
        options: ['Laser Peripheral Iridotomy (خزع القزحية المحيطي بالليزر)', 'استئصال الزجاجية', 'تثبيت الشبكية بالتبريد', 'زراعة القرنية الطبقية'],
        correctIndex: 0,
        explanation: 'خزع القزحية بالليزر يصنع فتحة صغيرة في محيط القزحية تسمح بتدفق السائل المائي مباشرة للحجرة الأمامية كاسراً الحصار الحدقي.',
      },
    ],
    createdAt: '2026-10-27T00:00:00Z',
  },
  {
    id: 'vid_opht_03',
    subjectId: 'ophthalmology',
    chapterId: 'uvea-retina',
    titleAr: 'اعتلال الشبكية السكري وانفصال الشبكية والانسدادات الوعائية',
    titleEn: 'Diabetic Retinopathy, Retinal Detachment & Vascular Occlusions',
    descriptionAr: 'اعتلال الشبكية السكري التكاثري وغير التكاثري وحقن مضادات VEGF، أعراض انفصال الشبكية (الفلاشات والعوائم)، وانسداد الشريان الشبكي المركزي مقابل انسداد الوريد.',
    descriptionEn: 'Non-proliferative vs Proliferative diabetic retinopathy, Retinal detachment signs, CRAO (Cherry-red spot) vs CRVO (Blood and thunder fundus).',
    provider: 'youtube',
    providerVideoId: 'plhOpht0003',
    thumbnailUrl: '/images/video-placeholders/opht-retina.svg',
    durationSeconds: 1490,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# أمراض الشبكية والاعتلال الوعائي السكري (Retinal Pathology)

### 🩸 اعتلال الشبكية السكري (Diabetic Retinopathy):
1. **غير التكاثري (Non-proliferative Diabetic Retinopathy - NPDR):**
   - تلف الخلايا الحوطية (Pericyte loss) وتراجع الغشاء القاعدي الشعري مما يسبب تمدد أوعية مجهري (Microaneurysms) ونزوف نقطية ولطخية وترسب نضحات صلبة دهنية (Hard exudates).
   - احتشاء الألياف العصبية يظهر كـ **بقع قطنية (Cotton-wool spots)**.
   - السبب الرئيسي لفقدان الرؤية في هذه المرحلة: **وذمة اللطخة الصفراء السكرية (Diabetic Macular Edema)**.
2. **التكاثري (Proliferative Diabetic Retinopathy - PDR):**
   - نقص تروية شبكية واسع يؤدي لتحرير هائل لـ **VEGF**.
   - نمو أوعية دموية جديدة شاذة وهشة (Neovascularization) على القرص البصري أو الشبكية.
   - الأوعية الهشة تنزف في السائل الزجاجي (Vitreous hemorrhage) أو تسبب شداً ليفياً يؤدي إلى **انفصال شبكية شدي (Tractional retinal detachment)**.
   - العلاج: التخثير الضوئي للشبكية بالليزر (Panretinal Photocoagulation - PRP) أو حقن مضادات VEGF داخل الزجاجي (Bevacizumab / Ranibizumab).

---

### 👁️ مقارنة الانسداد الشرياني مقابل الوريدي للشبكية:
- **انسداد الشريان الشبكي المركزي (Central Retinal Artery Occlusion - CRAO):**
  - فقدان رؤية مفاجئ وحاد وغير مؤلم في عين واحدة (Painless sudden monocular blindness).
  - فحص قاع العين: شبكية شاحبة متوذمة رمادية اللون مع **بقعة حمراء كرزية فاقعة في اللطخة الصفراء (Cherry-red spot at the fovea)** لأن التروية المشيمية السفلية تظهر بوضوح عبر نقرة اللطخة الرقيقة.
- **انسداد الوريد الشبكي المركزي (Central Retinal Vein Occlusion - CRVO):**
  - فقدان رؤية تحت حاد أو مفاجئ.
  - فحص قاع العين: مظهر العاصفة الدموية (**Blood and thunder appearance**) مع نزوف شعلية غزيرة في كافة أرباع الشبكية واحتقان والتواء الأوردة ووذمة القرص البصري.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'تشريح قاع العين وفحص اللطخة الصفراء' },
      { time: '03:45', seconds: 225, title: 'اعتلال الشبكية السكري غير التكاثري ووذمة اللطخة' },
      { time: '07:30', seconds: 450, title: 'النمط التكاثري وأدوية مضادات VEGF والليزر' },
      { time: '11:15', seconds: 675, title: 'انسداد الشريان الشبكي والبقعة الحمراء الكرزية' },
      { time: '15:20', seconds: 920, title: 'انسداد الوريد الشبكي ومظهر العاصفة الدموية' },
    ],
    attachments: [
      {
        id: 'att_opht_03_pdf',
        title: 'أطلس صور قاع العين السريري (Fundoscopy Atlas PDF)',
        type: 'pdf',
        size: '2.8 MB',
        description: 'صور تنظير قاع العين عالية الوضوح للبقعة الكرزية والنزوف اللهبية وانفصال الشبكية.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_opht_03_1',
        question: 'مريض مسن مصاب برجفان أذيني أصيب فجأة بفقدان رؤية تام غير مؤلم في العين اليسرى. أظهر فحص قاع العين شبكية بيضاء باهتة مع بقعة حمراء كرزية (Cherry-red spot) في المركز. ما هو التشخيص؟',
        options: ['Central Retinal Artery Occlusion (انسداد الشريان الشبكي المركزي)', 'Central Retinal Vein Occlusion', 'انفصال الشبكية الشدي', 'جلوكوما حادة مغلقة الزاوية'],
        correctIndex: 0,
        explanation: 'البقعة الحمراء الكرزية (Cherry-red spot) مع فقدان نظر فجائي غير مؤلم هي العلامة الكلاسيكية الحاسمة لانسداد الشريان الشبكي المركزي (CRAO).',
      },
      {
        id: 'qq_opht_03_2',
        question: 'ما هي الآلية الحيوية المباشرة التي تدفع تشكل أوعية دموية جديدة شاذة (Neovascularization) في اعتلال الشبكية السكري التكاثري؟',
        options: ['نقص التروية الإقفاري للشبكية الذي يحفز إفراز عامل نمو بطانة الأوعية (VEGF)', 'ارتفاع ضغط العين المفرط', 'ترسب الكوليسترول في أوعية اللطخة', 'انكماش الجسم الزجاجي الطبيعي'],
        correctIndex: 0,
        explanation: 'إقفار الشبكية المزمن يحفز التعبير المفرط عن VEGF الذي يطلق نمو أوعية دموية جديدة هشة وسريعة النزف.',
      },
      {
        id: 'qq_opht_03_3',
        question: 'مريض يعاني من قصر نظر شديد، اشتكى فجأة من رؤية ومضات ضوئية سريعة (Photopsia) وظهور نقاط وعوائم سوداء طافية، تلاها سقوط ستارة سوداء تحجب الجزء العلوي من مجاله البصري. ما هو التشخيص المرجح؟',
        options: ['انفصال الشبكية الذاتي (Rhegmatogenous Retinal Detachment)', 'انسداد الوريد الشبكي', 'اعتلال الشبكية بارتفاع ضغط الدم', 'التنكس البقعي المرتبط بالعمر'],
        correctIndex: 0,
        explanation: 'الفلاشات الضوئية والعوائم تليها ستارة سوداء تغطي جزءاً من الرؤية هي الأعراض التحذيرية الكلاسيكية لانفصال الشبكية الناتج عن تمزق شبكي.',
      },
    ],
    createdAt: '2026-10-27T01:00:00Z',
  },
];
