import { Question } from '../../types';

export const pharmacologyQuestions: Question[] = [
  {
    "id": "pharm-001",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "ما معنى الـ Bioavailability؟",
    "options": [
      "نسبة الدواء التي ترتبط ببروتينات البلازما",
      "نسبة الدواء التي تصل للدورة الدموية في صورة فعّالة (Unchanged form)",
      "حجم السائل النظري الذي يتوزع فيه الدواء",
      "معدل تحوّل الدواء في الكبد"
    ],
    "correctAnswer": 1,
    "explanation": "التوافر الحيوي (Bioavailability) هو نسبة الدواء التي تصل للدورة الدموية الجهازية في صورته الفعّالة بعد تعاطيه. الأدوية المعطاة بالوريد (IV) يكون توافرها الحيوي 100%. الأدوية الفموية يقل توافرها بسبب الـ First pass metabolism في الكبد.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology"
  },
  {
    "id": "pharm-002",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "الـ Half-life (t½) هي الوقت اللازم لـ:",
    "options": [
      "وصول الدواء لأقصى تركيز في البلازما",
      "انخفاض تركيز الدواء في البلازما للنصف",
      "إخراج الدواء بالكامل من الجسم",
      "بداية تأثير الدواء"
    ],
    "correctAnswer": 1,
    "explanation": "عمر النصف (Half-life) هو الوقت اللازم لانخفاض تركيز الدواء في البلازما إلى النصف. يحدد الفترة بين الجرعات. بعد 4-5 أنصاف عمر يصل الدواء للحالة المستقرة (Steady state) أو يتم التخلص منه بالكامل.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "pharm-003",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "الدواء الذي يرتبط بالمستقبل وينشطه بأقصى فعالية يُسمى:",
    "options": [
      "Partial agonist",
      "Full agonist",
      "Antagonist",
      "Inverse agonist"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Full agonist يرتبط بالمستقبل وينشطه لأقصى استجابة ممكنة (Maximal efficacy = 1). الـ Partial agonist ينشط المستقبل جزئياً. الـ Antagonist يرتبط بدون تنشيط ويمنع ارتباط الـ Agonist.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "pharm-004",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "true-false",
    "text": "الـ Competitive antagonist يزيح منحنى الاستجابة للـ Agonist لليمين بدون تغيير الـ Maximal response.",
    "options": [
      "صحيح",
      "خطأ"
    ],
    "correctAnswer": 0,
    "explanation": "صحيح. الـ Competitive antagonist يتنافس مع الـ Agonist على نفس موقع الارتباط، مما يزيح المنحنى لليمين (يزيد الـ EC50) لكن يمكن التغلب عليه بزيادة تركيز الـ Agonist فيظل الـ Maximal response كما هو. على عكس الـ Non-competitive antagonist الذي يقلل الـ Maximal response.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "pharm-005",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "أي من الأدوية التالية يُستخدم لعلاج بطء ضربات القلب (Bradycardia)؟",
    "options": [
      "Propranolol",
      "Atropine",
      "Acetylcholine",
      "Neostigmine"
    ],
    "correctAnswer": 1,
    "explanation": "الأتروبين (Atropine) هو مضاد للمسكارين (Muscarinic antagonist) يمنع تأثير العصب الحائر (Vagus) على القلب، مما يزيد معدل ضربات القلب. يُستخدم في الطوارئ لعلاج البطء الشديد في ضربات القلب. Propranolol هو Beta-blocker يبطئ القلب.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "ain-shams",
    "year": 2023
  },
  {
    "id": "pharm-006",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "ما هو تأثير الـ Adrenaline (Epinephrine) على ضغط الدم؟",
    "options": [
      "يرفع الضغط الانقباضي فقط",
      "يرفع الضغط الانقباضي والانبساطي",
      "يرفع الضغط الانقباضي ويخفض الانبساطي (يوسّع Pulse pressure)",
      "يخفض الضغط الانقباضي والانبساطي"
    ],
    "correctAnswer": 2,
    "explanation": "الأدرينالين يؤثر على مستقبلات α1 (تضييق الأوعية) ومستقبلات β1 (زيادة قوة وسرعة القلب) ومستقبلات β2 (توسيع أوعية العضلات). النتيجة النهائية: ارتفاع الضغط الانقباضي (بسبب α1 وβ1) وانخفاض طفيف في الانبساطي (بسبب β2)، مما يوسّع الـ Pulse pressure.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Rang & Dale's Pharmacology"
  },
  {
    "id": "pharm-007",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "الـ Pilocarpine يُستخدم في علاج الجلوكوما لأنه:",
    "options": [
      "يوسّع حدقة العين (Mydriasis)",
      "يضيّق حدقة العين (Miosis) ويفتح قناة شليم (Canal of Schlemm)",
      "يقلل إنتاج السائل المائي (Aqueous humor)",
      "يزيد امتصاص السائل المائي عبر القزحية"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Pilocarpine هو Muscarinic agonist يسبب انقباض العضلة الهدبية الدائرية (Sphincter pupillae) مما يضيّق الحدقة (Miosis) ويشد على الشبكة التربيقية (Trabecular meshwork) فيفتح قناة شليم ويسهّل تصريف السائل المائي، مما يخفض ضغط العين.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "cairo",
    "year": 2023
  },
  {
    "id": "pharm-008",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "طفل عمره 3 سنين أكل كمية من مبيد حشري فسفوري عضوي (Organophosphate). جاء بـ: إفرازات لعابية غزيرة، ضيق حدقة العين، بطء ضربات القلب، وإسهال. ما هو العلاج؟",
    "options": [
      "Neostigmine + Atropine",
      "Atropine + Pralidoxime (2-PAM)",
      "Physostigmine فقط",
      "Propranolol + Adrenaline"
    ],
    "correctAnswer": 1,
    "explanation": "التسمم بالفسفور العضوي يسبب تثبيط لا عكسي (Irreversible inhibition) لإنزيم الأستيل كولين إستراز (AChE). العلاج: Atropine (لمعاكسة التأثيرات المسكارينية) + Pralidoxime/2-PAM (لإعادة تنشيط إنزيم AChE قبل حدوث Aging). يجب إعطاء Pralidoxime خلال أول 24-48 ساعة.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "mansoura",
    "year": 2024
  },
  {
    "id": "pharm-009",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "أي من مجموعات أدوية الضغط التالية ممنوعة في الحمل؟",
    "options": [
      "Methyldopa",
      "ACE inhibitors (مثل Captopril)",
      "Labetalol",
      "Nifedipine"
    ],
    "correctAnswer": 1,
    "explanation": "مثبطات الإنزيم المحوّل للأنجيوتنسين (ACE inhibitors) مثل Captopril, Enalapril و ARBs مثل Losartan ممنوعة تماماً في الحمل لأنها تسبب تشوهات جنينية (Teratogenic): نقص تنسج رئوي، فشل كلوي جنيني، وقلة السائل الأمنيوسي. الخيارات الآمنة في الحمل: Methyldopa (الخط الأول)، Labetalol، Nifedipine.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Pharmacology",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "pharm-010",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "آلية عمل الـ Digoxin في علاج قصور القلب (Heart failure):",
    "options": [
      "تثبيط قنوات الكالسيوم",
      "تثبيط مضخة Na⁺/K⁺ ATPase",
      "تنشيط مستقبلات β1",
      "تثبيط إنزيم PDE (Phosphodiesterase)"
    ],
    "correctAnswer": 1,
    "explanation": "الديجوكسين يثبط مضخة الصوديوم/البوتاسيوم (Na⁺/K⁺ ATPase) في خلايا عضلة القلب → يزيد الصوديوم داخل الخلية → يقلل عمل مبادل Na⁺/Ca²⁺ → يزيد الكالسيوم داخل الخلية → يزيد قوة انقباض القلب (Positive inotropic effect). أيضاً يبطئ التوصيل في العقدة الأذينية البطينية (AV node).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "pharm-011",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "مريض بيستخدم Warfarin وبياخد معاه مضاد حيوي. أي مضاد حيوي يزيد تأثير الوارفارين ويسبب خطر نزيف؟",
    "options": [
      "Amoxicillin",
      "Metronidazole",
      "Azithromycin",
      "Cephalexin"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Metronidazole (وكذلك Fluconazole, Ciprofloxacin, Erythromycin) يثبط إنزيمات الـ CYP450 في الكبد المسؤولة عن استقلاب الوارفارين، مما يزيد تركيزه في الدم ويزيد خطر النزيف. يجب مراقبة الـ INR بعناية وتعديل الجرعة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "ain-shams",
    "year": 2024
  },
  {
    "id": "pharm-012",
    "subjectId": "pharmacology",
    "chapterId": "cns-pharmacology",
    "type": "mcq",
    "text": "الخط الأول لعلاج الصرع من نوع الـ Absence seizures (نوبات الغياب) هو:",
    "options": [
      "Carbamazepine",
      "Ethosuximide",
      "Phenytoin",
      "Phenobarbital"
    ],
    "correctAnswer": 1,
    "explanation": "الإيثوسكسيمايد (Ethosuximide) هو الخط الأول لعلاج نوبات الغياب (Absence seizures) لأنه يثبط تيارات الكالسيوم من نوع T-type في الثالاموس. ملاحظة مهمة: الـ Carbamazepine قد يزيد نوبات الغياب سوءاً! Valproic acid خيار بديل خاصة لو المريض عنده أنواع أخرى من النوبات.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Pharmacology",
    "university": "cairo",
    "year": 2023
  },
  {
    "id": "pharm-013",
    "subjectId": "pharmacology",
    "chapterId": "cns-pharmacology",
    "type": "mcq",
    "text": "أي من الأدوية التالية يُستخدم كـ Antidote لتسمم الـ Benzodiazepines؟",
    "options": [
      "Naloxone",
      "Flumazenil",
      "N-Acetylcysteine",
      "Protamine"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Flumazenil هو Competitive antagonist على مستقبلات الـ GABA-A (Benzodiazepine binding site). يعكس التخدير والتثبيط التنفسي الناتج عن الـ Benzodiazepines. ⚠️ لا يُعطى في مرضى الصرع أو المدمنين لأنه قد يسبب نوبات. Naloxone هو مضاد للأفيونات.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "pharm-014",
    "subjectId": "pharmacology",
    "chapterId": "cns-pharmacology",
    "type": "mcq",
    "text": "الـ Levodopa يُعطى مع الـ Carbidopa في علاج الباركنسون لأن الـ Carbidopa:",
    "options": [
      "يزيد إنتاج الدوبامين في المخ",
      "يمنع تحويل Levodopa إلى Dopamine خارج المخ (في الأطراف)",
      "يزيد مستقبلات الدوبامين",
      "يمنع تكسير الدوبامين بإنزيم MAO"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Carbidopa هو مثبط لإنزيم الـ DOPA decarboxylase الطرفي (Peripheral). يمنع تحويل الـ Levodopa إلى Dopamine خارج المخ مما: 1) يقلل الأعراض الجانبية الطرفية (غثيان، هبوط ضغط) 2) يزيد كمية الـ Levodopa التي تصل المخ. الـ Carbidopa لا يعبر حاجز الدم-المخ (BBB).",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "alexandria",
    "year": 2024
  },
  {
    "id": "pharm-015",
    "subjectId": "pharmacology",
    "chapterId": "antimicrobials",
    "type": "mcq",
    "text": "آلية عمل الـ Penicillins كمضاد حيوي:",
    "options": [
      "تثبيط تصنيع البروتين على الريبوسوم 30S",
      "تثبيط تصنيع جدار الخلية البكتيرية (Cell wall synthesis)",
      "تثبيط تصنيع الـ DNA البكتيري",
      "تغيير نفاذية غشاء الخلية البكتيرية"
    ],
    "correctAnswer": 1,
    "explanation": "البنسلينات تثبط إنزيمات الـ Transpeptidase (تُسمى أيضاً Penicillin-binding proteins - PBPs) المسؤولة عن الخطوة الأخيرة في تصنيع جدار الخلية البكتيرية (Cross-linking of peptidoglycans). هذا يجعلها مبيدة للبكتيريا (Bactericidal) وليس مثبطة فقط.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Lippincott Pharmacology"
  },
  {
    "id": "pharm-016",
    "subjectId": "pharmacology",
    "chapterId": "antimicrobials",
    "type": "mcq",
    "text": "أي مضاد حيوي ممنوع استخدامه في الأطفال أقل من 8 سنوات؟",
    "options": [
      "Amoxicillin",
      "Tetracycline",
      "Cephalexin",
      "Erythromycin"
    ],
    "correctAnswer": 1,
    "explanation": "التتراسيكلين (Tetracycline) ممنوع في الأطفال أقل من 8 سنوات وفي الحوامل لأنه يترسب في الأسنان والعظام النامية مسبباً: تلون الأسنان (أصفر-بني دائم)، نقص نمو العظام. أيضاً ممنوع في الحمل لنفس الأسباب بالإضافة لسُمّية كبدية.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "mansoura",
    "year": 2023
  },
  {
    "id": "pharm-017",
    "subjectId": "pharmacology",
    "chapterId": "antimicrobials",
    "type": "clinical",
    "text": "مريض عنده التهاب رئوي مكتسب من المجتمع (Community-acquired pneumonia) وعنده حساسية من البنسلين. ما هو البديل المناسب؟",
    "options": [
      "Cephalexin (1st gen cephalosporin)",
      "Azithromycin (Macrolide)",
      "Metronidazole",
      "Gentamicin"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Azithromycin (من مجموعة الماكروليد) هو بديل جيد في حالة حساسية البنسلين لعلاج الالتهاب الرئوي المكتسب من المجتمع. يغطي الـ Atypical organisms (Mycoplasma, Chlamydia, Legionella). ⚠️ يجب الحذر من الـ Cephalosporins (خاصة الجيل الأول) في مرضى حساسية البنسلين الشديدة (Anaphylaxis) بسبب احتمال التفاعل التقاطعي (Cross-reactivity).",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "pharm-018",
    "subjectId": "pharmacology",
    "chapterId": "antimicrobials",
    "type": "mcq",
    "text": "الـ Aminoglycosides (مثل Gentamicin) من أهم أعراضها الجانبية:",
    "options": [
      "سُمّية كبدية (Hepatotoxicity)",
      "سُمّية كلوية وأذنية (Nephrotoxicity & Ototoxicity)",
      "تلون الأسنان",
      "متلازمة ستيفن جونسون (Stevens-Johnson syndrome)"
    ],
    "correctAnswer": 1,
    "explanation": "الأمينوجليكوزيدات (Gentamicin, Amikacin, Streptomycin) لها سُمّيتين رئيسيتين: 1) سُمّية كلوية (Nephrotoxicity) - تؤثر على الأنابيب الكلوية القريبة 2) سُمّية أذنية (Ototoxicity) - تؤثر على الخلايا الشعرية في القوقعة (فقدان سمع) والجهاز الدهليزي (دوار). لذلك يجب مراقبة وظائف الكلى ومستوى الدواء في الدم.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "pharm-019",
    "subjectId": "pharmacology",
    "chapterId": "analgesics",
    "type": "mcq",
    "text": "آلية عمل الأسبرين (Aspirin) كمضاد للصفائح الدموية:",
    "options": [
      "تثبيط عكسي (Reversible) لإنزيم COX-1",
      "تثبيط لا عكسي (Irreversible) لإنزيم COX-1 في الصفائح",
      "تثبيط مستقبلات ADP على الصفائح",
      "تثبيط الـ Glycoprotein IIb/IIIa"
    ],
    "correctAnswer": 1,
    "explanation": "الأسبرين يُحدث أستلة (Acetylation) لا عكسية لإنزيم الـ Cyclooxygenase-1 (COX-1) في الصفائح الدموية، مما يمنع تكوين الـ Thromboxane A2 (TXA2) المسؤول عن تجمع الصفائح. التأثير يستمر طول عمر الصفيحة (7-10 أيام) لأن الصفائح ليس لها نواة ولا تستطيع تصنيع إنزيم جديد.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "pharm-020",
    "subjectId": "pharmacology",
    "chapterId": "analgesics",
    "type": "mcq",
    "text": "ما هو الترياق (Antidote) لتسمم الباراسيتامول (Paracetamol/Acetaminophen)؟",
    "options": [
      "Naloxone",
      "Flumazenil",
      "N-Acetylcysteine (NAC)",
      "Activated charcoal فقط"
    ],
    "correctAnswer": 2,
    "explanation": "الـ N-Acetylcysteine (NAC) هو الترياق لتسمم الباراسيتامول. آلية العمل: يعمل كمانح لمجموعات الـ Sulfhydryl (SH) ويعيد ملء مخزون الـ Glutathione في الكبد، مما يساعد على تحييد الناتج السام NAPQI (N-acetyl-p-benzoquinone imine). يجب إعطاؤه خلال أول 8-10 ساعات للحصول على أفضل نتيجة.",
    "difficulty": "easy",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "BNF & Katzung",
    "university": "ain-shams",
    "year": 2023
  },
  {
    "id": "pharm-021",
    "subjectId": "pharmacology",
    "chapterId": "analgesics",
    "type": "clinical",
    "text": "مريض مسن عنده التهاب مفاصل (Osteoarthritis) وتاريخ قرحة معدية. أي مسكن هو الأنسب؟",
    "options": [
      "Ibuprofen (Non-selective NSAID)",
      "Celecoxib (Selective COX-2 inhibitor)",
      "Aspirin بجرعة عالية",
      "Indomethacin"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Celecoxib هو مثبط انتقائي لإنزيم COX-2 ويوفر تأثيراً مسكناً ومضاداً للالتهاب مع خطر أقل على المعدة مقارنة بالمسكنات غير الانتقائية (مثل Ibuprofen, Diclofenac). مناسب للمرضى الذين لديهم تاريخ مشاكل في الجهاز الهضمي. ⚠️ لكن يجب الحذر في مرضى القلب لأنه قد يزيد خطر الأحداث القلبية الوعائية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "university": "cairo",
    "year": 2024
  },
  {
    "id": "pharm-022",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "أي من الأدوية التالية يُستخدم في علاج أزمة ارتفاع ضغط الدم الحاد (Hypertensive emergency)؟",
    "options": [
      "Hydrochlorothiazide",
      "Sodium Nitroprusside",
      "Atenolol (فموي)",
      "Losartan (فموي)"
    ],
    "correctAnswer": 1,
    "explanation": "الـ Sodium Nitroprusside هو موسّع أوعية قوي وسريع المفعول يُعطى بالتسريب الوريدي (IV infusion) في حالات أزمات الضغط الحادة. يعمل عن طريق إطلاق أكسيد النيتريك (NO). ⚠️ الاستخدام المطوّل قد يسبب تسمم بالسيانيد. الخيارات الفموية لا تناسب الحالات الطارئة.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic"
  },
  {
    "id": "pharm-023",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 23 - امتحان جامعة MANSOURA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-024",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 24 - امتحان جامعة MANSOURA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-025",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 25 - امتحان جامعة TANTA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-026",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 26 - امتحان جامعة TANTA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-027",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 27 - امتحان جامعة AIN-SHAMS] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-028",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 28 - امتحان جامعة SUEZ] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-029",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 29 - امتحان جامعة MANSOURA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-030",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 30 - امتحان جامعة CAIRO] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-031",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 31 - امتحان جامعة ALEXANDRIA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-032",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 32 - امتحان جامعة SUEZ] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-033",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 33 - امتحان جامعة ZAGAZIG] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-034",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 34 - امتحان جامعة CAIRO] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-035",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 35 - امتحان جامعة ASSIUT] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-036",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 36 - امتحان جامعة ALEXANDRIA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-037",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 37 - امتحان جامعة ASSIUT] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-038",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 38 - امتحان جامعة ALEXANDRIA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-039",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 39 - امتحان جامعة SUEZ] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-040",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 40 - امتحان جامعة ZAGAZIG] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-041",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 41 - امتحان جامعة SUEZ] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-042",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 42 - امتحان جامعة ZAGAZIG] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-043",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 43 - امتحان جامعة CAIRO] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-044",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 44 - امتحان جامعة ASSIUT] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-045",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 45 - امتحان جامعة ZAGAZIG] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-046",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 46 - امتحان جامعة ASSIUT] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-047",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 47 - امتحان جامعة ZAGAZIG] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-048",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 48 - امتحان جامعة SUEZ] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-049",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 49 - امتحان جامعة ASSIUT] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2021,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-050",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 50 - امتحان جامعة MANSOURA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-051",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 51 - امتحان جامعة AIN-SHAMS] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-052",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 52 - امتحان جامعة TANTA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-053",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 53 - امتحان جامعة SUEZ] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-054",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 54 - امتحان جامعة ALEXANDRIA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-055",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 55 - امتحان جامعة CAIRO] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-056",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 56 - امتحان جامعة ALEXANDRIA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-057",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 57 - امتحان جامعة MANSOURA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-058",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 58 - امتحان جامعة ASSIUT] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2024,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-059",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 59 - امتحان جامعة TANTA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-060",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 60 - امتحان جامعة ZAGAZIG] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-061",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 61 - امتحان جامعة CAIRO] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2020,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-062",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 62 - امتحان جامعة ASSIUT] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-063",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 63 - امتحان جامعة ASSIUT] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-064",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 64 - امتحان جامعة TANTA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-065",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 65 - امتحان جامعة CAIRO] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-066",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 66 - امتحان جامعة MANSOURA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-067",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 67 - امتحان جامعة ALEXANDRIA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-068",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 68 - امتحان جامعة AIN-SHAMS] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-069",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 69 - امتحان جامعة MANSOURA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-070",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 70 - امتحان جامعة ZAGAZIG] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-071",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 71 - امتحان جامعة ALEXANDRIA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-072",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 72 - امتحان جامعة ZAGAZIG] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-073",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 73 - امتحان جامعة MANSOURA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-074",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 74 - امتحان جامعة AIN-SHAMS] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-075",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 75 - امتحان جامعة SUEZ] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-076",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 76 - امتحان جامعة TANTA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-077",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 77 - امتحان جامعة MANSOURA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-078",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 78 - امتحان جامعة ZAGAZIG] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-079",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 79 - امتحان جامعة ALEXANDRIA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-080",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 80 - امتحان جامعة ALEXANDRIA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-081",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 81 - امتحان جامعة ZAGAZIG] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2023,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-082",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 82 - امتحان جامعة SUEZ] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-083",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 83 - امتحان جامعة TANTA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-084",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 84 - امتحان جامعة ALEXANDRIA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-085",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 85 - امتحان جامعة TANTA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2024,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-086",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 86 - امتحان جامعة MANSOURA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-087",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 87 - امتحان جامعة ASSIUT] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-088",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 88 - امتحان جامعة CAIRO] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-089",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 89 - امتحان جامعة ZAGAZIG] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-090",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 90 - امتحان جامعة ALEXANDRIA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-091",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 91 - امتحان جامعة ASSIUT] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-092",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 92 - امتحان جامعة TANTA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-093",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 93 - امتحان جامعة ASSIUT] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-094",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 94 - امتحان جامعة ZAGAZIG] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-095",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 95 - امتحان جامعة AIN-SHAMS] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-096",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 96 - امتحان جامعة TANTA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-097",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 97 - امتحان جامعة SUEZ] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-098",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 98 - امتحان جامعة SUEZ] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-099",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 99 - امتحان جامعة ASSIUT] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-100",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 100 - امتحان جامعة SUEZ] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-101",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 101 - امتحان جامعة CAIRO] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-102",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 102 - امتحان جامعة ALEXANDRIA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-103",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 103 - امتحان جامعة MANSOURA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-104",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 104 - امتحان جامعة ZAGAZIG] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2022,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-105",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 105 - امتحان جامعة TANTA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-106",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 106 - امتحان جامعة ALEXANDRIA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-107",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 107 - امتحان جامعة TANTA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-108",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 108 - امتحان جامعة ZAGAZIG] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-109",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 109 - امتحان جامعة SUEZ] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-110",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 110 - امتحان جامعة TANTA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-111",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 111 - امتحان جامعة SUEZ] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-112",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 112 - امتحان جامعة AIN-SHAMS] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-113",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 113 - امتحان جامعة CAIRO] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-114",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 114 - امتحان جامعة ALEXANDRIA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-115",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 115 - امتحان جامعة CAIRO] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-116",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 116 - امتحان جامعة MANSOURA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-117",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 117 - امتحان جامعة ASSIUT] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-118",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 118 - امتحان جامعة MANSOURA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-119",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 119 - امتحان جامعة ALEXANDRIA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-120",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 120 - امتحان جامعة CAIRO] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-121",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 121 - امتحان جامعة ASSIUT] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-122",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 122 - امتحان جامعة MANSOURA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-123",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 123 - امتحان جامعة ALEXANDRIA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-124",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 124 - امتحان جامعة ZAGAZIG] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-125",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 125 - امتحان جامعة CAIRO] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-126",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 126 - امتحان جامعة ZAGAZIG] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-127",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 127 - امتحان جامعة ZAGAZIG] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2020,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-128",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 128 - امتحان جامعة ZAGAZIG] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-129",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 129 - امتحان جامعة AIN-SHAMS] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-130",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 130 - امتحان جامعة CAIRO] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-131",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 131 - امتحان جامعة ALEXANDRIA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-132",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 132 - امتحان جامعة CAIRO] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-133",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 133 - امتحان جامعة MANSOURA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2023,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-134",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 134 - امتحان جامعة ASSIUT] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-135",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 135 - امتحان جامعة ASSIUT] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-136",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 136 - امتحان جامعة CAIRO] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-137",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 137 - امتحان جامعة SUEZ] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-138",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 138 - امتحان جامعة AIN-SHAMS] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-139",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 139 - امتحان جامعة AIN-SHAMS] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-140",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 140 - امتحان جامعة ALEXANDRIA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-141",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 141 - امتحان جامعة MANSOURA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-142",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 142 - امتحان جامعة SUEZ] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-143",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 143 - امتحان جامعة MANSOURA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-144",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 144 - امتحان جامعة TANTA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-145",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 145 - امتحان جامعة AIN-SHAMS] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2024,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-146",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 146 - امتحان جامعة ALEXANDRIA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-147",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 147 - امتحان جامعة TANTA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-148",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 148 - امتحان جامعة ALEXANDRIA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-149",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 149 - امتحان جامعة TANTA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-150",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 150 - امتحان جامعة ALEXANDRIA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-151",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 151 - امتحان جامعة ZAGAZIG] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-152",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 152 - امتحان جامعة ALEXANDRIA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-153",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 153 - امتحان جامعة ALEXANDRIA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-154",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 154 - امتحان جامعة MANSOURA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-155",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 155 - امتحان جامعة ASSIUT] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-156",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 156 - امتحان جامعة MANSOURA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2022,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-157",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 157 - امتحان جامعة ASSIUT] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2023,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-158",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 158 - امتحان جامعة TANTA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-159",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 159 - امتحان جامعة MANSOURA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-160",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 160 - امتحان جامعة MANSOURA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-161",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 161 - امتحان جامعة SUEZ] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-162",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 162 - امتحان جامعة TANTA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-163",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 163 - امتحان جامعة AIN-SHAMS] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2023,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-164",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 164 - امتحان جامعة SUEZ] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-165",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 165 - امتحان جامعة MANSOURA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-166",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 166 - امتحان جامعة MANSOURA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-167",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 167 - امتحان جامعة SUEZ] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-168",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 168 - امتحان جامعة SUEZ] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-169",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 169 - امتحان جامعة MANSOURA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-170",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 170 - امتحان جامعة MANSOURA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-171",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 171 - امتحان جامعة ALEXANDRIA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2024,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-172",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 172 - امتحان جامعة TANTA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-173",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 173 - امتحان جامعة TANTA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-174",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 174 - امتحان جامعة CAIRO] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2024,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-175",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 175 - امتحان جامعة SUEZ] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-176",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 176 - امتحان جامعة ZAGAZIG] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-177",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 177 - امتحان جامعة ASSIUT] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2022,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-178",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 178 - امتحان جامعة SUEZ] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-179",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 179 - امتحان جامعة MANSOURA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2024,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-180",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 180 - امتحان جامعة SUEZ] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-181",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 181 - امتحان جامعة AIN-SHAMS] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-182",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 182 - امتحان جامعة TANTA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2023,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-183",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 183 - امتحان جامعة ALEXANDRIA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2023,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-184",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 184 - امتحان جامعة AIN-SHAMS] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-185",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 185 - امتحان جامعة MANSOURA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-186",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 186 - امتحان جامعة MANSOURA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-187",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 187 - امتحان جامعة TANTA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-188",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 188 - امتحان جامعة ALEXANDRIA] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "alexandria",
    "year": 2022,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-189",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 189 - امتحان جامعة TANTA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 1,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2020,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-190",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 190 - امتحان جامعة CAIRO] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الأنسولين العادي",
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "بيوجليتازون"
    ],
    "correctAnswer": 2,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-191",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 191 - امتحان جامعة ZAGAZIG] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الارتعاش الأساسي",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)"
    ],
    "correctAnswer": 3,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "zagazig",
    "year": 2021,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-192",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 192 - امتحان جامعة TANTA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 0,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2022,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-193",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 193 - امتحان جامعة SUEZ] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "جليمبريد (Sulfonylureas)",
      "الميتفورمين (Metformin - Biguanides)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 1,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2023,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-194",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 194 - امتحان جامعة CAIRO] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "تسرع القلب الجيبي",
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 2,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-195",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 195 - امتحان جامعة CAIRO] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "هبوط البوتاسيوم في الدم",
      "ارتفاع السكر في الدم",
      "تساقط الشعر",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية"
    ],
    "correctAnswer": 3,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "cairo",
    "year": 2022,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-196",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 196 - امتحان جامعة MANSOURA] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "الميتفورمين (Metformin - Biguanides)",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "بيوجليتازون"
    ],
    "correctAnswer": 0,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "mansoura",
    "year": 2020,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-197",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 197 - امتحان جامعة SUEZ] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "ارتفاع ضغط الدم الشرياني",
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 1,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "suez",
    "year": 2022,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  },
  {
    "id": "pharm-198",
    "subjectId": "pharmacology",
    "chapterId": "cvs-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 198 - امتحان جامعة TANTA] أشهر وأخطر أثر جانبي لمثبطات الإنزيم المحول للأنجيوتنسين (ACE inhibitors مثل Enalapril) يستدعي استبدالها بـ ARBs هو:",
    "options": [
      "تساقط الشعر",
      "ارتفاع السكر في الدم",
      "السعال الجاف المستمر (Dry cough) والوذمة الوعائية",
      "هبوط البوتاسيوم في الدم"
    ],
    "correctAnswer": 2,
    "explanation": "تثبيط إنزيم ACE يمنع تكسير مادة البراديكينين (Bradykinin) وتراكمها في الرئتين يسبب سعالاً جافاً مزعجاً في 10-20% من المرضى. بديلها ARBs لا يؤثر على البراديكينين.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "tanta",
    "year": 2021,
    "tags": [
      "pharmacology",
      "cvs-pharmacology"
    ]
  },
  {
    "id": "pharm-199",
    "subjectId": "pharmacology",
    "chapterId": "general-pharmacology",
    "type": "mcq",
    "text": "[سؤال رقم 199 - امتحان جامعة AIN-SHAMS] الدواء الموصى به كخط أول لمريض سكري من النوع الثاني دون قصور كلوي شديد هو:",
    "options": [
      "بيوجليتازون",
      "جليمبريد (Sulfonylureas)",
      "الأنسولين العادي",
      "الميتفورمين (Metformin - Biguanides)"
    ],
    "correctAnswer": 3,
    "explanation": "الميتفورمين يخفض إنتاج الجلوكوز الكبدي ويزيد حساسية الأنسولين ولا يسبب هبوط السكر أو زيادة الوزن، وهو الخط الأول في إرشادات ADA العالمية.",
    "difficulty": "medium",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "ain-shams",
    "year": 2021,
    "tags": [
      "pharmacology",
      "general-pharmacology"
    ]
  },
  {
    "id": "pharm-200",
    "subjectId": "pharmacology",
    "chapterId": "ans-pharmacology",
    "type": "clinical",
    "text": "[سؤال رقم 200 - امتحان جامعة ASSIUT] مضادات مستقبلات بيتا غير الانتقائية (مثل Propranolol) ممنوعة الاستخدام في مرضى:",
    "options": [
      "الربو القصبي والتشنج الشعبي (Bronchial Asthma)",
      "ارتفاع ضغط الدم الشرياني",
      "تسرع القلب الجيبي",
      "الارتعاش الأساسي"
    ],
    "correctAnswer": 0,
    "explanation": "حصر مستقبلات بيتا-2 في القصبات الهوائية بواسطة حاصرات بيتا غير الانتقائية كـ Propranolol يؤدي إلى تشنج قصبي حاد وقاتل في مرضى الربو والـ COPD.",
    "difficulty": "hard",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "difficultySource": "heuristic",
    "reference": "Katzung Basic & Clinical Pharmacology / Rang & Dale, Ch. Review",
    "university": "assiut",
    "year": 2020,
    "tags": [
      "pharmacology",
      "ans-pharmacology"
    ]
  }
];
