import { Question } from '../../types';

export const pathologyQuestions: Question[] = [
  {
    "id": "path-001",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "النوع الأكثر شيوعاً للنخر النسيجي (Necrosis) الناجم عن نقص التروية الدموية الشديد (Ischemia) في معظم الأعضاء الصلبة (كالقلب والكلى والطحال) هو:",
    "options": [
      "النخر السائل (Liquefactive necrosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الجبني (Caseous necrosis)",
      "النخر الدهني الإنزيمي (Fat necrosis)"
    ],
    "correctAnswer": 1,
    "explanation": "النخر التجلطي (Coagulative necrosis) هو النمط المميز لاحتشاءات الأعضاء الصلبة كاحتشاء عضلة القلب (Myocardial infarction). فيه تفسد البروتينات الإنزيمية فيتأخر التحلل الذاتي، وتظل الهياكل الخلوية الشبحية (Ghost cells) محفوظة لعدة أيام. استثناء هام: احتشاء المخ يسبب Liquefactive necrosis.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, 10th Ed.",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "path-002",
    "subjectId": "pathology",
    "chapterId": "inflammation-repair",
    "type": "clinical",
    "text": "عينة نسيجية من رئة مريض يشكو من سعال مزمن مصحوب بدم وحمى ليلية، أظهرت ورماً حبيبياً (Granuloma) يحتوي على نخر جبني مركزي (Caseous necrosis) وخلايا لانجهانز العملاقة (Langhans giant cells). ما المسبب المرجح؟",
    "options": [
      "الساركويد (Sarcoidosis)",
      "الدرن الرئوي (Mycobacterium tuberculosis)",
      "ورم فيجنر الحبيبي (Granulomatosis with polyangiitis)",
      "داء البروسيلات (Brucellosis)"
    ],
    "correctAnswer": 1,
    "explanation": "الورم الحبيبي الجبني (Caseating granuloma) المحاط بخلايا طلائعية (Epithelioid macrophages) وخلايا لانجهانز العملاقة متعددة النوى على شكل حدوة حصان، مع نخر خثري يشبه الجبن هو السمة المرضية المميزة لمرض الدرن (Tuberculosis). حبيبيات الساركويد غير متجبنة (Non-caseating).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins Pathology, Ch. 3 & 15",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "path-003",
    "subjectId": "pathology",
    "chapterId": "hemodynamic-disorders",
    "type": "mcq",
    "text": "ثالوث فيرشو (Virchow's triad) يحدد العوامل الثلاثة الرئيسية المؤهبة لحدوث التجلط الوريدي (Thrombosis). ما هي هذه العوامل؟",
    "options": [
      "نقص الصفائح، توسع الأوعية، انخفاض ضغط الدم",
      "أذية البطانة الوعائية، ركود أو اضطراب تدفق الدم، فرط تخثر الدم (Endothelial injury, Stasis, Hypercoagulability)",
      "الحمى، تسارع النبض، النزف الشعيري",
      "نقص الأكسجين، تضخم الكبد، فقر الدم"
    ],
    "correctAnswer": 1,
    "explanation": "ثالوث فيرشو (Virchow triad) يشمل: 1) Endothelial injury (تلف البطانة الوعائية)، 2) Stasis or turbulence of blood flow (ركود الدم أو اضطراب الجريان)، 3) Hypercoagulability (فرط القابلية للتخثر كالـ Factor V Leiden أو السرطان). هذا الثالوث هو الأساس المرضي لتجلط الأوردة العميقة (DVT).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins & Cotran, Ch. 4",
    "university": "alexandria",
    "year": 2023
  },
  {
    "id": "path-004",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "الجين الملقب بـ \"حارس الجينوم\" (Guardian of the Genome) والذي يتحور في أكثر من 50% من جميع الأورام السرطانية البشرية هو:",
    "options": [
      "RAS oncogene",
      "TP53 (Tumor suppressor p53)",
      "HER2/neu",
      "BCL-2"
    ],
    "correctAnswer": 1,
    "explanation": "الجين الكابت للأورام TP53 يرمّز لبروتين p53 الذي يراقب سلامة الـ DNA. عند حدوث تلف جيني، يوقف دورة الخلية في مرحلة G1/S لإعطاء فرصة للإصلاح، أو يحفز الموت المبرمج (Apoptosis) إذا كان التلف غير قابل للإصلاح. فقدانه يسمح بتراكم الطفرات وتطور السرطان.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins Pathologic Basis of Disease, Neoplasia chapter",
    "university": "mansoura",
    "year": 2024
  },
  {
    "id": "path-005",
    "subjectId": "pathology",
    "chapterId": "systemic-pathology",
    "type": "clinical",
    "text": "شاب عمره 18 سنة لاحظ بولاً داكناً بلون الشاي وتورماً حول العينين (Periorbital edema) بعد أسبوعين من إصابته بالتهاب الحلق بالبكتيريا العقدية. ما الآلية المرضية للـ Post-streptococcal glomerulonephritis؟",
    "options": [
      "عدوى بكتيرية صديدية مباشرة في نسيج الكلى",
      "ترسب معقدات مناعية (Immune complex deposition - Type III hypersensitivity)",
      "تفاعل فرط حساسية فوري بوساطة IgE (Type I)",
      "تليف حبيبي ناتج عن الفشل الكلوي المزمن"
    ],
    "correctAnswer": 1,
    "explanation": "التهاب كبيبات الكلى التالي للمكورات العقدية (PSGN) هو تفاعل فرط حساسية من النوع الثالث (Type III Hypersensitivity). تتكون معقدات مناعية من الأجسام المضادة مع مستضدات البكتيريا العقدية وتترسب في الأغشية القاعدية للكبيبات مسببة تفاعل مكملات مناعية ونمط Subepithelial humps تحت الميكروسكوب الإلكتروني.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins Pathology, The Kidney",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "path-006",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 6 - امتحان جامعة CAIRO] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-007",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 7 - امتحان جامعة MANSOURA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-008",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 8 - امتحان جامعة ZAGAZIG] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-009",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 9 - امتحان جامعة AIN-SHAMS] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-010",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 10 - امتحان جامعة ASSIUT] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-011",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 11 - امتحان جامعة ALEXANDRIA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-012",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 12 - امتحان جامعة ASSIUT] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-013",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 13 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-014",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 14 - امتحان جامعة ZAGAZIG] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-015",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 15 - امتحان جامعة CAIRO] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-016",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 16 - امتحان جامعة ALEXANDRIA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-017",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 17 - امتحان جامعة TANTA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-018",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 18 - امتحان جامعة ALEXANDRIA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-019",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 19 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-020",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 20 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-021",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 21 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-022",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 22 - امتحان جامعة TANTA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-023",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-024",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة SUEZ] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-025",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة ASSIUT] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-026",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة ALEXANDRIA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-027",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-028",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة ASSIUT] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-029",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة ASSIUT] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-030",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة ALEXANDRIA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-031",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة CAIRO] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-032",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-033",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة MANSOURA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-034",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-035",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة CAIRO] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-036",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة MANSOURA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-037",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة ASSIUT] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-038",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة TANTA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-039",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة SUEZ] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-040",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-041",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة ZAGAZIG] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-042",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-043",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة ASSIUT] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-044",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة ASSIUT] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-045",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة SUEZ] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-046",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-047",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-048",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة ASSIUT] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-049",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة CAIRO] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-050",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة CAIRO] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-051",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-052",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة ALEXANDRIA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-053",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة ALEXANDRIA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-054",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة ALEXANDRIA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-055",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-056",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة ALEXANDRIA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-057",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة AIN-SHAMS] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-058",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة ALEXANDRIA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-059",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة SUEZ] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-060",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة ASSIUT] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-061",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة CAIRO] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-062",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة CAIRO] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-063",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة CAIRO] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-064",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة TANTA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-065",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة ALEXANDRIA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-066",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-067",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة ZAGAZIG] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-068",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة ALEXANDRIA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-069",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة ALEXANDRIA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-070",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-071",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة SUEZ] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-072",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-073",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة ALEXANDRIA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-074",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة SUEZ] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-075",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة ALEXANDRIA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-076",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-077",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-078",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة AIN-SHAMS] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-079",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة ASSIUT] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-080",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة ASSIUT] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-081",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة ALEXANDRIA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-082",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة ASSIUT] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-083",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة ZAGAZIG] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-084",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة AIN-SHAMS] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-085",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة ZAGAZIG] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-086",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة SUEZ] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-087",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-088",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-089",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة AIN-SHAMS] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-090",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة ZAGAZIG] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-091",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة TANTA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-092",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة CAIRO] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-093",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة ALEXANDRIA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-094",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة ALEXANDRIA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-095",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة ASSIUT] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-096",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة ZAGAZIG] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-097",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-098",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة ALEXANDRIA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-099",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة CAIRO] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-100",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة CAIRO] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-101",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة ZAGAZIG] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-102",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-103",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة CAIRO] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-104",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة SUEZ] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-105",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة ALEXANDRIA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-106",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة ASSIUT] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-107",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة AIN-SHAMS] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-108",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة CAIRO] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-109",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-110",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة TANTA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-111",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة CAIRO] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-112",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-113",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-114",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-115",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة ALEXANDRIA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-116",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة TANTA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-117",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة ZAGAZIG] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-118",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة TANTA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-119",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-120",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة ASSIUT] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-121",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة AIN-SHAMS] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-122",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-123",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة ASSIUT] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-124",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة ASSIUT] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-125",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة ZAGAZIG] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-126",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-127",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة CAIRO] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-128",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة SUEZ] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-129",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة AIN-SHAMS] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-130",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة CAIRO] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-131",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-132",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة SUEZ] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-133",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة AIN-SHAMS] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-134",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-135",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة CAIRO] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-136",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة SUEZ] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-137",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة ASSIUT] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-138",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة CAIRO] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-139",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة TANTA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-140",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة ALEXANDRIA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-141",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة MANSOURA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-142",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة MANSOURA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-143",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة CAIRO] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-144",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة SUEZ] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-145",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة CAIRO] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-146",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة AIN-SHAMS] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-147",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة ASSIUT] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-148",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة TANTA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-149",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة SUEZ] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-150",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-151",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة CAIRO] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-152",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة SUEZ] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-153",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة ALEXANDRIA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-154",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة MANSOURA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-155",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة ALEXANDRIA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-156",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة SUEZ] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-157",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة MANSOURA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-158",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة CAIRO] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-159",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة MANSOURA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-160",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة AIN-SHAMS] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-161",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة TANTA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-162",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة ALEXANDRIA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-163",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة CAIRO] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-164",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-165",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة AIN-SHAMS] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-166",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة ZAGAZIG] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-167",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-168",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة ZAGAZIG] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-169",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة ALEXANDRIA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-170",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-171",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة MANSOURA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-172",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة CAIRO] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-173",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة ASSIUT] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-174",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة SUEZ] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-175",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة ASSIUT] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-176",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة MANSOURA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-177",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة ASSIUT] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-178",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة AIN-SHAMS] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-179",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة ALEXANDRIA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-180",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة MANSOURA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-181",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة TANTA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-182",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة ZAGAZIG] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-183",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة ZAGAZIG] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-184",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة MANSOURA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-185",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة TANTA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-186",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة AIN-SHAMS] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-187",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة ASSIUT] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-188",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة ALEXANDRIA] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-189",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة TANTA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 1,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-190",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة AIN-SHAMS] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الغنغريني",
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الجبني"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-191",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة SUEZ] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الضمور (Atrophy)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الحؤول النسيجي (Metaplasia)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-192",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة ZAGAZIG] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 0,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-193",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة MANSOURA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر التجلطي (Coagulative necrosis)",
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-194",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة ZAGAZIG] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "فرط التنسج (Hyperplasia)",
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-195",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة SUEZ] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الليفي (Fibroma)",
      "الورم الغدي (Adenoma)",
      "الورم الحليمي (Papilloma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)"
    ],
    "correctAnswer": 3,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-196",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة ZAGAZIG] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "الانتحار الخلوي المبرمج (Apoptosis)",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "النخر الجبني"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-197",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة ZAGAZIG] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "خلل التنسج (Dysplasia)",
      "الحؤول النسيجي (Metaplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-198",
    "subjectId": "pathology",
    "chapterId": "neoplasia",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة MANSOURA] أي ورم من التالي يُصنف كورم خبيث رغم انتهائه باللاحقة (oma)؟",
    "options": [
      "الورم الحليمي (Papilloma)",
      "الورم الغدي (Adenoma)",
      "الورم الليمفاوي (Lymphoma) والورم القتامي (Melanoma)",
      "الورم الليفي (Fibroma)"
    ],
    "correctAnswer": 2,
    "explanation": "بعض الأورام الخبيثة تنتهي تاريخياً بـ oma مثل: Melanoma (سرطان الخلايا الصبغية)، Lymphoma (سرطان العقد الليمفاوية)، Seminoma، و Hepatoma.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pathology",
      "neoplasia"
    ]
  },
  {
    "id": "path-199",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة MANSOURA] الموت الخلوي المبرمج المنظم جينياً بدون حدوث ارتكاس التهابي محيطي يسمى:",
    "options": [
      "النخر الجبني",
      "النخر التجلطي (Coagulative necrosis)",
      "النخر الغنغريني",
      "الانتحار الخلوي المبرمج (Apoptosis)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Apoptosis مبرمج ونظيف ويحدث بانكماش الخلية وتكثف الكروماتين وتفتتها لأجسام مواتية (Apoptotic bodies) تبتلعها البلعميات دون تسرب محتويات تسبب التهاباً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  },
  {
    "id": "path-200",
    "subjectId": "pathology",
    "chapterId": "cell-injury",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة ASSIUT] تحول النسيج الظهاري المهدب في القصبات الهوائية للمدخنين إلى نسيج حرشفي طبقي يُعد مثالاً على:",
    "options": [
      "الحؤول النسيجي (Metaplasia)",
      "خلل التنسج (Dysplasia)",
      "فرط التنسج (Hyperplasia)",
      "الضمور (Atrophy)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Metaplasia هو تغير عكوس يتحول فيه نوع خلوي ناضج إلى نوع خلوي ناضج آخر أكثر تحملاً للظروف القاسية (كتحول الخلايا المهدبة إلى حرشفية لتحمل دخان السجائر).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Robbins and Cotran Pathologic Basis of Disease, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pathology",
      "cell-injury"
    ]
  }
];
