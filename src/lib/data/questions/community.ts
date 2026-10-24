import { Question } from '../../types';

export const communityQuestions: Question[] = [
  {
    "id": "comm-001",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "في علم الوبائيات، ما الفرق بين معدل الوقوع (Incidence) ومعدل الانتشار (Prevalence)؟",
    "options": [
      "الوقوع يقيس الحالات الجديدة خلال فترة زمنية، بينما الانتشار يقيس كل الحالات القائمة (القديمة والجديدة) عند نقطة زمنية",
      "الوقوع يقيس الحالات المزمنة فقط، بينما الانتشار يقيس الوفيات",
      "الانتشار يقيس الحالات الجديدة فقط مقسومة على السكان المعرضين للخطر",
      "لا يوجد فرق إحصائي بين المصطلحين"
    ],
    "correctAnswer": 0,
    "explanation": "معدل الوقوع (Incidence) يمثل الحالات الجديدة لمرض ما خلال فترة زمنية محددة ويعكس خطر الإصابة (Risk). بينما معدل الانتشار (Prevalence) يقيس إجمالي الحالات القائمة في المجتمع (جديدة وقديمة) عند نقطة زمنية معينة ويعكس عبء المرض (Disease burden).",
    "difficulty": "easy",
    "reference": "Gordis Epidemiology, 6th Ed.",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "comm-002",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "في جدول التطعيمات الإجباري لوزارة الصحة المصرية، متى يُعطى تطعيم الدرن (BCG vaccine) للمولود وبأي طريقة؟",
    "options": [
      "عضلياً في الفخذ عند سن شهرين",
      "داخل الجلد (Intradermal) في أعلى الذراع الأيسر خلال أول 40 يوماً من الولادة",
      "تحت الجلد في الشهر الرابع",
      "عن طريق الفم عند الولادة"
    ],
    "correctAnswer": 1,
    "explanation": "لقاح الـ BCG (الموهن لمرض الدرن) يُعطى للرضيع في مصر خلال أول أسبوعين إلى 40 يوماً بعد الولادة بجرعة 0.05 مل حقناً داخل أدمة الجلد (Intradermal) في العضلة الدالية للكتف الأيسر، مخلفاً ندبة تطعيم مميزة.",
    "difficulty": "easy",
    "reference": "Egyptian Ministry of Health (MOH) Immunization Schedule",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "comm-003",
    "subjectId": "community-medicine",
    "chapterId": "biostatistics",
    "type": "mcq",
    "text": "قدرة الاختبار التشخيصي على تحديد الأشخاص الأصحاء غير المصابين بالمرض بدقة وإعطاء نتيجة سلبية تُسمى:",
    "options": [
      "الحساسية (Sensitivity)",
      "النوعية / الخصوصية (Specificity)",
      "القيمة التنبؤية الإيجابية (PPV)",
      "الدقة النسبية"
    ],
    "correctAnswer": 1,
    "explanation": "النوعية (Specificity) هي نسبة الأفراد السليمين الذين يظهر الاختبار لديهم نتيجة سلبية حقيقية (True negative rate). الاختبار عالي النوعية يُعتمد عليه لاستبعاد التشخيص الإيجابي الكاذب (SpPIn: Specific test rule IN). بينما الحساسية (Sensitivity) تقيس قدرة الفحص على كشف المصابين (True positive rate).",
    "difficulty": "medium",
    "reference": "Basic & Clinical Biostatistics",
    "university": "alexandria",
    "year": 2023
  },
  {
    "id": "comm-004",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 4 - امتحان جامعة MANSOURA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-005",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 5 - امتحان جامعة ASSIUT] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-006",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 6 - امتحان جامعة TANTA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-007",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 7 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-008",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 8 - امتحان جامعة ASSIUT] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-009",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 9 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-010",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 10 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-011",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 11 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-012",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 12 - امتحان جامعة TANTA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-013",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 13 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-014",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 14 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-015",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 15 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-016",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 16 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-017",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 17 - امتحان جامعة SUEZ] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-018",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 18 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-019",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 19 - امتحان جامعة ASSIUT] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-020",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 20 - امتحان جامعة ASSIUT] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-021",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 21 - امتحان جامعة SUEZ] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-022",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 22 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-023",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة CAIRO] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-024",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-025",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-026",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-027",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة ASSIUT] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-028",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-029",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-030",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-031",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة AIN-SHAMS] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-032",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-033",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-034",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-035",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-036",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة ASSIUT] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-037",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة AIN-SHAMS] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-038",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-039",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-040",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة TANTA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-041",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة ALEXANDRIA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-042",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة ASSIUT] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-043",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة ALEXANDRIA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-044",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة TANTA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-045",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-046",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-047",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة ALEXANDRIA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-048",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-049",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-050",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة ASSIUT] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-051",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة ASSIUT] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-052",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-053",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة AIN-SHAMS] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-054",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة MANSOURA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-055",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة CAIRO] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-056",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-057",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة ASSIUT] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-058",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-059",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة ASSIUT] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-060",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-061",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة SUEZ] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-062",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-063",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة CAIRO] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-064",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة TANTA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-065",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-066",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-067",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-068",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة TANTA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-069",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-070",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-071",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-072",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-073",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-074",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة ASSIUT] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-075",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة ASSIUT] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-076",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-077",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة SUEZ] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-078",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-079",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة AIN-SHAMS] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-080",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-081",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة CAIRO] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-082",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة MANSOURA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-083",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-084",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة TANTA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-085",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة CAIRO] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-086",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-087",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة AIN-SHAMS] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-088",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة ASSIUT] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-089",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة AIN-SHAMS] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-090",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-091",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-092",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-093",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-094",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-095",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-096",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-097",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة CAIRO] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-098",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-099",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة AIN-SHAMS] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-100",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-101",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-102",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-103",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة ALEXANDRIA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-104",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-105",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة AIN-SHAMS] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-106",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-107",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-108",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-109",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-110",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-111",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة ASSIUT] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-112",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-113",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-114",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-115",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-116",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة TANTA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-117",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-118",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة ASSIUT] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-119",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة ALEXANDRIA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-120",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-121",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-122",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-123",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-124",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة MANSOURA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-125",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة ALEXANDRIA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-126",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-127",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة CAIRO] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-128",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-129",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة ALEXANDRIA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-130",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة ASSIUT] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-131",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-132",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-133",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة ALEXANDRIA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-134",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة TANTA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-135",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة ALEXANDRIA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-136",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة MANSOURA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-137",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-138",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-139",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-140",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-141",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-142",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-143",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-144",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-145",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-146",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-147",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة SUEZ] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-148",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-149",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-150",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-151",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة ASSIUT] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-152",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة TANTA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-153",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة AIN-SHAMS] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-154",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-155",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة SUEZ] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-156",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-157",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-158",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-159",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-160",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة TANTA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-161",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة CAIRO] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-162",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة MANSOURA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-163",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-164",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة MANSOURA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-165",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-166",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-167",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-168",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-169",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة SUEZ] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-170",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-171",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة AIN-SHAMS] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-172",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-173",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة CAIRO] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-174",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-175",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة CAIRO] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-176",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-177",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة SUEZ] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-178",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-179",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة ZAGAZIG] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-180",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة ASSIUT] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-181",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-182",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-183",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة ALEXANDRIA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-184",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة ALEXANDRIA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-185",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-186",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-187",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة CAIRO] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-188",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة SUEZ] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-189",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-190",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة ZAGAZIG] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-191",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة MANSOURA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-192",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة ASSIUT] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-193",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة SUEZ] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-194",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-195",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة ALEXANDRIA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-196",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة AIN-SHAMS] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-197",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة SUEZ] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "فرض الحجر الصحي الفوري على كل المدينة",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "إغلاق جميع المدارس"
    ],
    "correctAnswer": 1,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-198",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة CAIRO] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 2,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  },
  {
    "id": "comm-199",
    "subjectId": "community-medicine",
    "chapterId": "epidemiology",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة TANTA] أول خطوة في دراسة ومكافحة فاشية وبائية مفاجئة (Outbreak investigation) هي:",
    "options": [
      "إغلاق جميع المدارس",
      "فرض الحجر الصحي الفوري على كل المدينة",
      "إعطاء المضادات الحيوية للسكان دون فحص",
      "تأكيد وتشخيص وجود الفاشية وتحديد تعريف الحالة (Confirm diagnosis & outbreak)"
    ],
    "correctAnswer": 3,
    "explanation": "التحقق من الفاشية يبدأ بالتأكد من التشخيص السريري والمخبري والتأكد من أن عدد الحالات يتجاوز المعدل المتوقع الطبيعي، ثم وضع تعريف موحد للحالة (Case definition).",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "community-medicine",
      "epidemiology"
    ]
  },
  {
    "id": "comm-200",
    "subjectId": "community-medicine",
    "chapterId": "vaccination-schedule",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة MANSOURA] التطعيم الخماسي (Pentavalent vaccine) للأطفال في مصر يحمي ضد خمسة أمراض هي:",
    "options": [
      "الدفتيريا، التيتانوس، السعال الديكي، التهاب الكبد B، والمستدمية النزلية B (DPT + Hep B + Hib)",
      "الحصبة والحصبة الألمانية والنكاف والجديري وشلل الأطفال",
      "السل والملاريا والتيفود والكوليرا وحمى الضنك",
      "الإنفلونزا وكورونا والمكورات الرئوية والسحائية والجدري"
    ],
    "correctAnswer": 0,
    "explanation": "اللقاح الخماسي في جدول التطعيمات المصري يُعطى عند سن شهرين و 4 شهور و 6 شهور ليحمي من الدفتيريا، الكزاز، الشاهوق، فيروس الكبد بي، والإنفلونزا البكتيرية نمط b.",
    "difficulty": "easy",
    "reference": "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "community-medicine",
      "vaccination-schedule"
    ]
  }
];
