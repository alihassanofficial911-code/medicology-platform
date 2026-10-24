import { Question } from '../../types';

export const generalSurgeryQuestions: Question[] = [
  {
    "id": "surg-001",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "شاب عمره 22 سنة يشكو من ألم بطني بدأ حول السرة ثم انتقل بعد ساعات وتمركز في الحفرة الحرقفية اليمنى (Right iliac fossa) مع فقدان شهية وارتفاع طفيف في الحرارة. بالفحص: إيلام موضعي شديد مع ارتداد (Rebound tenderness) عند نقطة ماكبرني. ما هو التشخيص؟",
    "options": [
      "التهاب المرارة الحاد",
      "التهاب الزائدة الدودية الحاد (Acute Appendicitis)",
      "انثقاب قرحة معدية",
      "انسداد الأمعاء الغليظة"
    ],
    "correctAnswer": 1,
    "explanation": "العرض النموذجي لالتهاب الزائدة الدودية الحاد يبدأ بألم حشوي مبهم حول السرة (Visceral pain عبر العصب T10)، ثم ينتقل ويستقر في الربع السفلي الأيمن كنخر جداري محدد (Somatic pain) مع علامة ماكبرني و Rebound tenderness وإيجابية علامة روفسينغ (Rovsing sign). العلاج الجراحي هو استئصال الزائدة (Appendectomy).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery, 28th Ed., Ch. 72",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "surg-002",
    "subjectId": "general-surgery",
    "chapterId": "hernias",
    "type": "mcq",
    "text": "ما هو الفارق التشريحي الأساسي بين الفتق الإربي غير المباشر (Indirect inguinal hernia) والفتق الإربي المباشر (Direct inguinal hernia) بالنسبة للشريان الشرسوفي السفلي (Inferior epigastric artery)؟",
    "options": [
      "الفتق غير المباشر يمر وحشياً (Lateral) للشريان، بينما الفتق المباشر يبرز إنسياً (Medial) للشريان داخل مثلث هيسلباخ",
      "الفتق المباشر يمر دائماً داخل كيس الصفن، وغير المباشر لا يمر أبداً",
      "الفتق غير المباشر يمر إنسياً للشريان الشرسوفي",
      "كلاهما يبرز من خلال القناة الفخذية أسفل الرباط الإربي"
    ],
    "correctAnswer": 0,
    "explanation": "الفتق الإربي غير المباشر (Indirect) ينشأ من الحلقة الإربية العميقة (Deep ring) التي تقع وحشياً (Lateral) للأوعية الشرسوفية السفلية ويمر داخل القناة الإربية نحو كيس الصفن. أما الفتق المباشر (Direct) فيبرز مباشرة للأمام من خلال ضعف في اللفافة المستعرضة إنسياً (Medial) للأوعية الشرسوفية داخل مثلث هيسلباخ (Hesselbach's triangle).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Schwartz's Principles of Surgery, 11th Ed., Hernias",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "surg-003",
    "subjectId": "general-surgery",
    "chapterId": "hepatobiliary-pancreas",
    "type": "clinical",
    "text": "سيدة أربعينية بدينة تعاني من ألم ماغص حاد في الربع العلوي الأيمن من البطن بعد تناول وجبة دسمة، يمتد للكتف الأيمن. عند فحص البطن وضغط اليد أسفل الحافة الضلعية اليمنى أثناء أخذ شهيق عميق، توقف نفسها فجأة بسبب الألم الشديد (Murphy's sign positive). ما هو التشخيص المرجح؟",
    "options": [
      "التهاب الزائدة الحاد",
      "التهاب المرارة الحاد الناجم عن حصوات (Acute Calculous Cholecystitis)",
      "التهاب البنكرياس المزمن",
      "قرحة الاثني عشر"
    ],
    "correctAnswer": 1,
    "explanation": "علامة ميرفي (Murphy's sign) إيجابية عندما يتوقف المريض عن الشهيق (Inspiratory arrest) بسبب ملامسة المرارة الملتهبة لأصابع الفاحص. هذا العرض الكلاسيكي مع ألم المراق الأيمن التالي للدهون في سيدة (Female, Forty, Fat) يرجح بشدة التهاب المرارة الحاد بالحصوات. الفحص المبدئي المعياري هو السونار (Abdominal Ultrasound).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery, Gallbladder chapter",
    "university": "alexandria",
    "year": 2024
  },
  {
    "id": "surg-004",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "مصاب في حادث سير جاء يعاني من ضيق تنفس شديد، زرقة، انعدام أصوات التنفس في الصدر الأيسر، رنين مفرط بالقرع (Hyperresonance)، وانحراف القصبة الهوائية نحو الجانب الأيمن السليم، مع هبوط حاد بضغط الدم. ما هو الإجراء الإسعافي الطارئ المنقذ للحياة؟",
    "options": [
      "عمل أشعة مقطعية بالصبغة على الصدر",
      "إدخال إبرة عريضة فوراً في المسافة الوربية الثانية بالخط منتصف الترقوة (Needle thoracostomy) يليه أنبوبة صدرية",
      "التنبيب الرغامي فقط دون تفريغ الهواء",
      "إعطاء مسكنات أفيونية وانتظار طبيب القلب"
    ],
    "correctAnswer": 1,
    "explanation": "استرواح الصدر الضاغط (Tension Pneumothorax) هو حالة طوارئ جراحية قاتلة تضغط على الرئة وتزيح المنصف والقلب للجهة الأخرى فتمنع العائد الوريدي مسببة صدمة انسدادية سريعة. التشخيص سريري ويمنع إضاعة الوقت في الأشعة. الإجراء الفوري: Needle decompression بإبرة سميكة (14-16G) في 2nd intercostal space mid-clavicular line لتحويله لاسترواح بسيط ثم تركيب أنبوبة صدر (Chest tube).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "ATLS (Advanced Trauma Life Support) Student Manual, 10th Ed.",
    "university": "mansoura",
    "year": 2024
  },
  {
    "id": "surg-005",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "وفقاً لمعادلة باركلاند (Parkland formula) لحساب السوائل الوريدية في أول 24 ساعة لمرضى الحروق، كمية محلول رينجر لاكتات تُحسب كـ:",
    "options": [
      "4 مل × وزن المريض (كجم) × نسبة مساحة الحرق الكلية (TBSA %)",
      "1 مل × وزن المريض × نسبة الحرق",
      "10 لتر محلول ملحي لجميع المرضى بالتساوي",
      "2 مل لكل كجم فقط طوال اليوم"
    ],
    "correctAnswer": 0,
    "explanation": "معادلة باركلاند (Parkland formula): الحجم الكلي لرينجر لاكتات في أول 24 ساعة = 4 ml × Weight (kg) × % TBSA burned. يُعطى نصف المحلول المحسوب في أول 8 ساعات من وقت الحرق، والنصف الثاني يُوزع على الـ 16 ساعة المتبقية، مع مراقبة إدرار البول (Target urine output 0.5-1 ml/kg/hr).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Schwartz's Principles of Surgery & ATLS",
    "university": "cairo",
    "year": 2023
  },
  {
    "id": "surg-006",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 6 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-007",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 7 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-008",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 8 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-009",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 9 - امتحان جامعة MANSOURA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-010",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 10 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-011",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 11 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-012",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 12 - امتحان جامعة TANTA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-013",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 13 - امتحان جامعة ZAGAZIG] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-014",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 14 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-015",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 15 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-016",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 16 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-017",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 17 - امتحان جامعة MANSOURA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-018",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 18 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-019",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 19 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-020",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 20 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-021",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 21 - امتحان جامعة SUEZ] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-022",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 22 - امتحان جامعة SUEZ] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-023",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-024",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-025",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-026",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة MANSOURA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-027",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-028",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة SUEZ] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-029",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة TANTA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-030",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة TANTA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-031",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة ZAGAZIG] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-032",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-033",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة MANSOURA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-034",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-035",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة ZAGAZIG] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-036",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة SUEZ] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-037",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-038",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-039",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-040",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-041",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-042",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-043",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-044",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-045",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة TANTA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-046",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-047",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة TANTA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-048",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-049",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-050",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-051",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة SUEZ] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-052",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-053",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة TANTA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-054",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-055",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-056",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة SUEZ] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-057",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة ZAGAZIG] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-058",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-059",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-060",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة MANSOURA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-061",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة SUEZ] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-062",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-063",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-064",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة SUEZ] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-065",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة MANSOURA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-066",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-067",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة MANSOURA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-068",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-069",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-070",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-071",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة ZAGAZIG] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-072",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة TANTA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-073",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-074",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة SUEZ] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-075",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-076",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-077",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-078",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-079",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-080",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-081",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة ZAGAZIG] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-082",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-083",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-084",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-085",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-086",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-087",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة TANTA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-088",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة SUEZ] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-089",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-090",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة TANTA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-091",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-092",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-093",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-094",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-095",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة TANTA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-096",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-097",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة SUEZ] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-098",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-099",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة MANSOURA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-100",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-101",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-102",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-103",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة MANSOURA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-104",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-105",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-106",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-107",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة MANSOURA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-108",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-109",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-110",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-111",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-112",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-113",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-114",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-115",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-116",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-117",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة SUEZ] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-118",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-119",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-120",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-121",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-122",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-123",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-124",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-125",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة SUEZ] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-126",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-127",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-128",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة TANTA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-129",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-130",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-131",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-132",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-133",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة ZAGAZIG] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-134",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-135",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-136",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-137",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-138",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-139",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة TANTA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-140",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-141",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-142",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة MANSOURA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-143",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة SUEZ] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-144",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-145",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-146",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-147",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-148",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-149",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-150",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة TANTA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-151",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-152",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-153",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-154",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-155",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة TANTA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-156",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة TANTA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-157",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-158",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة SUEZ] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-159",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-160",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-161",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-162",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة AIN-SHAMS] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-163",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة MANSOURA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-164",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة MANSOURA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-165",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-166",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-167",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة TANTA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-168",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة TANTA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-169",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-170",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-171",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-172",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-173",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-174",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة SUEZ] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-175",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة ASSIUT] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-176",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة TANTA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-177",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة TANTA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-178",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة MANSOURA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-179",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة SUEZ] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-180",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-181",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة MANSOURA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-182",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-183",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة MANSOURA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-184",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة MANSOURA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-185",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-186",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة ASSIUT] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-187",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-188",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-189",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة ZAGAZIG] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-190",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-191",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-192",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة ZAGAZIG] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-193",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة TANTA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-194",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة CAIRO] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-195",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة CAIRO] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-196",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة TANTA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-197",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة ALEXANDRIA] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "Circulation -> Airway -> Breathing",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي"
    ],
    "correctAnswer": 1,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-198",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "انحباس فتق إربي",
      "التهاب الزائدة الدودية البسيط",
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 2,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  },
  {
    "id": "surg-199",
    "subjectId": "general-surgery",
    "chapterId": "trauma-burns",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة AIN-SHAMS] في تقييم المصابين وفق نظام دعم الحياة المتقدم للإصابات (ATLS)، التقييم الأولي (Primary Survey) يبدأ بالأولويات بالترتيب:",
    "options": [
      "إعطاء السوائل ونقل الدم قبل فحص المجرى الهوائي",
      "Circulation -> Airway -> Breathing",
      "عمل أشعة مقطعية شاملة للجسم أولاً",
      "Airway with C-spine control -> Breathing -> Circulation -> Disability -> Exposure (ABCDE)"
    ],
    "correctAnswer": 3,
    "explanation": "أولويات ATLS المنقذة للحياة تبدأ بـ: A (تأمين مجرى الهواء وتثبيت الفقرات العنقية)، B (التنفس والتهوية وتفريغ استرواح الصدر)، C (الدورة الدموية والسيطرة على النزيف والإنعاش)، D (التقييم العصبي بمقياس غلاسكو)، E (كشف المريض وتدفئته).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "general-surgery",
      "trauma-burns"
    ]
  },
  {
    "id": "surg-200",
    "subjectId": "general-surgery",
    "chapterId": "acute-abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة ALEXANDRIA] علامة كولين (Cullen's sign) وعلامة جراي تيرنر (Grey Turner's sign) هما تلون كدمي جلدي حول السرة والخاصرة يشيران إلى:",
    "options": [
      "نزيف حاد خلف البريتون كما في التهاب البنكرياس النخري الشديد (Severe necrotizing pancreatitis)",
      "التهاب الزائدة الدودية البسيط",
      "انحباس فتق إربي",
      "قرحة هضمية نازفة طفيفة"
    ],
    "correctAnswer": 0,
    "explanation": "علامة كولين (ازرقاق حول السرة) وجراي تيرنر (ازرقاق جانبي الخاصرة) تنتجان عن رشح الدم ونواتج التحلل النزفي من الحيز خلف البريتون إلى جدار البطن في حالات التهاب البنكرياس الحاد النزفي أو الحمل المنتبذ المتمزق.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "general-surgery",
      "acute-abdomen"
    ]
  }
];
