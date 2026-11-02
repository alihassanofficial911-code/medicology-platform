export interface DailyClinicalQuestion {
  id: string;
  subjectAr: string;
  subjectEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  vignetteAr: string;
  vignetteEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  peerPercentages: number[];
  objectiveAr: string;
  objectiveEn: string;
  mnemonicAr: string;
  mnemonicEn: string;
}

export const DAILY_CLINICAL_QUESTIONS: DailyClinicalQuestion[] = [
  // 1. Cardiology (أمراض القلب والأوعية الدموية)
  {
    id: 'cardio-stemi',
    subjectAr: 'أمراض القلب (Cardiology)',
    subjectEn: 'Cardiology',
    titleAr: 'سؤال اليوم الإكلينيكي: احتشاء عضلة القلب الحاد',
    titleEn: 'Clinical Case: Acute Myocardial Infarction',
    subtitleAr: 'طوارئ القلب والأوعية الدموية (Emergency Cardiology)',
    subtitleEn: 'Acute Emergency Cardiology Clinical Vignette',
    vignetteAr:
      'رجل يبلغ من العمر 54 عاماً، مدخن ومصاب بارتفاع ضغط الدم، يحضر إلى قسم الطوارئ بألم صدري حاد ضاغط خلف عظم القص يمتد إلى الذراع اليسرى والفك مستمر منذ 90 دقيقة مصحوباً بتعرق غزير وغثيان. العلامات الحيوية: الضغط 145/90 مم زئبق، النبض 98 نبضة/دقيقة، تشبع الأكسجين 97%. أظهر تخطيط القلب (ECG) ارتفاعاً في قطعة ST بمقدار 3 مم في الاتجاهات V1-V4 مع انقلاب في الموجة T. ما هو الإجراء التشخيصي والعلاجي الأولي الأكثر حسماً في تخفيض معدل الوفيات لدى هذا المريض؟',
    vignetteEn:
      'A 54-year-old male smoker with hypertension presents to the ED with severe crushing retrosternal chest pain radiating to the left arm and jaw for the past 90 minutes, accompanied by diaphoresis and nausea. Vital signs: BP 145/90 mm Hg, HR 98 bpm, SaO2 97%. ECG reveals 3-mm ST-segment elevation in leads V1-V4 with reciprocal T-wave inversions. What is the most definitive immediate intervention proven to reduce mortality in this patient?',
    optionsAr: [
      'إجراء قسطرة قلبية أولية وتوسيع فوري للشريان التاجي (Emergent Primary PCI خلال 90 دقيقة)',
      'إعطاء حقنة مضاد تخثر (Low Molecular Weight Heparin) ومراقبة المريض في الجناح',
      'إجراء تصوير مقطعي للشرايين الرئوية (CT Pulmonary Angiogram) لاستبعاد الانصمام الرئوي',
      'إعطاء مسكنات أفيونية ومراقبة تخطيط القلب لمدة 24 ساعة في العناية المتوسطة',
    ],
    optionsEn: [
      'Emergent Primary PCI within 90 minutes (Door-to-Balloon reperfusion)',
      'Administer therapeutic Low Molecular Weight Heparin and observe on telemetry ward',
      'Perform urgent CT Pulmonary Angiography to rule out acute pulmonary embolism',
      'Administer intravenous opioid analgesia and observe serial ECGs for 24 hours',
    ],
    correctIndex: 0,
    peerPercentages: [84, 8, 5, 3],
    objectiveAr:
      'في حالات احتشاء عضلة القلب المترافق مع ارتفاع قطعة ST (Anterior STEMI)، إعادة التروية العاجلة بواسطة Primary PCI خلال 90 دقيقة (Door-to-Balloon) هي المعيار الذهبي لإنقاذ عضلة القلب وتخفيض الوفيات بشكل حاسم.',
    objectiveEn:
      'In acute ST-elevation myocardial infarction (Anterior STEMI), emergent reperfusion via Primary PCI within 90 minutes of medical contact (Door-to-Balloon) is the gold standard that significantly reduces mortality.',
    mnemonicAr:
      'بروتوكول MONA مع قسطرة عاجلة: مورفين، أكسجين، نيتروجلسرين، أسبرين -> قسطرة أولية عاجلة (Door-to-Balloon < 90 min)',
    mnemonicEn:
      'MONA meets PCI: Morphine, Oxygen, Nitroglycerin, Aspirin -> Urgent Door-to-Balloon PCI (< 90 min)',
  },

  // 2. General Surgery (الجراحة العامة)
  {
    id: 'surgery-appendicitis',
    subjectAr: 'الجراحة العامة (General Surgery)',
    subjectEn: 'General Surgery',
    titleAr: 'سؤال اليوم الإكلينيكي: بطن حادة في شاب يافع',
    titleEn: 'Clinical Case: Acute Abdomen in a Young Adult',
    subtitleAr: 'طوارئ الجراحة العامة (Surgical Emergency)',
    subtitleEn: 'Acute Surgical Emergency Case',
    vignetteAr:
      'شاب يبلغ من العمر 21 عاماً يحضر بألم بطني حاد بدأ منذ 18 ساعة حول السرة ثم انتقل واستقر في الحفرة الحرقفية اليمنى (Right Lower Quadrant). يشكو المريض من فقدان تام للشهية وغثيان مع تقيؤ مرتين. الفحص السريري: درجة الحرارة 38.1°م، إيلام شديد عند نقطة ماكبيرني (McBurney point) مع علامة روفسينغ (Rovsing sign) إيجابية ودفاع عضلي بطني. تحاليل الدم تظهر ارتفاع كريات الدم البيضاء إلى 14,500/ملم³ مع انحراف لليسار (Neutrophilia 86%). ما هو التدبير الأمثل والأكثر ملائمة لهذه الحالة؟',
    vignetteEn:
      'A 21-year-old previously healthy man presents with acute abdominal pain that began 18 hours ago around the umbilicus and subsequently migrated to the right lower quadrant (RLQ). He reports anorexia and two episodes of vomiting. On exam, temperature is 38.1°C (100.6°F); there is focal tenderness at McBurney point with positive Rovsing sign and involuntary guarding. Leukocyte count is 14,500/mm³ with 86% neutrophils. What is the most appropriate management?',
    optionsAr: [
      'استئصال الزائدة الدودية بالمنظار العاجل (Laparoscopic Appendectomy)',
      'إجراء تنظير القولون لتشخيص داء كرون أو التهاب الرتوج',
      'صرف مضادات حيوية فموية للمنزل مع إعادة التقييم بعد 48 ساعة',
      'إعطاء حقنة شرجية بالباريوم ومراقبة حركة الأمعاء',
    ],
    optionsEn: [
      'Urgent Laparoscopic Appendectomy',
      'Perform diagnostic colonoscopy to rule out Crohn disease or diverticulitis',
      'Prescribe outpatient oral broad-spectrum antibiotics with 48-hour follow-up',
      'Administer a barium enema to evaluate bowel transit',
    ],
    correctIndex: 0,
    peerPercentages: [88, 5, 5, 2],
    objectiveAr:
      'ألم بطني مهاجر من السرة إلى الربع السفلي الأيمن مع حمى خفيفة وإيلام موضعي وعلامات تهيج صفاقي في شاب يافع يشخص التهاب الزائدة الدودية الحاد سريرياً؛ استئصال الزائدة هو العلاج الحاسم لتجنب الانثقاب والتهاب الصفاق.',
    objectiveEn:
      'Migratory periumbilical-to-RLQ pain with anorexia and focal peritoneal signs in a young patient is classic acute appendicitis; prompt appendectomy prevents rupture, abscess, and diffuse peritonitis.',
    mnemonicAr:
      'معيار ألفرادو MANTRELS: هجرة الألم (Migration)، فقدان الشهية (Anorexia)، غثيان (Nausea)، إيلام RLQ (Tenderness)، ارتداد (Rebound)، حرارة (Elevation)، كرات بيضاء (Leukocytosis).',
    mnemonicEn:
      'MANTRELS (Alvarado score): Migration, Anorexia, Nausea, Tenderness RLQ, Rebound, Elevation of temp, Leukocytosis, Shift to left.',
  },

  // 3. Pediatrics (طب الأطفال)
  {
    id: 'peds-croup',
    subjectAr: 'طب الأطفال (Pediatrics)',
    subjectEn: 'Pediatrics',
    titleAr: 'سؤال اليوم الإكلينيكي: صرير وسعال نباحي في طفل',
    titleEn: 'Clinical Case: Stridor and Barking Cough in a Toddler',
    subtitleAr: 'طوارئ الجهاز التنفسي للأطفال (Pediatric Respiratory)',
    subtitleEn: 'Pediatric Airway Emergency',
    vignetteAr:
      'طفل يبلغ من العمر 18 شهراً يُحضر إلى الطوارئ في منتصف الليل بسبب سعال نباحي حاد يشبه نباح الفقمة (Barking seal-like cough) وبحة في الصوت مع صرير شهيقي (Inspiratory stridor) يزداد وضوحاً عند البكاء بدأ بعد رشح خفيف مستمر منذ يومين. العلامات الحيوية: الحرارة 38.3°م، معدل التنفس 38/دقيقة، تشبع الأكسجين 95%. تظهر صورة الرقبة الشعاعية تضيقاً تحت الحبال الصوتية يشبه برج الكنيسة (Steeple sign). ما هو العلاج الدوائي الأولي الأكثر فعالية وسرعة لتهدئة الانسداد التنفسي؟',
    vignetteEn:
      'An 18-month-old boy is brought to the ED at midnight with a 2-day history of low-grade fever and rhinorrhea, now presenting with a harsh barking seal-like cough, hoarseness, and inspiratory stridor that worsens with agitation. Vital signs: temp 38.3°C, RR 38/min, SaO2 95% on room air. An AP neck radiograph demonstrates subglottic tracheal narrowing ("steeple sign"). What is the most effective immediate pharmacologic management?',
    optionsAr: [
      'جرعة ديكساميثازون فموية مع رذاذ الإبينفرين المستنشق (Oral Dexamethasone & Nebulized Epinephrine)',
      'التنبيب الرغامي الفوري (Immediate Endotracheal Intubation)',
      'جلسات رذاذ سالبوتامول (Albuterol) موسع للقصبات كل 20 دقيقة',
      'إعطاء حقنة وريدية من السيفترياكسون والفانكوميسين لعلاج التهاب لسان المزمار',
    ],
    optionsEn: [
      'Oral Dexamethasone plus Nebulized Racemic Epinephrine',
      'Immediate Endotracheal Intubation',
      'Frequent nebulized albuterol bronchodilator therapy',
      'Intravenous Ceftriaxone and Vancomycin for acute epiglottitis',
    ],
    correctIndex: 0,
    peerPercentages: [82, 7, 7, 4],
    objectiveAr:
      'الخناق الحاد (Croup / Laryngotracheobronchitis) يسببه فيروس نظير النزلة الوافدة (Parainfluenza). في الحالات المتوسطة للشديدة، يُعطى رذاذ الإبينفرين لتضييق الأوعية وتخفيف الوذمة تحت المزمار فورياً مع كورتيكوستيرويد (ديكساميثازون) لتثبيط الالتهاب المستمر.',
    objectiveEn:
      'Laryngotracheobronchitis (Croup) is commonly caused by parainfluenza virus. Moderate-to-severe cases require nebulized racemic epinephrine for rapid mucosal vasoconstriction plus oral/IV dexamethasone to prevent recurrence.',
    mnemonicAr:
      'صوت النباح وبرج الكنيسة (Barking Dog & Steeple Sign) = خناق (Croup) -> علاجه إبينفرين سريع + ديكساميثازون طويل الأمد.',
    mnemonicEn:
      'Croup = Steeple Sign + Seal Bark -> Treat with Epinephrine (quick constrict) + Dexamethasone (long decrease edema).',
  },

  // 4. OB/GYN (النساء والتوليد)
  {
    id: 'obgyn-ectopic',
    subjectAr: 'النساء والتوليد (OB/GYN)',
    subjectEn: 'Obstetrics & Gynecology',
    titleAr: 'سؤال اليوم الإكلينيكي: ألم حوضي مع انقطاع الطمث',
    titleEn: 'Clinical Case: Acute Pelvic Pain and Amenorrhea',
    subtitleAr: 'طوارئ التوليد وأمراض النساء (Gynecologic Emergency)',
    subtitleEn: 'Acute Gynecologic Emergency',
    vignetteAr:
      'سيدة تبلغ من العمر 26 عاماً تأتي إلى الطوارئ بألم حاد ومفاجئ في أسفل البطن جهة اليسار مصحوباً بنزف مهبلي طفيف وشعور بالدوار وألم في رأس الكتف الأيسر. تاريخ انقطاع الطمث يعود إلى 7 أسابيع. العلامات الحيوية: الضغط 85/50 مم زئبق، النبض 124 نبضة/دقيقة (تسرع خيطي)، الوجه شاحب ومتعرق. الفحص يظهر صلابة بطنية مع إيلام ارتدادي شديد. أظهر السونار المهبلي (TVS) رحماً فارغاً مع كتلة ملحقات يسرى معقدة وكمية كبيرة من السائل الحر في رتج دوغلاس (Hemoperitoneum). تحليل الحمل في البول إيجابي. ما هو الإجراء الفوري المنقذ للحياة؟',
    vignetteEn:
      'A 26-year-old woman (G1P0) presents with sudden, severe left lower quadrant pain, light vaginal spotting, presyncope, and left shoulder tip pain. Her last menstrual period was 7 weeks ago. Vital signs: BP 85/50 mm Hg, HR 124 bpm, SaO2 96%. On examination, she is pale, diaphoretic, with rigid abdomen and diffuse rebound tenderness. Transvaginal ultrasound demonstrates an empty uterine cavity, a 3.5-cm left adnexal mass, and extensive echogenic free fluid in the pouch of Douglas. Urine hCG is positive. What is the most appropriate next step in management?',
    optionsAr: [
      'الإنعاش بالسوائل ونقل الدم مع إجراء جراحة استكشافية فورية بالمنظار أو فتح البطن (Emergent Surgery)',
      'إعطاء حقنة ميثوتريكسات عضلية (Intramuscular Methotrexate)',
      'المراقبة المحافظة مع تكرار قياس هرمون الحمل الكمي (Beta-hCG) بعد 48 ساعة',
      'إجراء عملية كحت وتوسيع للرحم (Dilation & Curettage)',
    ],
    optionsEn: [
      'Fluid resuscitation, crossmatch blood, and emergent surgical exploration (Laparoscopy/Laparotomy)',
      'Administer intramuscular Methotrexate therapy',
      'Expectant management with serial quantitative serum beta-hCG measurements',
      'Perform diagnostic dilation and curettage (D&C)',
    ],
    correctIndex: 0,
    peerPercentages: [91, 5, 2, 2],
    objectiveAr:
      'الحمل خارج الرحم المنفجر المترافق مع عدم استقرار العلامات الحيوية (Hemodynamic instability) ووجود دم حر في الصفاق يتطلب نقلاً فورياً لغرفة العمليات لإجراء جراحة عاجلة والسيطرة على النزف؛ العلاج الدوائي بالميثوتريكسات مضاد استطباب مطلق في الحالات غير المستقرة أو المنفجرة.',
    objectiveEn:
      'Ruptured ectopic pregnancy with hemodynamic instability and hemoperitoneum mandates immediate aggressive resuscitation and emergent surgical intervention (laparoscopy/laparotomy); medical management with methotrexate is strictly contraindicated in unstable patients.',
    mnemonicAr:
      'قاعدة الحمل المنفجر: هبوط ضغط + ألم كتف (تهيج الحجاب الحاجز بفعل الدم) = نزف داخلي صريح -> جراحة طارئة فوراً.',
    mnemonicEn:
      'Ruptured Ectopic = Shock + Kehr sign (shoulder pain) -> Straight to OR for emergent salpingectomy/laparotomy.',
  },

  // 5. Pharmacology (علم الأدوية)
  {
    id: 'pharm-acetaminophen',
    subjectAr: 'علم الأدوية (Pharmacology)',
    subjectEn: 'Pharmacology',
    titleAr: 'سؤال اليوم الإكلينيكي: التسمم الحاد بالباراسيتامول',
    titleEn: 'Clinical Case: Acute Acetaminophen Toxicity',
    subtitleAr: 'علم السموم السريري (Clinical Toxicology)',
    subtitleEn: 'Clinical Toxicology Vignette',
    vignetteAr:
      'فتاة تبلغ من العمر 22 عاماً تُحضر إلى قسم الطوارئ بعد 4 ساعات من تناولها 30 قرصاً من الباراسيتامول (تركيز 500 ملغ، بإجمالي 15 غراماً) في محاولة إيذاء للنفس. المريضة واعية تماماً وتشكو فقط من غثيان طفيف دون تقيؤ، وعلاماتها الحيوية مستقرة. أظهر تحليل مستوى الباراسيتامول في الدم عند الساعة الرابعة تركيزاً يقع أعلى من خط العلاج في مخطط روماك-ماثيو (Rumack-Matthew nomogram). ما هي الآلية الدوائية الرئيسية للرياق (Antidote) الواجب البدء به فوراً لمنع التسمم الكبدي القاتل؟',
    vignetteEn:
      'A 22-year-old woman is brought to the emergency department 4 hours after intentionally ingesting thirty 500-mg acetaminophen tablets (15 grams total). She is alert, reporting mild nausea without vomiting. Vital signs are normal. A serum acetaminophen level drawn at 4 hours post-ingestion plots well above the treatment line on the Rumack-Matthew nomogram. What is the primary mechanism of action of the indicated antidote for this patient?',
    optionsAr: [
      'تجديد مخازن الجلوتاثيون الكبدي والارتباط مع المستقلب السام NAPQI لمعادلته (N-Acetylcysteine)',
      'الحصر التنافسي لمستقبلات الأفيونات في الجهاز العصبي المركزي',
      'تثبيط إنزيم السيتوكروم P450 2E1 لمنع امتصاص الدواء من الأمعاء',
      'قلوية البول بواسطة بيكربونات الصوديوم لتسريع الإطراح الكلوي',
    ],
    optionsEn: [
      'Replenishes hepatic glutathione stores and binds toxic NAPQI (N-Acetylcysteine)',
      'Competitive antagonist at central mu-opioid receptors',
      'Inhibition of intestinal cytochrome P450 to block drug absorption',
      'Urinary alkalinization with sodium bicarbonate to promote renal clearance',
    ],
    correctIndex: 0,
    peerPercentages: [86, 6, 5, 3],
    objectiveAr:
      'الباراسيتامول بجرعات سامة يستنزف مخزون الجلوتاثيون الكبدي ويتراكم المستقلب السام (NAPQI) مسبباً نخراً كبدياً حاداً؛ يُعطى N-acetylcysteine (NAC) خلال أول 8 ساعات لتوفير السلفهيدريل وتجديد الجلوتاثيون ومعادلة NAPQI بنجاح تام.',
    objectiveEn:
      'Acetaminophen overdose exhausts hepatic glutathione, accumulating the hepatotoxic metabolite NAPQI. N-acetylcysteine (NAC) acts as a glutathione precursor and substitute, binding NAPQI and preventing centrilobular hepatic necrosis when administered within 8 hours.',
    mnemonicAr:
      'ثنائية الباراسيتامول: مستقلب سام (NAPQI) يحتاج جلوتاثيون -> نعطيه N-AcetylCysteine (NAC) كبديل منقذ للكبد.',
    mnemonicEn:
      'Acetaminophen antidote: NAC restores Glutathione -> Neutralizes Toxic NAPQI (G-NAC rescue).',
  },

  // 6. Pathology (علم الأمراض)
  {
    id: 'path-barrett',
    subjectAr: 'علم الأمراض (Pathology)',
    subjectEn: 'Pathology',
    titleAr: 'سؤال اليوم الإكلينيكي: حؤول باريت المريئي',
    titleEn: "Clinical Case: Barrett Esophagus Metaplasia",
    subtitleAr: 'علم أمراض الجهاز الهضمي (GI Pathology)',
    subtitleEn: 'Gastrointestinal Pathology Case',
    vignetteAr:
      'رجل يبلغ من العمر 58 عاماً يعاني من حرقة فؤاد مزمنة (Heartburn) وارتجاع حمضي مستمر منذ 15 عاماً يتناول مضادات الحموضة دون استشارة طبية. خضع لتنظير هضمي علوي (Upper Endoscopy) أظهر وجود ألسنة من مخاطية مخملية بلون السلمون تمتد مسافة 4 سم فوق الوصل المعدي المريئي. أظهرت الخزعة النسيجية استبدال الظهارة الحرشفية الطبقية الطبيعية بظهارة عمودية معوية تحوي خلايا كأسية مفرزة للمخاط (Goblet cells). ما هو الورم الخبيث الذي تزيد هذه الحالة من خطر الإصابة به مستقبلاً؟',
    vignetteEn:
      'A 58-year-old man with a 15-year history of chronic GERD refractory to over-the-counter antacids undergoes diagnostic upper endoscopy. The examination reveals tongues of salmon-pink velvety mucosa extending 4 cm proximal to the gastroesophageal junction. Histopathologic biopsy confirms replacement of normal stratified squamous epithelium with specialized intestinal-type columnar epithelium containing mucin-filled goblet cells. This metaplastic lesion predisposes the patient to which of the following malignancies?',
    optionsAr: [
      'سرطان المريء الغدي (Esophageal Adenocarcinoma)',
      'سرطان المريء حرشفي الخلايا (Squamous Cell Carcinoma)',
      'الورم اللحمي المعدي المعوي (Gastrointestinal Stromal Tumor - GIST)',
      'ورم الغدد اللمفاوية الأولي في المريء (Primary Esophageal MALT Lymphoma)',
    ],
    optionsEn: [
      'Esophageal Adenocarcinoma',
      'Esophageal Squamous Cell Carcinoma',
      'Gastrointestinal Stromal Tumor (GIST)',
      'Primary Esophageal MALT Lymphoma',
    ],
    correctIndex: 0,
    peerPercentages: [87, 8, 3, 2],
    objectiveAr:
      'مريء باريت (Barrett Esophagus) هو حؤول معوي نسيجي (Intestinal Metaplasia) ناجم عن ارتداد الحمض المزمن؛ وجود الخلايا الكأسية (Goblet cells) هو السمة المميزة التي ترفع خطر التحول إلى سرطان المريء الغدي (Adenocarcinoma) في الثلث السفلي من المريء.',
    objectiveEn:
      'Barrett esophagus is intestinal metaplasia characterized by mucin-producing goblet cells replacing normal stratified squamous epithelium due to chronic GERD, significantly increasing the risk of esophageal adenocarcinoma in the distal esophagus.',
    mnemonicAr:
      'قاعدة المريء: مريء باريت في الأسفل يسبب سرطان غدي (Barrett = Bottom = Adeno)، بينما التدخين والكحول في الأعلى يسببان حرشفي الخلايا (Squamous).',
    mnemonicEn:
      'Barrett = Bottom Adenocarcinoma (GERD-induced). Squamous = Superior/mid esophagus (Smoking & alcohol).',
  },

  // 7. Neurology (طب الأعصاب)
  {
    id: 'neuro-stroke',
    subjectAr: 'طب الأعصاب (Neurology)',
    subjectEn: 'Neurology',
    titleAr: 'سؤال اليوم الإكلينيكي: السكتة الدماغية الإقفارية الحادة',
    titleEn: 'Clinical Case: Acute Ischemic Stroke',
    subtitleAr: 'طوارئ الجهاز العصبي (Neurologic Emergency)',
    subtitleEn: 'Acute Neurovascular Emergency',
    vignetteAr:
      'رجل يبلغ من العمر 68 عاماً، مصاب بالرجفان الأذيني (Atrial Fibrillation) غير المنتظم على مميعات الدم، يحضر إلى الطوارئ بضعف مفاجئ في الجانب الأيمن من الجسم وثقل في اللسان مع حبسة كلامية تعبيرية (Expressive Aphasia) بدأت قبل 75 دقيقة بالضبط. العلامات الحيوية: الضغط 160/95 مم زئبق، النبض 92 نبضة/دقيقة غير منتظم، السكر 120 ملغ/دل. أظهر التصوير المقطعي للرأس غير المتباين (Non-contrast Head CT) عدم وجود أي نزف داخل القحف وعدم وجود احتشاء قديم واسع. ما هي الخطوة العلاجية الفورية الأكثر أهمية لاستعادة التروية العصبية؟',
    vignetteEn:
      'A 68-year-old male with chronic non-anticoagulated atrial fibrillation is brought to the emergency room with sudden-onset right facial droop, right hemiplegia, and expressive aphasia that started exactly 75 minutes ago. Vital signs: BP 160/95 mm Hg, HR 92 bpm (irregularly irregular), blood glucose 120 mg/dL. An immediate non-contrast head CT demonstrates no intracranial hemorrhage and no early ischemic changes > 1/3 MCA territory. What is the most appropriate next step in management?',
    optionsAr: [
      'حقن مذيب الخثرة الوريدي (Intravenous Alteplase / tPA) فوراً لكونه ضمن النافذة الزمنية',
      'إعطاء جرعة علاجية كاملة من الهيبارين الوريدي مع المراقبة السريرية',
      'إعطاء جرعة أسبرين 325 ملغ فموياً وتأجيل مذيب الخثرة 24 ساعة',
      'تخفيض ضغط الدم الوريدي بقوة ليصل إلى أقل من 120/80 مم زئبق قبل أي تدخل',
    ],
    optionsEn: [
      'Intravenous Alteplase (tPA) thrombolysis within the therapeutic window',
      'Therapeutic systemic anticoagulation with unfractionated heparin infusion',
      'Oral aspirin 325 mg and defer thrombolytics for 24 hours',
      'Aggressive blood pressure reduction to < 120/80 mm Hg before considering therapy',
    ],
    correctIndex: 0,
    peerPercentages: [85, 7, 5, 3],
    objectiveAr:
      'في السكتة الإقفارية الحادة، إذا وصل المريض خلال النافذة الزمنية (أقل من 4.5 ساعات من بدء الأعراض) واستبعد التصوير المقطعي وجود نزف ولم تكن هناك موانع، فإن العلاج بمذيب الخثرة الوريدي (Alteplase) هو حجر الزاوية لإذابة الخثرة وتقليل العجز العصبي الدائم.',
    objectiveEn:
      'For acute ischemic stroke presenting within 4.5 hours of last known normal, intravenous thrombolysis (Alteplase / tPA) is indicated once non-contrast CT excludes intracranial hemorrhage, significantly improving neurologic outcomes.',
    mnemonicAr:
      'قاعدة الوقت هو الدماغ (Time is Brain < 4.5h): مقطعية سريعة تنفي النزف -> إعطاء tPA الوريدي فوراً لإعادة تدفق الدم.',
    mnemonicEn:
      'Rule of 4.5: Non-contrast CT rules out bleed -> IV tPA within 4.5 hours saves the ischemic penumbra.',
  },

  // 8. Anatomy (علم التشريح)
  {
    id: 'anatomy-radial-nerve',
    subjectAr: 'علم التشريح (Anatomy)',
    subjectEn: 'Anatomy',
    titleAr: 'سؤال اليوم الإكلينيكي: كسر منتصف عظم العضد وسقوط المعصم',
    titleEn: 'Clinical Case: Mid-Shaft Humeral Fracture and Wrist Drop',
    subtitleAr: 'تشريح الطرف العلوي والجهاز العضلي الهيكلي (Musculoskeletal Anatomy)',
    subtitleEn: 'Upper Limb Functional Anatomy',
    vignetteAr:
      'شاب يبلغ من العمر 28 عاماً تعرض لحادث دراجة نارية ونجم عنه كسر مغلق في منتصف جسم عظم العضد الأيمن (Mid-shaft humeral fracture). عند الفحص السريري للطرف المصاب، لوحظ عدم قدرته على بسط المعصم (Wrist drop) أو بسط المفاصل المشطية السلامية، مع خدر وفقدان للإحساس على ظهر اليد في المسافة بين الإبهام والسبابة (First dorsal web space). ما هو العصب الذي يسير مباشرة في الثلم الحلزوني للعضد وتعرض للأذية في هذا الكسر؟',
    vignetteEn:
      'A 28-year-old motorcyclist sustains a closed mid-shaft fracture of the right humerus following a collision. On physical examination, he demonstrates inability to extend the right wrist ("wrist drop") and metacarpophalangeal joints, along with loss of sensation over the dorsal surface of the first interdigital web space. Which nerve travels in the spiral groove of the humerus and was injured in this patient?',
    optionsAr: [
      'العصب الكعبري (Radial Nerve)',
      'العصب المتوسط (Median Nerve)',
      'العصب الزندي (Ulnar Nerve)',
      'العصب العضلي الجلدي (Musculocutaneous Nerve)',
    ],
    optionsEn: [
      'Radial Nerve',
      'Median Nerve',
      'Ulnar Nerve',
      'Musculocutaneous Nerve',
    ],
    correctIndex: 0,
    peerPercentages: [89, 5, 4, 2],
    objectiveAr:
      'يسير العصب الكعبري (Radial nerve) مع الشريان العضدي العميق (Profunda brachii) في الثلم الحلزوني (Radial/spiral groove) لمنتصف عظم العضد؛ يؤدي كسره إلى شلل العضلات الباسطة لليد والأصابع (Wrist drop) مع فقدان الإحساس في ظهر اليد الأول.',
    objectiveEn:
      'The radial nerve and profunda brachii artery course in the radial (spiral) groove of the mid-shaft humerus. Fractures here characteristically compromise the radial nerve, causing motor denervation of the wrist extensors (wrist drop) and sensory loss on the dorsum of the hand.',
    mnemonicAr:
      'قاعدة كسور العضد الثلاثية ARM: عنق جراحي = إبطي (Axillary)، منتصف العضد = كعبري (Radial)، فوق اللقمتين = متوسط (Median).',
    mnemonicEn:
      'ARM fractures of Humerus: Axillary (surgical neck), Radial (mid-shaft), Median (supracondylar).',
  },

  // 9. Physiology (علم وظائف الأعضاء)
  {
    id: 'physio-altitude',
    subjectAr: 'علم وظائف الأعضاء (Physiology)',
    subjectEn: 'Physiology',
    titleAr: 'سؤال اليوم الإكلينيكي: التأقلم الفسيولوجي مع الارتفاعات العالية',
    titleEn: 'Clinical Case: High-Altitude Acclimatization',
    subtitleAr: 'فسيولوجيا التنفس والكلى والتوازن الحامضي القلوي (Acid-Base Physiology)',
    subtitleEn: 'Respiratory & Renal Acid-Base Physiology',
    vignetteAr:
      'طالبة طب تبلغ من العمر 24 عاماً تسافر من مستوى سطح البحر إلى منطقة جبلية شاهقة على ارتفاع 3,500 متر. خلال أول 48 ساعة، حدث لديها فرط تنفس (Hyperventilation) بفعل تنبيه المستقبلات الكيميائية المحيطية استجابةً لنقص الضغط الجزئي للأكسجين في الهواء. أظهر غاز الدم الشرياني (ABG): الرقم الهيدروجيني pH = 7.49، الضغط الجزئي لثاني أكسيد الكربون PaCO2 = 28 مم زئبق، البيكربونات HCO3 = 21 ملي مكافئ/لتر. ما هي الاستجابة الكلوية التعويضية التي تحدث خلال الأيام التالية لإعادة التوازن الحامضي القلوي؟',
    vignetteEn:
      'A 24-year-old medical student travels from sea level to a high-altitude base camp at 3,500 meters (11,500 feet). Over the first 48 hours, low ambient PO2 stimulates peripheral chemoreceptors, resulting in compensatory hyperventilation. Arterial blood gas shows: pH 7.49, PaCO2 28 mm Hg, PaO2 62 mm Hg, and HCO3- 21 mEq/L (acute respiratory alkalosis). Which renal physiologic adaptation occurs over the subsequent days to restore systemic acid-base equilibrium?',
    optionsAr: [
      'زيادة إفراز البيكربونات (HCO3-) في البول وتقليل إفراز أيونات الهيدروجين الحامضية',
      'زيادة حبس وإعادة امتصاص البيكربونات في النبيب القريب لتصحيح الحموضة',
      'تثبيط إنتاج الإريثروبويتين من الكلى لخفض لزوجة الدم',
      'تقليل تصنيع مركب 2,3-بيسفوسفوغليسيرات (2,3-BPG) في كريات الدم الحمراء',
    ],
    optionsEn: [
      'Increased renal bicarbonate (HCO3-) excretion in urine with decreased H+ secretion',
      'Increased proximal tubular reabsorption of bicarbonate to buffer excess base',
      'Suppression of renal erythropoietin secretion to reduce blood viscosity',
      'Decreased RBC synthesis of 2,3-bisphosphoglycerate (2,3-BPG)',
    ],
    correctIndex: 0,
    peerPercentages: [83, 9, 5, 3],
    objectiveAr:
      'نقص الأكسجين في المرتفعات يحفز فرط التنفس لطرد ثاني أكسيد الكربون مسبباً قلاءً تنفسياً حاداً (Respiratory Alkalosis)؛ تقوم الكلية بالتعويض عبر تقليل امتصاص البيكربونات وزيادة طرحها في البول (Bicarbonaturia) لخفض pH الدم نحو المعدل الطبيعي.',
    objectiveEn:
      'High-altitude hypoxemia triggers hyperventilation and acute respiratory alkalosis (low PaCO2, elevated pH). Over 24-72 hours, the kidneys compensate by shedding HCO3- in the urine and decreasing proton excretion to normalize blood pH.',
    mnemonicAr:
      'قاعدة المرتفعات: تنفس سريع يطرد CO2 الحمضي -> الكلية تطرد البيكربونات (HCO3) القلوية في البول ليتوازن الجسم.',
    mnemonicEn:
      'Altitude = Hyperventilate (blow off acidic CO2) -> Renal compensation: dump basic HCO3- in urine.',
  },

  // 10. Microbiology (علم الأحياء الدقيقة والمناعة)
  {
    id: 'micro-strep-pneumo',
    subjectAr: 'علم الأحياء الدقيقة (Microbiology)',
    subjectEn: 'Microbiology',
    titleAr: 'سؤال اليوم الإكلينيكي: ذات الرئة الفصية الحادة وبلغم صدئ',
    titleEn: 'Clinical Case: Lobar Pneumonia with Rust-Colored Sputum',
    subtitleAr: 'علم البكتيريا السريرية والأمراض المعدية (Infectious Diseases)',
    subtitleEn: 'Clinical Bacteriology & Pulmonary Infection',
    vignetteAr:
      'امرأة تبلغ من العمر 42 عاماً، كانت بصحة جيدة سابقاً، تأتي إلى الطوارئ بحمى حادة مستمرة منذ يومين (39.2°م) وقشعريرة ورعشة ونفضة مصحوبة بألم جنبي في الصدر جهة اليمين وسعال منتج لبلغم لزج "بلون الصدأ" (Rust-colored sputum). أظهر الفحص السريري تنفساً أنبوبياً وأصمية بالقرع فوق الفص السفلي للرئة اليمنى. أظهرت صبغة غرام للبلغم وجود مكورات ثنائية إيجابية الغرام رمحية الشكل (Lancet-shaped Gram-positive diplococci). أظهرت المزرعة على أجار الدم مستعمرات حالة للدم جزئياً (Alpha-hemolytic) تذوب بالصفراء وتتثبط بقرص الأوبتوشين (Optochin-sensitive). ما هو العامل الممرض الأكثر احتمالاً؟',
    vignetteEn:
      'A 42-year-old previously healthy woman presents with a 2-day history of high fever (39.2°C), shaking chills, right-sided pleuritic chest pain, and a productive cough with "rust-colored" sputum. Physical examination reveals bronchial breath sounds and dullness to percussion over the right lower lobe. Sputum Gram stain reveals numerous lancet-shaped Gram-positive diplococci in pairs. Culture on sheep blood agar demonstrates alpha-hemolytic colonies that are bile-soluble and sensitive to optochin. What is the most likely pathogen?',
    optionsAr: [
      'العقدية الرئوية (Streptococcus pneumoniae)',
      'المكورات العنقودية الذهبية (Staphylococcus aureus)',
      'الكلبسيلة الرئوية (Klebsiella pneumoniae)',
      'الزوائف الزنجارية (Pseudomonas aeruginosa)',
    ],
    optionsEn: [
      'Streptococcus pneumoniae',
      'Staphylococcus aureus',
      'Klebsiella pneumoniae',
      'Pseudomonas aeruginosa',
    ],
    correctIndex: 0,
    peerPercentages: [92, 4, 3, 1],
    objectiveAr:
      'العقدية الرئوية (Streptococcus pneumoniae) هي السبب الجرثومي الأكثر شيوعاً لذات الرئة المكتسبة من المجتمع؛ تتميز بمظهر المكورات الثنائية الرمحية إيجابية الغرام، والتحلل الألفي، والحساسية للأوبتوشين، وقابليتها للذوبان في أملاح الصفراء.',
    objectiveEn:
      'Streptococcus pneumoniae is the most common cause of community-acquired lobar pneumonia in adults, classically presenting with rust-colored sputum, lancet-shaped Gram-positive diplococci, alpha-hemolysis, bile solubility, and optochin sensitivity.',
    mnemonicAr:
      'قاعدة OVRPS للبكتيريا العقدية: أوبتوشين حساس = المكورة الرئوية (Optochin Sensitive = Pneumoniae)، ومقاوم = الخضراء الفموية (Viridans Resistant).',
    mnemonicEn:
      'OVRPS: Optochin -> Viridans is Resistant, Pneumoniae is Sensitive. Lancet-shaped diplococci + rust sputum = Strep pneumo.',
  },

  // 11. Endocrinology (أمراض الغدد الصماء والسكري)
  {
    id: 'endo-dka',
    subjectAr: 'أمراض الغدد الصماء (Endocrinology)',
    subjectEn: 'Endocrinology',
    titleAr: 'سؤال اليوم الإكلينيكي: الحماض الكيتوني السكري الحاد (DKA)',
    titleEn: 'Clinical Case: Diabetic Ketoacidosis Emergency',
    subtitleAr: 'طوارئ الغدد والتمثيل الغذائي (Endocrine & Metabolic Emergency)',
    subtitleEn: 'Acute Metabolic & Endocrine Emergency',
    vignetteAr:
      'شاب يبلغ من العمر 19 عاماً مصاب بالسكري من النوع الأول (Type 1 Diabetes) يُحضر إلى الطوارئ بألم بطني شديد وغثيان وتقيؤ مستمر منذ 24 ساعة مع عطش شديد وتبول متكرر. المريض يبدو متجففاً ويتنفس بسرعة وعمق كبيرين (Kussmaul breathing) مع انبعاث رائحة فاكهية (Fruity/acetone odor) من فمه. الفحوصات المخبرية: جلوكوز الدم 490 ملغ/دل، الرقم الهيدروجيني بالغاز الشرياني pH = 7.18، البيكربونات 10 ملي مكافئ/لتر، البوتاسيوم 5.3 ملي مكافئ/لتر، الصوديوم 133 ملي مكافئ/لتر، مع وجود كيتونات عالية في الدم والبول وحماض استقلابي مرتفع الفجوة الأيونية (High Anion Gap). ما هي الخطوة العلاجية الفورية المنقذة للحياة الواجب بدؤها أولاً؟',
    vignetteEn:
      'A 19-year-old male with type 1 diabetes presents to the ED with severe abdominal pain, persistent vomiting, polyuria, and polydipsia for 24 hours. He is severely dehydrated and exhibits deep, rapid respirations (Kussmaul breathing) with an acetone fruity breath odor. Labs show: blood glucose 490 mg/dL, arterial pH 7.18, serum HCO3- 10 mEq/L, potassium 5.3 mEq/L, sodium 133 mEq/L, with large serum ketones and an elevated anion gap of 22 mEq/L. What is the most critical immediate therapeutic intervention?',
    optionsAr: [
      'الإماهة الوريدية الفورية بمحلول ملحي نظامي 0.9% مع حقن مستمر للأنسولين النظامي وريدياً (IV Normal Saline & Regular Insulin)',
      'حقن أنسولين طويل المفعول تحت الجلد فقط وتأجيل السوائل الوريدية لمنع الوذمة الدماغية',
      'إعطاء بلعة وريدية من بيكربونات الصوديوم لمعادلة حموضة الدم فوراً',
      'إعطاء جرعات وريدية عالية من البوتاسيوم فوراً قبل بدء السوائل',
    ],
    optionsEn: [
      'Aggressive IV 0.9% Normal Saline hydration accompanied by continuous IV Regular Insulin infusion',
      'Subcutaneous long-acting insulin glargine without IV fluids to avoid cerebral edema',
      'Intravenous sodium bicarbonate push to rapidly correct arterial acidemia',
      'High-dose intravenous potassium bolus prior to fluid resuscitation',
    ],
    correctIndex: 0,
    peerPercentages: [88, 5, 4, 3],
    objectiveAr:
      'التدبير الأولي للحماض الكيتوني السكري (DKA) يرتكز أولاً على تعويض السوائل الضخمة بمحلول ملحي نظامي لاستعادة التروية وحجم الدم، بالتزامن مع تسريب الأنسولين النظامي وريدياً لإيقاف إنتاج الكيتونات، مع مراقبة البوتاسيوم بدقة شديدة.',
    objectiveEn:
      'Management of Diabetic Ketoacidosis (DKA) mandates immediate volume resuscitation with isotonic normal saline to restore intravascular volume, followed by continuous intravenous regular insulin infusion to suppress lipolysis and ketogenesis, while carefully monitoring and maintaining serum potassium.',
    mnemonicAr:
      'بروتوكول DKA الثلاثي: سوائل ملحية أولاً (Fluids First) -> أنسولين وريدي منتظم (Insulin Infusion) -> حماية البوتاسيوم (Potassium Protection).',
    mnemonicEn:
      'DKA Protocol = Fluids First (0.9% NS) -> Insulin Infusion (Regular) -> Potassium Protection (never let it drop < 3.3).',
  },

  // 12. Emergency Medicine (طب الحالات الحرجة والطوارئ)
  {
    id: 'em-tension-pneumothorax',
    subjectAr: 'طب الطوارئ (Emergency Medicine)',
    subjectEn: 'Emergency Medicine',
    titleAr: 'سؤال اليوم الإكلينيكي: استرواح الصدر الضاغط الصادم',
    titleEn: 'Clinical Case: Tension Pneumothorax Following Trauma',
    subtitleAr: 'طوارئ الصدمات والحوادث (Trauma & Resuscitation)',
    subtitleEn: 'Acute Trauma & Resuscitation Emergency',
    vignetteAr:
      'عامل بناء يبلغ من العمر 35 عاماً يُحضر إلى قسم الطوارئ بعد سقوطه من ارتفاع 4 أمتار في موقع عمله. المريض في ضائقة تنفسية شديدة، شاحب ومزرق الجلد ومضطرب. العلامات الحيوية: الضغط 70/40 مم زئبق (صدمة دورانية حادة)، النبض 140 نبضة/دقيقة، معدل التنفس 38/دقيقة، تشبع الأكسجين 82% على قناع الأكسجين. الفحص السريري يظهر غياباً تاماً لأصوات التنفس مع فرط رنين بالقرع (Hyperresonance) فوق كامل الصدر الأيسر، مع انتفاخ أوردة الرقبة وانحراف الرغامي (Tracheal deviation) بوضوح نحو الجهة اليمنى المقابلة. ما هو التدخل الطبي الإسعافي الفوري الواجب اتخاذه دون أي تأخير؟',
    vignetteEn:
      'A 35-year-old construction worker is rushed to the ED after falling 4 meters from scaffolding. He is in severe respiratory distress, cyanotic, and agitated. Vital signs: BP 70/40 mm Hg, HR 140 bpm, RR 38/min, SaO2 82% on high-flow non-rebreather mask. Physical exam reveals complete absence of breath sounds with marked hyperresonance to percussion over the left hemithorax, engorged jugular veins (JVD), and visible tracheal deviation to the right. What is the immediate life-saving intervention indicated without delay?',
    optionsAr: [
      'تخفيف الضغط الفوري بإبرة سميكة (Needle Decompression) في الصدر دون انتظار صورة الأشعة',
      'إجراء صورة شعاعية متنقلة للصدر (Portable Chest X-ray) لتأكيد التشخيص قبل التداخل',
      'التنبيب الرغامي الفوري واستخدام الضغط الهوائي الإيجابي (Positive Pressure Ventilation)',
      'إجراء بزل فوري للتأمور (Pericardiocentesis) لعلاج الاندحاس القلبي المشتبه به',
    ],
    optionsEn: [
      'Immediate Needle Decompression (thoracostomy) before waiting for imaging',
      'Obtain an urgent portable upright chest radiograph to confirm the pneumothorax',
      'Immediate endotracheal intubation with positive pressure ventilation',
      'Emergent subxiphoid pericardiocentesis for suspected cardiac tamponade',
    ],
    correctIndex: 0,
    peerPercentages: [90, 6, 2, 2],
    objectiveAr:
      'استرواح الصدر الضاغط (Tension Pneumothorax) هو تشخيص سريري بحت وحالة مهددة للحياة فورياً؛ يؤدي الضغط المتزايد إلى انضغاط الوريد الأجوف وتوقف العائد الوريدي مسبباً صدمة ووفاة سريعة. العلاج هو بزل الصدر بالإبرة فوراً (Needle Thoracostomy) في الورب الثاني أو الخامس دون إضاعة دقيقة في انتظار التصوير الشعاعي.',
    objectiveEn:
      'Tension pneumothorax is a clinical diagnosis characterized by hemodynamic collapse, ipsilateral absent breath sounds and hyperresonance, and contralateral tracheal shift. It requires immediate needle thoracostomy decompression; waiting for chest radiography is a fatal error.',
    mnemonicAr:
      'قاعدة الاسترواح الضاغط: انحراف القصبة + هبوط ضغط + أصوات غائبة = اضغط بالإبرة فوراً واهرب من غرفة الأشعة!',
    mnemonicEn:
      'Tension Pneumothorax = Decompress NOW with Needle (2nd or 5th intercostal space), NEVER wait for an X-ray.',
  },
];
