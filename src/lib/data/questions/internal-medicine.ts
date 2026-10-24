import { Question } from '../../types';

export const internalMedicineQuestions: Question[] = [
  {
    "id": "med-001",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "رجل عمره 58 سنة يدخن بشراهة، جاء يشكو من ألم عاصر ساحق خلف عظم القص يمتد للفك السفلي والذراع الأيسر مستمر منذ ساعة وغير مستجيب للنيتروجلسرين. رسم القلب (ECG) أظهر ارتفاعاً في قطعة ST (ST-segment elevation > 2mm) في المساري V1-V4. ما هو التشخيص؟",
    "options": [
      "ذبحة صدرية مستقرة (Stable Angina)",
      "احتشاء حاد في الجدار الأمامي لعضلة القلب (Acute Anterior STEMI)",
      "التهاب التامور الحاد (Acute Pericarditis)",
      "ارتجاع مريئي حاد"
    ],
    "correctAnswer": 1,
    "explanation": "الألم الإقفاري الحاد مع ارتفاع قطعة ST في المساري الصدرية الأمامية V1-V4 يعكس احتشاء حاداً كامل السماكة في الجدار الأمامي للبطين الأيسر (Anterior STEMI) ناتجاً عن انسداد حاد في الشريان التاجي الأيسر النازل (LAD). يتطلب فتح الشريان الفوري بالقسطرة التداخلية (Primary PCI) أو مذيبات التجلط.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine, 21st Ed., Ch. 270",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "med-002",
    "subjectId": "internal-medicine",
    "chapterId": "endocrinology-diabetes",
    "type": "clinical",
    "text": "مريض سكري من النوع الأول عمره 20 سنة، توقف عن أخذ الأنسولين لمدة يومين، جاء يعاني من تنفس عميق وسريع برائحة الأسيتون (Kussmaul breathing)، قيء، وآلام بطنية وجفاف. تحليل الدم: جلوكوز 450 mg/dL، حموضة الدم pH 7.15، البيكربونات 10 mEq/L، مع كيتونات إيجابية بالبول. ما هو حجر الزاوية الأهم في بدء العلاج؟",
    "options": [
      "جرعات عالية من بيكربونات الصوديوم وريدياً",
      "إعطاء محاليل الملح متساوية التوتر (0.9% Normal Saline) وريدياً لتعويض السوائل مع الأنسولين المائي",
      "حقن الجلوكاجون العضلي فوراً",
      "إعطاء البوتاسيوم بتركيز عالٍ بدون سوائل"
    ],
    "correctAnswer": 1,
    "explanation": "الحماض الكيتوني السكري (DKA): الخطوة الأكثر حيوية وأولوية فورية هي إنعاش الحجم بالسوائل الوريدية (IV 0.9% Normal Saline بمعدل 1-1.5 لتر في أول ساعة) لتصحيح الصدمة ونقص الحجم، يليه ضخ الأنسولين المائي العادي (Regular insulin) مع متابعة دقيقة لمستوى البوتاسيوم وتعويضه لتجنب هبوط البوتاسيوم القاتل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "ADA Standards of Medical Care in Diabetes & Harrison's",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "med-003",
    "subjectId": "internal-medicine",
    "chapterId": "hepatology-git",
    "type": "clinical",
    "text": "مريض تليف كبدي مصري ناتج عن فيروس C جاء في حالة تخليط ذهني ونعاس، مع وجود رجفان خافق في اليدين (Asterixis / Flapping tremor) عند مد الذراعين. ما هو الدواء الملين غير القابل للامتصاص المستخدم لتقليل امتصاص الأمونيا في القولون؟",
    "options": [
      "اللاكتولوز (Lactulose)",
      "الميتوكلوبراميد",
      "الأوميبرازول",
      "السبروفلوكساسين فقط"
    ],
    "correctAnswer": 0,
    "explanation": "الاعتلال الدماغي الكبدي (Hepatic Encephalopathy) ينجم عن فشل الكبد والتحويلات البابية الجهازية في التخلص من الأمونيا الناتجة عن بكتيريا الأمعاء. اللاكتولوز (Lactulose) هو سكر صناعي يتحلل في القولون لأحماض دهنية تخفض الـ pH، فيتحول الـ NH3 القابل للامتصاص إلى أيون أمونيوم NH4+ محبوس في البراز ومطروح للخارج.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Davidson's Principles and Practice of Medicine, Liver chapter",
    "university": "alexandria",
    "year": 2024
  },
  {
    "id": "med-004",
    "subjectId": "internal-medicine",
    "chapterId": "pulmonology",
    "type": "mcq",
    "text": "في اختبار وظائف الرئة (Spirometry)، ما هو المؤشر المعياري لتأكيد وجود متلازمة الانسداد الرئوي (Obstructive defect) كما في الربو والـ COPD؟",
    "options": [
      "انخفاض نسبة FEV1 / FVC إلى أقل من 0.70 (70%)",
      "ارتفاع السعة الحيوية القسرية (FVC > 120%)",
      "انخفاض السعة الرئوية الكلية فقط مع نسبة FEV1/FVC طبيعية",
      "ارتفاع ذروة التدفق الزفيري (PEFR)"
    ],
    "correctAnswer": 0,
    "explanation": "المعيار التشخيصي للانسداد الهوائي (Obstructive airway pattern) وفقاً لإرشادات GOLD و GINA هو هبوط نسبة حجم الزفير القسري في الثانية الأولى إلى السعة الحيوية القسرية (FEV1/FVC < 0.70). استجابة النسبة للـ Bronchodilator بزيادة FEV1 > 12% و 200 مل تميز الربو (عكوس Reversible) عن الـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "GOLD Guidelines for COPD & Harrison's",
    "university": "mansoura",
    "year": 2023
  },
  {
    "id": "med-005",
    "subjectId": "internal-medicine",
    "chapterId": "nephrology",
    "type": "mcq",
    "text": "الرباعي السريري الكلاسيكي للمتلازمة الكلوية (Nephrotic Syndrome) يشمل البيلة البروتينية الحادة (> 3.5 g/day)، ونقص ألبومين الدم، والوذمة الشديدة، بالإضافة إلى:",
    "options": [
      "فرط كوليسترول ودهون الدم (Hyperlipidemia & Lipiduria)",
      "البيلة الدموية العيانية وارتفاع الضغط كعلامة أساسية",
      "انخفاض الجلوبيولين المناعي فقط",
      "حصوات الكلى المتكررة"
    ],
    "correctAnswer": 0,
    "explanation": "تتميز المتلازمة النفروتية (Nephrotic syndrome) بـ: 1) زلال شديد بالبول (>3.5 جم/24 ساعة)، 2) نقص ألبومين البلازما (<3 جم/ديسيلتر)، 3) وذمة عامة (Generalized edema)، 4) فرط شحميات الدم (Hypercholesterolemia) نتيجة تحفيز الكبد لتصنيع البروتينات الدهنية استجابة لنقص الضغط الجرمي (Oncotic pressure).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Brenner and Rector's The Kidney",
    "university": "assiut",
    "year": 2024
  },
  {
    "id": "med-006",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 6 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-007",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 7 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-008",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 8 - امتحان جامعة ZAGAZIG] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-009",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 9 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-010",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 10 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-011",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 11 - امتحان جامعة MANSOURA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-012",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 12 - امتحان جامعة TANTA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-013",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 13 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-014",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 14 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-015",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 15 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-016",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 16 - امتحان جامعة MANSOURA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-017",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 17 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-018",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 18 - امتحان جامعة ZAGAZIG] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-019",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 19 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-020",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 20 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-021",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 21 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-022",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 22 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-023",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-024",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-025",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة AIN-SHAMS] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-026",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة TANTA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-027",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة ASSIUT] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-028",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-029",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-030",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-031",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة AIN-SHAMS] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-032",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-033",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-034",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-035",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-036",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-037",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-038",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-039",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-040",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-041",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-042",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة TANTA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-043",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة ASSIUT] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-044",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة TANTA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-045",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-046",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة TANTA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-047",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-048",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-049",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-050",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-051",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-052",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-053",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة AIN-SHAMS] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-054",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-055",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-056",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة MANSOURA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-057",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-058",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-059",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-060",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-061",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة ASSIUT] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-062",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-063",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة MANSOURA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-064",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-065",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-066",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-067",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة AIN-SHAMS] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-068",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-069",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-070",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-071",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-072",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-073",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-074",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-075",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-076",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة TANTA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-077",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-078",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة ZAGAZIG] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-079",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة AIN-SHAMS] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-080",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-081",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-082",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة ZAGAZIG] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-083",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-084",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة MANSOURA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-085",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-086",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-087",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-088",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة MANSOURA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-089",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة ASSIUT] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-090",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-091",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-092",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-093",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-094",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-095",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-096",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-097",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-098",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-099",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-100",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-101",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-102",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة MANSOURA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-103",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-104",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-105",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة ASSIUT] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-106",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة MANSOURA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-107",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-108",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-109",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة MANSOURA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-110",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-111",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-112",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-113",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-114",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة TANTA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-115",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-116",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-117",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة ASSIUT] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-118",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-119",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة AIN-SHAMS] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-120",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-121",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة MANSOURA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-122",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-123",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-124",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-125",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة MANSOURA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-126",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة ZAGAZIG] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-127",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة ASSIUT] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-128",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-129",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-130",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-131",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-132",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-133",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-134",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-135",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-136",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-137",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-138",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-139",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-140",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة ZAGAZIG] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-141",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة MANSOURA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-142",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة MANSOURA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-143",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-144",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-145",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة ASSIUT] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-146",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة TANTA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-147",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-148",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-149",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-150",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة ZAGAZIG] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-151",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-152",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة ZAGAZIG] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-153",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-154",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-155",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة AIN-SHAMS] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-156",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-157",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة MANSOURA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-158",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-159",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-160",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة MANSOURA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-161",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-162",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-163",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة MANSOURA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-164",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة TANTA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-165",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة AIN-SHAMS] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-166",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-167",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-168",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة ZAGAZIG] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-169",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-170",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-171",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-172",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-173",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة ALEXANDRIA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-174",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة MANSOURA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-175",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-176",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-177",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة ZAGAZIG] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-178",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-179",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-180",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة ZAGAZIG] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-181",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة TANTA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-182",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-183",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة AIN-SHAMS] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-184",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة AIN-SHAMS] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-185",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-186",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة ALEXANDRIA] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-187",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة AIN-SHAMS] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-188",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-189",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-190",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-191",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة MANSOURA] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-192",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-193",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-194",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-195",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-196",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة CAIRO] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-197",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة SUEZ] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية"
    ],
    "correctAnswer": 1,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-198",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة ASSIUT] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 2,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  },
  {
    "id": "med-199",
    "subjectId": "internal-medicine",
    "chapterId": "cardiology",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة CAIRO] في علاج قصور القلب الاحتقاني المزمن مع انخفاض الكسر القذفي (HFrEF)، الرباعي الدوائي الذهبي الخافض للوفيات يشمل:",
    "options": [
      "الكورتيزون ومضادات الالتهاب غير الستيرويدية",
      "الديجوكسين والفوروسيميد والأسبرين فقط",
      "حاصرات قنوات الكالسيوم مع النيترات بجرعات عالية",
      "ARNI / ACEi، حاصرات بيتا (Carvedilol / Metoprolol / Bisoprolol)، مضادات الألدوستيرون (MRA)، ومثبطات SGLT2"
    ],
    "correctAnswer": 3,
    "explanation": "الأدوية الأربعة الأساسية المثبتة لخفض الوفيات وإعادة البناء في HFrEF هي: 1) ARNI (Sacubitril/Valsartan) أو ACEi، 2) حاصرات بيتا المعتمدة للقلب، 3) مضادات مستقبلات القشرانيات المعدنية (Spironolactone/Eplerenone)، 4) مثبطات SGLT2 (Dapagliflozin/Empagliflozin).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "internal-medicine",
      "cardiology"
    ]
  },
  {
    "id": "med-200",
    "subjectId": "internal-medicine",
    "chapterId": "neurology-internal",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة SUEZ] العلاج الأساسي الحاسم لمريض الجلطة الدماغية الإقفارية الحادة (Acute Ischemic Stroke) عند وصوله خلال 4.5 ساعات من بدء الأعراض بدون موانع نزفية هو:",
    "options": [
      "مذيب التخثر الوريدي (IV Alteplase / rtPA)",
      "الأسبرين بجرعة وريدية عالية جداً كعلاج وحيد",
      "الهيبارين غير المجزأ بجرعة كاملة فوراً",
      "خفض ضغط الدم الشديد إلى 100/60 فورا"
    ],
    "correctAnswer": 0,
    "explanation": "مذيب الخثرة المؤتلف Alteplase (rtPA) يُعطى خلال النافذة الزمنية العلاجية (أقل من 4.5 ساعات) بعد نفي النزف الدماغي بالأشعة المقطعية، ومؤخراً الاستئصال الميكانيكي للخثرة (Thrombectomy) للشرايين الكبيرة حتى 24 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Harrison's Principles of Internal Medicine / Davidson's, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "internal-medicine",
      "neurology-internal"
    ]
  }
];
