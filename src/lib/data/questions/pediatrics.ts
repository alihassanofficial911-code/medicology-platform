import { Question } from '../../types';

export const pediatricsQuestions: Question[] = [
  {
    "id": "ped-001",
    "subjectId": "pediatrics",
    "chapterId": "neonatology",
    "type": "clinical",
    "text": "مولود تم تقييمه بعد دقيقة من الولادة: معدل ضربات القلب 110 نبضة/د، بكاء قوي وتنفس منتظم، ثني للأطراف مع حركة نشطة، عطس عند شفط الإفرازات، وجسم وردي مع زرقة في اليدين والقدمين (Acrocyanosis). كم تبلغ درجة أبغار (APGAR score)؟",
    "options": [
      "7 من 10",
      "8 من 10",
      "9 من 10",
      "10 من 10"
    ],
    "correctAnswer": 2,
    "explanation": "مقياس أبغار (APGAR): النبض >100 (+2)، التنفس والبكاء (+2)، التوتر العضلي (+2)، استجابة المنعكسات للشفط (+2)، واللون أطراف زرقاء وجسم وردي (+1). المجموع = 2 + 2 + 2 + 2 + 1 = 9 درجات من 10، وهي حالة ممتازة لحديث الولادة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Ed., Neonatology",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "ped-002",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "رضيع عمره 10 أشهر يعاني من نزلة معوية حادة وإسهال مائي. بالفحص: العينان غائرتان جداً، خامل وغير قادر على الشرب، وتراجع ثنية جلد البطن بطيء جداً (> 2 ثانية). وفقاً لتوصيات منظمة الصحة العالمية (WHO)، ما هو تصنيف الجفاف وخطة العلاج؟",
    "options": [
      "لا يوجد جفاف - الخطة أ (Home therapy Plan A)",
      "جفاف متوسط - الخطة ب بمحلول الجفاف الفموي (Plan B ORS)",
      "جفاف شديد - الخطة ج بالسوائل الوريدية (Severe Dehydration - Plan C IV Ringer's Lactate)",
      "صدمة إنتانية تستدعي مضاداً حيوياً وريدياً فقط"
    ],
    "correctAnswer": 2,
    "explanation": "وفقاً لمعايير WHO، وجود علامتين من: (خمول/فقدان وعي، عيون غائرة، عدم القدرة على الشرب، بطء شديد في رجوع ثنية الجلد لأكثر من ثانيتين) يُصنف كـ \"جفاف شديد\" (Severe dehydration). العلاج الفوري هو الخطة ج (Plan C): إعطاء 100 مل/كجم من محلول رينجر لاكتات وريدياً (30 مل/كجم في أول ساعة ثم 70 مل/كجم في الـ 5 ساعات التالية).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "WHO Guidelines on Management of Dehydration & Nelson Pediatrics",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "ped-003",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "أي من العلامات السريرية التالية يميز مرض الكواشيوركور (Kwashiorkor) عن مرض الهزال (Marasmus) عند الأطفال؟",
    "options": [
      "الاستسقاء وتورم الأطراف السفلية مع الحفاظ النسبي على دهن الوجه (Nutritional Edema)",
      "فقدان كامل لدهون الجسم وبروز العظام ومظهر وجه العجوز (Old man face)",
      "الشهية المفتوحة جداً للأكل في كل الأوقات",
      "غياب أي تغيرات في صبغة الشعر أو تضخم الكبد"
    ],
    "correctAnswer": 0,
    "explanation": "الكواشيوركور (Kwashiorkor) ينجم عن نقص حاد وانتقائي في البروتينات مع وفرة نسبية في الكربوهيدرات، مما يقلل بروتينات البلازما (Hypoalbuminemia) ويسبب استسقاء عاماً (Pitting edema) وتضخماً دهنياً بالكبد وتغيرات بالشعر والجلد. بينما الهزال (Marasmus) هو نقص عام في كل السعرات الحرارية ولا توجد به وذمة (No edema).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, Malnutrition Chapter",
    "university": "alexandria",
    "year": 2023
  },
  {
    "id": "ped-004",
    "subjectId": "pediatrics",
    "chapterId": "pediatric-chest-cardio",
    "type": "mcq",
    "text": "في رباعي فالوت (Tetralogy of Fallot) - أشهر مرض قلبي خلقي مزرق عند الأطفال - ما هو المكون المحدد لشدة الزرقة ونوبات نقص الأكسجين (Tet spells)؟",
    "options": [
      "عيب الحاجز البطيني (VSD)",
      "درجة تضيق مخرج البطين الأيمن والشريان الرئوي (Pulmonary infundibular stenosis)",
      "ركوب الشريان الأورطي فوق الحاجز (Overriding aorta)",
      "تضخم جدار البطين الأيمن"
    ],
    "correctAnswer": 1,
    "explanation": "تضيق مسار التدفق الرئوي (Subpulmonic / Infundibular stenosis) هو المحدد الرئيسي لاتجاه وحجم التحويلة الدموية (Right-to-left shunt). كلما زاد التضيق أو حدث تشنج فيه أثناء البكاء أو الجري، قل تدفق الدم للرئتين وتحول الدم غير المؤكسج للأورطي مسبباً نوبات الزرقة الحادة (Tet spells). وضعية القرفصاء (Squatting) تزيد المقاومة الجهازية لتقليل التحويلة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Park's Pediatric Cardiology for Practitioners",
    "university": "mansoura",
    "year": 2024
  },
  {
    "id": "ped-005",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 5 - امتحان جامعة SUEZ] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-006",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 6 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-007",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 7 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-008",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 8 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-009",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 9 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-010",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 10 - امتحان جامعة TANTA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-011",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 11 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-012",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 12 - امتحان جامعة TANTA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-013",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 13 - امتحان جامعة TANTA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-014",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 14 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-015",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 15 - امتحان جامعة SUEZ] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-016",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 16 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-017",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 17 - امتحان جامعة TANTA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-018",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 18 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-019",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 19 - امتحان جامعة TANTA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-020",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 20 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-021",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 21 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-022",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 22 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-023",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-024",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-025",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة TANTA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-026",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-027",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-028",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة ASSIUT] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-029",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-030",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة ZAGAZIG] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-031",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-032",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة TANTA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-033",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة SUEZ] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-034",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-035",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-036",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة ZAGAZIG] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-037",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-038",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-039",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-040",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-041",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة SUEZ] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-042",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-043",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-044",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-045",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-046",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-047",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-048",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-049",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة ALEXANDRIA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-050",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-051",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-052",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-053",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة ALEXANDRIA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-054",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-055",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-056",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-057",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-058",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-059",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-060",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-061",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة SUEZ] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-062",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-063",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة ALEXANDRIA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-064",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-065",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-066",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-067",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-068",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-069",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-070",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-071",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-072",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة ZAGAZIG] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-073",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-074",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة ZAGAZIG] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-075",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-076",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-077",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-078",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة TANTA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-079",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-080",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-081",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-082",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-083",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-084",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة ASSIUT] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-085",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-086",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-087",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-088",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة ASSIUT] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-089",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-090",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-091",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-092",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-093",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة ALEXANDRIA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-094",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-095",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-096",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-097",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-098",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-099",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-100",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة ASSIUT] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-101",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-102",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة ZAGAZIG] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-103",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة SUEZ] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-104",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-105",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-106",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-107",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-108",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-109",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة ALEXANDRIA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-110",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-111",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-112",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-113",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة ALEXANDRIA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-114",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-115",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة ALEXANDRIA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-116",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة TANTA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-117",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-118",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة TANTA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-119",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-120",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-121",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-122",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة ZAGAZIG] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-123",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-124",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-125",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-126",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة ASSIUT] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-127",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-128",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-129",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-130",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-131",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة SUEZ] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-132",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة ASSIUT] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-133",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-134",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-135",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-136",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-137",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-138",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة TANTA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-139",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-140",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-141",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-142",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-143",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-144",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة ASSIUT] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-145",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-146",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-147",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-148",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة ZAGAZIG] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-149",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-150",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-151",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-152",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة TANTA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-153",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-154",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-155",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-156",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-157",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-158",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-159",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-160",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-161",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-162",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-163",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة ALEXANDRIA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-164",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-165",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-166",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة TANTA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-167",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة SUEZ] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-168",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-169",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-170",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة ALEXANDRIA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-171",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-172",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة ZAGAZIG] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-173",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة SUEZ] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-174",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة ASSIUT] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-175",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-176",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-177",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-178",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة AIN-SHAMS] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-179",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة SUEZ] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-180",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة TANTA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-181",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة CAIRO] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-182",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-183",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة TANTA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-184",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة ASSIUT] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-185",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة SUEZ] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-186",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة MANSOURA] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-187",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة ASSIUT] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-188",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة ZAGAZIG] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-189",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة MANSOURA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-190",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-191",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة TANTA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-192",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة CAIRO] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-193",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة AIN-SHAMS] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-194",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-195",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة ALEXANDRIA] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-196",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-197",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "يرقان دائم منذ اليوم الأول"
    ],
    "correctAnswer": 1,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-198",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  },
  {
    "id": "ped-199",
    "subjectId": "pediatrics",
    "chapterId": "gastro-dehydration",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة ZAGAZIG] الرضيع المصاب بالتضيق البوابي الضخامي (Infantile Hypertrophic Pyloric Stenosis) يظهر سريرياً عند عمر 3-6 أسابيع بـ:",
    "options": [
      "يرقان دائم منذ اليوم الأول",
      "قيء صفراوي أخضر فور الولادة مباشرة",
      "إسهال مخاطي مدمم مع انتفاخ حاد",
      "قيء قذفي غير صفراوي (Non-bilious projectile vomiting) بعد الرضاعة مع كتلة تشبه حبة الزيتون في البطن"
    ],
    "correctAnswer": 3,
    "explanation": "تضخم عضلة البواب يمنع مرور الحليب من المعدة للأمعاء مسبباً قيئاً قذفياً قوياً غير مدمم ولا صفراوي، ويؤدي إلى قلاء أيضي بنقص الكلور والبوتاسيوم (Hypochloremic hypokalemic metabolic alkalosis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pediatrics",
      "gastro-dehydration"
    ]
  },
  {
    "id": "ped-200",
    "subjectId": "pediatrics",
    "chapterId": "malnutrition-rickets",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة SUEZ] علامات الكساح النشط (Active rickets) في فحص رأس الطفل الرضيع تشمل:",
    "options": [
      "تطري المنصف العظمي للجمجمة (Craniotabes) وتأخر انغلاق اليافوخ الأمامي والبروز الجبهي (Frontal bossing)",
      "صغر حجم الرأس الشديد والانغلاق المبكر للدروز",
      "زرقة في القرنية وصلابة مفرطة للجمجمة",
      "بروز الفك السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "الكساح بنقص فيتامين D يسبب نقص تكلس العظام: في الجمجمة يظهر Craniotabes واليافوخ الواسع والـ Frontal bossing، وفي القفص الصدري Rachitic rosary، وفي الأطراف تضخم نهايات العظام وتقوس الساقين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Nelson Textbook of Pediatrics, 21st Edition, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pediatrics",
      "malnutrition-rickets"
    ]
  }
];
