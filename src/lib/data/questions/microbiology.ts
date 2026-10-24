import { Question } from '../../types';

export const microbiologyQuestions: Question[] = [
  {
    "id": "micro-001",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "ما هو المكون المميز في جدار الخلية البكتيرية سالبة الجرام (Gram-negative bacteria) والذي يعمل كسم داخلي (Endotoxin) مسبباً الصدمة الإنتانية؟",
    "options": [
      "حمض التيكويك (Teichoic acid)",
      "عديد السكاريد الشحمي (Lipopolysaccharide - LPS / Lipid A)",
      "الببتيدوجليكان السميك",
      "الكولسترول الغشائي"
    ],
    "correctAnswer": 1,
    "explanation": "السم الداخلي (Endotoxin) هو جزء لا يتجزأ من الغشاء الخارجي للبكتيريا سالبة الجرام، وتحديداً جزء الليبيد أ (Lipid A) من مركب الـ LPS. عند تحلل البكتيريا، يطلق الـ Lipid A محفزاً الخلايا البلعمية لإفراز كميات هائلة من TNF-alpha و IL-1، مسبباً الحمى والصدمة الإنتانية (Septic shock).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, 28th Ed.",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "micro-002",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "مريض في المستشفى تلقى مضادات حيوية واسعة المجال لعدة أسابيع، ثم أصيب بإسهال مائي شديد وكريه الرائحة ومغص. تنظير القولون أظهر أغشية كاذبة صفراء مبيضة (Pseudomembranous colitis). ما هي البكتيريا المسببة؟",
    "options": [
      "Clostridioides difficile",
      "Salmonella typhi",
      "Shigella dysenteriae",
      "Escherichia coli O157:H7"
    ],
    "correctAnswer": 0,
    "explanation": "المطثية العسيرة (Clostridioides difficile) هي بكتيريا لاهوائية مكونة للأبواغ. تدمير الفلورا الطبيعية بالمضادات الحيوية (خاصة Clindamycin أو Cephalosporins) يسمح لها بالتكاثر وإفراز التوكسين A (Enterotoxin) والتوكسين B (Cytotoxin)، مما يسبب التهاب القولون الغشائي الكاذب. العلاج: فانومايسين فموي (Oral Vancomycin) أو فيداكسوميسين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Levinson's Review of Medical Microbiology & Immunology",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "micro-003",
    "subjectId": "microbiology",
    "chapterId": "virology",
    "type": "mcq",
    "text": "في التشخيص المصلي لالتهاب الكبد B (Hepatitis B serology)، ظهور الأجسام المضادة anti-HBs وحدها فقط في الدم يدل على:",
    "options": [
      "عدوى حادة نشطة (Acute active infection)",
      "عدوى مزمنة مستمرة (Chronic infection)",
      "مناعة ناتجة عن أخذ التطعيم (Immunity due to Vaccination)",
      "مناعة ناتجة عن شفاء من عدوى سابقة طبيعية"
    ],
    "correctAnswer": 2,
    "explanation": "وجود Anti-HBs فقط مع سلبية مستضد السطح (HBsAg negative) وسلبية الأجسام المضادة للب (Anti-HBc negative) هو النمط النموذجي لمن تلقى تطعيم فيروس B بنجاح (Vaccination). أما لو كانت المناعة ناتجة عن عدوى سابقة طبيعية شفي منها المريض فسيكون الـ Anti-HBc IgG إيجابياً أيضاً.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "CDC Guidelines & Jawetz Microbiology",
    "university": "alexandria",
    "year": 2023
  },
  {
    "id": "micro-004",
    "subjectId": "microbiology",
    "chapterId": "immunology",
    "type": "mcq",
    "text": "تفاعل فرط الحساسية من النوع الأول (Type I Immediate Hypersensitivity) كالربو الشعبي والصدمة التحسسية (Anaphylaxis) يتوسطه أي نوع من الأجسام المضادة؟",
    "options": [
      "IgA",
      "IgM",
      "IgE",
      "IgG"
    ],
    "correctAnswer": 2,
    "explanation": "تفاعلات الحساسية الفورية (Type I) تتم عبر ارتباط المستضد (Allergen) بأجسام مضادة من نوع IgE مثبتة مسبقاً على مستقبلات الخلايا الصارية (Mast cells) والقاعدية (Basophils)، مما يحفز التحلل الفوري للحبيبات وإطلاق الهيستامين وموسعات الأوعية واللوكوترينات.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Janeway's Immunobiology, 9th Ed.",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "micro-005",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 5 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-006",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 6 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-007",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 7 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-008",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 8 - امتحان جامعة MANSOURA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-009",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 9 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-010",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 10 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-011",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 11 - امتحان جامعة AIN-SHAMS] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-012",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 12 - امتحان جامعة CAIRO] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-013",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 13 - امتحان جامعة ZAGAZIG] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-014",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 14 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-015",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 15 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-016",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 16 - امتحان جامعة ALEXANDRIA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-017",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 17 - امتحان جامعة MANSOURA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-018",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 18 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-019",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 19 - امتحان جامعة ZAGAZIG] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-020",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 20 - امتحان جامعة ASSIUT] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-021",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 21 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-022",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 22 - امتحان جامعة CAIRO] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-023",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-024",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة CAIRO] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-025",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة ASSIUT] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-026",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة ALEXANDRIA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-027",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-028",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-029",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-030",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة AIN-SHAMS] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-031",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة MANSOURA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-032",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة AIN-SHAMS] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-033",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة ASSIUT] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-034",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-035",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-036",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-037",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة AIN-SHAMS] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-038",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة MANSOURA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-039",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة AIN-SHAMS] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-040",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-041",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-042",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة MANSOURA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-043",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-044",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة ASSIUT] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-045",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-046",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-047",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-048",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة ASSIUT] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-049",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-050",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة AIN-SHAMS] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-051",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-052",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-053",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة ASSIUT] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-054",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة ALEXANDRIA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-055",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-056",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-057",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-058",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-059",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة AIN-SHAMS] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-060",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-061",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-062",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-063",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-064",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة CAIRO] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-065",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة ASSIUT] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-066",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-067",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة ZAGAZIG] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-068",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة MANSOURA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-069",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة AIN-SHAMS] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-070",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة CAIRO] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-071",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة AIN-SHAMS] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-072",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-073",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-074",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة AIN-SHAMS] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-075",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-076",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة ALEXANDRIA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-077",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة ZAGAZIG] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-078",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة ASSIUT] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-079",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-080",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-081",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-082",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة CAIRO] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-083",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-084",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة CAIRO] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-085",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-086",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة CAIRO] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-087",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-088",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-089",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة ASSIUT] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-090",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-091",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة MANSOURA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-092",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة ASSIUT] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-093",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-094",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-095",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة MANSOURA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-096",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-097",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-098",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-099",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-100",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-101",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-102",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-103",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-104",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-105",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة MANSOURA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-106",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة ASSIUT] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-107",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-108",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة MANSOURA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-109",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة MANSOURA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-110",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة ASSIUT] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-111",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة ZAGAZIG] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-112",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-113",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة ASSIUT] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-114",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة ASSIUT] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-115",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة ASSIUT] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-116",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-117",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-118",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-119",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-120",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-121",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة ASSIUT] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-122",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة CAIRO] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-123",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-124",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-125",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة ASSIUT] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-126",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-127",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة ZAGAZIG] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-128",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-129",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة ZAGAZIG] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-130",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-131",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة MANSOURA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-132",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة ASSIUT] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-133",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-134",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة MANSOURA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-135",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-136",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-137",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-138",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-139",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-140",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة AIN-SHAMS] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-141",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة ZAGAZIG] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-142",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-143",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-144",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-145",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة ZAGAZIG] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-146",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة ALEXANDRIA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-147",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة AIN-SHAMS] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-148",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة MANSOURA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-149",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة MANSOURA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-150",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-151",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة ASSIUT] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-152",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة ALEXANDRIA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-153",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة ZAGAZIG] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-154",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة CAIRO] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-155",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-156",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة AIN-SHAMS] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-157",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة AIN-SHAMS] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-158",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-159",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-160",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة MANSOURA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-161",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-162",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-163",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة AIN-SHAMS] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-164",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة ALEXANDRIA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-165",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-166",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة ALEXANDRIA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-167",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-168",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-169",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة SUEZ] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-170",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة ALEXANDRIA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-171",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة ZAGAZIG] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-172",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-173",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-174",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة SUEZ] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-175",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة AIN-SHAMS] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-176",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-177",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-178",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة MANSOURA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-179",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-180",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة AIN-SHAMS] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-181",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-182",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-183",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة MANSOURA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-184",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة MANSOURA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-185",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة AIN-SHAMS] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-186",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة ALEXANDRIA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-187",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة ASSIUT] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-188",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة ALEXANDRIA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-189",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة MANSOURA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-190",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة TANTA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-191",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-192",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة CAIRO] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-193",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة TANTA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-194",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة ZAGAZIG] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-195",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-196",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة MANSOURA] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-197",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة CAIRO] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "الكتالاز السلبي",
      "إنزيم التخثر (Coagulase positive)",
      "الأوكسيداز الإيجابي",
      "تحلل السكروز اللاهوائي فقط"
    ],
    "correctAnswer": 1,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-198",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة AIN-SHAMS] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 2,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  },
  {
    "id": "micro-199",
    "subjectId": "microbiology",
    "chapterId": "systemic-bacteriology",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة ALEXANDRIA] المكورات العنقودية الذهبية (Staphylococcus aureus) تتميز مخبرياً عن باقي العنقوديات بإنتاجها إنزيم:",
    "options": [
      "تحلل السكروز اللاهوائي فقط",
      "الكتالاز السلبي",
      "الأوكسيداز الإيجابي",
      "إنزيم التخثر (Coagulase positive)"
    ],
    "correctAnswer": 3,
    "explanation": "اختبار الـ Coagulase هو الفاحص المميز لـ S. aureus (Coagulase-positive)، بينما المكورات العنقودية البشروية (S. epidermidis) و S. saprophyticus سالبة للتخثر (CoNS).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "microbiology",
      "systemic-bacteriology"
    ]
  },
  {
    "id": "micro-200",
    "subjectId": "microbiology",
    "chapterId": "general-bacteriology",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة AIN-SHAMS] المطثية الوشيقية (Clostridium botulinum) تسبب التسمم السجقي (Botulism) عن طريق إفراز توكسين يقوم بـ:",
    "options": [
      "تثبيط إفراز الأستيل كولين في المشابك العصبية العضلية مسبباً شللاً رخواً (Flaccid paralysis)",
      "تثبيط إفراز الجلايسين و GABA مسبباً شللاً تشنجياً",
      "تدمير غشاء كرات الدم الحمراء",
      "تثبيط تخليق البروتينات بالكبد"
    ],
    "correctAnswer": 0,
    "explanation": "سم البوتولينوم يكسر بروتينات SNARE مانعاً تحرر الأستيل كولين في الوصلات العصبية العضلية، مما يسبب شللاً هابطاً رخواً يبدأ بالأعصاب القحفية وصعوبة البلع.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Jawetz, Melnick, & Adelberg's Medical Microbiology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "microbiology",
      "general-bacteriology"
    ]
  }
];
