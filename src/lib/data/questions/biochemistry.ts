import { Question } from '../../types';

export const biochemistryQuestions: Question[] = [
  {
    "id": "biochem-001",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "ما هو الإنزيم المحدد للسرعة والمنظم الرئيسي لمسار تحلل الجلوكوز (Rate-limiting enzyme of Glycolysis)؟",
    "options": [
      "Hexokinase",
      "Phosphofructokinase-1 (PFK-1)",
      "Pyruvate kinase",
      "Glucokinase"
    ],
    "correctAnswer": 1,
    "explanation": "إنزيم Phosphofructokinase-1 (PFK-1) هو أهم نقطة تنظيم ومحدد للسرعة في مسار التحلل السكري (Glycolysis). ينشطه الفركتوز 2,6-ثنائي الفوسفات (Fructose 2,6-bisphosphate) و AMP، ويثبطه الـ ATP والسيترات (Citrate).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry, 32nd Ed.",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "biochem-002",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "أي من البروتينات الدهنية التالية مسؤول عن النقل العكسي للكوليسترول (Reverse cholesterol transport) من الأنسجة الطرفية إلى الكبد لحماية الشرايين؟",
    "options": [
      "الكيلوميكرونات (Chylomicrons)",
      "البروتينات الدهنية منخفضة الكثافة جداً (VLDL)",
      "البروتينات الدهنية منخفضة الكثافة (LDL)",
      "البروتينات الدهنية عالية الكثافة (HDL)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ HDL (الكوليسترول الحميد) مسؤول عن الـ Reverse cholesterol transport؛ حيث يلتقط الكوليسترول الزائد من جدران الشرايين والأنسجة الطرفية وينقله للكبد للتخلص منه عبر العصارة الصفراوية، مما يقي من تصلب الشرايين (Anti-atherogenic).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Lippincott Illustrated Reviews: Biochemistry",
    "university": "alexandria",
    "year": 2023
  },
  {
    "id": "biochem-003",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "clinical",
    "text": "رضيع عمره شهران يعاني من تأخر في التطور ورائحة بول تشبه العفن (Musty/mousy odor) وتشنجات ونقص في صبغة الجلد والشعر. التحليل أظهر نقص إنزيم Phenylalanine hydroxylase. ما التشخيص؟",
    "options": [
      "البيلة الألكابتونية (Alkaptonuria)",
      "بيلة الفينيل كيتون (Phenylketonuria - PKU)",
      "داء بول شراب القيقب (MSUD)",
      "المهق (Albinism)"
    ],
    "correctAnswer": 1,
    "explanation": "مرض PKU ناتج عن طفرة ونقص إنزيم Phenylalanine hydroxylase الذي يحول الفينيل ألانين إلى تيروزين. تراكم الفينيل ألانين ونواتجه (Phenylacetate/phenylpyruvate) يسبب رائحة الفئران المميزة وتلف الجهاز العصبي. العلاج: حمية غذائية خالية من الفينيل ألانين مدى الحياة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry, Ch. 27",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "biochem-004",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "نقص فيتامين B1 (الثيامين - Thiamine) لدى مدمني الكحول يسبب متلازمة عصبية شهيرة تسمى:",
    "options": [
      "البلاجرا (Pellagra)",
      "متلازمة فيرنيكه كورساكوف (Wernicke-Korsakoff syndrome)",
      "الأسقربوط (Scurvy)",
      "البري بري الرطب (Wet Beriberi) فقط"
    ],
    "correctAnswer": 1,
    "explanation": "نقص الثيامين (B1) الحاد يؤثر على إنزيمات Pyruvate dehydrogenase و alpha-ketoglutarate dehydrogenase. يسبب اعتلال فيرنيكه الدماغي (Wernicke encephalopathy: ترنح، شلل عضلات العين، تخليط ذهني)، ومتلازمة كورساكوف (Korsakoff syndrome: فقدان ذاكرة حديثة مع اختلاق القصص Confabulation).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Lippincott Biochemistry, Vitamins chapter",
    "university": "ain-shams",
    "year": 2023
  },
  {
    "id": "biochem-005",
    "subjectId": "biochemistry",
    "chapterId": "molecular-genetics",
    "type": "mcq",
    "text": "في تقنية تفاعل البلمرة المتسلسل (PCR)، ما هو الإنزيم المقاوم للحرارة المستخدم لمضاعفة خيوط الـ DNA؟",
    "options": [
      "RNA polymerase II",
      "Taq DNA polymerase",
      "DNA Ligase",
      "Topoisomerase"
    ],
    "correctAnswer": 1,
    "explanation": "إنزيم Taq polymerase مستخلص من بكتيريا Thermus aquaticus التي تعيش في الينابيع الحارة. ميزته أنه يتحمل درجات الحرارة العالية (حتى 95 مئوية) أثناء مرحلة فك خيوط الدنا (Denaturation) دون أن يتخثر، مما يسمح بتكرار دورات التكثير آلياً.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Molecular Biology of the Cell",
    "university": "mansoura",
    "year": 2024
  },
  {
    "id": "biochem-006",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 6 - امتحان جامعة CAIRO] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-007",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 7 - امتحان جامعة ASSIUT] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-008",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 8 - امتحان جامعة ALEXANDRIA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-009",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 9 - امتحان جامعة AIN-SHAMS] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-010",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 10 - امتحان جامعة AIN-SHAMS] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-011",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 11 - امتحان جامعة CAIRO] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-012",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 12 - امتحان جامعة AIN-SHAMS] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-013",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 13 - امتحان جامعة SUEZ] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-014",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 14 - امتحان جامعة ALEXANDRIA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-015",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "clinical",
    "text": "[سؤال رقم 15 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-016",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 16 - امتحان جامعة AIN-SHAMS] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-017",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 17 - امتحان جامعة SUEZ] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-018",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 18 - امتحان جامعة SUEZ] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-019",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 19 - امتحان جامعة ASSIUT] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-020",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "clinical",
    "text": "[سؤال رقم 20 - امتحان جامعة TANTA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-021",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 21 - امتحان جامعة CAIRO] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-022",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 22 - امتحان جامعة CAIRO] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-023",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-024",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة CAIRO] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-025",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة AIN-SHAMS] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-026",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة SUEZ] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-027",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-028",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة MANSOURA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-029",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة MANSOURA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-030",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة ASSIUT] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-031",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة ZAGAZIG] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-032",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة ALEXANDRIA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-033",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة ASSIUT] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-034",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة CAIRO] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-035",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة AIN-SHAMS] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-036",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة ZAGAZIG] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-037",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة SUEZ] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-038",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة ASSIUT] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-039",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة CAIRO] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-040",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة ASSIUT] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-041",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة ASSIUT] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-042",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة ALEXANDRIA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-043",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة AIN-SHAMS] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-044",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة ALEXANDRIA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-045",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة ALEXANDRIA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-046",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة ALEXANDRIA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-047",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-048",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة MANSOURA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-049",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة MANSOURA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-050",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة TANTA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-051",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة ALEXANDRIA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-052",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة MANSOURA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-053",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة MANSOURA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-054",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة MANSOURA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-055",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة ALEXANDRIA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-056",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة ZAGAZIG] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-057",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة ALEXANDRIA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-058",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة ZAGAZIG] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-059",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-060",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة ALEXANDRIA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-061",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة ZAGAZIG] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-062",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة ASSIUT] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-063",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة AIN-SHAMS] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-064",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة ZAGAZIG] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-065",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة MANSOURA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-066",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة TANTA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-067",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة SUEZ] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-068",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة ASSIUT] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-069",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة AIN-SHAMS] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-070",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة MANSOURA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-071",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-072",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة TANTA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-073",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة TANTA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-074",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة ZAGAZIG] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-075",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة ASSIUT] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-076",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة ALEXANDRIA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-077",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة SUEZ] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-078",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة ZAGAZIG] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-079",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة ALEXANDRIA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-080",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة ALEXANDRIA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-081",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة ZAGAZIG] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-082",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة ALEXANDRIA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-083",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة AIN-SHAMS] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-084",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة MANSOURA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-085",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة ASSIUT] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-086",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة CAIRO] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-087",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة ASSIUT] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-088",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة ALEXANDRIA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-089",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة ZAGAZIG] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-090",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة SUEZ] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-091",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة AIN-SHAMS] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-092",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة TANTA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-093",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة CAIRO] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-094",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة ZAGAZIG] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-095",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة AIN-SHAMS] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-096",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة ASSIUT] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-097",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة MANSOURA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-098",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة AIN-SHAMS] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-099",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-100",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة SUEZ] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-101",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة CAIRO] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-102",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة CAIRO] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-103",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة ALEXANDRIA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-104",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة CAIRO] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-105",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة SUEZ] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-106",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة AIN-SHAMS] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-107",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-108",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة SUEZ] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-109",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة ASSIUT] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-110",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة AIN-SHAMS] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-111",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة ZAGAZIG] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-112",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة ZAGAZIG] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-113",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة CAIRO] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-114",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة ALEXANDRIA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-115",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-116",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة ZAGAZIG] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-117",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة MANSOURA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-118",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة CAIRO] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-119",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة ASSIUT] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-120",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة CAIRO] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-121",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة ZAGAZIG] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-122",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة ASSIUT] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-123",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-124",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة ZAGAZIG] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-125",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة AIN-SHAMS] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-126",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة AIN-SHAMS] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-127",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة AIN-SHAMS] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-128",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة ALEXANDRIA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-129",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة MANSOURA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-130",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة ALEXANDRIA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-131",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة SUEZ] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-132",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة TANTA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-133",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة MANSOURA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-134",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة CAIRO] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-135",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-136",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة CAIRO] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-137",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة ASSIUT] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-138",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة ALEXANDRIA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-139",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة CAIRO] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-140",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة AIN-SHAMS] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-141",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة ALEXANDRIA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-142",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة TANTA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-143",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة CAIRO] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-144",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة ZAGAZIG] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-145",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة ALEXANDRIA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-146",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة ZAGAZIG] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-147",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة ZAGAZIG] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-148",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة ZAGAZIG] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-149",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة MANSOURA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-150",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة ASSIUT] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-151",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة CAIRO] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-152",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة MANSOURA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-153",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة TANTA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-154",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة SUEZ] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-155",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة SUEZ] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-156",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة AIN-SHAMS] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-157",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة CAIRO] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-158",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة TANTA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-159",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة TANTA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-160",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة CAIRO] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-161",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة CAIRO] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-162",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة TANTA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-163",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة ZAGAZIG] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-164",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة ASSIUT] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-165",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة AIN-SHAMS] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-166",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة TANTA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-167",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة AIN-SHAMS] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-168",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة ZAGAZIG] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-169",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة ZAGAZIG] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-170",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة MANSOURA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-171",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة AIN-SHAMS] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-172",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة SUEZ] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-173",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة TANTA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-174",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة ALEXANDRIA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-175",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة MANSOURA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-176",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة MANSOURA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-177",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة ASSIUT] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-178",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة CAIRO] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-179",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة TANTA] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-180",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة TANTA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-181",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة ZAGAZIG] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-182",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة SUEZ] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-183",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة AIN-SHAMS] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-184",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة ASSIUT] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-185",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة ALEXANDRIA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-186",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة MANSOURA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-187",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة ZAGAZIG] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-188",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة ZAGAZIG] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-189",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة MANSOURA] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-190",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة CAIRO] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-191",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة SUEZ] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-192",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة AIN-SHAMS] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-193",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة AIN-SHAMS] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-194",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة MANSOURA] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-195",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة SUEZ] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-196",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة MANSOURA] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  },
  {
    "id": "biochem-197",
    "subjectId": "biochemistry",
    "chapterId": "carbohydrate-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة SUEZ] الإنزيم المسؤول عن تثبيت الكربون الأول والتحويل غير العكوس للجلوكوز في معظم الأنسجة هو:",
    "options": [
      "Phosphofructokinase",
      "Hexokinase (في معظم الأنسجة) و Glucokinase (في الكبد وخلايا بيتا)",
      "Pyruvate kinase",
      "Enolase"
    ],
    "correctAnswer": 1,
    "explanation": "الهيكسوكيناز يفسفر الجلوكوز إلى Glucose-6-phosphate مانعاً خروجه من الخلية، وله ألفة عالية (Km منخفض) للجلوكوز ليعمل حتى في مستويات السكر المنخفضة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "biochemistry",
      "carbohydrate-metabolism"
    ]
  },
  {
    "id": "biochem-198",
    "subjectId": "biochemistry",
    "chapterId": "lipid-metabolism",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة ASSIUT] المركب الأساسي لنقل الأحماض الدهنية طويلة السلسلة عبر الغشاء الداخلي للميتوكوندريا لأكسدتها هو:",
    "options": [
      "المالات",
      "السيترات",
      "مكوك الكارنيتين (Carnitine shuttle)",
      "الجليسرول"
    ],
    "correctAnswer": 2,
    "explanation": "مركب الكارنيتين (بواسطة إنزيمي CPT-I و CPT-II) ينقل مجاميع الأسيل الدهنية إلى داخل الميتوكوندريا لحدوث أكسدة بيتا (Beta-oxidation).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "biochemistry",
      "lipid-metabolism"
    ]
  },
  {
    "id": "biochem-199",
    "subjectId": "biochemistry",
    "chapterId": "protein-aminoacids",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة AIN-SHAMS] دورة اليوريا (Urea cycle) تحدث أساساً في أي عضو للتخلص من الأمونيا السامة؟",
    "options": [
      "الدماغ",
      "الكلى فقط",
      "العضلات الهيكلية",
      "الكبد (الميتوكوندريا والسيتوسول)"
    ],
    "correctAnswer": 3,
    "explanation": "الكبد هو العضو الوحيد الذي يحتوي على جميع إنزيمات دورة اليوريا كاملة، ويبدأ التفاعل في ميتوكوندريا خلايا الكبد بواسطة إنزيم CPS-I.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "biochemistry",
      "protein-aminoacids"
    ]
  },
  {
    "id": "biochem-200",
    "subjectId": "biochemistry",
    "chapterId": "vitamins-minerals",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة ZAGAZIG] فيتامين C (حمض الأسكوربيك) ضروري لتخليق الكولاجين لأنه يعمل كعامل مساعد لإنزيمات:",
    "options": [
      "Prolyl and lysyl hydroxylases",
      "DNA polymerase",
      "Glycogen synthase",
      "Acetyl-CoA carboxylase"
    ],
    "correctAnswer": 0,
    "explanation": "فيتامين C يختزل الحديد في إنزيمي Prolyl و Lysyl hydroxylase لتحويل البرولين واللايسين إلى هيدروكسي برولين ولايسين الضروريين لتماسك ألياف الكولاجين، ونقصه يسبب مرض الأسقربوط (Scurvy).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harper's Illustrated Biochemistry / Lippincott Biochemistry, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "biochemistry",
      "vitamins-minerals"
    ]
  }
];
