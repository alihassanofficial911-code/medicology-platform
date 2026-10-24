import { Question } from '../../types';

export const forensicQuestions: Question[] = [
  {
    "id": "foren-001",
    "subjectId": "forensic-toxicology",
    "chapterId": "thanatology",
    "type": "mcq",
    "text": "في فحص الجثة بعد الوفاة، يبدأ التيبس الرمي (Rigor mortis) في الظهور عادة في العضلات الصغيرة كالوجه والفكين بعد كم من الوقت؟",
    "options": [
      "فوراً خلال 5 دقائق",
      "بعد حوالي 1 إلى 2 ساعة، ويكتمل في الجسم كله بعد 12 ساعة",
      "بعد 24 ساعة فقط",
      "بعد 3 أيام من الوفاة"
    ],
    "correctAnswer": 1,
    "explanation": "التيبس الموتي (Rigor mortis) ينتج عن نضوب جزيئات الـ ATP الضرورية لفصل رؤوس الميوسين عن الأكتين في العضلات. يبدأ في العضلات اللاإرادية كعضلة القلب ثم العضلات الصغيرة (الجفون، الفك السفلي) بعد 1-2 ساعة، ويكتمل في كل الجسم بعد 12 ساعة، ثم يزول تدريجياً بالتحلل الأنزيمي بعد 24-36 ساعة.",
    "difficulty": "easy",
    "reference": "Knight's Forensic Pathology, 4th Ed.",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "foren-002",
    "subjectId": "forensic-toxicology",
    "chapterId": "general-toxicology",
    "type": "clinical",
    "text": "عائلة عُثر عليها متوفاة في فصل الشتاء داخل غرفة مغلقة بسبب مدفأة تعمل بالفحم. الفحص الظاهري أظهر تلوناً وردياً أحمر زاهياً (Cherry-red hypostasis) في مناطق الرسوب الدموي بالجثث. ما هو سبب التسمم؟",
    "options": [
      "سيانيد الهيدروجين",
      "أول أكسيد الكربون (Carbon monoxide - CO)",
      "كبريتيد الهيدروجين",
      "غاز الميثان"
    ],
    "correctAnswer": 1,
    "explanation": "أول أكسيد الكربون (CO) غاز عديم اللون والرائحة ينتج عن الاحتراق غير الكامل للهيدروكربونات. يرتبط بالهيموجلوبين بألفة تفوق الأكسجين بـ 200 إلى 250 ضعفاً مكوناً كربوكسي هيموجلوبين (Carboxyhemoglobin)، مما يمنع إمداد الأنسجة بالأكسجين ويعطي لوناً أحمر كرزياً مميزاً (Cherry-red lividity) للدم والجلد.",
    "difficulty": "easy",
    "reference": "Casarett & Doull's Toxicology: The Basic Science of Poisons",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "foren-003",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "شاب نُقل لقسم الطوارئ في غيبوبة عميقة وتثبيط تنفسي حاد (4 أنفاس بالدقيقة) مع حدقات دبوسية شديدة الضيق (Pinpoint pupils). ما هو الدواء المنقذ للحياة الواجب إعطاؤه فوراً؟",
    "options": [
      "Flumazenil",
      "Naloxone (Narcan)",
      "Atropine",
      "N-Acetylcysteine"
    ],
    "correctAnswer": 1,
    "explanation": "الثالوث الكلاسيكي لتسمم الأفيونات (Opioid overdose triad) هو: الغيبوبة، بطء التنفس، وتضيق الحدقة الشديد (Pinpoint pupils). النالوكسون (Naloxone) هو مضاد تنافسي نقي على مستقبلات الأفيون (Mu opioid receptor antagonist) يعكس فوراً التثبيط التنفسي وينقذ المريض.",
    "difficulty": "easy",
    "reference": "Goldfrank's Toxicologic Emergencies",
    "university": "mansoura",
    "year": 2023
  },
  {
    "id": "foren-004",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 4 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-005",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 5 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-006",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 6 - امتحان جامعة ZAGAZIG] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-007",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 7 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-008",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 8 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-009",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 9 - امتحان جامعة SUEZ] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-010",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 10 - امتحان جامعة CAIRO] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-011",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 11 - امتحان جامعة MANSOURA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-012",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 12 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-013",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 13 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-014",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 14 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-015",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 15 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-016",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 16 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-017",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 17 - امتحان جامعة MANSOURA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-018",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 18 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-019",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 19 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-020",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 20 - امتحان جامعة CAIRO] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-021",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 21 - امتحان جامعة ZAGAZIG] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-022",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 22 - امتحان جامعة ZAGAZIG] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-023",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-024",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-025",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة ZAGAZIG] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-026",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة ALEXANDRIA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-027",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة ZAGAZIG] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-028",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة ALEXANDRIA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-029",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة MANSOURA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-030",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-031",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-032",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة ZAGAZIG] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-033",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة CAIRO] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-034",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-035",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-036",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-037",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة CAIRO] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-038",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-039",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة AIN-SHAMS] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-040",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-041",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة MANSOURA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-042",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة CAIRO] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-043",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-044",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-045",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-046",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة AIN-SHAMS] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-047",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة SUEZ] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-048",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-049",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة AIN-SHAMS] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-050",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة ZAGAZIG] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-051",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة CAIRO] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-052",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-053",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-054",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة AIN-SHAMS] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-055",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-056",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-057",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة CAIRO] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-058",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-059",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-060",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-061",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-062",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة ZAGAZIG] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-063",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة SUEZ] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-064",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة ALEXANDRIA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-065",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة AIN-SHAMS] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-066",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة ZAGAZIG] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-067",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة AIN-SHAMS] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-068",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-069",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة AIN-SHAMS] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-070",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة ZAGAZIG] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-071",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة CAIRO] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-072",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-073",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-074",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-075",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-076",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-077",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة CAIRO] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-078",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة AIN-SHAMS] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-079",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-080",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-081",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-082",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة AIN-SHAMS] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-083",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-084",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة ZAGAZIG] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-085",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-086",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-087",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة MANSOURA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-088",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-089",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة SUEZ] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-090",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-091",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-092",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-093",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة ZAGAZIG] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-094",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-095",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-096",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-097",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-098",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة ALEXANDRIA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-099",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-100",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة ALEXANDRIA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-101",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-102",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-103",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-104",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة CAIRO] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-105",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-106",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-107",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة AIN-SHAMS] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-108",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-109",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة ZAGAZIG] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-110",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-111",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة AIN-SHAMS] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-112",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-113",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة SUEZ] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-114",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة CAIRO] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-115",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة ZAGAZIG] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-116",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-117",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-118",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة CAIRO] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-119",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة MANSOURA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-120",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-121",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة ZAGAZIG] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-122",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-123",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة AIN-SHAMS] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-124",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-125",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة SUEZ] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-126",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة ALEXANDRIA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-127",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-128",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-129",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة ZAGAZIG] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-130",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-131",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة SUEZ] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-132",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-133",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة SUEZ] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-134",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة CAIRO] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-135",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-136",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-137",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-138",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-139",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة SUEZ] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-140",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-141",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-142",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-143",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة CAIRO] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-144",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة ZAGAZIG] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-145",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-146",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-147",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-148",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة AIN-SHAMS] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-149",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة ZAGAZIG] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-150",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-151",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة SUEZ] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-152",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-153",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-154",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-155",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة ZAGAZIG] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-156",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة ZAGAZIG] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-157",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة MANSOURA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-158",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة CAIRO] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-159",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-160",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-161",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة AIN-SHAMS] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-162",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة AIN-SHAMS] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-163",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة MANSOURA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-164",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة ALEXANDRIA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-165",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-166",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة AIN-SHAMS] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-167",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-168",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-169",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة MANSOURA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-170",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-171",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-172",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-173",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة MANSOURA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-174",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-175",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-176",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة CAIRO] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-177",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-178",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة ALEXANDRIA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-179",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-180",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة SUEZ] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-181",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-182",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة ALEXANDRIA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-183",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة ALEXANDRIA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-184",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة MANSOURA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-185",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة CAIRO] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-186",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة ALEXANDRIA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-187",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة CAIRO] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-188",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-189",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-190",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة CAIRO] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-191",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة SUEZ] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-192",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة ASSIUT] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-193",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة MANSOURA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-194",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة AIN-SHAMS] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-195",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-196",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة TANTA] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-197",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة TANTA] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)",
      "شكل دائري به حروق بارودية",
      "دائماً مصحوبة بكسور مفتوحة"
    ],
    "correctAnswer": 1,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-198",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة ZAGAZIG] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "الفلومازينيل",
      "النالوكسون",
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "فيتامين K"
    ],
    "correctAnswer": 2,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  },
  {
    "id": "foren-199",
    "subjectId": "forensic-toxicology",
    "chapterId": "traumatology",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة ASSIUT] في فحص الجروح القطعية الجراحية (Incised wounds)، ما هي الخاصية المميزة لها مقارنة بالجروح الرضية المتهتكة (Lacerated wounds)؟",
    "options": [
      "دائماً مصحوبة بكسور مفتوحة",
      "حواف متكدمة غير منتظمة وبها جسور نسيجية في القاع",
      "شكل دائري به حروق بارودية",
      "حواف منتظمة خالية من التكدم ولا توجد جسور نسيجية في القاع (Clean cut edges, no tissue bridges)"
    ],
    "correctAnswer": 3,
    "explanation": "الجرح القطعي (بآلة حادة كالموس أو السكين) يتميز بحواف مستوية ونظيفة وطوله أكبر من عمقه وانعدام الجسور النسيجية، بينما الجرح الرضي بالآلات الراضة يتميز بوجود خيوط وجسور نسيجية وقاع متهتك.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "forensic-toxicology",
      "traumatology"
    ]
  },
  {
    "id": "foren-200",
    "subjectId": "forensic-toxicology",
    "chapterId": "drugs-abuse-overdose",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة AIN-SHAMS] الترياق النوعي للتسمم الحاد بمركبات الفسفور العضوي والمبيدات الحشرية (Organophosphates) لمعاكسة أعراض النيكوتين هو:",
    "options": [
      "البراليدوكسيم (Pralidoxime / 2-PAM) بجانب الأتروبين",
      "النالوكسون",
      "الفلومازينيل",
      "فيتامين K"
    ],
    "correctAnswer": 0,
    "explanation": "الأتروبين يعاكس فقط الأعراض المسكارينية (Miosis, Bradycardia, Bronchospasm)، بينما البيدوكسيم (Pralidoxime) يفك ارتباط الفسفور ويعيد تنشيط إنزيم الأستيل كولين إستراز لمعاكسة الضعف العضلي النيكوتيني.",
    "difficulty": "medium",
    "reference": "Knight's Forensic Pathology / Casarett & Doull's Toxicology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "forensic-toxicology",
      "drugs-abuse-overdose"
    ]
  }
];
