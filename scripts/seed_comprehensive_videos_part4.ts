import { Video } from '../src/lib/types';

// Year 5 & 6: OB/GYN, Pediatrics, General Surgery, Internal Medicine (16 Lectures)
export const year5And6Videos: Video[] = [
  // =========================================================================
  // 13. OBSTETRICS & GYNECOLOGY (Year 5)
  // =========================================================================
  {
    id: 'vid_obgyn_01',
    subjectId: 'obgyn',
    chapterId: 'antepartum-hemorrhage',
    titleAr: 'نزيف ما قبل الولادة: المشيمة المنزاحة وانفصال المشيمة الحاد',
    titleEn: 'Antepartum Hemorrhage: Placenta Previa vs Abruptio Placentae',
    descriptionAr: 'المقارنة السريرية الحاسمة بين المشيمة المنزاحة وانفصال المشيمة المبكر، موانع الفحص المهبلي بالإصبع، والمشيمة الملتصقة (Placenta Accreta) بعد القيصريات.',
    descriptionEn: 'Painless bright red bleeding in Placenta Previa vs Painful dark bleeding and hypertonic uterus in Abruptio Placentae, and digital exam contraindication.',
    provider: 'youtube',
    providerVideoId: 'plhObgyn0001',
    thumbnailUrl: '/images/video-placeholders/obgyn-bleeding.svg',
    durationSeconds: 1420,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# نزيف ما قبل الولادة (Antepartum Hemorrhage - APH)

### 🩸 المقارنة الإكلينيكية الذهبية:
| الميزة السريرية | المشيمة المنزاحة (Placenta Previa) | انفصال المشيمة المبكر (Abruptio Placentae) |
|---|---|---|
| **الألم البطني** | **نزيف غير مؤلم إطلاقاً (Painless bleeding)** | **ألم بطني حاد وشديد مستمر (Painful bleeding)** |
| **طبيعة الدم** | دم أحمر قاني فاقع سائل (Bright red blood) | دم داكن متخثر (Dark red) أو نزف مخفي محبوس |
| **فحص البطن والرحم** | الرحم رخو وغير متقلص وغير مؤلم (Soft, non-tender) | الرحم قاسي متشنج كاللوح الخشبي (Woody, hypertonic, tender) |
| **تخطيط نبض الجنين (CTG)** | نبض الجنين طبيعي ومطمئن عادة في البداية | تباطؤات متأخرة واعتلال شديد في نبض الجنين (Fetal distress) |
| **عوامل الخطر** | جراحات قيصرية سابقة، جراحات الرحم، تعدد الولادات | ارتفاع ضغط الدم، مقدمات الارتعاج، تعاطي الكوكايين، رضح البطن |
| **تحذير حاسم** | **يمنع الفحص المهبلي بالإصبع منعاً باتاً (Digital exam contraindicated)** قبل تأكيد مكان المشيمة بالموجات الصوتية | خطر حدوث تخثر منتشر داخل الأوعية (**DIC**) وصدمة نزفية |

---

### 🛡️ طيف المشيمة الملتصقة (Placenta Accreta Spectrum):
- ارتباط المشيمة غير الطبيعي بعضلة الرحم نتيجة غياب طبقة النيت Reset layer (Decidua basalis) بعد ندبة قيصرية سابقة:
  1. **Accreta (75%):** غزو الزغابات للطبقة السطحية لعضلة الرحم دون اختراقها.
  2. **Increta (15%):** اختراق عميق داخل عضلة الرحم (Myometrium).
  3. **Percreta (10%):** اختراق كامل لعضلة الرحم والبريتوني وقد تغزو جدار المثانة البولية مسببة بيلة دموية. تتطلب استئصال الرحم القيصري المخطط مع تجهيز بنك الدم.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'تعريف نزيف ما قبل الولادة والتقييم السريع' },
      { time: '03:40', seconds: 220, title: 'المشيمة المنزاحة وتحذير الفحص بالإصبع' },
      { time: '07:30', seconds: 450, title: 'انفصال المشيمة الحاد والرحم المتشنج ومضاعفة DIC' },
      { time: '11:15', seconds: 675, title: 'طيف المشيمة الملتصقة Accreta, Increta, Percreta' },
      { time: '15:20', seconds: 920, title: 'تمزق الأوعية المتقدمة Vasa Previa والدم الجنيني' },
    ],
    attachments: [
      {
        id: 'att_obgyn_01_pdf',
        title: 'خوارزمية تدبير نزيف الحمل الحاد (Antepartum Hemorrhage Flowchart)',
        type: 'pdf',
        size: '1.9 MB',
        description: 'خطوات الطوارئ لنزف الثلث الثالث وبروتوكول نقل الدم الضخم للأمهات.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_obgyn_01_1',
        question: 'سيدة حامل في أسبوعها 32 وصلت الطوارئ بنزف مهبلي أحمر قاني فاقع غير مؤلم. الرحم رخو وغير متشنج. ما هو الإجراء الإكلينيكي الممنوع إجراؤه قطعياً قبل إجراء السونار؟',
        options: ['الفحص المهبلي بالإصبع (Digital pelvic examination)', 'التصوير بالموجات فوق الصوتية عبر البطن', 'تخطيط قلب الجنين CTG', 'تركيب خطين وريديين واسعين'],
        correctIndex: 0,
        explanation: 'الفحص المهبلي بالإصبع في المشيمة المنزاحة قد يخترق المشيمة المرتكزة فوق عنق الرحم ويحدث نزفاً صاعقاً يهدد حياة الأم والجنين.',
      },
      {
        id: 'qq_obgyn_01_2',
        question: 'حامل مصابة بارتفاع ضغط الدم الحملي تشكو فجأة من ألم بطني حاد ومستمر ونزف مهبلي داكن، مع رحم قاسي كلوح الخشب وتخطيط جنين يظهر تباطؤات متأخرة. ما هو التشخيص؟',
        options: ['انفصال المشيمة المبكر (Abruptio Placentae)', 'المشيمة المنزاحة', 'تمزق عنق الرحم السطحي', 'تمزق الأوعية المتقدمة'],
        correctIndex: 0,
        explanation: 'النزف المؤلم المصحوب برحم متشنج قاسي (Woody tender uterus) واضطراب نبض الجنين يشخص انفصال المشيمة الباكر (Abruptio placentae).',
      },
      {
        id: 'qq_obgyn_01_3',
        question: 'ما هي المضاعفة الأكثر شيوعاً وخطورة لانفصال المشيمة الواسع الحبيس على تخثر دم الأم الحامل؟',
        options: ['التخثر المنتشر داخل الأوعية (Disseminated Intravascular Coagulation - DIC)', 'فرط الصفائح الدموية العائلي', 'ارتفاع بروتين C و S', 'التهاب البنكرياس'],
        correctIndex: 0,
        explanation: 'انفصال المشيمة يحرر كميات ضخمة من الثرومبوبلاستين النسيجي إلى دوران الأم مسبباً استهلاك عوامل التخثر وحدوث DIC صاعق.',
      },
    ],
    createdAt: '2026-10-27T02:00:00Z',
  },
  {
    id: 'vid_obgyn_02',
    subjectId: 'obgyn',
    chapterId: 'preeclampsia-medical',
    titleAr: 'مقدمات الارتعاج والارتعاج ومتلازمة هيلب (HELLP Syndrome)',
    titleEn: 'Preeclampsia, Eclampsia & HELLP Syndrome Management',
    descriptionAr: 'تعريف مقدمات الارتعاج والبروتينات في البول وعلامات الشدة، متلازمة HELLP، الوقاية بالأسبرين منخفض الجرعة، واستخدام كبريتات المغنيسيوم واللابيتالول والهيدرالازين.',
    descriptionEn: 'Preeclampsia criteria, severe features, HELLP syndrome hemolysis and liver capsule rupture, Magnesium Sulfate for seizure prophylaxis, and antihypertensives.',
    provider: 'youtube',
    providerVideoId: 'plhObgyn0002',
    thumbnailUrl: '/images/video-placeholders/obgyn-preeclampsia.svg',
    durationSeconds: 1470,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# مقدمات الارتعاج ومتلازمة HELLP (Preeclampsia & Eclampsia)

### 🩺 معايير تشخيص مقدمات الارتعاج (Preeclampsia Diagnostic Criteria):
- **الشرط الأساسي:** ضغط دم انقباضي ≥ 140 أو انبساطي ≥ 90 mmHg في قراءتين بعد **الأسبوع العشرين من الحمل** في سيدة كانت طبيعية الضغط سابقاً.
- **بالإضافة إلى:**
  - بيلة بروتينية (Proteinuria ≥ 300 mg/24h أو نسبة البروتين/الكرياتينين ≥ 0.3).
  - أو في غياب البيلة البروتينية، ظهور أي من **علامات الشدة (Severe Features):**
    - نقص الصفائح الدموية (Thrombocytopenia < 100,000 /uL).
    - قصور وظائف الكلى (Serum Creatinine > 1.1 mg/dL أو مضاعفة قيمته).
    - اعتلال كبدي (ارتفاع إنزيمات الكبد Transaminases إلى ضعفي المعدل الطبيعي مع ألم شرسوفي مستمر).
    - وذمة رئوية (Pulmonary edema).
    - اضطرابات عصبية أو بصرية جديدة (صداع مستمر لا يستجيب للمسكنات، ومضات بصرية وعتمات).

---

### 🩸 متلازمة هيلب (HELLP Syndrome):
- **H:** **H**emolysis (فقر دم انحلالي ميكانيكي ميكروي مع كرات دم مجزأة Schistocytes وارتفاع البيليروبين غير المقترن وارتفاع LDH).
- **EL:** **E**levated **L**iver enzymes (ارتفاع إنزيمات الكبد AST/ALT نتيجة نقص تروية ونخر كبدي تحت المحفظة).
- **LP:** **L**ow **P**latelets (انخفاض حاد في الصفائح الدموية < 100,000 /uL).

---

### 💊 بروتوكول التدبير الدوائي الإسعافي:
1. **الوقاية من نوبات التشنج وعلاج الارتعاج:**
   - **كبريتات المغنيسيوم (Magnesium Sulfate):** جرعة تحميل 4-6 g وريدياً تليها صيانة 1-2 g/h.
   - مراقبة علامات التسمم بالمغنيسيوم: غياب المنعكسات الوترية العميقة (Loss of DTRs)، بطء التنفس < 12/min، توقف القلب. الترياق الإسعافي: **Calcium Gluconate 10%**.
2. **خفض الضغط الشديد الإسعافي (BP ≥ 160/110):**
   - **IV Labetalol** (حاصرات ألفا وبيتا).
   - **IV Hydralazine** (موسع شرياني مباشر).
   - **Oral Nifedipine** (حاصر قنوات الكالسيوم فموي سريع المفعول).
3. **العلاج الشافي الحاسم:**
   - إنهاء الحمل وتوليد الجنين والمشيمة هو العلاج الجذري الوحيد لمقدمات الارتعاج.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'الفيزيولوجيا المرضية وفشل هجرة الخلايا الغاذية' },
      { time: '03:40', seconds: 220, title: 'معايير التشخيص وعلامات الشدة السريرية' },
      { time: '07:30', seconds: 450, title: 'متلازمة HELLP وتخرب الصفائح الدموية والكبد' },
      { time: '11:15', seconds: 675, title: 'كبريتات المغنيسيوم وعلامات التسمم وغلوكونات الكالسيوم' },
      { time: '15:40', seconds: 940, title: 'أدوية الضغط المسموحة والممنوعة في الحمل' },
    ],
    attachments: [
      {
        id: 'att_obgyn_02_pdf',
        title: 'بروتوكول تسمم الحمل وكبريتات المغنيسيوم (Preeclampsia Management Guide)',
        type: 'pdf',
        size: '1.8 MB',
        description: 'جداول جرعات اللابيتالول والهيدرالازين والماغنسيوم ومخطط التسمم بالماغنسيوم.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_obgyn_02_1',
        question: 'مريضة تتلقى كبريتات المغنيسيوم (Magnesium Sulfate) لعلاج مقدمات الارتعاج الشديدة، لاحظ الطبيب اختفاء المنعكسات الوترية العميقة للرضفة (Loss of patellar reflexes) مع بطء في التنفس 10/min. ما هو الإجراء الفوري؟',
        options: ['إيقاف المغنيسيوم فوراً وإعطاء Calcium Gluconate وريدياً', 'زيادة سرعة تسريب المغنيسيوم', 'إعطاء جرعة فورية من اللابيتالول', 'إجراء تنبيب رغامي دون إيقاف الدواء'],
        correctIndex: 0,
        explanation: 'غياب المنعكسات الوترية العميقة وبطء التنفس علامة مبكرة للتسمم بالمغنيسيوم، وعلاجه الفوري إيقاف التسريب وحقن غلوكونات الكالسيوم لمعاكسة تأثيره على المشابك.',
      },
      {
        id: 'qq_obgyn_02_2',
        question: 'ما هي معايير تشخيص متلازمة HELLP في سيدة حامل في الثلث الثالث؟',
        options: ['Microangiopathic hemolytic anemia + Elevated liver enzymes + Low platelets (<100k)', 'ارتفاع البيليروبين المباشر + ارتفاع سكر الدم', 'تضخم الغدة الدرقية + نقص الصوديوم', 'فشل كلوي حاد مع بيلة هيموجلوبينية فقط'],
        correctIndex: 0,
        explanation: 'متلازمة HELLP تتكون من انحلال الدم ميكانيكي (Hemolysis) وارتفاع إنزيمات الكبد (Elevated Liver enzymes) ونقص الصفائح (Low Platelets).',
      },
      {
        id: 'qq_obgyn_02_3',
        question: 'أي من أدوية ارتفاع ضغط الدم التالية يمنع منعاً باتاً استخدامه في علاج الحوامل بسبب خطره الماسخ المشوه للكلى الجنينية وتسبب قلة السائل السلوي؟',
        options: ['مثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors)', 'Labetalol', 'Methyldopa', 'Hydralazine'],
        correctIndex: 0,
        explanation: 'مثبطات ACE وحاصرات ARBs ممنوعة مطلقاً طوال فترة الحمل لأنها تسبب قصور كلى الجنين وانعدام البول السلوي وتشوهات عظام الجمجمة.',
      },
    ],
    createdAt: '2026-10-27T03:00:00Z',
  },
  {
    id: 'vid_obgyn_03',
    subjectId: 'obgyn',
    chapterId: 'early-pregnancy-bleeding',
    titleAr: 'النزيف الرحمي غير الطبيعي وتصنيف PALM-COEIN الدولي',
    titleEn: 'Abnormal Uterine Bleeding & FIGO PALM-COEIN Classification',
    descriptionAr: 'الأسباب الهيكلية (السلائل، العضال الغدي، الأورام الليفية، والتسرطن) والأسباب الوظيفية (اعتلال التخثر، الإباضة، بطانة الرحم، والأدوية) واستئصال بطانة الرحم.',
    descriptionEn: 'FIGO PALM-COEIN classification of AUB, Adenomyosis vs Leiomyoma, endometrial biopsy indications, and hormonal management options.',
    provider: 'youtube',
    providerVideoId: 'plhObgyn0003',
    thumbnailUrl: '/images/video-placeholders/obgyn-aub.svg',
    durationSeconds: 1350,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# النزيف الرحمي غير الطبيعي وتصنيف PALM-COEIN (AUB)

### 🏷️ تصنيف الاتحاد الدولي (FIGO PALM-COEIN System):

#### الأسباب البنيوية الهيكلية (Structural - PALM - مرئية بالتصوير والفحص):
- **P:** **P**olyp (سلائل بطانة الرحم وسلائل عنق الرحم).
- **A:** **A**denomyosis (العضال الغدي: وجود غدد وسدى بطانة الرحم داخل طبقة عضلة الرحم؛ يسبب **رحماً متضخماً بانتظام كروي الشكل ورخواً ومؤلماً Boggy globally enlarged tender uterus** مع عسر طمث شديد ونزيف غزير).
- **L:** **L**eiomyoma (الأورام الليفية الملساء / Fibroids: أورام حميدة في العضلات الملساء؛ تسبب **رحماً غير منتظم الحواف كالعقد الصلبة الناتئة Asymmetrically enlarged nodular non-tender uterus**).
- **M:** **M**alignancy & Hyperplasia (فرط تصنع بطانة الرحم وسرطان بطانة الرحم؛ يتطلب **خزعة بطانة الرحم Endometrial biopsy** لأي سيدة تعاني من نزيف بعد سن اليأس أو فوق سن 45).

#### الأسباب غير الهيكلية الوظيفية (Non-structural - COEIN):
- **C:** **C**oagulopathy (اعتلالات التخثر مثل داء فون ويلبراند von Willebrand disease خاصة في الفتيات المراهقات).
- **O:** **O**vulatory dysfunction (خلل الإباضة مثل متلازمة تكيس المبايض PCOS وفرط برولاكتين الدم وقصور الدرقية).
- **E:** **E**ndometrial (التهاب أو خلل بطانة الرحم الموضعي).
- **I:** **I**atrogenic (اللوالب النحاسية والهرمونية والأدوية المضادة للتخثر).
- **N:** **N**ot yet classified (أسباب أخرى غير مصنفة).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'المفاهيم الحديثة للنزيف الرحمي وتصنيف FIGO' },
      { time: '03:40', seconds: 220, title: 'الأسباب الهيكلية PALM والفرق بين الليفي والغدي' },
      { time: '07:30', seconds: 450, title: 'استطبابات خزعة بطانة الرحم بعد سن اليأس' },
      { time: '11:15', seconds: 675, title: 'الأسباب الوظيفية COEIN وداء فون ويلبراند' },
      { time: '15:00', seconds: 900, title: 'الخيارات الهرمونية واللولب الهرموني Mirena' },
    ],
    attachments: [
      {
        id: 'att_obgyn_03_pdf',
        title: 'خوارزمية تقييم النزف الرحمي وتصنيف PALM-COEIN (AUB Clinical Guide)',
        type: 'pdf',
        size: '1.6 MB',
        description: 'مقارنة سريرية شاملة للأورام الليفية وسرطان بطانة الرحم وخيارات العلاج الدوائي والجراحي.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_obgyn_03_1',
        question: 'سيدة تبلغ 42 عاماً تشكو من نزيف طمثي غزير جداً مع ألم حاد في الدورة. أظهر الفحص رحماً متضخماً بشكل متناظر كروي منتظم ورخو ومؤلم بالجس (Boggy globally enlarged tender uterus). ما هو التشخيص؟',
        options: ['العضال الغدي الرحمي (Adenomyosis)', 'الورم الليفي تحت المصلية (Subserosal Leiomyoma)', 'سرطان بطانة الرحم', 'سلائل عنق الرحم'],
        correctIndex: 0,
        explanation: 'الرحم المتضخم بانتظام كروياً والرخو المؤلم (Boggy tender uterus) مع عسر طمث ونزيف غزير هو الوصف الكلاسيكي للعضال الغدي (Adenomyosis).',
      },
      {
        id: 'qq_obgyn_03_2',
        question: 'سيدة تبلغ 58 عاماً (انقطع طمثها منذ 5 سنوات) راجعت العيادة بحدوث تبقيع ونزف مهبلي أحمر متقطع منذ شهرين. ما هي الخطوة التشخيصية الذهبية الأولى الإلزامية؟',
        options: ['أخذ خزعة من بطانة الرحم (Endometrial biopsy)', 'إعطاء علاج هرموني تعويضي', 'الملاحظة والاطمئنان فقط', 'استئصال الرحم العاجل'],
        correctIndex: 0,
        explanation: 'أي نزف مهبلي بعد سن اليأس (Postmenopausal bleeding) يعتبر سرطاناً في بطانة الرحم حتى يثبت العكس، وخزعة بطانة الرحم هي الإجراء الإلزامي الأول.',
      },
      {
        id: 'qq_obgyn_03_3',
        question: 'فتاة تبلغ 16 عاماً تشكو من دورات طمث غزيرة جداً منذ بدء البلوغ مع نوبات رعاف متكررة ونزيف مفرط بعد خلع ضرسها. ما هو اضطراب التخثر الوراثي الأكثر شيوعاً؟',
        options: ['داء فون ويلبراند (von Willebrand Disease)', 'الهيموفيليا أ', 'نقص بروتين C', 'متلازمة أضداد الفوسفوليبيد'],
        correctIndex: 0,
        explanation: 'داء فون ويلبراند هو أشيع اضطراب نزفي وراثي، ويظهر في المراهقات بنزيف طمثي غزير ونزيف الأغشية المخاطية بعد الإجراءات السنية.',
      },
    ],
    createdAt: '2026-10-27T04:00:00Z',
  },
  {
    id: 'vid_obgyn_04',
    subjectId: 'obgyn',
    chapterId: 'gyn-oncology-pcos',
    titleAr: 'متلازمة تكيس المبايض وبطانة الرحم المهاجرة (Endometriosis)',
    titleEn: 'PCOS & Endometriosis: Pathophysiology & Management',
    descriptionAr: 'معايير روتردام لتكيس المبايض ومقاومة الإنسولين، بطانة الرحم المهاجرة (الأعراض الثلاثية: عسر الطمث والجماع والعقم)، وأكياس الشوكولاتة المبيضية (Endometrioma).',
    descriptionEn: 'Rotterdam criteria for PCOS, hyperandrogenism, Endometriosis triad (Dysmenorrhea, Dyspareunia, Infertility), and chocolate cyst surgery.',
    provider: 'youtube',
    providerVideoId: 'plhObgyn0004',
    thumbnailUrl: '/images/video-placeholders/obgyn-pcos.svg',
    durationSeconds: 1410,
    displayOrder: 4,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# متلازمة المبيض المتعدد الكيسات وبطانة الرحم المهاجرة

### 🥚 متلازمة المبيض متعدد الكيسات (PCOS / Stein-Leventhal):
- **معايير روتردام (Rotterdam Criteria - يتطلب وجود 2 من 3):**
  1. قلة أو انعدام الإباضة (Oligo- or Anovulation -> تباعد فترات الطمث أو انقطاعه).
  2. علامات سريرية أو مخبرية لفرط الأندروجينات (شعرانية Hirsutism، حب شباب كيسي، صلع ذكوري، ارتفاع التستوستيرون الحر).
  3. مظهر المبيض متعدد الكيسات بالموجات الصوتية (علامة قلادة اللؤلؤ String of pearls / ≥ 12 كيسة صغيرة).
- **الآلية الفيزيولوجية:** زيادة نبضات GnRH تؤدي لزيادة **LH:FSH ratio (> 2:1)**، مما يحفز خلايا القراب (Theca cells) لإفراز الأندروجين، مع مقاومة إنسولين وفرط إنسولين الدم.
- **العلاج:** إنقاص الوزن، موانع الحمل الفموية المجمعة (OCPs)، سبيرونولاكتون للشعرانية، وتحفيز الإباضة بـ **Letrozole** في الراغبات بالحمل.

---

### 🍫 بطانة الرحم المهاجرة (Endometriosis):
- وجود غدد وسدى بطانة الرحم الوظيفية خارج التجويف الرحمي (غالباً على المبيضين، الرباط الرحمي العجزي، ورتق دوغلاس).
- **الثلاثي السريري الكلاسيكي (The 3 Ds):**
  - **D**ysmenorrhea (عسر طمث دوري شديد يسوء مع الوقت).
  - **D**yspareunia (عسر جماع عميق ومؤلم).
  - **D**yschezia (ألم وصعوبة عند التبرز أثناء الطمث) بالإضافة إلى العقم (Infertility).
- **أكياس الشوكولاتة في المبيض (Endometrioma):** أكياس مبيضية ممتلئة بدم قديم متحلل بلون الشوكولاتة الداكن.
- **المعيار الذهبي للتشخيص النهائي:** **التنظير البطني (Laparoscopy)** لرؤية بقع حروق البارود (Powder-burn lesions) واستئصالها.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'الآلية الهرمونية لمتلازمة تكيس المبايض PCOS' },
      { time: '03:40', seconds: 220, title: 'معايير روتردام الثلاثة ومقاومة الإنسولين' },
      { time: '07:15', seconds: 435, title: 'علاج الشعرانية وتحفيز الإباضة بالليتروزول' },
      { time: '10:45', seconds: 645, title: 'بطانة الرحم المهاجرة والثلاثي السريري الكلاسيكي' },
      { time: '15:20', seconds: 920, title: 'أكياس الشوكولاتة وعلامات تنظير البطن' },
    ],
    attachments: [
      {
        id: 'att_obgyn_04_pdf',
        title: 'مقارنة PCOS وبطانة الرحم المهاجرة (PCOS & Endometriosis Guide)',
        type: 'pdf',
        size: '1.7 MB',
        description: 'ملخص الفروق الهرمونية والسريرية بين اعتلالات التبويض وأسباب العقم الأنثوي.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_obgyn_04_1',
        question: 'سيدة شابة تشكو من آلام حوضية شديدة تزداد دورياً أثناء الطمث مع عسر جماع عميق وألم عند التبرز وعقم مستمر لسنتين. ما هو المعيار الذهبي لتأكيد تشخيص بطانة الرحم المهاجرة؟',
        options: ['التنظير البطني ورؤية الآفات واستئصالها (Diagnostic Laparoscopy)', 'فحص الرنين المغناطيسي للحوض', 'الموجات فوق الصوتية المهبلية الروتينية', 'قياس مستوى هرمون CA-125'],
        correctIndex: 0,
        explanation: 'تنظير البطن (Laparoscopy) هو المعيار الذهبي الوحيد المؤكد لبطانة الرحم المهاجرة، حيث يتيح الرؤية المباشرة لبقع حروق البارود وأخذ خزعة.',
      },
      {
        id: 'qq_obgyn_04_2',
        question: 'ما هو الدواء المفضل لخط العلاج الأول لتحفيز التبويض (Ovulation induction) في مريضة مصابة بمتلازمة تكيس المبايض (PCOS) ترغب في الحمل؟',
        options: ['Letrozole (مثبط إنزيم الأروماتاز)', 'Clomiphene citrate', 'Spironolactone', 'موانع الحمل الفموية المجمعة'],
        correctIndex: 0,
        explanation: 'الليتروزول (Letrozole) هو الخيار الأول المثبت علمياً لتحفيز الإباضة ومعدل المواليد الأحياء في مريضات تكيس المبايض متفوقاً على الكلوميفين.',
      },
      {
        id: 'qq_obgyn_04_3',
        question: 'أي من التغيرات الهرمونية التالية تشاهد نموذجياً في تحاليل دم مريضة مصابة بـ PCOS؟',
        options: ['ارتفاع نسبة LH إلى FSH (>2:1) مع ارتفاع الأندروجين الحر', 'ارتفاع حاد في FSH وانخفاض LH', 'انخفاض الإستروجين والأندروجينات', 'قصور الغدة النخامية'],
        correctIndex: 0,
        explanation: 'في الـ PCOS يؤدي التردد السريع لنبضات GnRH لزيادة إفراز LH مقارنة بـ FSH (LH:FSH > 2:1) مما يحفز إنتاج الأندروجينات من خلايا القراب.',
      },
    ],
    createdAt: '2026-10-27T05:00:00Z',
  },

  // =========================================================================
  // 14. PEDIATRICS (Year 5)
  // =========================================================================
  {
    id: 'vid_peds_01',
    subjectId: 'pediatrics',
    chapterId: 'neonatology',
    titleAr: 'اليرقان الوليدي الفسيولوجي والمرضي والعلاج الضوئي',
    titleEn: 'Neonatal Jaundice: Physiological vs Pathological & Phototherapy',
    descriptionAr: 'قواعد التفرقة بين اليرقان الفسيولوجي والمرضي، يرقان الرضاعة الطبيعية مقابل حليب الأم، مرض انحلال الدم لحديثي الولادة (ABO/Rh)، وعلاج اليرقان النووي (Kernicterus).',
    descriptionEn: 'Bilirubin metabolism, 24-hour jaundice rule, Breastfeeding vs Breast milk jaundice, Rh/ABO incompatibility, and Kernicterus basal ganglia toxicity.',
    provider: 'youtube',
    providerVideoId: 'plhPeds0001',
    thumbnailUrl: '/images/video-placeholders/pediatrics-jaundice.svg',
    durationSeconds: 1390,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# اليرقان عند حديثي الولادة (Neonatal Hyperbilirubinemia)

### 👶 اليرقان الفسيولوجي مقابل المرضي:
1. **اليرقان المرضي (Pathological Jaundice):**
   - **يظهر في أول 24 ساعة من عمر الرضيع** (أي يرقان في اليوم الأول هو مرضي حتى يثبت العكس).
   - يرتفع البيليروبين بمعدل سريع > 5 mg/dL/day أو يتجاوز 15 mg/dL.
   - البيليروبين المباشر المقترن > 2 mg/dL أو يشكل أكثر من 20% من الإجمالي (يدل على ركود صفراوي أو رتق القناة الصفراوية Biliary atresia).
   - يستمر لأكثر من أسبوعين في الطفل مكتمل النمو.
2. **اليرقان الفسيولوجي (Physiological Jaundice):**
   - يظهر **بعد 24 ساعة** (غالباً اليوم الثاني أو الثالث)، ويبلغ ذروته في اليوم 4-5، ويتراجع تدريجياً.
   - سببه: قصر عمر كريات الدم الحمراء الجنينية، وعدم نضج إنزيم الاقتران الكبدي **UGT (UDP-glucuronosyltransferase)**، وزيادة الدوران المعوي الكبدي.

---

### 🍼 يرقان الإرضاع الطبيعي مقابل حليب الأم:
- **يرقان نقص الإرضاع الطبيعي (Breastfeeding Jaundice):**
  - يحدث في الأسبوع الأول بسبب **نقص كمية الحليب المتناولة**، مما يسبب جفافاً وركوداً في الأمعاء وزيادة امتصاص البيليروبين.
  - العلاج: زيادة عدد مرات الرضاعة لتحفيز حركة الأمعاء والتبرز.
- **يرقان حليب الأم (Breast Milk Jaundice):**
  - يبدأ في نهاية الأسبوع الأول ويبلغ ذروته في الأسبوع الثاني أو الثالث.
  - سببه: وجود إنزيم **Beta-glucuronidase** ومواد في حليب الأم تفكك اقتران البيليروبين في الأمعاء. الطفل ينمو ويرضع بنشاط. لا نوقف الرضاعة الطبيعية.

---

### 🧠 اليرقان النووي (Kernicterus):
- ترسب البيليروبين غير المقترن غير الذائب في الماء في **العقد القاعدية (Basal Ganglia)** ونوى جذع الدماغ.
- يؤدي لخمول، بكاء حاد عالي النبرة، تشنج ظهري قوسي (Opisthotonos)، وفقدان سمع حسي عصبي وشلل دماغي كنعاني (Choreoathetoid cerebral palsy).
- **العلاج الإسعافي:** العلاج الضوئي المكثف (Phototherapy) يحول البيليروبين إلى أيزومرات ذائبة (Lumirubin) تطرح بالبول، أو تبديل الدم (Exchange Transfusion).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'استقلاب البيليروبين والفرق بين المقترن والحر' },
      { time: '03:15', seconds: 195, title: 'قاعدة الـ 24 ساعة لليرقان المرضي والفسيولوجي' },
      { time: '06:40', seconds: 400, title: 'التفريق بين يرقان نقص الرضاعة ويرقان حليب الأم' },
      { time: '10:20', seconds: 620, title: 'اليرقان النووي وتلف العقد القاعدية' },
      { time: '14:30', seconds: 870, title: 'منحنى بهوتاني والعلاج الضوئي وتبديل الدم' },
    ],
    attachments: [
      {
        id: 'att_peds_01_pdf',
        title: 'منحنى بهوتاني وتدبير يرقان حديثي الولادة (Bhutani Nomogram PDF)',
        type: 'pdf',
        size: '1.9 MB',
        description: 'مخططات ساعات العمر ومستويات البيليروبين لتحديد موعد بدء العلاج الضوئي وتبديل الدم.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_peds_01_1',
        question: 'رضيع ولد بوزن طبيعي بعد ولادة طبيعية، لوحظ اصفرار في عينيه وجلده في عمر 12 ساعة بعد الولادة. ما هو التصنيف السريري المباشر لحالته؟',
        options: ['يرقان مرضي يتطلب استقصاءات فورية لانحلال الدم (Pathological Jaundice)', 'يرقان فسيولوجي حميد طبيعي', 'يرقان حليب الأم', 'أثر جانبي لفيتامين K'],
        correctIndex: 0,
        explanation: 'ظهور اليرقان في أول 24 ساعة من عمر الطفل هو مؤشر حاسم على يرقان مرضي، وغالباً ينجم عن انحلال دم بسبب عدم توافق فصائل الدم ABO أو Rh.',
      },
      {
        id: 'qq_peds_01_2',
        question: 'ما هي الآلية الحيوية التي يعمل بها العلاج الضوئي (Phototherapy) لخفض مستويات البيليروبين في دم الرضيع؟',
        options: ['تحويل البيليروبين الفراغي إلى أيزومر لوميروبين ذائب في الماء يطرح بالبول دون اقتران كبدي', 'تنشيط إنزيمات الكبد الدقيقة', 'تدمير الكريات الحمراء الهرمة', 'تثبيط تصنيع البيليروبين في الطحال'],
        correctIndex: 0,
        explanation: 'الضوء الأزرق بطول موجي 460-490 nm يحدث تحولاً ضوئياً تجسيمياً للبيليروبين غير المقترن إلى متماكب اللوميروبين (Lumirubin) الذي يطرح بالصفراء والبول.',
      },
      {
        id: 'qq_peds_01_3',
        question: 'في أي بنية تشريحية في الدماغ يترسب البيليروبين غير المقترن مسبباً اليرقان النووي (Kernicterus) والكنع الحركي؟',
        options: ['العقد القاعدية وجسم لويس (Basal Ganglia & Subthalamic Nuclei)', 'القشرة الدماغية الجبهية', 'الغدة النخامية الخلفية', 'المخيخ الخارجي'],
        correctIndex: 0,
        explanation: 'البيليروبين غير المقترن يمتلك ميلاً استثنائياً للترسب في العقد القاعدية ونوى العصب القحفي الثامن وجذع الدماغ مسبباً اليرقان النووي.',
      },
    ],
    createdAt: '2026-10-27T06:00:00Z',
  },
  {
    id: 'vid_peds_02',
    subjectId: 'pediatrics',
    chapterId: 'growth-development',
    titleAr: 'معالم التطور والنمو وسوء التغذية عند الأطفال',
    titleEn: 'Developmental Milestones, Failure to Thrive & Malnutrition',
    descriptionAr: 'معالم التطور الأربعة (الحركي العريض والدقيق، اللغوي، والاجتماعي) من شهرين إلى 5 سنوات، مقارنة الكواشيوركور بالمارزمس، وتأخر النمو.',
    descriptionEn: 'Gross and fine motor, speech, and social milestones from 2 months to 5 years, Kwashiorkor vs Marasmus, and Failure to Thrive workup.',
    provider: 'youtube',
    providerVideoId: 'plhPeds0002',
    thumbnailUrl: '/images/video-placeholders/pediatrics-growth.svg',
    durationSeconds: 1460,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# معالم النمو والتطور وسوء التغذية (Developmental Milestones)

### 👶 معالم التطور الكبرى عبر الأعمار (Milestones Cheat Sheet):
- **شهرين:** يبتسم استجابة للوجه (Social smile)، يرفع رأسه عند النوم على البطن.
- **4 أشهر:** يمسك الأشياء بكلتا يديه، يثبت رأسه جيداً (Head steady)، يضحك بصوت عالٍ.
- **6 أشهر:** **يجلس مستنداً على يديه (Sit with support)**، ينقل الألعاب بين يديه، يناغي بأصوات متكررة (Babbling).
- **9 أشهر:** يجلس بدون مساعدة، يحبو، يقف مستنداً، يمسك بحركة الكماشة غير الناضجة، **قلق الغرباء (Stranger anxiety)**.
- **12 شهراً (سنة):** **يمشي بمفرده أو ممسكاً بيد واحدة**، قبضة كماشة ناضجة (Pincer grasp)، يقول كلمته الأولى (ماما/بابا محددة)، يلوح وداعاً.
- **سنتان (24 شهراً):** يصعد الدرج خطوة بخطوة، يركل الكرة، يبني برجاً من 6 مكعبات، جمل من كلمتين (50+ كلمة)، ينزع ملابسه.
- **3 سنوات:** يركب دراجة ثلاثية، يرسم دائرة، جمل من 3 كلمات، يستجيب لتدريب الحمام.
- **4 سنوات:** يقفز على قدم واحدة، يرسم مربعاً وصلباناً، يحكي قصصاً قصيرة، يذهب للحمام بمفرده.

---

### 🥣 مقارنة سوء التغذية الحاد (Kwashiorkor vs Marasmus):
| المعيار | كواشيوركور (Kwashiorkor) | مارزمس (Marasmus) |
|---|---|---|
| **السبب** | **نقص شديد في البروتين** مع سعرات حرارية كافية | **نقص شامل في السعرات الحرارية والطاقة والبروتين** |
| **الوذمات (Edema)** | **وذمات انطباعية معممة** في الأطراف والبطن (نقص ألبومين) | **لا توجد أي وذمات إطلاقاً** |
| **المظهر العام** | بطن منتفخ بارز، كبد دهني متضخم، شعر باهت متغير اللون كالعلم (Flag sign) | هزال شديد، فقد دهن الشدق (وجه كرجل عجوز Old man facies)، جلد على عظم |
| **السلوك** | طفل كئيب وغير مبالٍ وخامل (Apathetic) | طفل جائع جداً وقلق ومتنبه |`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'محاور التطور الأربعة ومنحنيات النمو' },
      { time: '03:40', seconds: 220, title: 'معالم السنة الأولى من الابتسام للمشي' },
      { time: '08:15', seconds: 495, title: 'معالم سنوات ما قبل المدرسة (2-5 سنوات)' },
      { time: '12:00', seconds: 720, title: 'تأخر النمو (FTT) العضوي وغير العضوي' },
      { time: '16:10', seconds: 970, title: 'الكواشيوركور والمارزمس ومتلازمة إعادة التغذية' },
    ],
    attachments: [
      {
        id: 'att_peds_02_pdf',
        title: 'جدول معالم تطور الطفل الشامل (CDC Developmental Milestones)',
        type: 'pdf',
        size: '2.1 MB',
        description: 'بطاقة مرجعية سريعة لفحص المعالم الحركية واللغوية والاجتماعية في عيادة الأطفال.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_peds_02_1',
        question: 'طفل يبلغ من العمر 9 أشهر، أي من المعالم التطورية التالية من المتوقع أن يتقنها الطفل في هذا العمر بالتحديد؟',
        options: ['الجلوس مستقلاً بدون مساعدة وقلق الغرباء (Sits unsupported & Stranger anxiety)', 'بناء برج من 6 مكعبات', 'رسم دائرة كاملة', 'ركوب دراجة ثلاثية العجلات'],
        correctIndex: 0,
        explanation: 'الجلوس دون مساعدة، ومسك الأشياء بمهارة، وقلق الغرباء هي المعالم الكلاسيكية لعمر 9 أشهر.',
      },
      {
        id: 'qq_peds_02_2',
        question: 'طفل يبلغ سنتين ونصف بعد الفطام يعاني من وذمات انطباعية معممة في القدمين، بطن منتفخ بارز، كبد دهني متضخم، وطفح جلدي تقشري. ما هو نوع سوء التغذية؟',
        options: ['داء كواشيوركور (Kwashiorkor)', 'داء مارزمس (Marasmus)', 'داء السيلياك', 'التهاب الكبيبات والكلية'],
        correctIndex: 0,
        explanation: 'الكواشيوركور ينتج عن عوز بروتيني انتقائي حاد بعد الفطام ويتميز بالوذمات وتضخم الكبد الدهني والشعر الباهت.',
      },
      {
        id: 'qq_peds_02_3',
        question: 'ما هو الخلل الأيوني الأخطر المتوقع حدوثه عند البدء السريع بتغذية طفل مصاب بسوء تغذية حاد (Refeeding Syndrome)؟',
        options: ['نقص حاد في الفوسفات (Hypophosphatemia) ونقص البوتاسيوم', 'ارتفاع مفرط في الصوديوم', 'فرط الكالسيوم', 'ارتفاع الفوسفات'],
        correctIndex: 0,
        explanation: 'في متلازمة إعادة التغذية، إفراز الإنسولين السريع يدفع الفوسفات والبوتاسيوم والمغنيسيوم إلى داخل الخلايا لتصنيع ATP مسبباً نقص فوسفات حاد وتوقف القلب.',
      },
    ],
    createdAt: '2026-10-27T07:00:00Z',
  },
  {
    id: 'vid_peds_03',
    subjectId: 'pediatrics',
    chapterId: 'pediatric-chest-cardio',
    titleAr: 'أمراض القلب الخلقية المزرقة وغير المزرقة وتيتالوجي فالوت',
    titleEn: 'Congenital Heart Defects: Cyanotic vs Acyanotic & Tetralogy of Fallot',
    descriptionAr: 'قواعد التفرقة بين أمراض القلب المزرقة (5Ts) وغير المزرقة (VSD, ASD, PDA, Coarctation)، الرباعي التشريحي لتيتالوجي فالوت، ونوبات الزرقة وعلاجها بوضعية القرفصاء.',
    descriptionEn: 'The 5 Ts of Cyanotic CHD (Truncus, Transposition, Tricuspid atresia, Tetralogy, TAPVR), VSD hemodynamics, and Tetralogy of Fallot squatting pathophysiology.',
    provider: 'youtube',
    providerVideoId: 'plhPeds0003',
    thumbnailUrl: '/images/video-placeholders/pediatrics-cardio.svg',
    durationSeconds: 1540,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# أمراض القلب الخلقية في طب الأطفال (Pediatric Cardiology)

### 💙 أمراض القلب الخلقية المزرقة (Cyanotic Heart Diseases - The 5 Ts):
- تحويلة من اليمين إلى اليسار (Right-to-Left Shunt) تؤدي لمرور دم غير مؤكسج للشرايين الجهازية وزرقة مركزية مبكرة:
  1. **1 T:** **Truncus arteriosus** (جذع شرياني مشترك مفرد دون انقسام للأبهر والرئوي).
  2. **2 Ts:** **Transposition of Great Vessels** (انقلاب الشرايين الكبرى: الأبهر يخرج من البطين الأيمن والشريان الرئوي من الأيسر؛ يتطلب تحويلة PDA أو VSD للبقاء حياً؛ شكل البيضة على خيط في الأشعة).
  3. **3 Ts:** **Tricuspid atresia** (رتق الصمام ثلاثي الشرفات وغياب المدخل للبطين الأيمن).
  4. **4 Ts:** **Tetralogy of Fallot** (رباعية فالوت - الأشيع على الإطلاق).
  5. **5 Ts:** **Total Anomalous Pulmonary Venous Return** (عائد وريدي رئوي شاذ تام يصب في الدوران الوريدي الجهازية).

---

### 🫀 رباعية فالوت (Tetralogy of Fallot - PROVe):
- تنشأ عن سوء محاذاة الحاجز القمعي الرئوي (Anterosuperior displacement of the infundibular septum):
  - **P:** **P**ulmonary infundibular stenosis (تضيق الصمام والمخرج الرئوي - يحدد شدة الزرقة).
  - **R:** **R**ight ventricular hypertrophy (تضخم البطين الأيمن - يظهر كالـ **حذاء الخشبي Boot-shaped heart** في الأشعة).
  - **O:** **O**verriding aorta (ركوب الشريان الأبهر فوق الحاجز).
  - **V:** **V**entricular septal defect (عيب الحاجز بين البطينين VSD).
- **نوبات الزرقة الشديدة (Tet Spells):**
  - نوبات هياج وبكاء تزيد من تشنج المخرج الرئوي وتزيد التحويلة من اليمين لليسار.
  - **وضعية القرفصاء (Squatting):** تضغط الشرايين الفخذية وتزيد المقاومة الوعائية الجهازية (SVR)، مما يعكس تدرج الضغط ويجبر الدم على المرور عبر الشريان الرئوي نحو الرئتين للتأكسج.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'التصنيف الفسيولوجي لأمراض القلب الخلقية' },
      { time: '03:40', seconds: 220, title: 'أمراض القلب غير المزرقة VSD, ASD, PDA' },
      { time: '07:30', seconds: 450, title: 'أمراض الـ 5 Ts المزرقة وقاعدة الأرقام' },
      { time: '11:15', seconds: 675, title: 'رباعية فالوت والفيزيولوجيا المرضية' },
      { time: '16:00', seconds: 960, title: 'نوبات الزرقة الحادة وعلاج القرفصاء' },
    ],
    attachments: [
      {
        id: 'att_peds_03_pdf',
        title: 'أطلس أمراض القلب الخلقية (Congenital Heart Defects Chart)',
        type: 'pdf',
        size: '2.4 MB',
        description: 'رسومات تشريحية للعيوب الخلقية ومواقع النفخات القلبية وعلامات صور الأشعة الكلاسيكية.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_peds_03_1',
        question: 'طفل يبلغ سنتين مصاب برباعية فالوت، أصيب بنوبة زرقة مفاجئة وبكاء شديد، فقام فوراً باتخاذ وضعية القرفصاء (Squatting). ما هي الآلية الفسيولوجية التي تخفف بها القرفصاء نوبة الزرقة؟',
        options: ['زيادة المقاومة الوعائية الجهازية (Increased SVR) مما يقلل التحويلة من اليمين لليسار ويوجه الدم للرئتين', 'زيادة العائد الوريدي للأذين الأيمن فقط', 'خفض ضغط الشريان الرئوي', 'تقبيط الصمام المترالي'],
        correctIndex: 0,
        explanation: 'القرفصاء تثني شرايين الفخذين رافعة المقاومة الوعائية الجهازية (SVR) وضغط البطين الأيسر، مما يقلل هروب الدم غير المؤكسج لليسار ويجبره على المرور للشريان الرئوي.',
      },
      {
        id: 'qq_peds_03_2',
        question: 'ما هو العيب التشريحي المسؤول عن تحديد شدة الزرقة والتكهن المستقبلي في مريض رباعية فالوت؟',
        options: ['درجة تضيق المخرج الرئوي (Pulmonary infundibular stenosis)', 'حجم عيب الحاجز البطيني VSD', 'درجة ركوب الأبهر', 'حجم الأذين الأيمن'],
        correctIndex: 0,
        explanation: 'تضيق المخرج الرئوي هو العامل المحدد للمقاومة؛ فكلما زاد التضيق، تدفق دم أقل للرئتين وزادت كمية الدم غير المؤكسج المحولة للأبهر مسببة زرقة أشد.',
      },
      {
        id: 'qq_peds_03_3',
        question: 'أظهرت صورة الأشعة السينية لصدر رضيع مظهر قلب يشبه الحذاء الخشبي الهولندي (Boot-shaped heart) مع نقص التروية الرئوية. ما هو العيب الخلقي المرجح؟',
        options: ['Tetralogy of Fallot', 'Transposition of Great Arteries', 'Coarctation of Aorta', 'Patent Ductus Arteriosus'],
        correctIndex: 0,
        explanation: 'القلب الذي يشبه الحذاء الخشبي (Boot-shaped heart) علامة إشعاعية كلاسيكية لرباعية فالوت ناتجة عن تضخم البطين الأيمن وضمور الشريان الرئوي.',
      },
    ],
    createdAt: '2026-10-27T08:00:00Z',
  },
  {
    id: 'vid_peds_04',
    subjectId: 'pediatrics',
    chapterId: 'pediatric-chest-cardio',
    titleAr: 'التهاب القصيبات الحاد والخناق والسعال الديكي في الأطفال',
    titleEn: 'Pediatric Respiratory Infections: Bronchiolitis, Croup & Pertussis',
    descriptionAr: 'فيروس RSV والتهاب القصيبات، علاج الخناق (Croup) ومؤشر ويستلي، السعال الديكي (Bordetella pertussis) ومراحله الثلاث والشهقة الشهيقية المميزة.',
    descriptionEn: 'RSV bronchiolitis supportive care, Palivizumab prophylaxis, Croup scoring and racemic epinephrine, and Pertussis 3 clinical stages and macrolide treatment.',
    provider: 'youtube',
    providerVideoId: 'plhPeds0004',
    thumbnailUrl: '/images/video-placeholders/pediatrics-resp.svg',
    durationSeconds: 1320,
    displayOrder: 4,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# التهابات الجهاز التنفسي عند الرضع والأطفال

### 🫁 التهاب القصيبات الحاد (Acute Bronchiolitis):
- **العامل المسبب الأكثر شيوعاً:** **الفيروس المخلوي التنفسي (RSV - Respiratory Syncytial Virus)**.
- **الفئة المستهدفة:** الرضع دون سن السنتين (الذروة في سن 2-6 أشهر) خلال فصلي الخريف والشتاء.
- **المظاهر السريرية:** يبدأ بسيلان أنفي ورشح ثم يتطور إلى ضيق تنفس، تسرع تنفس، سحب وربي (Chest indrawing)، وأزيز زفيري مع خراخر دقيقة متناثرة.
- **التدبير والعلاج:**
  - **العلاج داعم في المقام الأول:** ترطيب الأكسجين، شفط المفرزات الأنفية، وتأمين السوائل والتغذية.
  - لا يوصى بالستيرويدات أو موسعات القصبات بشكل روتيني لغياب فائدتها المثبتة.
  - **الوقاية:** عقار **Palivizumab** (جسم مضاد وحيد النسيلة ضد بروتين F لـ RSV) للخدج المعرضين لمخاطر عالية وأمراض القلب الخلقية.

---

### 🦠 السعال الديكي (Pertussis / Whooping Cough):
- **العامل المسبب:** عصيات **Bordetella pertussis** (سالبة غرام تنتج Pertussis toxin الذي يعطل بروتين Gi رافعاً مستويات cAMP).
- **المراحل السريرية الثلاث:**
  1. **المرحلة النزلية (Catarrhal Stage - 1-2 أسبوع):** أعراض رشح خفيف وهي المرحلة الأكثر عدوى.
  2. **المرحلة النوبية (Paroxysmal Stage - 2-6 أسابيع):** نوبات سعال تشنجي عنيف متلاحق يتبعه **شهيق عميق ذو صوت صياح ديك مرتفع (Inspiratory whoop)** وغالباً ينتهي بقيء بعد السعال (Post-tussive emesis).
  3. **مرحلة النقاهة (Convalescent Stage - عدة شهور):** تراجع تدريجي لنوبات السعال.
- **الفحوصات المخبرية:** **فرط لمفاويات شديد (Marked Lymphocytosis)** في تعداد الدم الكامل.
- **العلاج:** المضادات الحيوية الماكروليدية (**Azithromycin** أو Clarithromycin) لجميع المخالطين والطفل لتقليل انتشار العدوى.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'التهاب القصيبات الفيروسي عند الرضع و RSV' },
      { time: '03:40', seconds: 220, title: 'بروتوكول العلاج الداعم واستخدام باليفيزوماب' },
      { time: '07:15', seconds: 435, title: 'الخناق الفيروسي واستنشاق الإبينفرين الديكساميثازون' },
      { time: '11:00', seconds: 660, title: 'السعال الديكي ومراحله النزلية والنوبية' },
      { time: '15:20', seconds: 920, title: 'فرط اللمفاويات والعلاج بالماكروليدات واللقاح' },
    ],
    attachments: [
      {
        id: 'att_peds_04_pdf',
        title: 'دليل أمراض الصدر التنفسية للأطفال (Pediatric Respiratory Guide)',
        type: 'pdf',
        size: '1.7 MB',
        description: 'جداول تفرقة بين الأزيز والصرير وبروتوكول إدارة الربو الحاد والتهاب القصيبات.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_peds_04_1',
        question: 'رضيع يبلغ 4 أشهر يعاني من سيلان أنفي وسعال منذ 3 أيام، تطور اليوم إلى تسرع تنفس 65/min، وسحب وربي تحت الأضلاع، وأزيز زفيري مسموع. ما هو الركن العلاجي الأساسي المثبت علمياً؟',
        options: ['العلاج الداعم بالترطيب المستمر لغاز الأكسجين ونظافة مجرى الأنف والسوائل', 'إعطاء مضادات حيوية واسعة الطيف فموياً', 'إعطاء كورتيزون جهازي وريدياً', 'إعطاء مذيبات البلغم'],
        correctIndex: 0,
        explanation: 'التهاب القصيبات الفيروسي بـ RSV علاجه الأساسي داعم (Supportive care) بتأمين أكسجة جيدة وترطيب المفرزات وضمان التغذية وتجنب الأدوية غير الفعالة.',
      },
      {
        id: 'qq_peds_04_2',
        question: 'طفل يبلغ سنتين يعاني من نوبات سعال تشنجية متتالية تنتهي بشهيق صياحي قوي (Whoop) يعقبه قيء متكرر. أظهر تحليل الدم كريات بيضاء 35,000 مع 80% لمفاويات. ما هو التشخيص؟',
        options: ['السعال الديكي (Whooping cough / Pertussis)', 'التهاب لسان المزمار', 'الربو القصبي التأتبي', 'استنشاق جسم غريب في القصبات'],
        correctIndex: 0,
        explanation: 'السعال النوبي المتبوع بالشهيق الديكي والقيء بعد السعال مع فرط اللمفاويات البارز (Lymphocytosis) هو الوصف النموذجي للسعال الديكي بالبورديتيلا.',
      },
      {
        id: 'qq_peds_04_3',
        question: 'ما هو الدواء المفضل الموصى به لعلاج السعال الديكي في الأطفال والمخالطين للحد من انتشار البكتيريا؟',
        options: ['Azithromycin (ماكروليد)', 'Amoxicillin', 'Ceftriaxone', 'Gentamicin'],
        correctIndex: 0,
        explanation: 'الأزيثرومايسين (Azithromycin) هو العلاج المفضل للسعال الديكي ويقضي على البكتيريا من البلعوم الأنفي ويقلل فترة العدوى للمخالطين.',
      },
    ],
    createdAt: '2026-10-27T09:00:00Z',
  },

  // =========================================================================
  // 15. GENERAL SURGERY (Year 6)
  // =========================================================================
  {
    id: 'vid_surg_01',
    subjectId: 'general-surgery',
    chapterId: 'acute-abdomen',
    titleAr: 'البطن الحاد: التهاب الزائدة الدودية والتهاب المرارة الحاد',
    titleEn: 'Acute Abdomen: Appendicitis, Cholecystitis & Peritonitis',
    descriptionAr: 'العلامات السريرية لالتهاب الزائدة (McBurney, Rovsing, Psoas, Obturator)، مقياس ألفارادو، علامة مورفي والتهاب المرارة الحاد، وثقب الأحشاء والغاز الحر تحت الحجاب.',
    descriptionEn: 'Clinical examination of acute abdomen, Appendicitis maneuvers, Alvarado score, acute calculus cholecystitis vs cholangitis (Charcot triad), and perforated peptic ulcer.',
    provider: 'youtube',
    providerVideoId: 'plhSurg0001',
    thumbnailUrl: '/images/video-placeholders/surg-abdomen.svg',
    durationSeconds: 1510,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# جراحة البطن الحاد والالتهابات الإسعافية (Acute Abdomen)

### 🩺 التهاب الزائدة الدودية الحاد (Acute Appendicitis):
- **السبب الأكثر شيوعاً للانسداد:**
  - في البالغين: الحصاة البرازية (**Fecalith**).
  - في الأطفال والمراهقين: تضخم الجريبات اللمفاوية (Lymphoid hyperplasia) بعد عدوى فيروسية.
- **التسلسل الزمني للألم:**
  - يبدأ كألم حشوي غامض حول السرة (Periumbilical pain) متواسط بألياف C العصبية الودية T10.
  - مع امتداد الالتهاب للبريتوني الجداري بعد ساعات، ينحرف الألم بدقة إلى **الحفرة الحرقفية اليمنى (نقطة ماكبيرني McBurney's point)** ويصبح ألماً حاداً ومحدد الموضع.
- **المناورات السريرية الخاصة:**
  - **Rovsing Sign:** الضغط على الحفرة الحرقفية اليسرى يسبب ألماً في الحفرة الحرقفية اليمنى.
  - **Psoas Sign:** ألم عند بسط الفخذ الأيمن للخلف (يدل على زائدة خلف الأعور Retrocecal).
  - **Obturator Sign:** ألم عند ثني وتدوير الفخذ الأيمن للداخل (يدل على زائدة حوضية Pelvic).

---

### 🟢 التهاب المرارة الحاد (Acute Cholecystitis):
- **الآلية:** انحشار حصاة مرارية في القناة المرارية (Cystic duct) مسببة احتقاناً والتهاباً كيميائياً وجرثومياً في جدار المرارة.
- **علامة مورفي الإيجابية (Murphy's Sign):** توقف مفاجئ للشهيق العميق بسبب الألم الشديد عند ضغط أصابع الفاحص تحت الحافة الضلعية اليمنى أثناء الشهيق.
- **التشخيص التصويري:**
  - الفحص الأولي: **الموجات الصوتية (Ultrasound)** يظهر حصيات، وسماكة جدار المرارة > 4 mm، وسائل حول المرارة، وعلامة مورفي الصوتية.
  - الفحص الأكثر نوعية وحساسية: **المسح النووي HIDA scan** (غياب امتلاء المرارة بالمادة المشعة يؤكد انسداد القناة).
- **مقارنة مع التهاب الأقنية الصفراوية الصاعد (Ascending Cholangitis):**
  - **ثلاثي شاركو (Charcot Triad):** حمى شديدة مع عرواءات + يرقان انسدادي + ألم ربع علوي أيمن.
  - **خماسي رينولدز (Reynolds Pentad):** إضافة هبوط الضغط والتشوش الذهني (صدمة إنتانية تتطلب ERCP إسعافياً فوراً).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'التقييم الجراحي الأولي للبطن الحاد' },
      { time: '03:40', seconds: 220, title: 'التهاب الزائدة وتحول الألم وعلامات ماكبيرني' },
      { time: '07:30', seconds: 450, title: 'التهاب المرارة الحاد وعلامة مورفي والسونار' },
      { time: '11:45', seconds: 705, title: 'التهاب القنوات الصفراوية وثلاثي شاركو ERCP' },
      { time: '16:00', seconds: 960, title: 'ثقب القرحة الهضمية والهواء الحر تحت الحجاب' },
    ],
    attachments: [
      {
        id: 'att_surg_01_pdf',
        title: 'خريطة فحص وتشخيص البطن الحاد (Acute Abdomen Surgical Guide)',
        type: 'pdf',
        size: '2.2 MB',
        description: 'جداول التفرقة بين التهاب الزائدة والتهاب الردب والانسداد المعوي وثقب القرحة.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_surg_01_1',
        question: 'أثناء فحص مريض يشتبه بإصابته بالتهاب الزائدة الدودية، قام الجراح ببسط الفخذ الأيمن للمريض للخلف وهو مستلقٍ على جنبه الأيسر فأحدث ألماً حاداً (Psoas sign+). ما هو الموضع التشريحي المرجح للزائدة؟',
        options: ['زائدة متوضعة خلف الأعور (Retrocecal appendicitis)', 'زائدة متوضعة في الحوض', 'زائدة أمام اللفائفي', 'زائدة تحت الكبد'],
        correctIndex: 0,
        explanation: 'علامة بسط العضلة القطنية (Psoas sign) تؤكد احتكاك الزائدة الملتهبة مع العضلة القطنية الكبيرة وتدل على توضع خلف الأعور (Retrocecal).',
      },
      {
        id: 'qq_surg_01_2',
        question: 'مريض يعاني من حمى ورعشة مع يرقان انسدادي وألم شديد في الربع العلوي الأيمن من البطن (Charcot Triad). ما هو الإجراء الإسعافي الأفضل لإزالة الانسداد وتصريف القيح؟',
        options: ['تنظير القنوات الصفراوية والبنكرياس بالطريق الراجع (ERCP) وتصريف الحصاة', 'استئصال المرارة الجراحي المفتوح العاجل', 'إعطاء مسكنات فقط والمراقبة', 'بزل البريتون الاستقصائي'],
        correctIndex: 0,
        explanation: 'ثلاثي شاركو يشخص التهاب القنوات الصفراوية الصاعد الحاد (Acute cholangitis)، والتدبير الإسعافي الحاسم هو تفريغ الانسداد وتصريف الصديد عبر ERCP.',
      },
      {
        id: 'qq_surg_01_3',
        question: 'ما هي العلامة الإشعاعية الأكثر حساسية ووضوحاً في صورة الصدر البسيطة بوضعية الوقوف التي تؤكد حدوث ثقب في الأحشاء المجوفة مثل قرحة الاثني عشر؟',
        options: ['وجود غاز حر بشكل هلالي تحت الحجاب الحاجز (Free air under diaphragm)', 'تسمك جدار المعدة', 'انصباب الجنب الأيسر فقط', 'تضخم الكبد'],
        correctIndex: 0,
        explanation: 'تسرب الهواء من الحشا المثقوب يتصاعد لأعلى الصائم ويظهر كغاز حر هلالي تحت قباب الحجاب الحاجز (Pneumoperitoneum).',
      },
    ],
    createdAt: '2026-10-27T10:00:00Z',
  },
  {
    id: 'vid_surg_02',
    subjectId: 'general-surgery',
    chapterId: 'hernias',
    titleAr: 'الفتوق الجدارية: الإربية والفخذية والفتوق المختنقة الإسعافية',
    titleEn: 'Abdominal Wall Hernias: Inguinal, Femoral & Strangulated Hernia',
    descriptionAr: 'التشريح الجراحي للفتق الفخذي تحت الرباط الإربي، مخاطر الاختناق ونقص التروية في الفتق المختنق (Strangulated hernia)، وعمليات الإصلاح الشبكي Lichtenstein.',
    descriptionEn: 'Femoral canal boundaries, high strangulation risk in females, clinical signs of strangulation vs incarceration, and tension-free mesh repair.',
    provider: 'youtube',
    providerVideoId: 'plhSurg0002',
    thumbnailUrl: '/images/video-placeholders/surg-hernia.svg',
    durationSeconds: 1380,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# الفتوق الجدارية وحالات الاختناق الجراحي (Hernias)

### 🧱 الفتق الفخذي (Femoral Hernia):
- يبرز عبر **القناة الفخذية (Femoral canal)** تحت الرباط الإربي، وإنسياً للوريد الفخذي (Medial to Femoral Vein).
- حدوده: أمامياً الرباط الإربي، خلفياً رباط كوبر، إنسياً الرباط الثغري (Lacunar ligament)، ووحشياً الوريد الفخذي.
- أكثر شيوعاً بنسبة كبيرة لدى **النساء متعددات الولادات** بسبب اتساع الحوض.
- **الخطر الأكبر:** نظراً لضيق عنق القناة الفخذية وصلابة حدودها العظمية الليفية، يمتلك الفتق الفخذي **أعلى معدل لحدوث الاختناق والغنغرينا المعوية (Highest risk of strangulation)** مقارنة بجميع الفتوق، ولذلك يعتبر استطباباً جراحياً عاجلاً دائماً.

---

### 🚨 الفتق المحبوس مقابل المختنق (Incarcerated vs Strangulated):
1. **الفتق المحبوس (Incarcerated Hernia):**
   - كيس الفتق عالق ولا يمكن إرجاعه للبطن، ولكنه **يحتفظ بترويته الدموية الطبيعية**.
   - لا يوجد ألم شديد مستمر، ولا توجد علامات إنتان أو تغير لون الجلد.
2. **الفتق المختنق (Strangulated Hernia - حالة جراحية إسعافية):**
   - انضغاط الأوعية المغذية للمعي المحبوس مما يؤدي لنقص تروية ونخر وغنغرينا وانثقاب.
   - **المظاهر السريرية:**
     - ألم حاد ومفاجئ ومستمر في موضع الفتق.
     - كتلة الفتق متوترة ومؤلمة جداً باللمس (Exquisitely tender).
     - احمرار وسخونة وتغير لون الجلد فوق الفتق إلى الأرجواني أو الأزرق.
     - علامات انسداد معوي (قيء متكرر وانقطاع الغازات والبراز) مع حمى وتسرع نبض وارتفاع الكريات البيضاء.
   - **تحذير جراحي مطلق:** **يمنع محاولة رد الفتق يدوياً بالقوة (Never attempt forceful manual reduction)** خوفاً من رد معاء ميت ومثقوب لتجويف البطن وإحداث التهاب بريتوني صاعق.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'التشريح الجراحي للمغبن والقناة الفخذية' },
      { time: '03:40', seconds: 220, title: 'الفتق الفخذي وعلاقته بالوريد ورباط لاكونار' },
      { time: '07:30', seconds: 450, title: 'الفرق القاطع بين الحبس والاختناق الغنغريني' },
      { time: '11:20', seconds: 680, title: 'تحذير الرد اليدوي والتدخل الجراحي الإسعافي' },
      { time: '15:10', seconds: 910, title: 'تقنيات الإصلاح الشبكي بالمنظار TAPP و TEP' },
    ],
    attachments: [
      {
        id: 'att_surg_02_pdf',
        title: 'أطلس الفتوق الجدارية وعمليات الإصلاح (Hernia Repair Techniques)',
        type: 'pdf',
        size: '1.9 MB',
        description: 'مقارنة تشريحية للقناة الإربية والفخذية وخطوات جراحة ليختنشتاين والإصلاح بالمنظار.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_surg_02_1',
        question: 'سيدة مسنة تشكو من كتلة مؤلمة جداً أسفل الرباط الإربي وإنسي الأوعية الفخذية، مع تغير لون الجلد فوقها للأحمر القاتم وقيء مستمر. ما هو التشخيص؟',
        options: ['فتق فخذي مختنق (Strangulated Femoral Hernia)', 'فتق إربي مباشر حميد', 'التهاب وريدي خثاري في الوريد الصافن', 'خراج في العضلة القطنية'],
        correctIndex: 0,
        explanation: 'الكتلة المتوضعة أسفل الرباط الإربي مع ألم شديد وتغير لون الجلد وعلامات انسداد معوي تشخص فتقاً فخذياً مختنقاً يتطلب جراحة إسعافية.',
      },
      {
        id: 'qq_surg_02_2',
        question: 'لماذا يحظر الجراحون محاولة الرد اليدوي بقوة (Forceful manual reduction) لفتق إربي تظهر عليه علامات الاختناق وتغير اللون؟',
        options: ['خوفاً من إعادة جزء معوي متنخر أو مثقوب إلى داخل التجويف البطني مما يسبب التهاب بريتون صاعق', 'لأن المريض سيشعر بألم شديد فقط', 'لأن الفتق سيعود للبروز ثانية بعد دقائق', 'لأنه يسبب نزيفاً في الشريان الفخذي'],
        correctIndex: 0,
        explanation: 'رد الفتق المختنق قد يدفع عروة معوية متنخرة ميتة لتجويف البطن فتنفجر مسببة التهاب بريتون برازي وإنتاناً مميتاً (Reduction en masse).',
      },
      {
        id: 'qq_surg_02_3',
        question: 'ما هي الحدود الإنسية للقناة الفخذية (Femoral Canal) التي يتم شقها أحياناً لتحرير الفتق المختنق؟',
        options: ['الرباط الثغري (Lacunar Ligament of Gimbernat)', 'الوريد الفخذي', 'الرباط الإربي', 'الشريان الفخذي'],
        correctIndex: 0,
        explanation: 'الحد الإنسي للقناة الفخذية هو الرباط الثغري (Lacunar ligament)، والحد الوحشي هو الوريد الفخذي.',
      },
    ],
    createdAt: '2026-10-27T11:00:00Z',
  },
  {
    id: 'vid_surg_03',
    subjectId: 'general-surgery',
    chapterId: 'breast-endocrine-surgery',
    titleAr: 'كتل الثدي والتقييم الثلاثي وسرطان الثدي وتصنيف BI-RADS',
    titleEn: 'Breast Masses, Triple Assessment & Breast Cancer Staging',
    descriptionAr: 'التقييم الثلاثي للثدي (الفحص السريري، الماموجرام/السونار، الخزعة بالإبرة اللبية Core needle biopsy)، التفريق بين الورم الغدي الليفي وسرطان القنوات الغازي (IDC)، ومفهوم خزعة العقدة الخافرة (Sentinel lymph node).',
    descriptionEn: 'Triple assessment protocol, Fibroadenoma vs Invasive Ductal Carcinoma, BI-RADS scoring, ER/PR/HER2 molecular subtypes, and Sentinel lymph node biopsy.',
    provider: 'youtube',
    providerVideoId: 'plhSurg0003',
    thumbnailUrl: '/images/video-placeholders/surg-breast.svg',
    durationSeconds: 1490,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# جراحة أورام الثدي والتقييم الثلاثي المعتمد (Breast Surgery)

### 🎯 أركان التقييم الثلاثي لكتل الثدي (The Triple Assessment):
1. **الفحص السريري (Clinical Examination):** جس الكتلة وتحديد قوامها، حوافها، قابليتها للحركة، وجود سحب للجلد أو الحلمة، وفحص العقد الإبطية وفوق الترقوة.
2. **الفحص الشعاعي (Radiological Imaging):**
   - **الماموجرام (Mammography):** للسيدات فوق سن 35-40 سنة؛ يبحث عن تكلسات مجهرية شاذة (Microcalcifications) أو كتل غير منتظمة متشعبة.
   - **الموجات الصوتية (Ultrasound):** الخيار الأول للسيدات دون سن 35 سنة لكثافة نسيج الثدي، والتمييز بين الكيسة السائلة والكتلة الصلبة.
3. **الخزعة النسيجية (Histopathological Biopsy):**
   - **خزعة الإبرة اللبية (Core Needle Biopsy):** المعيار الذهبي لتشخيص السرطان وتحديد الغزو وتقييم المستقبلات الهرمونية (**ER, PR, HER2**).
   - لا ينصح بـ FNAC منفرداً لأنها لا تميز بين السرطان الغازي وغير الغازي في الموقع (DCIS).

---

### 🔬 مقارنة الكتل الشائعة:
- **الورم الغدي الليفي (Fibroadenoma):**
  - أشيع ورم حميد في الشابات (أقل من 30 سنة).
  - كتلة ملساء ومطاطية ومحددة الحواف جيداً ومتحركة بحرية فائقة تحت الأصابع (**فأرة الثدي Breast mouse**). لا ترتبط بخطر خباثة.
- **سرطان القنوات الغازي (Invasive Ductal Carcinoma - IDC):**
  - أشيع سرطان ثدي خبيث (80%).
  - كتلة صلبة كالحجر (Rock-hard)، غير منتظمة الحدود، ملتصقة بالأنسجة، قد تترافق مع تراجع الحلمة أو مظهر قشر البرتقال (**Peau d'orange**) الناتج عن انسداد الأوعية اللمفاوية بالورم.

---

### 🛡️ خزعة العقدة اللمفاوية الخافرة (Sentinel Lymph Node Biopsy - SLNB):
- العقدة الخافرة هي أول عقدة لمفاوية تستقبل النزح اللمفي المباشر من الورم.
- يتم تحديدها بحقن صبغة زرقاء (Methylene blue) أو مادة مشعة (Technetium-99) حول الورم.
- إذا كانت سلبية مجهرياً، **يُعفى المريض من تجريف العقد الإبطية الكامل**، مما يمنع حدوث الوذمة اللمفية المزمنة المؤلمة في الذراع (Lymphedema).`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'التقييم الثلاثي الذهبي لأي كتلة في الثدي' },
      { time: '03:40', seconds: 220, title: 'الورم الغدي الليفي وفأرة الثدي في الشابات' },
      { time: '07:30', seconds: 450, title: 'سرطان القنوات الغازي وعلامة قشر البرتقال' },
      { time: '11:15', seconds: 675, title: 'خزعة العقدة الخافرة والوقاية من وذمة الذراع' },
      { time: '15:20', seconds: 920, title: 'المستقبلات الهرمونية والتراستوزوماب والتاموكسيفين' },
    ],
    attachments: [
      {
        id: 'att_surg_03_pdf',
        title: 'دليل تصنيف BI-RADS وجراحة الثدي (Breast Cancer Guidelines)',
        type: 'pdf',
        size: '2.0 MB',
        description: 'مخطط تصنيف الماموجرام ومسارات العلاج الكيماوي والهرموني والموجه لسرطان الثدي.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_surg_03_1',
        question: 'فتاة تبلغ 22 عاماً لاحظت كتلة في ثديها الأيمن. أظهر الفحص كتلة دائرية صلبة مطاطية ملساء ومتحركة للغاية بحرية تحت الجلد دون التصاق. ما هو التشخيص المرجح؟',
        options: ['الورم الغدي الليفي (Fibroadenoma)', 'سرطان القنوات الغازي', 'خراج الثدي القيحي', 'كيسة زيتية رضحية'],
        correctIndex: 0,
        explanation: 'الكتلة الملساء المطاطية عالية الحركة (Breast mouse) في الشابات هي الوصف الكلاسيكي للورم الغدي الليفي الحميد (Fibroadenoma).',
      },
      {
        id: 'qq_surg_03_2',
        question: 'ما هي الفائدة الجراحية الأهم لإجراء خزعة العقدة الخافرة (Sentinel Lymph Node Biopsy) في سرطان الثدي المبكر؟',
        options: ['تجنب التجريف الكامل للعقد الإبطية والوقاية من وذمة الذراع اللمفية (Lymphedema)', 'استئصال كامل الورم دون جراحة ثدي', 'تحديد نوع الطفرة الجينية BRCA', 'معرفة نسبة الهيموجلوبين'],
        correctIndex: 0,
        explanation: 'خزعة العقدة الخافرة تفحص أول عقدة نازحة؛ وإذا كانت سليمة تعفي المريضة من تجريف الإبط وتمنع الوذمة اللمفية المزمنة في الذراع.',
      },
      {
        id: 'qq_surg_03_3',
        question: 'ما هو السبب الإمراضي المباشر لحدوث مظهر قشر البرتقال (Peau d\'orange) على جلد الثدي المصاب بالسرطان؟',
        options: ['انسداد الأوعية اللمفاوية الجلدية بالخلايا السرطانية مما يسبب وذمة حول بصيلات الشعر', 'عدوى بكتيرية ثانوية في الأدمة', 'ترسب الكالسيوم تحت الجلد', 'انكماش العضلة الصدرية الكبيرة'],
        correctIndex: 0,
        explanation: 'مظهر قشر البرتقال ينجم عن انسداد اللمف السطحي بالأورام مما يسبب وذمة في الأدمة وتوتر الأربطة المعلقة مسبباً انخفاض مسام بصيلات الشعر كقشر البرتقال.',
      },
    ],
    createdAt: '2026-10-27T12:00:00Z',
  },
  {
    id: 'vid_surg_04',
    subjectId: 'general-surgery',
    chapterId: 'trauma-burns',
    titleAr: 'بروتوكول دعم الحياة المتقدم للإصابات الحادة (ATLS Protocol)',
    titleEn: 'Advanced Trauma Life Support: ABCDE Primary Survey & Hemorrhagic Shock',
    descriptionAr: 'المسح الأولي السريع (مجرى الهواء، التنفس واسترواح الصدر الضاغط، الدوران وصدمة النزيف، والعجز العصبي)، واستقصاء FAST، وتدبير الصدمة النزفية بنقل الدم المتوازن (1:1:1).',
    descriptionEn: 'ATLS primary survey ABCDE, Tension pneumothorax needle decompression, E-FAST ultrasound, classes of hemorrhagic shock, and balanced MTP transfusion (1:1:1).',
    provider: 'youtube',
    providerVideoId: 'plhSurg0004',
    thumbnailUrl: '/images/video-placeholders/surg-trauma.svg',
    durationSeconds: 1560,
    displayOrder: 4,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# بروتوكول دعم الحياة المتقدم للإصابات الرضحية (ATLS Protocol)

### 🚑 المسح الأولي للإصابات (The Primary Survey - ABCDE):
1. **A - Airway with Cervical Spine Protection:**
   - تأمين مجرى الهواء مع **تثبيت الفقرات العنقية بالياقة الصلبة والمحاذاة اليدوية**.
   - إذا كان المريض فاقداً للوعي (GCS ≤ 8)، يجب وضع أنبوب رغامي فوري للتنبيب.
2. **B - Breathing and Ventilation:**
   - تشخيص وعلاج الحالات المهددة للحياة فوراً:
     - **استرواح الصدر الضاغط (Tension Pneumothorax):** هبوط ضغط، غياب أصوات التنفس في جهة واحدة، انزياح الرغامى للجهة المقابلة، وانتفاخ أوردة الرقبة. التدبير الفوري: **إدخال إبرة واسعة فوراً في الورب الثاني على خط منتصف الترقوة** (أو الورب الخامس على خط منتصف الإبط) دون انتظار تصوير الأشعة.
     - استرواح الصدر المفتوح، الصدر السائب (Flail chest)، وتدمي الصدر الواسع.
3. **C - Circulation with Hemorrhage Control:**
   - السيطرة على النزف الخارجي بالضغط المباشر.
   - البحث عن مصادر النزف الباطن الكبرى (الصدر، البطن والحوض، العظام الطويلة، والشارع).
   - إجراء **سونار الإصابات السريع (E-FAST)** للكشف عن السوائل في التامور والبطن والحوض.
   - بروتوكول نقل الدم الضخم: استخدام **نسبة متوازنة 1:1:1** (كريات دم حمراء مكدسة : بلازما طازجة مجمدة : صفائح دموية) مع حمض الترانيكساميك (Tranexamic Acid) في أول 3 ساعات.
4. **D - Disability (Neurological Evaluation):**
   - تقييم مقياس غلاسكو للغيبوبة (GCS) وتفاعل الحدقات للضوء.
5. **E - Exposure & Environmental Control:**
   - تجريد المريض كاملاً لفحص كامل الجسم مع **التدفئة الفعالة لمنع انخفاض حرارة الجسم (Hypothermia)**.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'فلسفة بروتوكول ATLS والأولويات المنقذة للحياة' },
      { time: '03:40', seconds: 220, title: 'مجرى الهواء وتثبيت العنق وقاعدة GCS 8' },
      { time: '07:30', seconds: 450, title: 'استرواح الصدر الضاغط وإبرة تخفيف الضغط الطارئة' },
      { time: '11:15', seconds: 675, title: 'سونار FAST وتصنيف الصدمة النزفية 1 إلى 4' },
      { time: '16:00', seconds: 960, title: 'بروتوكول نقل الدم المتوازن 1:1:1 وحمض TXA' },
    ],
    attachments: [
      {
        id: 'att_surg_04_pdf',
        title: 'دليل بروتوكول ATLS للإصابات الطارئة (Trauma Resuscitation Pocket Guide)',
        type: 'pdf',
        size: '2.5 MB',
        description: 'مخطط خطوات المسح الأولي والثانوي وتصنيف صدمة النزف ومعايير نقل الدم الضخم.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_surg_04_1',
        question: 'مصاب في حادث سير يعاني من هبوط ضغط حاد 70/40، وتسرع نبض، وغياب تام لأصوات التنفس في الصدر الأيمن مع انحراف الرغامى نحو اليسار وتوسع أوردة العنق. ما هو التدخل الإسعافي الفوري الصحيح؟',
        options: ['إدخال إبرة تخفيف ضغط واسعة في جدار الصدر فوراً دون انتظار صورة الأشعة', 'إرسال المريض لعمل أشعة مقطعية عاجلة للصدر', 'إعطاء 2 لتر سوائل ملحية وريدية', 'بزل التامور بالإبرة'],
        correctIndex: 0,
        explanation: 'هذا استرواح صدر ضاغط (Tension Pneumothorax) مهدد للحياة يضغط على القلب والوريد الأجوف؛ تشخيصه سريري بحت وتدبيره فك الضغط بالإبرة فوراً قبل التصوير الشعاعي.',
      },
      {
        id: 'qq_surg_04_2',
        question: 'في بروتوكول نقل الدم الضخم (Massive Transfusion Protocol) لمريض يعاني من نزف رضي حاد، ما هي النسبة الموصى بها لمكونات الدم لتقليل الوفيات ومنع اعتلال التخثر؟',
        options: ['1:1:1 (كريات دم حمراء : بلازما طازجة مجمدة : صفائح دموية)', '4:1:0 (كريات دم فقط مع محلول ملحي)', 'فقط بلازما مجمدة', 'صفائح دموية منفردة'],
        correctIndex: 0,
        explanation: 'البروتوكول المتوازن 1:1:1 (Red blood cells : FFP : Platelets) يحاكي الدم الكامل ويمنع اعتلال التخثر بالتخفيف وانخفاض الحرارة.',
      },
      {
        id: 'qq_surg_04_3',
        question: 'في المسح الأولي للإصابات (Primary Survey)، متى يجب اتخاذ قرار التنبيب الرغامي النهائي الفوري (Definitive Airway) لحماية مجرى الهواء بناءً على مقياس غلاسكو للغيبوبة؟',
        options: ['عندما يكون مقياس غلاسكو GCS ≤ 8', 'عندما يكون GCS = 12', 'عندما يكون GCS = 14', 'لا يعتمد التنبيب على مقياس غلاسكو'],
        correctIndex: 0,
        explanation: 'القاعدة الذهبية في ATLS هي: "GCS of 8 or less, intubate" لحماية مجرى التنفس من الطموح الرئوي ونقص الأكسجة.',
      },
    ],
    createdAt: '2026-10-27T13:00:00Z',
  },

  // =========================================================================
  // 16. INTERNAL MEDICINE (Year 6)
  // =========================================================================
  {
    id: 'vid_med_01',
    subjectId: 'internal-medicine',
    chapterId: 'cardiology',
    titleAr: 'متلازمات الشريان التاجي الحادة وقراءة رسم القلب الإسعافي',
    titleEn: 'Acute Coronary Syndromes: STEMI, NSTEMI & ECG Localization',
    descriptionAr: 'التفريق بين الذبحة غير المستقرة و NSTEMI و STEMI، قراءة ارتفاع مقطع ST وتحديد الشريان المصاب، علاج الدقائق الذهبية (MONA-BAPS والقسطرة الأولية PCI).',
    descriptionEn: 'STEMI vs NSTEMI vs Unstable Angina, ECG lead localization of infarction, emergent primary PCI protocol (door-to-balloon <90 min), and Dual Antiplatelet Therapy.',
    provider: 'youtube',
    providerVideoId: 'plhCard0001',
    thumbnailUrl: '/images/video-placeholders/med-ecg.svg',
    durationSeconds: 1590,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# متلازمات الشريان التاجي الحادة (Acute Coronary Syndromes - ACS)

### 🫀 تصنيف متلازمات الشريان التاجي الحادة:
1. **الذبحة غير المستقرة (Unstable Angina):**
   - ألم صدري خناقي يحدث أثناء الراحة أو يزداد شدة وتكراراً.
   - رسم القلب: قد يظهر انخفاض في مقطع ST أو انقلاب موجة T، أو يكون طبيعياً.
   - **إنزيمات القلب (Troponin I/T):** **سلبية تماماً (لا يوجد نخر عضلي)**.
2. **احتشاء غير مرتفع مقطع ST (NSTEMI):**
   - ألم صدري مماثل مع انخفاض ST أو انقلاب موجة T.
   - **إنزيمات القلب (Troponin):** **إيجابية ومرتفعة (يوجد نخر عضلي قلبي)**.
3. **احتشاء مرتفع مقطع ST (STEMI):**
   - انسداد شرياني تاجي تام بجلطة صلبة.
   - رسم القلب: **ارتفاع مقطع ST ≥ 1 mm في مسريين متجاورين** (أو ≥ 2 mm في V2-V3)، أو ظهور إحصار فرع الحزمة الأيسر جديد (New LBBB).
   - إنزيمات القلب مرتفعة.

---

### 📈 تحديد موقع الجلطة الشريانية برسم القلب (ECG Localization):
- **الاحتشاء السفلي (Inferior MI):**
  - المساري: **II, III, aVF**.
  - الشريان المسؤول: **Right Coronary Artery (RCA)**.
  - قد يرافقه بطء قلب أو إحصار أذيني بطيني (AV block) واحتشاء بطين أيمن (يتطلب تجنب النترات لتجنب هبوط الضغط الحاد).
- **الاحتشاء الأمامي والحاجزي (Anterior / Septal MI):**
  - المساري: **V1, V2 (Septal)** و **V3, V4 (Anterior)**.
  - الشريان المسؤول: **Left Anterior Descending (LAD)**.
- **الاحتشاء الوحشي (Lateral MI):**
  - المساري: **I, aVL, V5, V6**.
  - الشريان المسؤول: **Left Circumflex (LCx)**.

---

### ⏱️ بروتوكول التدبير الإسعافي لـ STEMI:
- **العلاج الدوائي الأولي:** أسبرين مضغ 300 mg + مضاد مستقبلات P2Y12 (Ticagrelor أو Clopidogrel) + الهيبارين.
- **إعادة التروية الإسعافية (Reperfusion Strategy):**
  - **القسطرة التداخلية الأولية (Primary PCI):** الخيار الذهبي الأول؛ يجب فتح الشريان بالبالون خلال **أقل من 90 دقيقة** من وصول المستشفى (Door-to-Balloon time < 90 min).
  - **حالات الخثرة (Fibrinolysis / Alteplase):** إذا تعذر نقل المريض لمركز قسطرة خلال 120 دقيقة، يعطى مذيب الخثرة خلال **30 دقيقة** من الوصول ما لم توجد موانع نزفية مطلقة.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'التفريق السريري والإنزيمي بين STEMI و NSTEMI' },
      { time: '03:40', seconds: 220, title: 'قراءة ارتفاع ST وتحديد الشريان التاجي المصاب' },
      { time: '07:30', seconds: 450, title: 'احتشاء الجدار السفلي واحتشاء البطين الأيمن والنترات' },
      { time: '11:15', seconds: 675, title: 'الدقائق الذهبية وقسطرة PCI في أول 90 دقيقة' },
      { time: '16:00', seconds: 960, title: 'الأدوية المزدوجة المضادة للصفائح ومثبطات بيتا والستاتينات' },
    ],
    attachments: [
      {
        id: 'att_med_01_pdf',
        title: 'دليل قراءة رسم القلب وتدبير STEMI الإسعافي (ECG & STEMI Pocket Card)',
        type: 'pdf',
        size: '2.3 MB',
        description: 'بطاقة مرجعية سريعة لربط مساري رسم القلب بالشرايين التاجية وموانع مذيبات الجلطة.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_med_01_1',
        question: 'رسم قلب لمريض يعاني من ألم صدري ضاغط أظهر ارتفاعاً واضحاً في مقطع ST في المساري II و III و aVF. ما هو الشريان التاجي الأكثر احتمالاً للانسداد؟',
        options: ['Right Coronary Artery (RCA)', 'Left Anterior Descending (LAD)', 'Left Circumflex (LCx)', 'Left Main Artery'],
        correctIndex: 0,
        explanation: 'المساري II و III و aVF تنظر للوجه السفلي للقلب (Inferior wall) الذي يتغذى كلاسيكياً من الشريان التاجي الأيمن (RCA).',
      },
      {
        id: 'qq_med_01_2',
        question: 'ما هو الوقت الزمني القياسي المستهدف (Door-to-Balloon time) لإجراء القسطرة التداخلية الأولية (Primary PCI) لمريض STEMI منذ دخوله باب المستشفى؟',
        options: ['أقل من 90 دقيقة (< 90 minutes)', 'أقل من 4 ساعات', 'خلال 24 ساعة', 'أقل من 12 ساعة'],
        correctIndex: 0,
        explanation: 'التوصيات العالمية تحدد زمن الدخول إلى نفخ البالون (Door-to-balloon time) بأقل من 90 دقيقة لإنقاذ عضلة القلب من التنخر الدائم.',
      },
      {
        id: 'qq_med_01_3',
        question: 'لماذا يحظر إعطاء مركبات النترات (Nitroglycerin) لمريض يعاني من احتشاء الجدار السفلي المترافق مع احتشاء البطين الأيمن؟',
        options: ['لأن النترات توسع الأوردة وتخفض الحمل القبلي (Preload) مما يسبب هبوطاً كارثياً في النتاج القلبي وضغط الدم', 'لأنها تسبب تسارع القلب الحاد', 'لأنها تزيد حجم الجلطة', 'لأنها تتداخل مع الأسبرين'],
        correctIndex: 0,
        explanation: 'البطين الأيمن المحتشي يعتمد كلياً على الحمل القبلي (Preload) لضخ الدم عبر الرئتين؛ توسيع الأوردة بالنترات يلغي الحمل القبلي ويحدث هبوط ضغط صاعق.',
      },
    ],
    createdAt: '2026-10-27T14:00:00Z',
  },
  {
    id: 'vid_med_02',
    subjectId: 'internal-medicine',
    chapterId: 'pulmonology',
    titleAr: 'ذات الرئة المكتسبة من المجتمع ومقياس CURB-65 والانصمام الرئوي',
    titleEn: 'Community-Acquired Pneumonia, CURB-65 & Pulmonary Embolism',
    descriptionAr: 'معايير تقييم شدة ذات الرئة بمقياس CURB-65، بروتوكولات الصادات الحيوية الخارجية والاستشفائية، وعلامات الانصمام الرئوي وتدبيره بمضادات التخثر الحديثة (NOACs).',
    descriptionEn: 'CURB-65 clinical prediction rule, CAP empiric antibiotic regimens, Pulmonary Embolism Wells criteria, D-dimer, and CT Pulmonary Angiography.',
    provider: 'youtube',
    providerVideoId: 'plhCard0002',
    thumbnailUrl: '/images/video-placeholders/med-pneumonia.svg',
    durationSeconds: 1470,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# أمراض الرئة الإسعافية: ذات الرئة والانصمام الرئوي (Pulmonology)

### 🫁 مقياس CURB-65 لتقييم شدة ذات الرئة (Pneumonia Severity):
- يُمنح المريض نقطة واحدة لكل معيار:
  - **C:** **C**onfusion (تشوش ذهني جديد).
  - **U:** **U**rea (نيتروجين اليوريا في الدم > 19 mg/dL أو يوريا > 7 mmol/L).
  - **R:** **R**espiratory rate (معدل التنفس ≥ 30/min).
  - **B:** **B**lood pressure (ضغط دم انقباضي < 90 أو انبساطي ≤ 60 mmHg).
  - **65:** العمر ≥ 65 سنة.
- **التوجيه السريري:**
  - **النتيجة 0-1:** خطورة منخفضة؛ علاج منزلي فموي (Amoxicillin أو Macrolide).
  - **النتيجة 2:** خطورة متوسطة؛ تنويم في الجناح العام للمستشفى.
  - **النتيجة 3-5:** خطورة عالية جداً؛ تنويم استشفائي فوري مع النظر في دخول العناية المركزة (ICU).

---

### 🩸 الانصمام الرئوي الحاد (Acute Pulmonary Embolism - PE):
- **المصدر الأكثر شيوعاً (95%):** خثار الأوردة العميقة في الفخذ والحوض (DVT).
- **المظاهر السريرية:** ضيق تنفس مفاجئ، ألم صدري جنبي يزداد بالشهيق، وتسرع النبض والتنفس مع نقص أكسجة في دم شرياني طبيعي الأشعة (Normal CXR with hypoxemia).
- **الخوارزمية التشخيصية:**
  - تقييم احتمالية ويلز (**Wells Score**).
  - احتمال منخفض: قياس **D-dimer** (قيمة تنبؤية سلبية عالية؛ إذا كان سلبياً ينفي الانصمام).
  - احتمال متوسط أو مرتفع: تصوير شرايين الرئة الطبقي المحوسب (**CT Pulmonary Angiography - CTPA**) وهو المعيار الذهبي المعتمد.
- **العلاج:**
  - المريض المستقر ديناميكياً: مضادات التخثر الفموية المباشرة (**DOACs مثل Apixaban أو Rivaroxaban**) أو هيبارين منخفض الوزن الجزيئي.
  - المريض غير المستقر ديناميكياً (Massive PE مع هبوط ضغط صدمي): **مذيب الخثرة الوريدي الفوري (Thrombolysis - tPA)**.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'ذات الرئة المكتسبة من المجتمع والجراثيم الشائعة' },
      { time: '03:40', seconds: 220, title: 'مقياس CURB-65 وقرار التنويم في العناية المركزة' },
      { time: '07:30', seconds: 450, title: 'البروتوكولات التجريبية للمضادات الحيوية' },
      { time: '11:15', seconds: 675, title: 'الانصمام الرئوي ومقياس ويلز والـ D-dimer' },
      { time: '15:20', seconds: 920, title: 'الأشعة المقطعية للشرايين الرئوية CTPA ومذيبات التخثر' },
    ],
    attachments: [
      {
        id: 'att_med_02_pdf',
        title: 'خوارزمية تشخيص وتدبير الانصمام الرئوي وذات الرئة (PE & CAP Flowchart)',
        type: 'pdf',
        size: '1.8 MB',
        description: 'مخطط اتخاذ القرار لمقياس CURB-65 ومعايير ويلز واستخدام مضادات التخثر الحديثة DOACs.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_med_02_1',
        question: 'مريض يبلغ 68 عاماً مصاب بذات رئة حادة، واعي ومتنبه، نبضه 95، تنفسه 22/min، ضغطه 125/80، واليوريا في دمه طبيعية. كم هي درجة مقياس CURB-65 وما هو القرار الأنسب؟',
        options: ['درجة واحدة (بسبب السن ≥ 65) ويمكن علاجه بأمان في المنزل بالمضادات الحيوية الفموية', '3 درجات ويتطلب عناية مركزة فورية', '4 درجات ويتطلب غسيل كلى', 'صفر تماماً'],
        correctIndex: 0,
        explanation: 'المريض حصل على نقطة واحدة فقط بسبب العمر (68 سنة) وباقي المعايير سليمة، ومجموع نقطة 1 يعني خطورة منخفضة تسمح بالعلاج في المنزل.',
      },
      {
        id: 'qq_med_02_2',
        question: 'ما هو الفحص التصويري المفضل ذو المعيار الذهبي لتأكيد تشخيص الانصمام الرئوي الحاد (PE) في مريض مستقر ديناميكياً؟',
        options: ['CT Pulmonary Angiography (الأشعة المقطعية متعددة المقاطع للشرايين الرئوية)', 'أشعة الصدر البسيطة', 'الموجات فوق الصوتية للبطن', 'تخطيط صدى القلب'],
        correctIndex: 0,
        explanation: 'الأشعة المقطعية الوعائية للشرايين الرئوية (CTPA) هي الفحص التشخيصي الأول والمعتمد لتأكيد وجود الجلطة في الشرايين الرئوية.',
      },
      {
        id: 'qq_med_02_3',
        question: 'مريضة بعد جراحة عظام أصيبت بانصمام رئوي كتلي صاعق (Massive PE) مع هبوط حاد في ضغط الدم 65/40 وصدمة انسدادية. ما هو العلاج الإسعافي الأنسب؟',
        options: ['مذيبات الخثرة الوريدية الفورية (Systemic Thrombolysis مثل tPA)', 'الأسبرين فقط', 'علاج داعم بالسوائل الوريدية والانتظار', 'المضادات الحيوية الوريدية'],
        correctIndex: 0,
        explanation: 'الانصمام الرئوي المصحوب بهبوط ضغط دموي وصدمة (Massive PE) يستدعي إذابة الجلطة فوراً بحالّات الفبرين (Systemic Thrombolysis) لإنقاذ حياة المريض.',
      },
    ],
    createdAt: '2026-10-27T15:00:00Z',
  },
  {
    id: 'vid_med_03',
    subjectId: 'internal-medicine',
    chapterId: 'nephrology',
    titleAr: 'القصور الكلوي الحاد وتصنيف KDIGO واضطرابات الكهارل',
    titleEn: 'Acute Kidney Injury (KDIGO) & Electrolyte Emergencies',
    descriptionAr: 'التفريق بين القصور قبل الكلوي والكلوي وبعد الكلوي ونسبة BUN:Cr وجزء إفراز الصوديوم (FeNa)، علاج طوارئ فرط البوتاسيوم في رسم القلب، وتصحيح الصوديوم.',
    descriptionEn: 'Prerenal vs Intrinsic vs Postrenal AKI, FeNa and urine osmolality, Hyperkalemia emergent stabilization (Calcium gluconate, Insulin, Albuterol), and Hyponatremia.',
    provider: 'youtube',
    providerVideoId: 'plhMed00003',
    thumbnailUrl: '/images/video-placeholders/med-renal.svg',
    durationSeconds: 1530,
    displayOrder: 3,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# القصور الكلوي الحاد واضطرابات الكهارل الإسعافية (Nephrology)

### 🧪 أنماط القصور الكلوي الحاد (Acute Kidney Injury - AKI):
| المعيار المخبري | القصور قبل الكلوي (Prerenal Azotemia) | النخر الأنبوبي الحاد (Intrinsic ATN) |
|---|---|---|
| **الآلية الرئيسية** | نقص التروية والضغط الدموي الساقط | تلف نسيجي مباشر في الخلايا الأنبوبية بالسموم أو نقص التروية الممتد |
| **نسبة BUN / Creatinine** | **مرتفعة جداً (> 20:1)** | **منخفضة (< 15:1)** |
| **جزء إفراز الصوديوم (FeNa)** | **منخفض (< 1%)** (الكلية سليمة وتعيد امتصاص الصوديوم بشراهة) | **مرتفع (> 2%)** (الأنابيب التالفة عاجزة عن إعادة الامتصاص) |
| **أسمولية البول (Urine Osmolality)** | **مركزة (> 500 mOsm/kg)** | **مخففة ومتساوية مع البلازما (~ 300 mOsm/kg)** |
| **راسب البول المجهري** | أسطوانات شفافة طبيعية (Hyaline casts) | **أسطوانات حبيبية بنية وحلية كالوحل (Muddy brown granular casts)** |

---

### ⚡ طوارئ فرط بوتاسيوم الدم (Hyperkalemia Protocol):
- **تغيرات رسم القلب حسب الشدة:**
  1. موجات T خيمية حادة مرتفعة (**Peaked T waves**).
  2. تطاول مقطع PR وتسطح موجة P.
  3. اتساع معقد QRS وتحوله لموجة جيبية متصلة (**Sine wave pattern**) تعقبها رجفان وتوقف القلب.
- **بروتوكول العلاج الإسعافي الثلاثي:**
  1. **تثبيت غشاء الخلية العضلية القلبية فوراً:** **Calcium Gluconate 10%** وريدياً (لا يخفض مستوى البوتاسيوم ولكنه يحمي القلب من الرجفان القاتل).
  2. **تحويل البوتاسيوم لداخل الخلايا سريعاً:** إنسولين نظامي + جلوكوز 10% وريدياً، بالإضافة إلى رذاذ البوتامول (Albuterol) وبيكربونات الصوديوم.
  3. **طرح البوتاسيوم وإخراجه من الجسم نهائياً:** مدرات العروة (Furosemide)، مبادلات الكاتيونات المعوية، أو **غسيل الكلى الإسعافي (Emergency Hemodialysis)** في الحالات الشديدة غير المستجيبة.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'معايير KDIGO لتعريف القصور الكلوي الحاد' },
      { time: '03:40', seconds: 220, title: 'المقارنة المخبرية بين القصور قبل الكلوي والنخر الأنبوبي' },
      { time: '07:30', seconds: 450, title: 'أسطوانات البول البنية الحبيبية وسموم الأدوية' },
      { time: '11:15', seconds: 675, title: 'فرط البوتاسيوم في رسم القلب وموجة Sine Wave' },
      { time: '15:40', seconds: 940, title: 'بروتوكول غلوكونات الكالسيوم والإنسولين وغسيل الكلى' },
    ],
    attachments: [
      {
        id: 'att_med_03_pdf',
        title: 'بروتوكول طوارئ الكهارل والقصور الكلوي (Electrolyte Emergencies Guide)',
        type: 'pdf',
        size: '1.9 MB',
        description: 'دليل حساب FeNa وتدبير فرط البوتاسيوم وهبوط الصوديوم وتجنب انحلال الميالين الجسري.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_med_03_1',
        question: 'مريض مصاب بفشل كلوي حاد، أظهر رسم القلب موجات T خيمية حادة ومرتفعة جداً مع اتساع QRS وبوتاسيوم 7.2 mEq/L. ما هو الدواء الأول الإلزامي إعطاؤه لحماية القلب فوراً؟',
        options: ['Calcium Gluconate 10% وريدياً لتثبيت الغشاء القلبي', 'حقن الأنسولين السريع مع الجلوكوز', 'إعطاء أقراص بيكربونات الصوديوم', 'إعطاء دواء فيروسيميد بالوريد'],
        correctIndex: 0,
        explanation: 'غلوكونات الكالسيوم هي الخطوة الأولى الإلزامية التي تحمي القلب من توقف النبض الحاد برفع عتبة جهد الفعل وتثبيت استقرار الغشاء القلبي.',
      },
      {
        id: 'qq_med_03_2',
        question: 'ما هو المكتشف المجهري المميز جداً في فحص رواسب البول لمريض يعاني من النخر الأنبوبي الحاد (Acute Tubular Necrosis - ATN)؟',
        options: ['أسطوانات حبيبية بنية وحلية (Muddy brown granular casts)', 'أسطوانات خلايا الدم الحمراء', 'أسطوانات شمعية عديمة اللون', 'أسطوانات خلايا الدم البيضاء'],
        correctIndex: 0,
        explanation: 'الأسطوانات الحبيبية ذات اللون البني الطيني الموحل (Muddy brown casts) تتكون من بقايا الخلايا الأنبوبية المتنخرة وتميز الـ ATN.',
      },
      {
        id: 'qq_med_03_3',
        question: 'لماذا يجب تجنب التصحيح فائق السرعة لنقص الصوديوم الشديد المزمن (Chronic Severe Hyponatremia)؟',
        options: ['لتجنب حدوث متلازمة انحلال الميالين الجسري المركزي (Osmotic Demyelination Syndrome)', 'لتجنب حدوث وذمة دماغية حادة', 'لتجنب النزيف المعوي', 'لتجنب ارتفاع ضغط العين'],
        correctIndex: 0,
        explanation: 'رفع الصوديوم أسرع من 8-10 mEq/L في اليوم يسحب الماء بسرعة من خلايا الدماغ مسبباً انكماشها وانحلال الميالين الجسري (CPM) وشللاً رباعياً لا رجعة فيه.',
      },
    ],
    createdAt: '2026-10-27T16:00:00Z',
  },
  {
    id: 'vid_med_04',
    subjectId: 'internal-medicine',
    chapterId: 'hepatology-git',
    titleAr: 'النزيف الهضمي العلوي ودوالي المريء واعتلال الدماغ الكبدي',
    titleEn: 'Upper GI Bleeding, Esophageal Varices & Hepatic Encephalopathy',
    descriptionAr: 'التفريق بين القرحة الهضمية ودوالي المريء، التدبير الدوائي للإفرازات التضيقية بالـ Octreotide والربط بالمنظار، ومحفزات الغيبوبة الكبدية ودور اللاكتولوز والريفاكسيمين.',
    descriptionEn: 'Peptic ulcer vs Variceal bleeding, Octreotide and endoscopic band ligation, Glasgow-Blatchford score, Hepatic encephalopathy triggers, and Lactulose/Rifaximin therapy.',
    provider: 'youtube',
    providerVideoId: 'plhMed00004',
    thumbnailUrl: '/images/video-placeholders/med-gi.svg',
    durationSeconds: 1510,
    displayOrder: 4,
    isFreePreview: false,
    isPublished: true,
    isPlaceholder: false,
    lectureNotes: `# النزيف الهضمي العلوي ومضاعفات تشمع الكبد (Gastroenterology)

### 🩸 نزيف الجهاز الهضمي العلوي (Upper GI Bleeding):
- يقع النزيف فوق **رباط ترايتز (Ligament of Treitz)** عند ملتقى الاثني عشر بالصائم.
- يظهر بـ **قيء دموي (Hematemesis)** أو براز أسود قطاراني كريه الرائحة (**Melena**).
- **الإنعاش الأولي:**
  - تركيب قسطرتين وريديتين واسعتين (16-18 Gauge) وبدء السوائل ونقل الدم بهدف هيموجلوبين ~ 7-8 g/dL (تجنب فرط نقل الدم في الدوالي لمنع ارتفاع الضغط البابي).
  - مثبطات مضخة البروتون وريدياً بجرعة عالية (IV PPI bolus + infusion).
- **تدبير نزيف دوالي المريء (Variceal Bleeding):**
  1. إعطاء مضاهئات السوماتوستاتين (**Octreotide**) لتقبيض الأوعية الحشوية وخفض الضغط البابي.
  2. المضادات الحيوية الوقائية (Ceftriaxone) للوقاية من التهاب البريتون الجرثومي التلقائي (SBP).
  3. **تنظير هضمي علوي إسعافي (EGD):** إجراء **ربط الدوالي بالحلقات المطاطية (Endoscopic Band Ligation)** وهو المعيار الذهبي.
  4. في حال فشل السيطرة: بالون بلاكمور أو تركيب دعامة التحويلة البابية الجهازية داخل الكبد (**TIPS**).

---

### 🧠 اعتلال الدماغ الكبدي (Hepatic Encephalopathy):
- تراكم مركب **الأمونيا (Ammonia)** والمواد السامة العصبية بسبب عجز الكبد المتشمع عن استقلابها ومرورها عبر التحويلات البابية الجهازية للدماغ.
- **العلامة السريرية المميزة:** **الرعاش الخافق (Asterixis / Flapping tremor)** عند بسط اليدين للأمام.
- **المحفزات الشائعة (Precipitating Factors):** الإمساك، النزف الهضمي (هضم بروتينات الدم يزيد الأمونيا)، العدوى والإنتان، نقص البوتاسيوم والقلاء الأيضي، واستخدام المهدئات.
- **العلاج الدوائي:**
  1. **اللاكتولوز (Lactulose):** سكر غير قابل للامتصاص تحلله بكتيريا القولون إلى أحماض دهنية تحمض لمعة الأمعاء، فتحول NH3 إلى NH4+ غير قابل للامتصاص وتطرحه في البراز (إسهال بمعدل 2-3 مرات يومياً).
  2. **الريفاكسيمين (Rifaximin):** مضاد حيوي غير ممتص يقلل البكتيريا المنتجة للأمونيا في القولون.`,
    timestamps: [
      { time: '00:00', seconds: 0, title: 'الإنعاش المبدئي للنزف الهضمي ومستويات الهيموجلوبين' },
      { time: '03:40', seconds: 220, title: 'نزيف دوالي المريء وعقار الأوكتريوتيد والربط' },
      { time: '07:30', seconds: 450, title: 'قرحة المعدة وتصنيف فورست النزفي' },
      { time: '11:15', seconds: 675, title: 'اعتلال الدماغ الكبدي وعلامة الرعاش الخافق' },
      { time: '15:20', seconds: 920, title: 'آلية عمل اللاكتولوز والريفاكسيمين وعلاج المحفزات' },
    ],
    attachments: [
      {
        id: 'att_med_04_pdf',
        title: 'بروتوكول تدبير النزيف الهضمي والغيبوبة الكبدية (GI Bleeding Guide)',
        type: 'pdf',
        size: '1.9 MB',
        description: 'خوارزمية التدخل بالمنظار ودعامات TIPS وبروتوكول جرعات اللاكتولوز والسوماتوستاتين.',
      },
    ],
    quickQuestions: [
      {
        id: 'qq_med_04_1',
        question: 'مريض مصاب بتشمع كبدي متقدم راجع الطوارئ بقيء دموي غزير، ما هو الدواء الوريدي الفوري الموصى ببدئه لخفض تدفق الدم الحشوي وضغط الوريد البابي؟',
        options: ['Octreotide (مضاهئ السوماتوستاتين)', 'Propranolol', 'Furosemide', 'Metoclopramide'],
        correctIndex: 0,
        explanation: 'الأوكتريوتيد (Octreotide) يسبب تقبضاً انتقائياً في الشرايين المساريقية الحشوية مما يقلل تدفق الدم البابي ويساعد في السيطرة على نزيف الدوالي.',
      },
      {
        id: 'qq_med_04_2',
        question: 'ما هي الآلية الحيوية التي يخفض بها عقار اللاكتولوز (Lactulose) مستويات الأمونيا في دم مريض اعتلال الدماغ الكبدي؟',
        options: ['تحميض لمعة القولون مما يحول الأمونيا NH3 إلى شاردة الأمونيوم NH4+ غير القابلة للامتصاص وتطرح بالبراز', 'تثبيط تصنيع اليوريا في الكبد', 'تنشيط مستقبلات غابا المركزية', 'تطهير المعدة بحمض الهيدروكلوريك'],
        correctIndex: 0,
        explanation: 'اللاكتولوز يتحلل بالبكتيريا لأحماض تخفض pH القولون؛ مما يحبس الأمونيا بصيغة NH4+ الأيونية غير القابلة للامتصاص وتطرح مع حركة الأمعاء.',
      },
      {
        id: 'qq_med_04_3',
        question: 'ما هي العلامة العصبية الحركية الكلاسيكية المميزة التي تظهر عند فحص مريض في المراحل المبكرة لاعتلال الدماغ الكبدي عند بسط معصميه للأمام؟',
        options: ['الرعاش الخافق المتناوب (Asterixis / Flapping tremor)', 'الرمع العضلي الحاد', 'شلل العصب السابع المحيطي', 'رأرأة العين العمودية'],
        correctIndex: 0,
        explanation: 'الرعاش الخافق (Asterixis) هو الفقدان الفجائي غير الإرادي لنبرة العضلات الباسطة للرسغ وهو العلامة الوصفية لاعتلال الدماغ الكبدي واليوريمي.',
      },
    ],
    createdAt: '2026-10-27T17:00:00Z',
  },
];
