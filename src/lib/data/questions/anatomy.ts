import { Question } from '../../types';

export const anatomyQuestions: Question[] = [
  {
    "id": "anat-001",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "ما هي العضلة التي يغذيها العصب الإبطي (Axillary nerve)؟",
    "options": [
      "Deltoid",
      "Supraspinatus",
      "Infraspinatus",
      "Teres major"
    ],
    "correctAnswer": 0,
    "explanation": "العصب الإبطي (Axillary nerve) يغذي عضلة الـ Deltoid وعضلة الـ Teres minor. ينشأ من الحبل الخلفي (Posterior cord) للضفيرة العضدية (Brachial plexus) من الجذور C5, C6.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy, Chapter 9",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "anat-002",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "أي من الأعصاب التالية يمر في النفق الرسغي (Carpal tunnel)؟",
    "options": [
      "Ulnar nerve",
      "Median nerve",
      "Radial nerve",
      "Musculocutaneous nerve"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الأوسط (Median nerve) هو العصب الوحيد الذي يمر داخل النفق الرسغي مع أوتار الـ Flexor digitorum superficialis و Flexor digitorum profundus و Flexor pollicis longus. ضغطه يسبب متلازمة النفق الرسغي (Carpal tunnel syndrome).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Gray's Anatomy for Students",
    "university": "ain-shams",
    "year": 2023
  },
  {
    "id": "anat-003",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "إصابة العصب الكعبري (Radial nerve) في الأخدود الحلزوني (Spiral groove) تؤدي إلى:",
    "options": [
      "Wrist drop",
      "Claw hand",
      "Ape hand",
      "Hand of benediction"
    ],
    "correctAnswer": 0,
    "explanation": "إصابة العصب الكعبري (Radial nerve) في الـ Spiral groove تؤدي إلى Wrist drop بسبب شلل عضلات الباسطة في الساعد. الـ Claw hand تحدث مع إصابة العصب الزندي، والـ Ape hand مع إصابة العصب الأوسط.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Clinical Anatomy by Regions - Snell"
  },
  {
    "id": "anat-004",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "clinical",
    "text": "مريض عمره 25 سنة جاء بعد سقوطه على كتفه. عند الفحص وُجد عدم قدرته على تبعيد الذراع (Abduction) من 15° إلى 90°. أي عضلة مصابة؟",
    "options": [
      "Supraspinatus",
      "Deltoid",
      "Infraspinatus",
      "Subscapularis"
    ],
    "correctAnswer": 1,
    "explanation": "عضلة الـ Deltoid هي المسؤولة عن تبعيد الذراع (Abduction) من 15° إلى 90°. عضلة الـ Supraspinatus تبدأ التبعيد من 0° إلى 15°. بعد 90° يكمل التبعيد عن طريق دوران الـ Scapula بواسطة Trapezius و Serratus anterior.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "alexandria",
    "year": 2024
  },
  {
    "id": "anat-005",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "true-false",
    "text": "الشريان العضدي (Brachial artery) يمر من الجهة الوحشية (Lateral) للعصب الأوسط (Median nerve) في الذراع.",
    "options": [
      "صحيح",
      "خطأ"
    ],
    "correctAnswer": 1,
    "explanation": "هذا خطأ. الشريان العضدي يمر من الجهة الإنسية (Medial) للعصب الأوسط في الجزء العلوي من الذراع، ثم يعبر أمام العصب ليصبح في الجهة الوحشية في الجزء السفلي عند الحفرة المرفقية (Cubital fossa).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "anat-006",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "العصب الفخذي (Femoral nerve) ينشأ من أي أجزاء قطنية؟",
    "options": [
      "L1, L2",
      "L2, L3, L4",
      "L3, L4, L5",
      "L4, L5, S1"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الفخذي (Femoral nerve) ينشأ من الأقسام الخلفية (Posterior divisions) للجذور L2, L3, L4. هو أكبر فرع من الضفيرة القطنية (Lumbar plexus). يغذي عضلات الفخذ الأمامية (Quadriceps) والـ Sartorius.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy",
    "university": "mansoura",
    "year": 2023
  },
  {
    "id": "anat-007",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "ما هو العصب الأكثر عرضة للإصابة في كسر رقبة عظمة الشظية (Fibula neck fracture)؟",
    "options": [
      "Tibial nerve",
      "Common peroneal nerve",
      "Saphenous nerve",
      "Sural nerve"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الشظوي المشترك (Common peroneal nerve) يلتف حول رقبة عظمة الشظية (Fibular neck) وهو سطحي جداً في هذا الموقع مما يجعله عرضة للإصابة. إصابته تؤدي إلى Foot drop بسبب شلل عضلات الـ Dorsiflexion.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "anat-008",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "clinical",
    "text": "مريض بعد عملية استبدال مفصل الفخذ (Hip replacement) لاحظ عدم قدرته على المشي بشكل طبيعي وظهور Trendelenburg sign إيجابي. أي عصب تأثر؟",
    "options": [
      "Femoral nerve",
      "Superior gluteal nerve",
      "Inferior gluteal nerve",
      "Obturator nerve"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الألوي العلوي (Superior gluteal nerve) يغذي عضلات الـ Gluteus medius و Gluteus minimus و Tensor fasciae latae. إصابته تؤدي إلى Trendelenburg gait لأن هذه العضلات مسؤولة عن ثبات الحوض أثناء المشي (تمنع سقوط الحوض على الجانب المقابل).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "anat-009",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "أي من الأربطة التالية يمنع الانزلاق الأمامي للساق (Anterior drawer)؟",
    "options": [
      "Posterior cruciate ligament (PCL)",
      "Anterior cruciate ligament (ACL)",
      "Medial collateral ligament (MCL)",
      "Lateral collateral ligament (LCL)"
    ],
    "correctAnswer": 1,
    "explanation": "الرباط الصليبي الأمامي (ACL) يمنع الانزلاق الأمامي للـ Tibia على الـ Femur. يُفحص بـ Anterior drawer test و Lachman test. الرباط الصليبي الخلفي (PCL) يمنع الانزلاق الخلفي.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "ain-shams"
  },
  {
    "id": "anat-010",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "ما هو الترتيب الصحيح للتراكيب في سرة الرئة (Hilum of lung) من الأمام للخلف؟",
    "options": [
      "شريان رئوي - شعبة هوائية - أوردة رئوية (Pulmonary artery - Bronchus - Pulmonary veins)",
      "أوردة رئوية - شريان رئوي - شعبة هوائية (Pulmonary veins - Pulmonary artery - Bronchus)",
      "شعبة هوائية - شريان رئوي - أوردة رئوية (Bronchus - Pulmonary artery - Pulmonary veins)",
      "أوردة رئوية - شعبة هوائية - شريان رئوي (Pulmonary veins - Bronchus - Pulmonary artery)"
    ],
    "correctAnswer": 1,
    "explanation": "الترتيب من الأمام للخلف في سرة الرئة: الأوردة الرئوية (أمامية وسفلية) ← الشريان الرئوي (علوي) ← الشعبة الهوائية (خلفية). يمكن تذكره بالاختصار VAB (Veins, Artery, Bronchus) من الأمام للخلف.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Last's Anatomy",
    "university": "cairo",
    "year": 2023
  },
  {
    "id": "anat-011",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "الشريان التاجي الأيمن (Right coronary artery) يغذي أي جزء من القلب؟",
    "options": [
      "الجدار الأمامي للبطين الأيسر",
      "العقدة الجيبية الأذينية (SA node) والجدار السفلي",
      "الجدار الجانبي للبطين الأيسر فقط",
      "الحاجز بين البطينين بالكامل"
    ],
    "correctAnswer": 1,
    "explanation": "الشريان التاجي الأيمن (RCA) يغذي: العقدة الجيبية الأذينية (SA node) في 60% من الحالات، العقدة الأذينية البطينية (AV node) في 80%، الجدار السفلي (Inferior wall) للبطين الأيسر، والبطين الأيمن. الشريان التاجي الأيسر يغذي الجدار الأمامي والجانبي.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "anat-012",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "true-false",
    "text": "القناة الصدرية (Thoracic duct) تصب في ملتقى الوريد الوداجي الداخلي الأيسر مع الوريد تحت الترقوة الأيسر (Left venous angle).",
    "options": [
      "صحيح",
      "خطأ"
    ],
    "correctAnswer": 0,
    "explanation": "صحيح. القناة الصدرية (Thoracic duct) هي أكبر وعاء ليمفاوي في الجسم، تبدأ من الـ Cisterna chyli في البطن وتصعد في المنصف الخلفي ثم تصب في الزاوية الوريدية اليسرى (Junction of left internal jugular and left subclavian veins).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "alexandria"
  },
  {
    "id": "anat-013",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "نقطة ماكبرني (McBurney's point) تقع عند:",
    "options": [
      "ثلث المسافة من السرة إلى الشوكة الحرقفية الأمامية العلوية اليمنى",
      "ثلث المسافة من الشوكة الحرقفية الأمامية العلوية اليمنى إلى السرة",
      "منتصف المسافة بين السرة والشوكة الحرقفية",
      "ثلثي المسافة من السرة إلى الشوكة الحرقفية"
    ],
    "correctAnswer": 1,
    "explanation": "نقطة ماكبرني تقع عند ثلث المسافة من الشوكة الحرقفية الأمامية العلوية اليمنى (Right ASIS) إلى السرة (Umbilicus). هي النقطة السطحية لقاعدة الزائدة الدودية (Base of appendix) وتُستخدم في تشخيص التهاب الزائدة الدودية الحاد.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "anat-014",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "clinical",
    "text": "مريض عنده تضخم في الطحال (Splenomegaly). في أي اتجاه يتضخم الطحال؟",
    "options": [
      "للأعلى تجاه الحجاب الحاجز",
      "تجاه السرة (نحو الربع السفلي الأيمن)",
      "للخلف تجاه الكلية اليسرى",
      "تجاه الربع العلوي الأيمن"
    ],
    "correctAnswer": 1,
    "explanation": "الطحال يتضخم تجاه السرة (نحو الربع السفلي الأيمن) متبعاً محور الضلع العاشر. هذا يميّزه عن تضخم الكلية اليسرى. من علامات الطحال المتضخم: لا يمكن الإمساك بحافته العلوية، يتحرك مع التنفس، وله Notch على حافته الأمامية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "mansoura",
    "year": 2023
  },
  {
    "id": "anat-015",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "العصب الوجهي (Facial nerve - CN VII) يخرج من الجمجمة عن طريق:",
    "options": [
      "Foramen ovale",
      "Stylomastoid foramen",
      "Foramen rotundum",
      "Jugular foramen"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الوجهي (CN VII) يخرج من الجمجمة عبر الثقبة الإبرية الخشائية (Stylomastoid foramen) ثم يدخل الغدة النكفية (Parotid gland) حيث ينقسم إلى 5 فروع: Temporal, Zygomatic, Buccal, Marginal mandibular, Cervical.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "anat-016",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "أي من الأعصاب القحفية التالية يغذي عضلة الـ Lateral rectus للعين؟",
    "options": [
      "Oculomotor nerve (CN III)",
      "Trochlear nerve (CN IV)",
      "Abducens nerve (CN VI)",
      "Optic nerve (CN II)"
    ],
    "correctAnswer": 2,
    "explanation": "العصب المبعّد (Abducens nerve - CN VI) يغذي عضلة الـ Lateral rectus فقط. يمكن تذكر ذلك بالقاعدة: LR6 SO4 (Lateral Rectus = CN VI, Superior Oblique = CN IV). باقي عضلات العين الخارجية يغذيها العصب المحرك للعين (CN III).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "anat-017",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "clinical",
    "text": "مريضة بعد عملية استئصال الغدة الدرقية (Thyroidectomy) لاحظت بحة في صوتها (Hoarseness). أي عصب تأثر على الأرجح؟",
    "options": [
      "External laryngeal nerve",
      "Recurrent laryngeal nerve",
      "Superior laryngeal nerve",
      "Hypoglossal nerve"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الحنجري الراجع (Recurrent laryngeal nerve) هو الأكثر عرضة للإصابة أثناء جراحة الغدة الدرقية لأنه يمر خلفها قريباً من الشريان الدرقي السفلي. يغذي جميع عضلات الحنجرة الداخلية ما عدا الـ Cricothyroid. إصابته أحادية الجانب تسبب بحة الصوت، وثنائية الجانب تسبب صعوبة التنفس.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Last's Anatomy",
    "university": "cairo",
    "year": 2023
  },
  {
    "id": "anat-018",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "أي من المناطق التالية في المخ مسؤولة عن فهم الكلام (Receptive speech)؟",
    "options": [
      "Broca's area",
      "Wernicke's area",
      "Primary motor cortex",
      "Angular gyrus"
    ],
    "correctAnswer": 1,
    "explanation": "منطقة فيرنيكي (Wernicke's area) تقع في الجزء الخلفي من التلفيف الصدغي العلوي (Superior temporal gyrus) في النصف المسيطر (عادة الأيسر) وهي مسؤولة عن فهم الكلام. إصابتها تؤدي إلى حبسة استقبالية (Receptive/Fluent aphasia) حيث المريض يتكلم بطلاقة لكن كلامه غير مفهوم.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "anat-019",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "الإمداد الدموي للمنطقة الداخلية (Medial surface) لنصف الكرة المخية يكون عن طريق:",
    "options": [
      "Middle cerebral artery",
      "Anterior cerebral artery",
      "Posterior cerebral artery",
      "Superior cerebellar artery"
    ],
    "correctAnswer": 1,
    "explanation": "الشريان المخي الأمامي (Anterior cerebral artery) يغذي السطح الإنسي (Medial surface) لنصف الكرة المخية بما فيها منطقة الطرف السفلي في الـ Motor و Sensory cortex. لذلك انسداده يؤدي إلى ضعف في الطرف السفلي المقابل.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "anat-020",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "clinical",
    "text": "مريض عنده ضعف في الطرف العلوي والوجه على الجانب الأيمن مع حبسة حركية (Motor aphasia). أي شريان مسدود؟",
    "options": [
      "Right anterior cerebral artery",
      "Left middle cerebral artery",
      "Right middle cerebral artery",
      "Left posterior cerebral artery"
    ],
    "correctAnswer": 1,
    "explanation": "الشريان المخي الأوسط الأيسر (Left MCA) يغذي: السطح الجانبي لنصف الكرة المخية الأيسر (المسيطر) بما فيها منطقة بروكا (Motor speech area) ومناطق الطرف العلوي والوجه في الـ Motor cortex. انسداده يسبب ضعف الطرف العلوي والوجه المقابل (الأيمن) مع حبسة حركية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "anat-021",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "عضلة الـ Serratus anterior تُغذّى بواسطة:",
    "options": [
      "Thoracodorsal nerve",
      "Long thoracic nerve",
      "Lateral pectoral nerve",
      "Medial pectoral nerve"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الصدري الطويل (Long thoracic nerve - C5, C6, C7) يغذي عضلة الـ Serratus anterior. إصابته تؤدي إلى Winging of scapula لأن العضلة مسؤولة عن تثبيت لوح الكتف على جدار الصدر.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "alexandria",
    "year": 2023
  },
  {
    "id": "anat-022",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "ما هو التركيب الذي يمر خلف رأس البنكرياس (Head of pancreas)؟",
    "options": [
      "Portal vein",
      "Common bile duct",
      "Inferior vena cava",
      "Superior mesenteric artery"
    ],
    "correctAnswer": 1,
    "explanation": "القناة الصفراوية المشتركة (Common bile duct) تمر خلف (أو في أخدود) رأس البنكرياس قبل أن تنضم لقناة البنكرياس وتفتح في الجزء الثاني من الاثني عشر عند حليمة فاتر (Ampulla of Vater). لذلك سرطان رأس البنكرياس يسبب يرقان انسدادي (Obstructive jaundice).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Gray's Anatomy for Students"
  },
  {
    "id": "anat-023",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة AIN-SHAMS] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "البطين الأيمن بالكامل",
      "الجدار الخلفي للأذين الأيمن فقط",
      "العقدة الجيبية الأذينية في كل الحالات",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني"
    ],
    "correctAnswer": 3,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-024",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة AIN-SHAMS] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "قاعدة الزائدة الدودية (Base of appendix)",
      "مرارة الكبد (Gallbladder fundus)",
      "صمام البواب المعدي",
      "رأس البنكرياس"
    ],
    "correctAnswer": 0,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-025",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة MANSOURA] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الرحمي (Uterine artery)",
      "الشريان الحرقفي الباطن",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 1,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-026",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة MANSOURA] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Cricothyroid",
      "Lateral cricoarytenoid",
      "Posterior cricoarytenoid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 2,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-027",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة ASSIUT] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "عمى نصفي متجانس",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)"
    ],
    "correctAnswer": 3,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-028",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة MANSOURA] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 0,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-029",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة CAIRO] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "هبوط الرسغ (Wrist drop)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "يد القرد (Ape hand)",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 1,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-030",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة AIN-SHAMS] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع التبعيد الشديد للساق",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 2,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-031",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة TANTA] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة النصف وترية (Semitendinosus)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-032",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة ALEXANDRIA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "الجدار الخلفي للأذين الأيمن فقط",
      "العقدة الجيبية الأذينية في كل الحالات",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 0,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-033",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة TANTA] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "مرارة الكبد (Gallbladder fundus)",
      "قاعدة الزائدة الدودية (Base of appendix)",
      "صمام البواب المعدي",
      "رأس البنكرياس"
    ],
    "correctAnswer": 1,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-034",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة ALEXANDRIA] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان الحرقفي الباطن",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الرحمي (Uterine artery)",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-035",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة MANSOURA] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Thyroarytenoid",
      "Lateral cricoarytenoid",
      "Cricothyroid",
      "Posterior cricoarytenoid"
    ],
    "correctAnswer": 3,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-036",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة TANTA] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 0,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-037",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة AIN-SHAMS] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-038",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة MANSOURA] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد القرد (Ape hand)",
      "هبوط الرسغ (Wrist drop)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 2,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-039",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة MANSOURA] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "تثبيت الرضفة في مكانها",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع التبعيد الشديد للساق",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)"
    ],
    "correctAnswer": 3,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-040",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة MANSOURA] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-041",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة TANTA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "الجدار الخلفي للأذين الأيمن فقط",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "العقدة الجيبية الأذينية في كل الحالات",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 1,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-042",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة SUEZ] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "صمام البواب المعدي",
      "مرارة الكبد (Gallbladder fundus)",
      "قاعدة الزائدة الدودية (Base of appendix)",
      "رأس البنكرياس"
    ],
    "correctAnswer": 2,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-043",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة AIN-SHAMS] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الوريد الأجوف السفلي",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الحرقفي الباطن",
      "الشريان الرحمي (Uterine artery)"
    ],
    "correctAnswer": 3,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-044",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة ASSIUT] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Posterior cricoarytenoid",
      "Lateral cricoarytenoid",
      "Cricothyroid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 0,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-045",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة TANTA] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 1,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-046",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة ASSIUT] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 2,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-047",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة ALEXANDRIA] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد التبريك (Benediction hand)",
      "هبوط الرسغ (Wrist drop)",
      "يد القرد (Ape hand)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس"
    ],
    "correctAnswer": 3,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-048",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة TANTA] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع التبعيد الشديد للساق",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 0,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-049",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة MANSOURA] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-050",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة TANTA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "العقدة الجيبية الأذينية في كل الحالات",
      "الجدار الخلفي للأذين الأيمن فقط",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 2,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-051",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة AIN-SHAMS] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "رأس البنكرياس",
      "مرارة الكبد (Gallbladder fundus)",
      "صمام البواب المعدي",
      "قاعدة الزائدة الدودية (Base of appendix)"
    ],
    "correctAnswer": 3,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-052",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة AIN-SHAMS] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان الرحمي (Uterine artery)",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الحرقفي الباطن",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-053",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة SUEZ] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Lateral cricoarytenoid",
      "Posterior cricoarytenoid",
      "Cricothyroid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 1,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-054",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة ALEXANDRIA] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "فقدان الذاكرة طويلة المدى",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 2,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-055",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة MANSOURA] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الكعبري (Radial nerve)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)"
    ],
    "correctAnswer": 3,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-056",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة ASSIUT] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "هبوط الرسغ (Wrist drop)",
      "يد القرد (Ape hand)",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 0,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-057",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة SUEZ] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "منع التبعيد الشديد للساق",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 1,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-058",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة TANTA] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "عضلة السارتوريوس (Sartorius)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-059",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة SUEZ] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "البطين الأيمن بالكامل",
      "الجدار الخلفي للأذين الأيمن فقط",
      "العقدة الجيبية الأذينية في كل الحالات",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني"
    ],
    "correctAnswer": 3,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-060",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة AIN-SHAMS] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "قاعدة الزائدة الدودية (Base of appendix)",
      "مرارة الكبد (Gallbladder fundus)",
      "صمام البواب المعدي",
      "رأس البنكرياس"
    ],
    "correctAnswer": 0,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-061",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة TANTA] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الرحمي (Uterine artery)",
      "الشريان الحرقفي الباطن",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 1,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-062",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة AIN-SHAMS] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Cricothyroid",
      "Lateral cricoarytenoid",
      "Posterior cricoarytenoid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 2,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-063",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة ASSIUT] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "عمى نصفي متجانس",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)"
    ],
    "correctAnswer": 3,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-064",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة MANSOURA] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 0,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-065",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة ALEXANDRIA] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "هبوط الرسغ (Wrist drop)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "يد القرد (Ape hand)",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 1,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-066",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة TANTA] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع التبعيد الشديد للساق",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 2,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-067",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة CAIRO] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة النصف وترية (Semitendinosus)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-068",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة ASSIUT] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "الجدار الخلفي للأذين الأيمن فقط",
      "العقدة الجيبية الأذينية في كل الحالات",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 0,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-069",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة TANTA] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "مرارة الكبد (Gallbladder fundus)",
      "قاعدة الزائدة الدودية (Base of appendix)",
      "صمام البواب المعدي",
      "رأس البنكرياس"
    ],
    "correctAnswer": 1,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-070",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة ZAGAZIG] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان الحرقفي الباطن",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الرحمي (Uterine artery)",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-071",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة SUEZ] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Thyroarytenoid",
      "Lateral cricoarytenoid",
      "Cricothyroid",
      "Posterior cricoarytenoid"
    ],
    "correctAnswer": 3,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-072",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة ALEXANDRIA] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 0,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-073",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة AIN-SHAMS] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-074",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة ZAGAZIG] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد القرد (Ape hand)",
      "هبوط الرسغ (Wrist drop)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 2,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-075",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة AIN-SHAMS] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "تثبيت الرضفة في مكانها",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع التبعيد الشديد للساق",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)"
    ],
    "correctAnswer": 3,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-076",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة TANTA] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-077",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة SUEZ] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "الجدار الخلفي للأذين الأيمن فقط",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "العقدة الجيبية الأذينية في كل الحالات",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 1,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-078",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة ALEXANDRIA] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "صمام البواب المعدي",
      "مرارة الكبد (Gallbladder fundus)",
      "قاعدة الزائدة الدودية (Base of appendix)",
      "رأس البنكرياس"
    ],
    "correctAnswer": 2,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-079",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة ALEXANDRIA] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الوريد الأجوف السفلي",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الحرقفي الباطن",
      "الشريان الرحمي (Uterine artery)"
    ],
    "correctAnswer": 3,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-080",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة AIN-SHAMS] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Posterior cricoarytenoid",
      "Lateral cricoarytenoid",
      "Cricothyroid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 0,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-081",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة CAIRO] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 1,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-082",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة CAIRO] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 2,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-083",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة SUEZ] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد التبريك (Benediction hand)",
      "هبوط الرسغ (Wrist drop)",
      "يد القرد (Ape hand)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس"
    ],
    "correctAnswer": 3,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-084",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة AIN-SHAMS] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع التبعيد الشديد للساق",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 0,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-085",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة ASSIUT] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-086",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة MANSOURA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "العقدة الجيبية الأذينية في كل الحالات",
      "الجدار الخلفي للأذين الأيمن فقط",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 2,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-087",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة ZAGAZIG] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "رأس البنكرياس",
      "مرارة الكبد (Gallbladder fundus)",
      "صمام البواب المعدي",
      "قاعدة الزائدة الدودية (Base of appendix)"
    ],
    "correctAnswer": 3,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-088",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة ALEXANDRIA] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان الرحمي (Uterine artery)",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الحرقفي الباطن",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-089",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة MANSOURA] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Lateral cricoarytenoid",
      "Posterior cricoarytenoid",
      "Cricothyroid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 1,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-090",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة SUEZ] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "فقدان الذاكرة طويلة المدى",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 2,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-091",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة MANSOURA] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الكعبري (Radial nerve)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)"
    ],
    "correctAnswer": 3,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-092",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة ALEXANDRIA] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "هبوط الرسغ (Wrist drop)",
      "يد القرد (Ape hand)",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 0,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-093",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة SUEZ] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "منع التبعيد الشديد للساق",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 1,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-094",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة AIN-SHAMS] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "عضلة السارتوريوس (Sartorius)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-095",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة ASSIUT] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "البطين الأيمن بالكامل",
      "الجدار الخلفي للأذين الأيمن فقط",
      "العقدة الجيبية الأذينية في كل الحالات",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني"
    ],
    "correctAnswer": 3,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-096",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة ALEXANDRIA] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "قاعدة الزائدة الدودية (Base of appendix)",
      "مرارة الكبد (Gallbladder fundus)",
      "صمام البواب المعدي",
      "رأس البنكرياس"
    ],
    "correctAnswer": 0,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-097",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة AIN-SHAMS] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الرحمي (Uterine artery)",
      "الشريان الحرقفي الباطن",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 1,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-098",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة CAIRO] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Cricothyroid",
      "Lateral cricoarytenoid",
      "Posterior cricoarytenoid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 2,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-099",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة TANTA] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "عمى نصفي متجانس",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)"
    ],
    "correctAnswer": 3,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-100",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة SUEZ] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 0,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-101",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة CAIRO] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "هبوط الرسغ (Wrist drop)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "يد القرد (Ape hand)",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 1,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-102",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة SUEZ] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع التبعيد الشديد للساق",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 2,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-103",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة ASSIUT] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة النصف وترية (Semitendinosus)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-104",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة ASSIUT] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "الجدار الخلفي للأذين الأيمن فقط",
      "العقدة الجيبية الأذينية في كل الحالات",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 0,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-105",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة ASSIUT] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "مرارة الكبد (Gallbladder fundus)",
      "قاعدة الزائدة الدودية (Base of appendix)",
      "صمام البواب المعدي",
      "رأس البنكرياس"
    ],
    "correctAnswer": 1,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-106",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة AIN-SHAMS] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان الحرقفي الباطن",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الرحمي (Uterine artery)",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-107",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة SUEZ] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Thyroarytenoid",
      "Lateral cricoarytenoid",
      "Cricothyroid",
      "Posterior cricoarytenoid"
    ],
    "correctAnswer": 3,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-108",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة ZAGAZIG] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 0,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-109",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة TANTA] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-110",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة AIN-SHAMS] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد القرد (Ape hand)",
      "هبوط الرسغ (Wrist drop)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 2,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-111",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة ASSIUT] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "تثبيت الرضفة في مكانها",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع التبعيد الشديد للساق",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)"
    ],
    "correctAnswer": 3,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-112",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة ASSIUT] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-113",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة ALEXANDRIA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "الجدار الخلفي للأذين الأيمن فقط",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "العقدة الجيبية الأذينية في كل الحالات",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 1,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-114",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة ASSIUT] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "صمام البواب المعدي",
      "مرارة الكبد (Gallbladder fundus)",
      "قاعدة الزائدة الدودية (Base of appendix)",
      "رأس البنكرياس"
    ],
    "correctAnswer": 2,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-115",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة ALEXANDRIA] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الوريد الأجوف السفلي",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الحرقفي الباطن",
      "الشريان الرحمي (Uterine artery)"
    ],
    "correctAnswer": 3,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-116",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة ASSIUT] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Posterior cricoarytenoid",
      "Lateral cricoarytenoid",
      "Cricothyroid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 0,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-117",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة TANTA] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 1,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-118",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة ASSIUT] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 2,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-119",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة ALEXANDRIA] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد التبريك (Benediction hand)",
      "هبوط الرسغ (Wrist drop)",
      "يد القرد (Ape hand)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس"
    ],
    "correctAnswer": 3,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-120",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة AIN-SHAMS] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع التبعيد الشديد للساق",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 0,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-121",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة TANTA] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-122",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة TANTA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "العقدة الجيبية الأذينية في كل الحالات",
      "الجدار الخلفي للأذين الأيمن فقط",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 2,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-123",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة ALEXANDRIA] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "رأس البنكرياس",
      "مرارة الكبد (Gallbladder fundus)",
      "صمام البواب المعدي",
      "قاعدة الزائدة الدودية (Base of appendix)"
    ],
    "correctAnswer": 3,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-124",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة ASSIUT] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان الرحمي (Uterine artery)",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الحرقفي الباطن",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-125",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة AIN-SHAMS] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Lateral cricoarytenoid",
      "Posterior cricoarytenoid",
      "Cricothyroid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 1,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-126",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة AIN-SHAMS] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "فقدان الذاكرة طويلة المدى",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 2,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-127",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة TANTA] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الكعبري (Radial nerve)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)"
    ],
    "correctAnswer": 3,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-128",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة ASSIUT] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "هبوط الرسغ (Wrist drop)",
      "يد القرد (Ape hand)",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 0,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-129",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة MANSOURA] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "منع التبعيد الشديد للساق",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 1,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-130",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة ZAGAZIG] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "عضلة السارتوريوس (Sartorius)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-131",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة TANTA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "البطين الأيمن بالكامل",
      "الجدار الخلفي للأذين الأيمن فقط",
      "العقدة الجيبية الأذينية في كل الحالات",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني"
    ],
    "correctAnswer": 3,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-132",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة AIN-SHAMS] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "قاعدة الزائدة الدودية (Base of appendix)",
      "مرارة الكبد (Gallbladder fundus)",
      "صمام البواب المعدي",
      "رأس البنكرياس"
    ],
    "correctAnswer": 0,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-133",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة AIN-SHAMS] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الرحمي (Uterine artery)",
      "الشريان الحرقفي الباطن",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 1,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-134",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة CAIRO] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Cricothyroid",
      "Lateral cricoarytenoid",
      "Posterior cricoarytenoid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 2,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-135",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة MANSOURA] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "عمى نصفي متجانس",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)"
    ],
    "correctAnswer": 3,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-136",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة ALEXANDRIA] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 0,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-137",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة MANSOURA] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "هبوط الرسغ (Wrist drop)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "يد القرد (Ape hand)",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 1,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-138",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة CAIRO] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع التبعيد الشديد للساق",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 2,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-139",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة ALEXANDRIA] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة النصف وترية (Semitendinosus)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-140",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة MANSOURA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "الجدار الخلفي للأذين الأيمن فقط",
      "العقدة الجيبية الأذينية في كل الحالات",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 0,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-141",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة ASSIUT] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "مرارة الكبد (Gallbladder fundus)",
      "قاعدة الزائدة الدودية (Base of appendix)",
      "صمام البواب المعدي",
      "رأس البنكرياس"
    ],
    "correctAnswer": 1,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-142",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة TANTA] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان الحرقفي الباطن",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الرحمي (Uterine artery)",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-143",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة SUEZ] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Thyroarytenoid",
      "Lateral cricoarytenoid",
      "Cricothyroid",
      "Posterior cricoarytenoid"
    ],
    "correctAnswer": 3,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-144",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة ASSIUT] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 0,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-145",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة CAIRO] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-146",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة ASSIUT] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد القرد (Ape hand)",
      "هبوط الرسغ (Wrist drop)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 2,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-147",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة TANTA] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "تثبيت الرضفة في مكانها",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع التبعيد الشديد للساق",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)"
    ],
    "correctAnswer": 3,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-148",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة AIN-SHAMS] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-149",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة TANTA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "الجدار الخلفي للأذين الأيمن فقط",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "العقدة الجيبية الأذينية في كل الحالات",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 1,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-150",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة ZAGAZIG] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "صمام البواب المعدي",
      "مرارة الكبد (Gallbladder fundus)",
      "قاعدة الزائدة الدودية (Base of appendix)",
      "رأس البنكرياس"
    ],
    "correctAnswer": 2,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-151",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة AIN-SHAMS] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الوريد الأجوف السفلي",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الحرقفي الباطن",
      "الشريان الرحمي (Uterine artery)"
    ],
    "correctAnswer": 3,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-152",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة SUEZ] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Posterior cricoarytenoid",
      "Lateral cricoarytenoid",
      "Cricothyroid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 0,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-153",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة MANSOURA] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 1,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-154",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة ASSIUT] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 2,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-155",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة CAIRO] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد التبريك (Benediction hand)",
      "هبوط الرسغ (Wrist drop)",
      "يد القرد (Ape hand)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس"
    ],
    "correctAnswer": 3,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-156",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة MANSOURA] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع التبعيد الشديد للساق",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 0,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-157",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة ASSIUT] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-158",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة ALEXANDRIA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "العقدة الجيبية الأذينية في كل الحالات",
      "الجدار الخلفي للأذين الأيمن فقط",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 2,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-159",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة SUEZ] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "رأس البنكرياس",
      "مرارة الكبد (Gallbladder fundus)",
      "صمام البواب المعدي",
      "قاعدة الزائدة الدودية (Base of appendix)"
    ],
    "correctAnswer": 3,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-160",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة ZAGAZIG] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان الرحمي (Uterine artery)",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الحرقفي الباطن",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-161",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة CAIRO] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Lateral cricoarytenoid",
      "Posterior cricoarytenoid",
      "Cricothyroid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 1,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-162",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة ZAGAZIG] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "فقدان الذاكرة طويلة المدى",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 2,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-163",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة ZAGAZIG] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الكعبري (Radial nerve)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)"
    ],
    "correctAnswer": 3,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-164",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة ASSIUT] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "هبوط الرسغ (Wrist drop)",
      "يد القرد (Ape hand)",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 0,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-165",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة AIN-SHAMS] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "منع التبعيد الشديد للساق",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 1,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-166",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة ALEXANDRIA] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "عضلة السارتوريوس (Sartorius)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 2,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-167",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة MANSOURA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "البطين الأيمن بالكامل",
      "الجدار الخلفي للأذين الأيمن فقط",
      "العقدة الجيبية الأذينية في كل الحالات",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني"
    ],
    "correctAnswer": 3,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-168",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة SUEZ] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "قاعدة الزائدة الدودية (Base of appendix)",
      "مرارة الكبد (Gallbladder fundus)",
      "صمام البواب المعدي",
      "رأس البنكرياس"
    ],
    "correctAnswer": 0,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-169",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة SUEZ] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الرحمي (Uterine artery)",
      "الشريان الحرقفي الباطن",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 1,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-170",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة AIN-SHAMS] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Cricothyroid",
      "Lateral cricoarytenoid",
      "Posterior cricoarytenoid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 2,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2020,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-171",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة ALEXANDRIA] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "عمى نصفي متجانس",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)"
    ],
    "correctAnswer": 3,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-172",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة CAIRO] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 0,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-173",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة ASSIUT] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "هبوط الرسغ (Wrist drop)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "يد القرد (Ape hand)",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 1,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-174",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة ZAGAZIG] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع التبعيد الشديد للساق",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 2,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-175",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة TANTA] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة النصف وترية (Semitendinosus)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)"
    ],
    "correctAnswer": 3,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-176",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة TANTA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "الجدار الخلفي للأذين الأيمن فقط",
      "العقدة الجيبية الأذينية في كل الحالات",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 0,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-177",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة AIN-SHAMS] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "مرارة الكبد (Gallbladder fundus)",
      "قاعدة الزائدة الدودية (Base of appendix)",
      "صمام البواب المعدي",
      "رأس البنكرياس"
    ],
    "correctAnswer": 1,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-178",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة TANTA] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان الحرقفي الباطن",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الرحمي (Uterine artery)",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 2,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-179",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة ASSIUT] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Thyroarytenoid",
      "Lateral cricoarytenoid",
      "Cricothyroid",
      "Posterior cricoarytenoid"
    ],
    "correctAnswer": 3,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-180",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة TANTA] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 0,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-181",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة ZAGAZIG] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 1,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-182",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة SUEZ] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد القرد (Ape hand)",
      "هبوط الرسغ (Wrist drop)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 2,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-183",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة ZAGAZIG] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "تثبيت الرضفة في مكانها",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع التبعيد الشديد للساق",
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)"
    ],
    "correctAnswer": 3,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-184",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة CAIRO] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 0,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-185",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة MANSOURA] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "الجدار الخلفي للأذين الأيمن فقط",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "العقدة الجيبية الأذينية في كل الحالات",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 1,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-186",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة AIN-SHAMS] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "صمام البواب المعدي",
      "مرارة الكبد (Gallbladder fundus)",
      "قاعدة الزائدة الدودية (Base of appendix)",
      "رأس البنكرياس"
    ],
    "correctAnswer": 2,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-187",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة CAIRO] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الوريد الأجوف السفلي",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الحرقفي الباطن",
      "الشريان الرحمي (Uterine artery)"
    ],
    "correctAnswer": 3,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-188",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة ASSIUT] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Posterior cricoarytenoid",
      "Lateral cricoarytenoid",
      "Cricothyroid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 0,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-189",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة ASSIUT] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "فقدان الذاكرة طويلة المدى",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 1,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-190",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة ASSIUT] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)",
      "العصب الكعبري (Radial nerve)"
    ],
    "correctAnswer": 2,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-191",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة CAIRO] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد التبريك (Benediction hand)",
      "هبوط الرسغ (Wrist drop)",
      "يد القرد (Ape hand)",
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس"
    ],
    "correctAnswer": 3,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-192",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة AIN-SHAMS] الرباط الصليبي الخلفي (PCL) في مفصل الركبة وظيفته الأساسية:",
    "options": [
      "منع الانزلاق الخلفي لعظم القصبة على الفخذ (Posterior drawer)",
      "منع الانزلاق الأمامي لعظم القصبة",
      "منع التبعيد الشديد للساق",
      "تثبيت الرضفة في مكانها"
    ],
    "correctAnswer": 0,
    "explanation": "الرباط الصليبي الخلفي (PCL) يمنع الإزاحة الخلفية للـ Tibia بالنسبة للـ Femur، ويُفحص باختبار Posterior Drawer Test.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-193",
    "subjectId": "anatomy",
    "chapterId": "lower-limb",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة SUEZ] العضلة الرئيسية المسؤولة عن بسط مفصل الركبة (Extension of knee) هي:",
    "options": [
      "العضلة ذات الرأسين الفخذية (Biceps femoris)",
      "العضلة رباعية الرؤوس الفخذية (Quadriceps femoris)",
      "عضلة السارتوريوس (Sartorius)",
      "العضلة النصف وترية (Semitendinosus)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Quadriceps femoris هي الباسطة الرئيسية للركبة ويغذيها العصب الفخذي (Femoral nerve - L2, L3, L4).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "anatomy",
      "lower-limb"
    ]
  },
  {
    "id": "anat-194",
    "subjectId": "anatomy",
    "chapterId": "thorax",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة AIN-SHAMS] الشريان التاجي النازل الأمامي (Left anterior descending - LAD) يغذي:",
    "options": [
      "العقدة الجيبية الأذينية في كل الحالات",
      "الجدار الخلفي للأذين الأيمن فقط",
      "الجدار الأمامي للبطين الأيسر والثلثين الأماميين للحاجز البطيني",
      "البطين الأيمن بالكامل"
    ],
    "correctAnswer": 2,
    "explanation": "الشريان LAD (فرع الشريان التاجي الأيسر) يغذي معظم الجدار الأمامي للبطين الأيسر وقمة القلب والثلثين الأماميين للحاجز بين البطينين (IV septum).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "anatomy",
      "thorax"
    ]
  },
  {
    "id": "anat-195",
    "subjectId": "anatomy",
    "chapterId": "abdomen",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة AIN-SHAMS] نقطة ماكبرني (McBurney's point) تمثل الإسقاط السطحي لـ:",
    "options": [
      "رأس البنكرياس",
      "مرارة الكبد (Gallbladder fundus)",
      "صمام البواب المعدي",
      "قاعدة الزائدة الدودية (Base of appendix)"
    ],
    "correctAnswer": 3,
    "explanation": "تقع نقطة ماكبرني عند الثلث الوحشي للمسافة بين الشوكة الحرقفية الأمامية العلوية اليمنى والسرة، وتمثل قاعدة الزائدة الدودية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "anatomy",
      "abdomen"
    ]
  },
  {
    "id": "anat-196",
    "subjectId": "anatomy",
    "chapterId": "pelvis",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة CAIRO] في الحوض الأنثوي، يمر الحالب (Ureter) مباشرة أسفل أي تركيب وعائي؟",
    "options": [
      "الشريان الرحمي (Uterine artery)",
      "الشريان المبيضي (Ovarian artery)",
      "الشريان الحرقفي الباطن",
      "الوريد الأجوف السفلي"
    ],
    "correctAnswer": 0,
    "explanation": "يمر الحالب أسفل الشريان الرحمي عند قاعدة الرباط العريض (Water under the bridge) وهو عرضة للإصابة أثناء جراحات الحوض.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "anatomy",
      "pelvis"
    ]
  },
  {
    "id": "anat-197",
    "subjectId": "anatomy",
    "chapterId": "head-neck",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة TANTA] العضلة الوحيدة من عضلات الحنجرة الداخلية التي تقوم بتبعيد الحبال الصوتية (Abduction of vocal cords) وفتح مجرى الهواء هي:",
    "options": [
      "Lateral cricoarytenoid",
      "Posterior cricoarytenoid",
      "Cricothyroid",
      "Thyroarytenoid"
    ],
    "correctAnswer": 1,
    "explanation": "العضلة الحلقية الطرجهالية الخلفية (Posterior cricoarytenoid) هي المنقذة للحياة لأنها الوحيدة التي تباعد الحبال الصوتية فاتحة مزمار الحنجرة (Rima glottidis).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "anatomy",
      "head-neck"
    ]
  },
  {
    "id": "anat-198",
    "subjectId": "anatomy",
    "chapterId": "neuroanatomy",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة ALEXANDRIA] إصابة باحة بروكا (Broca's speech area) في التلفيف الجبهي السفلي للنصف الكروي المسيطر تؤدي إلى:",
    "options": [
      "فقدان الذاكرة طويلة المدى",
      "حبسة استقبالية طليقة (Wernicke aphasia)",
      "حبسة كلامية حركية غير طليقة (Motor / Expressive / Non-fluent aphasia)",
      "عمى نصفي متجانس"
    ],
    "correctAnswer": 2,
    "explanation": "باحة بروكا (Brodmann areas 44 & 45) مسؤولة عن التعبير الحركي وتكوين الكلمات، وتلفها يجعل المريض يفهم الكلام لكنه يعجز عن نطقه بطلاقة (Broca's aphasia).",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "anatomy",
      "neuroanatomy"
    ]
  },
  {
    "id": "anat-199",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة ALEXANDRIA] أي عصب يغذي العضلة الدالية (Deltoid) والمدورة الصغيرة (Teres minor)؟",
    "options": [
      "العصب الكعبري (Radial nerve)",
      "العصب فوق الكتف (Suprascapular nerve)",
      "العصب الصدري الظهري (Thoracodorsal nerve)",
      "العصب الإبطي (Axillary nerve - C5, C6)"
    ],
    "correctAnswer": 3,
    "explanation": "العصب الإبطي يمر عبر المسافة الرباعية (Quadrangular space) ويلتف حول العنق الجراحي لعظم العضد، ويغذي Deltoid و Teres minor.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  },
  {
    "id": "anat-200",
    "subjectId": "anatomy",
    "chapterId": "upper-limb",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة ALEXANDRIA] إصابة العصب الزندي (Ulnar nerve) عند اللقيمة الإنسية للكوع تؤدي إلى:",
    "options": [
      "يد المخلب (Claw hand deformity) في الإصبعين الرابع والخامس",
      "هبوط الرسغ (Wrist drop)",
      "يد القرد (Ape hand)",
      "يد التبريك (Benediction hand)"
    ],
    "correctAnswer": 0,
    "explanation": "إصابة العصب الزندي تسبب شلل عضلات الـ Interossei و Lumbricals الإنسية مما يؤدي لفرط بسط المفاصل المشطية وانثناء السلاميات (Claw hand).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Snell's Clinical Anatomy by Regions / Gray's Anatomy, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "anatomy",
      "upper-limb"
    ]
  }
];
