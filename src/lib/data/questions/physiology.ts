import { Question } from '../../types';

export const physiologyQuestions: Question[] = [
  {
    "id": "phys-001",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "ما هو الأيون المسؤول بشكل رئيسي عن مرحلة زوال الاستقطاب السريع (Rapid depolarization) في جهد الفعل العصبي (Action potential)؟",
    "options": [
      "تدفق أيونات الصوديوم إلى الداخل (Na+ influx)",
      "خروج أيونات البوتاسيوم إلى الخارج (K+ efflux)",
      "دخول أيونات الكالسيوم (Ca2+ influx)",
      "خروج أيونات الكلوريد (Cl- efflux)"
    ],
    "correctAnswer": 0,
    "explanation": "تفتح قنوات الصوديوم المبوبة بالجهد (Voltage-gated Na+ channels) عند الوصول لمستوى العتبة (Threshold)، مما يسبب تدفقاً سريعاً وكثيفاً للصوديوم إلى داخل الخلية مؤدياً إلى زوال الاستقطاب (Depolarization). إعادة الاستقطاب (Repolarization) تحدث بخروج البوتاسيوم (K+ efflux).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology, Ch. 5",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "phys-002",
    "subjectId": "physiology",
    "chapterId": "blood",
    "type": "clinical",
    "text": "شخص فصيلة دمه O سالب (O negative) احتاج لنقل دم طارئ. أي فصيلة دم يمكن أن يستقبلها بأمان دون حدوث انحلال دموي حاد؟",
    "options": [
      "فصيلة O موجب فقط",
      "فصيلة O سالب فقط",
      "أي فصيلة سالبة (A-, B-, AB-, O-)",
      "فصيلة AB موجب"
    ],
    "correctAnswer": 1,
    "explanation": "أصحاب فصيلة O سالب يمتلكون في بلازما دمهم أجساماً مضادة لـ Anti-A و Anti-B، ولا يمتلكون عامل Rh (D antigen). لذلك إذا تلقوا دماً يحتوي على مستضدات A أو B أو Rh+ سيحدث تحلل دموي مناعي. يستقبلون فقط من O سالب، بينما هم معطون عامون (Universal donors).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Ganong's Review of Medical Physiology",
    "university": "ain-shams",
    "year": 2023
  },
  {
    "id": "phys-003",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "في مخطط كهربية القلب (ECG)، تُمثل الموجة T (T wave) أي حدث ميكانيكي/كهربائي في القلب؟",
    "options": [
      "زوال استقطاب البطينين (Ventricular depolarization)",
      "إعادة استقطاب البطينين (Ventricular repolarization)",
      "زوال استقطاب الأذينين (Atrial depolarization)",
      "زمن التوصيل عبر العقدة الأذينية البطينية (AV node conduction)"
    ],
    "correctAnswer": 1,
    "explanation": "الموجة P تمثل زوال استقطاب الأذينين (Atrial depolarization). مجمع QRS يمثل زوال استقطاب البطينين (Ventricular depolarization). والموجة T تمثل إعادة استقطاب البطينين (Ventricular repolarization). فترة PR تقيس زمن التوصيل من الأذين للبطين عبر العقدة AV.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton & Hall, Chapter 11",
    "university": "alexandria",
    "year": 2024
  },
  {
    "id": "phys-004",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "وفقاً لقانون فرانك-ستارلينغ (Frank-Starling law)، ما الذي يزيد من قوة انقباض البطين وحجم الضربة (Stroke volume)؟",
    "options": [
      "زيادة حجم نهاية الانبساط (Increased End-Diastolic Volume / Preload)",
      "انخفاض العائد الوريدي (Decreased Venous Return)",
      "ارتفاع ضغط الدم الشرياني بعد الحمل (Increased Afterload)",
      "تثبيط الجهاز العصبي السمبثاوي"
    ],
    "correctAnswer": 0,
    "explanation": "ينص قانون فرانك-ستارلينغ على أنه كلما زاد امتلاء البطين بالدم في نهاية الانبساط (End-diastolic volume أو Preload)، تمددت ألياف عضلة القلب لتصل للطول الأمثل، مما يزيد من قوة انقباضها وحجم الضربة (Stroke volume).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Physiology, Ch. 9",
    "university": "mansoura",
    "year": 2023
  },
  {
    "id": "phys-005",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "ما هي المادة التي تفرزها خلايا النوع الثاني (Type II pneumocytes) وتقلل التوتر السطحي داخل الحويصلات الهوائية مانعة انخماصها؟",
    "options": [
      "الهيبارين (Heparin)",
      "السيرفاكتانت (Surfactant - Dipalmitoylphosphatidylcholine)",
      "الإيلاستين (Elastin)",
      "الألبومين (Albumin)"
    ],
    "correctAnswer": 1,
    "explanation": "السيرفاكتانت الرئوي (Surfactant) يتكون من دهون مفسفرة (أهمها DPPC) وبروتينات، تفرزه خلايا Type II alveolar cells. يقلل التوتر السطحي في الحويصلات الصغيرة، مما يمنع انخماص الرئة (Atelectasis) ويسهل التمدد الرئوي (Increases compliance). نقصه عند المبتسرين يسبب متلازمة الضائقة التنفسية (RDS).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "West's Respiratory Physiology",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "phys-006",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "مريض يعاني من جفاف شديد وانخفاض ضغط الدم. أي هرمون يفرز من الفص الخلفي للغدة النخامية لزيادة امتصاص الماء النقي في القنوات الجامعة للكلى (Collecting ducts)؟",
    "options": [
      "الألدوستيرون (Aldosterone)",
      "الهرمون المانع لإدرار البول (ADH / Vasopressin)",
      "الببتيد الأذيني المدر للصوديوم (ANP)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 1,
    "explanation": "الهرمون المانع لإدرار البول (Antidiuretic Hormone - ADH/Vasopressin) يُصنع في الـ Hypothalamus ويفرز من الفص الخلفي للنخامية استجابة لارتفاع الأسمولية أو نقص حجم الدم. يعمل على مستقبلات V2 في الخلايا الرئيسية للقنوات الجامعة ليدمج قنوات الأكوابورين-2 (Aquaporin-2) معيداً امتصاص الماء.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Vander's Renal Physiology",
    "university": "assiut",
    "year": 2023
  },
  {
    "id": "phys-007",
    "subjectId": "physiology",
    "chapterId": "endocrine-physiology",
    "type": "mcq",
    "text": "هرمون الغدة الجار درقية (PTH) يعمل على تنظيم مستوى الكالسيوم في الدم من خلال:",
    "options": [
      "خفض كالسيوم الدم وزيادة الفوسفات",
      "زيادة ارتشاف العظم وإعادة امتصاص الكالسيوم بالكلى وتنشيط فيتامين D",
      "تثبيط امتصاص الكالسيوم من الأمعاء الدقيقة",
      "زيادة ترسب الكالسيوم داخل نسيج العظام"
    ],
    "correctAnswer": 1,
    "explanation": "هرمون PTH يرفع كالسيوم الدم من خلال: 1) تحفيز تكسير العظم وإطلاق الكالسيوم (Osteoclastic resorption)، 2) إعادة امتصاص الكالسيوم وطرد الفوسفات في الأنابيب الكلوية، 3) تنشيط إنزيم 1-alpha-hydroxylase في الكلى لتحويل فيتامين D لصورته النشطة (Calcitriol) لامتصاص الكالسيوم معوياً.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton & Hall, Ch. 80",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "phys-008",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 8 - امتحان جامعة SUEZ] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 0,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-009",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 9 - امتحان جامعة ALEXANDRIA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 1,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-010",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 10 - امتحان جامعة CAIRO] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الألدوستيرون",
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الإريثروبويتين"
    ],
    "correctAnswer": 2,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-011",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 11 - امتحان جامعة ZAGAZIG] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "إفراز النواقل العصبية",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)"
    ],
    "correctAnswer": 3,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-012",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 12 - امتحان جامعة TANTA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 0,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-013",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 13 - امتحان جامعة SUEZ] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 1,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-014",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 14 - امتحان جامعة CAIRO] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 2,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-015",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 15 - امتحان جامعة ZAGAZIG] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الإريثروبويتين",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الرينين (Renin)"
    ],
    "correctAnswer": 3,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-016",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 16 - امتحان جامعة AIN-SHAMS] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 0,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-017",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 17 - امتحان جامعة AIN-SHAMS] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 1,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-018",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 18 - امتحان جامعة ASSIUT] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الفازوبريسين (ADH)",
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 2,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-019",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 19 - امتحان جامعة SUEZ] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الشهيقية",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "الحجم المتبقي (Residual Volume - RV)"
    ],
    "correctAnswer": 3,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-020",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 20 - امتحان جامعة AIN-SHAMS] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الرينين (Renin)",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 0,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-021",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 21 - امتحان جامعة MANSOURA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 1,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-022",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 22 - امتحان جامعة AIN-SHAMS] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "النبض الطبيعي",
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "استرخاء البطين"
    ],
    "correctAnswer": 2,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-023",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة ALEXANDRIA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الرينين (Renin)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)"
    ],
    "correctAnswer": 3,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-024",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة CAIRO] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 0,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-025",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة SUEZ] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 1,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-026",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة MANSOURA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "انحباس الكالسيوم في الداخل",
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 2,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-027",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة CAIRO] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "استرخاء البطين",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)"
    ],
    "correctAnswer": 3,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-028",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة CAIRO] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 0,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-029",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة ASSIUT] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 1,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-030",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة ZAGAZIG] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الألدوستيرون",
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الإريثروبويتين"
    ],
    "correctAnswer": 2,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-031",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة ASSIUT] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "إفراز النواقل العصبية",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)"
    ],
    "correctAnswer": 3,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-032",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة ZAGAZIG] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 0,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-033",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة AIN-SHAMS] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 1,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-034",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة TANTA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 2,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-035",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة ALEXANDRIA] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الإريثروبويتين",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الرينين (Renin)"
    ],
    "correctAnswer": 3,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-036",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة MANSOURA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 0,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-037",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة TANTA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 1,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-038",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة CAIRO] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الفازوبريسين (ADH)",
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 2,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-039",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة AIN-SHAMS] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الشهيقية",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "الحجم المتبقي (Residual Volume - RV)"
    ],
    "correctAnswer": 3,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-040",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة CAIRO] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الرينين (Renin)",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 0,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-041",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة ASSIUT] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 1,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-042",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة AIN-SHAMS] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "النبض الطبيعي",
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "استرخاء البطين"
    ],
    "correctAnswer": 2,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-043",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة TANTA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الرينين (Renin)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)"
    ],
    "correctAnswer": 3,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-044",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة ALEXANDRIA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 0,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-045",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة SUEZ] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 1,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-046",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة ALEXANDRIA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "انحباس الكالسيوم في الداخل",
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 2,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-047",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة CAIRO] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "استرخاء البطين",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)"
    ],
    "correctAnswer": 3,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-048",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة CAIRO] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 0,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-049",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة MANSOURA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 1,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-050",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة SUEZ] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الألدوستيرون",
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الإريثروبويتين"
    ],
    "correctAnswer": 2,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-051",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة SUEZ] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "إفراز النواقل العصبية",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)"
    ],
    "correctAnswer": 3,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-052",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة ASSIUT] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 0,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-053",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة ALEXANDRIA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 1,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-054",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة ZAGAZIG] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 2,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-055",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة AIN-SHAMS] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الإريثروبويتين",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الرينين (Renin)"
    ],
    "correctAnswer": 3,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-056",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة CAIRO] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 0,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-057",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة ASSIUT] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 1,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-058",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة ASSIUT] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الفازوبريسين (ADH)",
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 2,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-059",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة ASSIUT] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الشهيقية",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "الحجم المتبقي (Residual Volume - RV)"
    ],
    "correctAnswer": 3,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-060",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة ALEXANDRIA] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الرينين (Renin)",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 0,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-061",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة SUEZ] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 1,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-062",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة MANSOURA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "النبض الطبيعي",
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "استرخاء البطين"
    ],
    "correctAnswer": 2,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-063",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة SUEZ] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الرينين (Renin)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)"
    ],
    "correctAnswer": 3,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-064",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة ASSIUT] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 0,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-065",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة AIN-SHAMS] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 1,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-066",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة TANTA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "انحباس الكالسيوم في الداخل",
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 2,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-067",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة TANTA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "استرخاء البطين",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)"
    ],
    "correctAnswer": 3,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-068",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة TANTA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 0,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-069",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة AIN-SHAMS] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 1,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-070",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة ZAGAZIG] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الألدوستيرون",
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الإريثروبويتين"
    ],
    "correctAnswer": 2,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-071",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة SUEZ] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "إفراز النواقل العصبية",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)"
    ],
    "correctAnswer": 3,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-072",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة SUEZ] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 0,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-073",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة AIN-SHAMS] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 1,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-074",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة ALEXANDRIA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 2,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-075",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة ZAGAZIG] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الإريثروبويتين",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الرينين (Renin)"
    ],
    "correctAnswer": 3,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-076",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة MANSOURA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 0,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-077",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة CAIRO] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 1,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-078",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة SUEZ] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الفازوبريسين (ADH)",
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 2,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-079",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة TANTA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الشهيقية",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "الحجم المتبقي (Residual Volume - RV)"
    ],
    "correctAnswer": 3,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-080",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة SUEZ] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الرينين (Renin)",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 0,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-081",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة ZAGAZIG] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 1,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-082",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة ASSIUT] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "النبض الطبيعي",
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "استرخاء البطين"
    ],
    "correctAnswer": 2,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-083",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة SUEZ] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الرينين (Renin)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)"
    ],
    "correctAnswer": 3,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-084",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة MANSOURA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 0,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-085",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة SUEZ] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 1,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-086",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة CAIRO] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "انحباس الكالسيوم في الداخل",
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 2,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-087",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة TANTA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "استرخاء البطين",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)"
    ],
    "correctAnswer": 3,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-088",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة MANSOURA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 0,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-089",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة CAIRO] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 1,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-090",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة AIN-SHAMS] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الألدوستيرون",
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الإريثروبويتين"
    ],
    "correctAnswer": 2,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-091",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة ALEXANDRIA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "إفراز النواقل العصبية",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)"
    ],
    "correctAnswer": 3,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-092",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة TANTA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 0,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-093",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة AIN-SHAMS] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 1,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-094",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة ALEXANDRIA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 2,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-095",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة ZAGAZIG] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الإريثروبويتين",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الرينين (Renin)"
    ],
    "correctAnswer": 3,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-096",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة AIN-SHAMS] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 0,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-097",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة ALEXANDRIA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 1,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-098",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة AIN-SHAMS] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الفازوبريسين (ADH)",
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 2,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-099",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة ASSIUT] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الشهيقية",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "الحجم المتبقي (Residual Volume - RV)"
    ],
    "correctAnswer": 3,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-100",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة AIN-SHAMS] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الرينين (Renin)",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 0,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-101",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة CAIRO] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 1,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-102",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة ASSIUT] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "النبض الطبيعي",
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "استرخاء البطين"
    ],
    "correctAnswer": 2,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-103",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة MANSOURA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الرينين (Renin)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)"
    ],
    "correctAnswer": 3,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-104",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة AIN-SHAMS] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 0,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-105",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة ALEXANDRIA] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 1,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-106",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة TANTA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "انحباس الكالسيوم في الداخل",
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 2,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-107",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة ZAGAZIG] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "استرخاء البطين",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)"
    ],
    "correctAnswer": 3,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-108",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة MANSOURA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 0,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-109",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة SUEZ] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 1,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-110",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة ZAGAZIG] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الألدوستيرون",
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الإريثروبويتين"
    ],
    "correctAnswer": 2,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-111",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة ASSIUT] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "إفراز النواقل العصبية",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)"
    ],
    "correctAnswer": 3,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-112",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة ASSIUT] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 0,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-113",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة ALEXANDRIA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 1,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-114",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة ALEXANDRIA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 2,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-115",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة ALEXANDRIA] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الإريثروبويتين",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الرينين (Renin)"
    ],
    "correctAnswer": 3,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-116",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة CAIRO] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 0,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-117",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة MANSOURA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 1,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-118",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة MANSOURA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الفازوبريسين (ADH)",
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 2,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-119",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة SUEZ] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الشهيقية",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "الحجم المتبقي (Residual Volume - RV)"
    ],
    "correctAnswer": 3,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-120",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة ZAGAZIG] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الرينين (Renin)",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 0,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-121",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة ALEXANDRIA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 1,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-122",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة MANSOURA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "النبض الطبيعي",
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "استرخاء البطين"
    ],
    "correctAnswer": 2,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-123",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة MANSOURA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الرينين (Renin)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)"
    ],
    "correctAnswer": 3,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-124",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة ASSIUT] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 0,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-125",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة TANTA] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 1,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-126",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة ZAGAZIG] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "انحباس الكالسيوم في الداخل",
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 2,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-127",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة TANTA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "استرخاء البطين",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)"
    ],
    "correctAnswer": 3,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-128",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة CAIRO] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 0,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-129",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة AIN-SHAMS] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 1,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-130",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة ALEXANDRIA] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الألدوستيرون",
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الإريثروبويتين"
    ],
    "correctAnswer": 2,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-131",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة ASSIUT] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "إفراز النواقل العصبية",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)"
    ],
    "correctAnswer": 3,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-132",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة ASSIUT] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 0,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-133",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة TANTA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 1,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-134",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة SUEZ] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 2,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-135",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة ALEXANDRIA] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الإريثروبويتين",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الرينين (Renin)"
    ],
    "correctAnswer": 3,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-136",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة ZAGAZIG] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 0,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-137",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة MANSOURA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 1,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-138",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة CAIRO] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الفازوبريسين (ADH)",
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 2,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-139",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة SUEZ] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الشهيقية",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "الحجم المتبقي (Residual Volume - RV)"
    ],
    "correctAnswer": 3,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-140",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة ZAGAZIG] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الرينين (Renin)",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 0,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-141",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة ZAGAZIG] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 1,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-142",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة ASSIUT] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "النبض الطبيعي",
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "استرخاء البطين"
    ],
    "correctAnswer": 2,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-143",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة AIN-SHAMS] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الرينين (Renin)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)"
    ],
    "correctAnswer": 3,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-144",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة MANSOURA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 0,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-145",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة SUEZ] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 1,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-146",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة ZAGAZIG] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "انحباس الكالسيوم في الداخل",
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 2,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-147",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة ZAGAZIG] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "استرخاء البطين",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)"
    ],
    "correctAnswer": 3,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-148",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة AIN-SHAMS] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 0,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-149",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة CAIRO] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 1,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-150",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة TANTA] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الألدوستيرون",
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الإريثروبويتين"
    ],
    "correctAnswer": 2,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-151",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة AIN-SHAMS] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "إفراز النواقل العصبية",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)"
    ],
    "correctAnswer": 3,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-152",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة CAIRO] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 0,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-153",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة ZAGAZIG] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 1,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-154",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة CAIRO] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 2,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-155",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة CAIRO] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الإريثروبويتين",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الرينين (Renin)"
    ],
    "correctAnswer": 3,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-156",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة TANTA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 0,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-157",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة ASSIUT] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 1,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-158",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة ZAGAZIG] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الفازوبريسين (ADH)",
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 2,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-159",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة SUEZ] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الشهيقية",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "الحجم المتبقي (Residual Volume - RV)"
    ],
    "correctAnswer": 3,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-160",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة TANTA] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الرينين (Renin)",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 0,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-161",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة MANSOURA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 1,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-162",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة AIN-SHAMS] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "النبض الطبيعي",
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "استرخاء البطين"
    ],
    "correctAnswer": 2,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-163",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة MANSOURA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الرينين (Renin)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)"
    ],
    "correctAnswer": 3,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-164",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة ZAGAZIG] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 0,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-165",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة AIN-SHAMS] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 1,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-166",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة ZAGAZIG] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "انحباس الكالسيوم في الداخل",
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 2,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-167",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة TANTA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "استرخاء البطين",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)"
    ],
    "correctAnswer": 3,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-168",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة CAIRO] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 0,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-169",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة ALEXANDRIA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 1,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-170",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة SUEZ] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الألدوستيرون",
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الإريثروبويتين"
    ],
    "correctAnswer": 2,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-171",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة ZAGAZIG] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "إفراز النواقل العصبية",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)"
    ],
    "correctAnswer": 3,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-172",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة TANTA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 0,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-173",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة TANTA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 1,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-174",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة ALEXANDRIA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 2,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-175",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة ZAGAZIG] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الإريثروبويتين",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الرينين (Renin)"
    ],
    "correctAnswer": 3,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-176",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة ASSIUT] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 0,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-177",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة CAIRO] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 1,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-178",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة ALEXANDRIA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الفازوبريسين (ADH)",
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 2,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-179",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة MANSOURA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الشهيقية",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "الحجم المتبقي (Residual Volume - RV)"
    ],
    "correctAnswer": 3,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-180",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة ZAGAZIG] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الرينين (Renin)",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 0,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-181",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة ZAGAZIG] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 1,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-182",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة AIN-SHAMS] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "النبض الطبيعي",
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "استرخاء البطين"
    ],
    "correctAnswer": 2,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-183",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة CAIRO] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الرينين (Renin)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)"
    ],
    "correctAnswer": 3,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-184",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة ZAGAZIG] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 0,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-185",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة ASSIUT] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 1,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-186",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة ASSIUT] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "انحباس الكالسيوم في الداخل",
      "دخول كميات كبيرة من الصوديوم",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 2,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-187",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة MANSOURA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "استرخاء البطين",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)"
    ],
    "correctAnswer": 3,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-188",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة SUEZ] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الألدوستيرون (Aldosterone)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 0,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-189",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة TANTA] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 1,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-190",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة SUEZ] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الألدوستيرون",
      "الأنجيوتنسينوجين",
      "الرينين (Renin)",
      "الإريثروبويتين"
    ],
    "correctAnswer": 2,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-191",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة TANTA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "إفراز النواقل العصبية",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)"
    ],
    "correctAnswer": 3,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-192",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة CAIRO] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "ضربات القلب الهاجرة",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 0,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-193",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة CAIRO] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الفازوبريسين (ADH)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 1,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-194",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة AIN-SHAMS] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "حجم الهواء الجاري (Tidal Volume)",
      "السعة الحيوية (Vital Capacity)",
      "الحجم المتبقي (Residual Volume - RV)",
      "السعة الشهيقية"
    ],
    "correctAnswer": 2,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-195",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة ALEXANDRIA] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الإريثروبويتين",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الرينين (Renin)"
    ],
    "correctAnswer": 3,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  },
  {
    "id": "phys-196",
    "subjectId": "physiology",
    "chapterId": "general-nerve-muscle",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة MANSOURA] في فسيولوجيا الأعصاب، يرجع جهد الغشاء الراحة (Resting membrane potential) السلبي داخل الخلية إلى:",
    "options": [
      "النفاذية العالية لأيونات البوتاسيوم للخارج عبر قنوات التسريب (K+ leak channels)",
      "دخول كميات كبيرة من الصوديوم",
      "انحباس الكالسيوم في الداخل",
      "إفراز النواقل العصبية"
    ],
    "correctAnswer": 0,
    "explanation": "نفاذية الغشاء الخلوي للبوتاسيوم في وضع الراحة تفوق نفاذيته للصوديوم بحوالي 50 إلى 100 ضعف، وخروج البوتاسيوم المستمر يجعل الداخل سالباً (-70 to -90 mV).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "physiology",
      "general-nerve-muscle"
    ]
  },
  {
    "id": "phys-197",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة ALEXANDRIA] فترة الجموح المطلقة (Absolute refractory period) في القلب تمنع حدوث:",
    "options": [
      "ضربات القلب الهاجرة",
      "الكزاز القلبي أو الانقباض التكززي المستمر (Tetanic contraction)",
      "النبض الطبيعي",
      "استرخاء البطين"
    ],
    "correctAnswer": 1,
    "explanation": "فترة الجموح الطويلة في عضلة القلب (بسبب هضبة الكالسيوم Plateau phase) تمنع حدوث التكزز وتضمن زمناً كافياً لامتلاء البطينين بالدم في كل دورة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-198",
    "subjectId": "physiology",
    "chapterId": "cvs-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة ALEXANDRIA] أي هرمون يفرز من الأذينين استجابة لزيادة حجم وضغط الدم لزيادة طرد الصوديوم والماء بالبول؟",
    "options": [
      "الفازوبريسين (ADH)",
      "الألدوستيرون (Aldosterone)",
      "الببتيد الأذيني المدر للصوديوم (Atrial Natriuretic Peptide - ANP)",
      "الرينين (Renin)"
    ],
    "correctAnswer": 2,
    "explanation": "هرمون ANP يفرز من خلايا عضل الأذينين عند تمددها بزيادة الحجم، ويعمل على توسيع الشرايين وزيادة إفراز الصوديوم والماء في الكلى وتثبيط الرينين والألدوستيرون.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "physiology",
      "cvs-physiology"
    ]
  },
  {
    "id": "phys-199",
    "subjectId": "physiology",
    "chapterId": "respiratory-physiology",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة ASSIUT] الحجم المتبقي في الرئتين بعد أقصى زفير قسري يُعرف بـ:",
    "options": [
      "السعة الشهيقية",
      "السعة الحيوية (Vital Capacity)",
      "حجم الهواء الجاري (Tidal Volume)",
      "الحجم المتبقي (Residual Volume - RV)"
    ],
    "correctAnswer": 3,
    "explanation": "الحجم المتبقي (RV) هو الهواء الذي يبقى في الرئتين بعد أقصى زفير ولا يمكن قياسه مباشرة بجهاز قياس التنفس البسيط (Spirometry).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "physiology",
      "respiratory-physiology"
    ]
  },
  {
    "id": "phys-200",
    "subjectId": "physiology",
    "chapterId": "renal-physiology",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة CAIRO] الخلايا المجاورة للكبيبات (Juxtaglomerular cells) في الشريان الوارد الكلوي تفرز إنزيم:",
    "options": [
      "الرينين (Renin)",
      "الأنجيوتنسينوجين",
      "الألدوستيرون",
      "الإريثروبويتين"
    ],
    "correctAnswer": 0,
    "explanation": "تفرز خلايا JG إنزيم الرينين استجابة لانخفاض ضغط التروية الكلوية أو نقص الصوديوم عند البقعة الكثيفة (Macula densa) أو تنشيط الأعصاب السمبثاوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Guyton and Hall Textbook of Medical Physiology / Ganong's, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "physiology",
      "renal-physiology"
    ]
  }
];
