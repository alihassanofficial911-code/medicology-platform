import { Question } from '../../types';

export const obgynQuestions: Question[] = [
  {
    "id": "obg-001",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "حامل في الأسبوع 34 جاءت بنزيف مهبلي مفاجئ بلون أحمر فاتح غير مصحوب بأي ألم بالبطن (Painless vaginal bleeding). الرحم مسترخ وغير مؤلم، ونبض الجنين طبيعي. ما هو الإجراء التشخيصي الممنوع تماماً في هذه الحالة قبل التأكد بالسونار؟",
    "options": [
      "فحص السونار عبر البطن (Abdominal Ultrasound)",
      "الفحص المهبلي بالإصبع (Digital Vaginal Examination)",
      "تخطيط نبض الجنين (Cardiotocography - CTG)",
      "تحليل وظائف التجلط والدم"
    ],
    "correctAnswer": 1,
    "explanation": "نزيف الثلث الثالث من الحمل المفاجئ وغير المؤلم يشير بقوة للمشيمة المتقدمة (Placenta Previa). يُمنع منعاً باتاً إجراء أي فحص مهبلي يدوي أو إصبعي (Digital PV examination) قبل استبعاد انغراس المشيمة فوق عنق الرحم بواسطة السونار، لأن الفحص بالإصبع قد يمزق المشيمة مسبباً نزيفاً كارثياً صاعقاً يهدد حياة الأم والجنين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics, 26th Ed., Ch. Antepartum Hemorrhage",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "obg-002",
    "subjectId": "obgyn",
    "chapterId": "preeclampsia-medical",
    "type": "clinical",
    "text": "حامل في الأسبوع 36 تعاني من ارتفاع ضغط الدم (165/110 mmHg) مع وجود بروتين في البول (+3 proteinuria)، وصداع مستمر وتشوش في الرؤية. ما هو الدواء المعياري الأفضل للوقاية من وعلاج التشنجات الصرعية (Eclamptic seizures)؟",
    "options": [
      "Diazepam وريدياً",
      "كبريتات المغنيسيوم (Magnesium Sulfate - MgSO4)",
      "Phenytoin",
      "Hydralazine فقط"
    ],
    "correctAnswer": 1,
    "explanation": "كبريتات المغنيسيوم (Magnesium Sulfate) هو العقار الذهبي الموصى به عالمياً (ACOG & WHO) للوقاية من التشنجات في حالات ما قبل الإرجاج الشديدة (Severe Preeclampsia) وعلاجها في الإرجاج (Eclampsia). يجب مراقبة علامات سميته: منعكس الرضفة (Patellar reflex)، معدل التنفس (>12/د)، وإدرار البول. الترياق هو جلوكونات الكالسيوم (Calcium Gluconate).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "ACOG Practice Bulletin & Williams Obstetrics",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "obg-003",
    "subjectId": "obgyn",
    "chapterId": "early-pregnancy-bleeding",
    "type": "clinical",
    "text": "سيدة في سن الإنجاب تشكو من انقطاع الطمث لـ 6 أسابيع ثم حدوث ألم حاد أسفل البطن على الجانب الأيمن مع تنقيط دموي مهبلي. تحليل هرمون الحمل بيتا (beta-hCG) أظهر 3500 mIU/mL لكن السونار المهبلي أظهر رحماً فارغاً تماماً دون كيس حمل داخلي. ما التشخيص؟",
    "options": [
      "إجهاض منذر في حمل رحمي سليم",
      "حمل خارج الرحم (Ectopic Pregnancy)",
      "كيس على المبيض الأيمن ملتوٍ",
      "التهاب الزائدة الدودية البسيط"
    ],
    "correctAnswer": 1,
    "explanation": "مستوى beta-hCG الذي يتجاوز منطقة التمييز (Discriminatory zone: عادة 1500-2000 mIU/mL) مع خلو تجويف الرحم من أي كيس حمل بالسونار المهبلي هو تشخيص مؤكد لحمل خارج الرحم (Ectopic pregnancy) غالباً في قناة فالوب (Ampulla). يتطلب تقييماً عاجلاً لمنع التمزق والنزيف الداخلي.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Berek & Novak's Gynecology, 16th Ed.",
    "university": "alexandria",
    "year": 2023
  },
  {
    "id": "obg-004",
    "subjectId": "obgyn",
    "chapterId": "gyn-oncology-pcos",
    "type": "mcq",
    "text": "وفقاً لمعايير روتردام (Rotterdam criteria)، لتشخيص متلازمة تكيس المبايض (PCOS) يجب توافر اثنين على الأقل من ثلاثة معايير. ما هي؟",
    "options": [
      "انعدام أو قلة التبويض، علامات فرط الأندروجين سريرياً/مخبرياً، ومظهر المبايض متعددة الأكياس بالسونار",
      "ارتفاع هرمون الحليب والضغط والسكر فقط",
      "وجود بطانة الرحم المهاجرة وألم الحوض",
      "أورام ليفية متعددة بالرحم"
    ],
    "correctAnswer": 0,
    "explanation": "معايير روتردام لتشخيص الـ PCOS تشترط وجود 2 على الأقل من: 1) Oligo- or anovulation (اضطراب أو غياب التبويض)، 2) Clinical or biochemical hyperandrogenism (فرط شعر، حب شباب أو ارتفاع التستوستيرون)، 3) Polycystic ovaries on ultrasound (12 بويضة أو أكثر بحجم 2-9 مم في مظهر عقد اللؤلؤ).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Rotterdam ESHRE/ASRM Consensus & Berek & Novak",
    "university": "mansoura",
    "year": 2024
  },
  {
    "id": "obg-005",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 5 - امتحان جامعة CAIRO] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-006",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 6 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-007",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 7 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-008",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 8 - امتحان جامعة SUEZ] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-009",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 9 - امتحان جامعة AIN-SHAMS] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-010",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 10 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-011",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 11 - امتحان جامعة MANSOURA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-012",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 12 - امتحان جامعة SUEZ] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-013",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 13 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-014",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 14 - امتحان جامعة AIN-SHAMS] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-015",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 15 - امتحان جامعة AIN-SHAMS] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-016",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 16 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-017",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 17 - امتحان جامعة SUEZ] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-018",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 18 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-019",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 19 - امتحان جامعة TANTA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-020",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 20 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-021",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 21 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-022",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 22 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-023",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة ASSIUT] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-024",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة AIN-SHAMS] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-025",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-026",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-027",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة TANTA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-028",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-029",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-030",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة AIN-SHAMS] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-031",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة CAIRO] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-032",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-033",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة ASSIUT] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-034",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-035",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة CAIRO] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-036",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة SUEZ] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-037",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-038",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة CAIRO] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-039",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة MANSOURA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-040",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-041",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة MANSOURA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-042",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-043",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة SUEZ] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-044",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-045",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة SUEZ] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-046",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-047",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة SUEZ] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-048",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-049",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-050",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة SUEZ] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-051",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-052",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-053",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة AIN-SHAMS] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-054",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-055",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-056",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-057",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة AIN-SHAMS] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-058",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-059",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة SUEZ] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-060",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-061",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة CAIRO] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-062",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-063",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة MANSOURA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-064",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة CAIRO] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-065",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة TANTA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-066",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة AIN-SHAMS] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-067",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة AIN-SHAMS] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-068",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-069",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة SUEZ] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-070",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-071",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة CAIRO] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-072",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-073",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-074",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-075",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-076",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة SUEZ] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-077",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-078",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-079",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-080",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-081",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة SUEZ] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-082",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-083",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-084",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-085",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة TANTA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-086",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-087",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-088",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-089",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-090",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-091",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-092",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-093",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-094",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة CAIRO] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-095",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-096",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-097",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-098",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-099",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة CAIRO] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-100",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-101",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة TANTA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-102",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-103",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة SUEZ] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-104",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-105",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة MANSOURA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-106",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-107",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة TANTA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-108",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-109",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة ASSIUT] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-110",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-111",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة ASSIUT] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-112",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-113",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-114",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-115",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة SUEZ] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-116",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة CAIRO] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-117",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة TANTA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-118",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة CAIRO] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-119",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة MANSOURA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-120",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-121",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة MANSOURA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-122",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-123",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة AIN-SHAMS] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-124",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة SUEZ] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-125",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-126",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-127",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة AIN-SHAMS] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-128",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-129",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-130",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-131",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة AIN-SHAMS] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-132",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة CAIRO] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-133",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-134",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-135",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-136",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة AIN-SHAMS] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-137",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-138",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-139",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-140",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-141",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة CAIRO] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-142",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-143",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة CAIRO] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-144",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة SUEZ] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-145",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-146",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-147",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة TANTA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-148",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-149",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة MANSOURA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-150",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-151",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة ASSIUT] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-152",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-153",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة ASSIUT] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-154",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة AIN-SHAMS] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-155",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-156",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-157",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة ASSIUT] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-158",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-159",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة TANTA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-160",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-161",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة MANSOURA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-162",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-163",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة TANTA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-164",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة SUEZ] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-165",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة SUEZ] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-166",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة SUEZ] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-167",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة MANSOURA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-168",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة MANSOURA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-169",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة CAIRO] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-170",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-171",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-172",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-173",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة SUEZ] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-174",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة CAIRO] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-175",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-176",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-177",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة AIN-SHAMS] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-178",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-179",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-180",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-181",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة ALEXANDRIA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-182",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة SUEZ] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-183",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة TANTA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-184",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة CAIRO] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-185",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة AIN-SHAMS] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-186",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة ALEXANDRIA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-187",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-188",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة SUEZ] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-189",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة MANSOURA] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-190",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة ASSIUT] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-191",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-192",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-193",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة AIN-SHAMS] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-194",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة ZAGAZIG] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-195",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة ASSIUT] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-196",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة AIN-SHAMS] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-197",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة ZAGAZIG] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تلامس فقط حافة الفوهة الداخلية",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)",
      "تقع على مسافة 2 سم من الفوهة",
      "تنغرس في قاع الرحم كالمعتاد"
    ],
    "correctAnswer": 1,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-198",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة CAIRO] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "بقاء أجزاء مشيمية محتبسة",
      "تمزق عنق الرحم والمهبل",
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 2,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  },
  {
    "id": "obg-199",
    "subjectId": "obgyn",
    "chapterId": "antepartum-hemorrhage",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة CAIRO] المشيمة المنزاحة / المتقدمة (Placenta previa) تصنف كمشيمة متقدمة كلية (Complete previa) عندما:",
    "options": [
      "تنغرس في قاع الرحم كالمعتاد",
      "تلامس فقط حافة الفوهة الداخلية",
      "تقع على مسافة 2 سم من الفوهة",
      "تغطي فوهة عنق الرحم الداخلية بالكامل (Completely covers internal os)"
    ],
    "correctAnswer": 3,
    "explanation": "المشيمة المتقدمة الكلية (Complete / Major placenta previa) تغطي فتحة عنق الرحم الداخلية كلياً وتستدعي حتماً الولادة القيصرية الاختيارية وتمنع الولادة الطبيعية تماماً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "obgyn",
      "antepartum-hemorrhage"
    ]
  },
  {
    "id": "obg-200",
    "subjectId": "obgyn",
    "chapterId": "labor-delivery",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة TANTA] السبب الأكثر شيوعاً لنزيف ما بعد الولادة الأولي (Primary Postpartum Hemorrhage - PPH) في أول 24 ساعة هو:",
    "options": [
      "ارتخاء عضلات الرحم (Uterine Atony)",
      "تمزق عنق الرحم والمهبل",
      "بقاء أجزاء مشيمية محتبسة",
      "تخثر الدم المنتشر داخل الأوعية"
    ],
    "correctAnswer": 0,
    "explanation": "وهن أو ارتخاء الرحم (Uterine atony) يمثل أكثر من 70-80% من أسباب النزيف التالي للولادة نتيجة عدم انقباض الألياف العضلية الحلزونية لإغلاق الأوعية الدموية. يُعالج بتدليك الرحم ومقبضات الرحم (Oxytocin, Ergometrine, Misoprostol).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Williams Obstetrics / Berek & Novak's Gynecology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "obgyn",
      "labor-delivery"
    ]
  }
];
