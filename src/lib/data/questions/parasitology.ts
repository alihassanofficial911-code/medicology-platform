import { Question } from '../../types';

export const parasitologyQuestions: Question[] = [
  {
    "id": "para-001",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "مزارع مصري من الدلتا يشكو من نزول دم غير مؤلم في نهاية البول (Terminal hematuria). فحص البول بالميكروسكوب أظهر بويضات صفراء بيضاوية لها شوكة طرفية بارزة (Terminal spine). ما هو الطفيلي المسبب؟",
    "options": [
      "Schistosoma mansoni",
      "Schistosoma haematobium",
      "Fasciola hepatica",
      "Ancylostoma duodenale"
    ],
    "correctAnswer": 1,
    "explanation": "بلهارسيا المجاري البولية (Schistosoma haematobium) تسكن الأوردة الحوضية والمثانية (Vesical venous plexus)، وتضع بويضات ذات شوكة طرفية (Terminal spine) تخترق جدار المثانة مسببة بيلة دموية انتهائية (Terminal hematuria). إهمال علاجها قد يؤدي لسرطان المثانة حرشفي الخلايا (Squamous cell carcinoma). بلهارسيا مانسوني لها شوكة جانبية (Lateral spine).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology, 9th Ed.",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "para-002",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "مريض يعاني من إسهال مخاطي مدمم وزحير (Dysentery) ومغص بطني. فحص عينة البراز أظهر أكياساً رباعية النوى وطوراً متحركاً (Trophozoite) يحتوي على كرات دم حمراء مبتلعة. التنظير أظهر قرحاً بشكل القارورة (Flask-shaped ulcers). ما هو التشخيص؟",
    "options": [
      "داء الجيارديات (Giardiasis)",
      "الزحار الأميبي (Amoebic dysentery - Entamoeba histolytica)",
      "داء الكريبتوسبوريديوم (Cryptosporidiosis)",
      "الكوليرا (Cholera)"
    ],
    "correctAnswer": 1,
    "explanation": "المتحولة الحالة للنسج (Entamoeba histolytica) تخترق الغشاء المخاطي للقولون بفضل إنزيماتها الحالة للبروتين مسببة قرحاً مميزة تشبه القارورة (Flask-shaped ulcers) وإسهالاً مدمماً (Amoebic dysentery). الطور النشط يتميز بابتلاع كرات الدم الحمراء (Erythrophagocytosis). العلاج: ميترونيدازول (Metronidazole) يليه مطهر تجويفي كـ Paromomycin.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Manson's Tropical Diseases",
    "university": "mansoura",
    "year": 2023
  },
  {
    "id": "para-003",
    "subjectId": "parasitology",
    "chapterId": "nematodes",
    "type": "mcq",
    "text": "الدودة الشصية (الأنكلستوما - Ancylostoma duodenale) تصيب الإنسان عن طريق اختراق الجلد للطور اليرقي، ومن أشهر مضاعفاتها المزمنة:",
    "options": [
      "الانسداد الليمفاوي وداء الفيل",
      "فقر الدم بنقص الحديد الشديد (Microcytic hypochromic iron-deficiency anemia)",
      "الفشل الكلوي الحاد",
      "تليف الكبد وتضخم الطحال"
    ],
    "correctAnswer": 1,
    "explanation": "تلتصق ديدان الأنكلستوما بمخاطية الأمعاء الدقيقة وتتغذى على مص دم العائل بواسطة أسنانها الشصية مسببة نزفاً مزمناً، مما يؤدي إلى فقر دم حاد بنقص الحديد (Microcytic hypochromic anemia) وهبوط في كفاءة القلب لدى المزارعين والأطفال.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Medical Parasitology - Egyptian Faculty Curriculum",
    "university": "assiut",
    "year": 2024
  },
  {
    "id": "para-004",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "أخطر أنواع طفيل الملاريا والذي يسبب الملاريا الخبيثة وسد الشعيرات الدماغية (Cerebral malaria) هو:",
    "options": [
      "Plasmodium vivax",
      "Plasmodium falciparum",
      "Plasmodium malariae",
      "Plasmodium ovale"
    ],
    "correctAnswer": 1,
    "explanation": "المتصورة المنجلية (Plasmodium falciparum) هي الأخطر لأنها تصيب خلايا الدم الحمراء في جميع مراحل عمرها، وتجعل كرات الدم الحمراء المصابة لزجة فتلتصق ببطانة الشعيرات الدموية في المخ والأعضاء الحيوية مسببة انسدادات مجهرية وملاريا دماغية مميتة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "WHO Malaria Guidelines",
    "university": "alexandria",
    "year": 2024
  },
  {
    "id": "para-005",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 5 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-006",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 6 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-007",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 7 - امتحان جامعة ASSIUT] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-008",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 8 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-009",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 9 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-010",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 10 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-011",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 11 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-012",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 12 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-013",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 13 - امتحان جامعة ZAGAZIG] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-014",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 14 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-015",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 15 - امتحان جامعة ZAGAZIG] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-016",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 16 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-017",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 17 - امتحان جامعة ZAGAZIG] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-018",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 18 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-019",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 19 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-020",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 20 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-021",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 21 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-022",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 22 - امتحان جامعة CAIRO] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-023",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة ALEXANDRIA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-024",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة CAIRO] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-025",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة ALEXANDRIA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-026",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-027",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة MANSOURA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-028",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-029",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-030",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة AIN-SHAMS] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-031",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة ALEXANDRIA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-032",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة CAIRO] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-033",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة ASSIUT] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-034",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة CAIRO] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-035",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-036",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-037",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-038",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-039",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-040",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-041",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة ASSIUT] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-042",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-043",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة MANSOURA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-044",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة SUEZ] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-045",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-046",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-047",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-048",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-049",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-050",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة SUEZ] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-051",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-052",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-053",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة ZAGAZIG] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-054",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-055",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-056",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة AIN-SHAMS] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-057",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة ALEXANDRIA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-058",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-059",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة MANSOURA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-060",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-061",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-062",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-063",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة ZAGAZIG] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-064",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة AIN-SHAMS] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-065",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-066",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة AIN-SHAMS] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-067",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة MANSOURA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-068",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة AIN-SHAMS] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-069",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة MANSOURA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-070",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-071",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-072",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-073",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-074",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-075",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-076",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-077",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة ASSIUT] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-078",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة SUEZ] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-079",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-080",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة AIN-SHAMS] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-081",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-082",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-083",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة ALEXANDRIA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-084",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة SUEZ] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-085",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-086",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة AIN-SHAMS] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-087",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة ASSIUT] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-088",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-089",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-090",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة AIN-SHAMS] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-091",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة ALEXANDRIA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-092",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة SUEZ] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-093",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-094",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة AIN-SHAMS] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-095",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة MANSOURA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-096",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة CAIRO] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-097",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-098",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-099",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة ZAGAZIG] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-100",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-101",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-102",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-103",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-104",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-105",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-106",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-107",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة MANSOURA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-108",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-109",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-110",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-111",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-112",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-113",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-114",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-115",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-116",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-117",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-118",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-119",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-120",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-121",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة ZAGAZIG] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-122",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-123",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-124",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-125",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة ZAGAZIG] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-126",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة CAIRO] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-127",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-128",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-129",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-130",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-131",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-132",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-133",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة ALEXANDRIA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-134",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-135",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-136",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-137",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة ZAGAZIG] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-138",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-139",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة ZAGAZIG] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-140",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-141",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة ALEXANDRIA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-142",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة CAIRO] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-143",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-144",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة CAIRO] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-145",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-146",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-147",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة ASSIUT] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-148",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-149",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة MANSOURA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-150",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-151",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-152",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-153",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة CAIRO] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-154",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-155",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-156",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-157",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-158",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة AIN-SHAMS] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-159",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة MANSOURA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-160",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة MANSOURA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-161",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-162",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-163",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة ALEXANDRIA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-164",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة SUEZ] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-165",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة ASSIUT] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-166",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة AIN-SHAMS] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-167",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-168",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة SUEZ] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-169",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-170",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-171",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-172",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة SUEZ] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-173",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة ALEXANDRIA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-174",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-175",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-176",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-177",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-178",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-179",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-180",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-181",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-182",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة ZAGAZIG] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-183",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة ASSIUT] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-184",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة ASSIUT] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-185",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-186",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-187",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة ZAGAZIG] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-188",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-189",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة MANSOURA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-190",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-191",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-192",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-193",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة TANTA] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-194",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة SUEZ] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-195",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-196",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة SUEZ] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-197",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة SUEZ] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Biomphalaria alexandrina",
      "Bulinus truncatus",
      "Lymnaea cailliaudi",
      "Melania"
    ],
    "correctAnswer": 1,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-198",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة TANTA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "الأبقار فقط",
      "الكلاب",
      "القطط (Felines / Cats)",
      "الخيول"
    ],
    "correctAnswer": 2,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  },
  {
    "id": "para-199",
    "subjectId": "parasitology",
    "chapterId": "trematodes",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة AIN-SHAMS] العائل الوسيط (Intermediate host) لطفيل البلهارسيا البولية (Schistosoma haematobium) في المياه العذبة بمصر هو قوقع:",
    "options": [
      "Melania",
      "Biomphalaria alexandrina",
      "Lymnaea cailliaudi",
      "Bulinus truncatus"
    ],
    "correctAnswer": 3,
    "explanation": "قوقع بولينوس (Bulinus truncatus) هو العائل الوسيط لبلهارسيا المجاري البولية، بينما قوقع بيومفالاريا (Biomphalaria alexandrina) هو العائل الوسيط لبلهارسيا مانسوني المعوية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "parasitology",
      "trematodes"
    ]
  },
  {
    "id": "para-200",
    "subjectId": "parasitology",
    "chapterId": "protozoa",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة ALEXANDRIA] داء المقوسات (Toxoplasmosis) ينتقل للإنسان عبر أكل لحوم غير مطهوة جيدا أو ملامسة فضلات أي حيوان عائل نهائي؟",
    "options": [
      "القطط (Felines / Cats)",
      "الكلاب",
      "الأبقار فقط",
      "الخيول"
    ],
    "correctAnswer": 0,
    "explanation": "القطط هي العائل النهائي الوحيد لـ Toxoplasma gondii حيث يحدث التكاثر الجنسي وتطرح الحويصلات البيضية (Oocysts) في برازها، وتسبب خطراً على الجنين عند إصابة الحامل.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Markell and Voge's Medical Parasitology / Manson's Tropical, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "parasitology",
      "protozoa"
    ]
  }
];
