-- ============================================================================
-- Medicology Migration: Lotus University Applied Health Sciences Track
-- & Private University ID Card Verification
-- ============================================================================

-- 1. Extend public.profiles with Faculty, Department, and ID Card Verification
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS faculty_type TEXT NOT NULL DEFAULT 'medicine',
  ADD COLUMN IF NOT EXISTS department_id TEXT,
  ADD COLUMN IF NOT EXISTS student_id_number TEXT,
  ADD COLUMN IF NOT EXISTS student_id_card_path TEXT,
  ADD COLUMN IF NOT EXISTS student_id_card_url TEXT,
  ADD COLUMN IF NOT EXISTS verification_status TEXT NOT NULL DEFAULT 'unverified',
  ADD COLUMN IF NOT EXISTS verification_rejection_reason TEXT,
  ADD COLUMN IF NOT EXISTS verified_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS verified_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'check_profiles_faculty_type' AND conrelid = 'public.profiles'::regclass) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT check_profiles_faculty_type
      CHECK (faculty_type IN ('medicine', 'applied_health_lotus'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'check_profiles_department_id' AND conrelid = 'public.profiles'::regclass) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT check_profiles_department_id
      CHECK (department_id IS NULL OR department_id IN ('lab_tech', 'radiology_tech', 'dental_prosthetics', 'biomedical_equip'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'check_profiles_verification_status' AND conrelid = 'public.profiles'::regclass) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT check_profiles_verification_status
      CHECK (verification_status IN ('unverified', 'pending', 'verified', 'rejected'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_profiles_faculty_verification
  ON public.profiles(faculty_type, verification_status);

CREATE INDEX IF NOT EXISTS idx_profiles_department_year
  ON public.profiles(department_id, year_level);

UPDATE public.profiles
SET faculty_type = COALESCE(NULLIF(faculty_type, ''), 'medicine')
WHERE faculty_type IS NULL OR faculty_type = '';

-- 2. Extend public.subjects & public.chapters for Faculty / Department Scoping
ALTER TABLE public.subjects
  ADD COLUMN IF NOT EXISTS faculty_type TEXT NOT NULL DEFAULT 'medicine',
  ADD COLUMN IF NOT EXISTS department_id TEXT,
  ADD COLUMN IF NOT EXISTS attachments JSONB NOT NULL DEFAULT '[]'::jsonb;

ALTER TABLE public.chapters
  ADD COLUMN IF NOT EXISTS attachments JSONB NOT NULL DEFAULT '[]'::jsonb;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'check_subjects_faculty_type' AND conrelid = 'public.subjects'::regclass) THEN
    ALTER TABLE public.subjects
      ADD CONSTRAINT check_subjects_faculty_type
      CHECK (faculty_type IN ('medicine', 'applied_health_lotus'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'check_subjects_department_id' AND conrelid = 'public.subjects'::regclass) THEN
    ALTER TABLE public.subjects
      ADD CONSTRAINT check_subjects_department_id
      CHECK (department_id IS NULL OR department_id IN ('shared', 'lab_tech', 'radiology_tech', 'dental_prosthetics', 'biomedical_equip'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_subjects_faculty_dept_year
  ON public.subjects(faculty_type, department_id, year_level, display_order);

-- 3. Seed Lotus University Applied Health Empty Curriculum (54 subjects, 167 chapters, 0 questions, 0 handouts)
INSERT INTO public.subjects (id, name_ar, name_en, year_level, faculty_type, department_id, icon, description_ar, description_en, display_order, is_active, attachments) VALUES
  ('lum-y1-anatomy', 'التشريح البشري وعلم الأنسجة', 'Human Anatomy & Histology', 1, 'applied_health_lotus', 'shared', '🦴', 'أساسيات التشريح الوصفي والسطحي وأنسجة أعضاء جسم الإنسان التأسيسية.', 'Foundational gross anatomy, surface landmarks, and basic human tissue histology.', 101, TRUE, '[]'::jsonb),
  ('lum-y1-physiology', 'علم وظائف الأعضاء', 'Human Physiology', 1, 'applied_health_lotus', 'shared', '🫀', 'آليات عمل الخلية والأعصاب والدم والقلب والجهاز التنفسي والكلوي.', 'Cellular transport, excitable tissues, blood, cardiovascular, respiratory, and renal physiology.', 102, TRUE, '[]'::jsonb),
  ('lum-y1-biochem', 'الكيمياء الحيوية العامة والطبية', 'General & Medical Biochemistry', 1, 'applied_health_lotus', 'shared', '🧬', 'الإنزيمات، الجزيئات الحيوية، الأيض الخلوي، وأساسيات البيولوجيا الجزيئية.', 'Biomolecules, enzymology, core metabolic pathways, and molecular biology foundations.', 103, TRUE, '[]'::jsonb),
  ('lum-y1-micro-immuno', 'الميكروبيولوجي العام والمناعة', 'General Microbiology & Immunology', 1, 'applied_health_lotus', 'shared', '🧫', 'مبادئ البكتيريا والفيروسات والفطريات، التعقيم، وأساسيات المناعة البشرية.', 'Introduction to bacteria, viruses, fungi, sterilization principles, and innate/adaptive immunity.', 104, TRUE, '[]'::jsonb),
  ('lum-y1-med-physics', 'الفيزياء الحيوية والطبية', 'Biophysics & Medical Physics', 1, 'applied_health_lotus', 'shared', '⚛️', 'فيزياء الإشعاع، الموجات الصوتية، الكهرباء الحيوية، والبصريات الطبية.', 'Radiation basics, acoustics & ultrasound physics, bioelectricity, optics, and fluid mechanics.', 105, TRUE, '[]'::jsonb),
  ('lum-y1-terminology-safety', 'المصطلحات الطبية ومكافحة العدوى والسلامة المهنية', 'Medical Terminology, Infection Control & Biosafety', 1, 'applied_health_lotus', 'shared', '🛡️', 'بناء المصطلحات الطبية اللاتينية واليونانية، وبروتوكولات السلامة المهنية ومكافحة العدوى.', 'Medical word roots/prefixes/suffixes, standard precautions, PPE, and occupational biosafety.', 106, TRUE, '[]'::jsonb),
  ('lum-lab-y2-clinical-chem-1', 'الكيمياء الإكلينيكية (1)', 'Clinical Chemistry I', 2, 'applied_health_lotus', 'lab_tech', '🧪', 'طرق سحب وحفظ العينات، أجهزة القياس الطيفي، تحاليل السكر والدهون والكلى والكبد.', 'Specimen handling, spectrophotometry, glucose, lipid profile, renal and liver function assays.', 107, TRUE, '[]'::jsonb),
  ('lum-lab-y2-hematology-1', 'أمراض الدم والتقنيات المخبرية (1)', 'Hematology & Lab Techniques I', 2, 'applied_health_lotus', 'lab_tech', '🩸', 'صورة الدم الكاملة CBC، تحضير وفحص أفلام الدم، وتشخيص الأنيميا وتجلط الدم.', 'Complete blood count (CBC), peripheral blood smear staining, anemias, and hemostasis testing.', 108, TRUE, '[]'::jsonb),
  ('lum-lab-y2-bacteriology', 'البكتيريا التشخيصية', 'Diagnostic Bacteriology', 2, 'applied_health_lotus', 'lab_tech', '🦠', 'المزارع البكتيرية، صبغات جرام، الاختبارات البيوكيميائية، واختبار حساسية المضادات الحيوية.', 'Culture media, Gram staining, biochemical identification, and antimicrobial susceptibility testing.', 109, TRUE, '[]'::jsonb),
  ('lum-lab-y2-parasitology', 'الطفيليات الطبية والتشخيص المعملي', 'Diagnostic Medical Parasitology', 2, 'applied_health_lotus', 'lab_tech', '🔬', 'تقنيات فحص البراز والبول والدم للكشف عن الأوليات والديدان الطفيلية.', 'Stool concentration techniques, blood films for malaria/filaria, and diagnostic helminthology.', 110, TRUE, '[]'::jsonb),
  ('lum-lab-y3-clinical-chem-2', 'الكيمياء الإكلينيكية المتقدمة (2)', 'Advanced Clinical Chemistry II', 3, 'applied_health_lotus', 'lab_tech', '⚗️', 'الهرمونات، دلالات الأورام، غازات الدم ABG، والإنزيمات القلبية والتخصصية.', 'Endocrine immunoassays, tumor markers, arterial blood gases (ABG), and cardiac biomarkers.', 111, TRUE, '[]'::jsonb),
  ('lum-lab-y3-immuno-serology', 'المناعة التشخيصية والمصول', 'Diagnostic Immunology & Serology', 3, 'applied_health_lotus', 'lab_tech', '🛡️', 'تقنيات ELISA و CLIA والفلورسنت المناعي وتشخيص الأمراض المناعية الذاتية.', 'ELISA, chemiluminescence (CLIA), immunofluorescence, and autoimmune serology panels.', 112, TRUE, '[]'::jsonb),
  ('lum-lab-y3-blood-bank', 'بنك الدم والمناعة الدموية', 'Blood Banking & Immunohematology', 3, 'applied_health_lotus', 'lab_tech', '🏥', 'فصائل الدم ABO/Rh، اختبار التوافق Cross-matching، وفصل وحفظ مكونات الدم.', 'ABO/Rh grouping, compatibility testing, Coombs test, component preparation, and transfusion reactions.', 113, TRUE, '[]'::jsonb),
  ('lum-lab-y3-virology-mycology', 'الفيروسات والفطريات الطبية', 'Medical Virology & Mycology', 3, 'applied_health_lotus', 'lab_tech', '🧫', 'التشخيص المعملي لفيروسات الكبد والفيروسات التنفسية والفطريات السطحية والعميقة.', 'Laboratory diagnosis of viral hepatitis, respiratory viruses, dermatophytes, and systemic mycoses.', 114, TRUE, '[]'::jsonb),
  ('lum-lab-y4-molecular-diag', 'التشخيص الجزيئي والـ PCR', 'Molecular Diagnostics & PCR', 4, 'applied_health_lotus', 'lab_tech', '🧬', 'استخلاص الأحماض النووية، تفاعل البلمرة المتسلسل Real-Time PCR، والتسلسل الجيني.', 'DNA/RNA extraction, conventional and Real-Time qPCR, electrophoresis, and NGS workflows.', 115, TRUE, '[]'::jsonb),
  ('lum-lab-y4-histopathology', 'تقنيات الأنسجة والخلايا المرضية', 'Histotechnology & Cytopathology', 4, 'applied_health_lotus', 'lab_tech', '🔍', 'تثبيت وتمرير وتقطيع العينات النسيجية، صبغات H&E والصبغات المناعية IHC.', 'Tissue fixation, processing, microtomy, H&E staining, special stains, and immunohistochemistry.', 116, TRUE, '[]'::jsonb),
  ('lum-lab-y4-lab-qc', 'ضمان الجودة وإدارة المختبرات الطبية', 'Laboratory Quality Control & Management', 4, 'applied_health_lotus', 'lab_tech', '📊', 'منحنيات ليفي-جينينجز، قواعد ويستجارد، معايرة الجودة الخارجية، ومعايير ISO 15189.', 'Levey-Jennings charts, Westgard rules, external quality assessment, LIS, and ISO 15189 accreditation.', 117, TRUE, '[]'::jsonb),
  ('lum-lab-y4-clinical-path', 'علم الأمراض الإكلينيكي المتكامل', 'Integrated Clinical Pathology', 4, 'applied_health_lotus', 'lab_tech', '📋', 'ربط النتائج المخبرية بالحالات الإكلينيكية في أمراض الدم والأورام والسوائل الحيوية.', 'Clinical correlation of hematopathology, body fluids (CSF/pleural), and urinalysis.', 118, TRUE, '[]'::jsonb),
  ('lum-rad-y2-rad-physics', 'فيزياء الأشعة والحماية الإشعاعية', 'Radiation Physics & Protection', 2, 'applied_health_lotus', 'radiology_tech', '☢️', 'توليد الأشعة السينية، تفاعل الإشعاع مع المادة، قياس الجرعات، ومبدأ ALARA للوقاية.', 'X-ray production, photon interactions, dosimetry units, shielding, and ALARA radiation safety.', 119, TRUE, '[]'::jsonb),
  ('lum-rad-y2-rad-anatomy', 'التشريح الإشعاعي والمقطعي', 'Radiographic & Cross-Sectional Anatomy', 2, 'applied_health_lotus', 'radiology_tech', '🩻', 'التعرف على التراكيب التشريحية في صور الأشعة العادية والمقاطع المحورية والسهمية والإكليلية.', 'Normal anatomical landmarks on plain radiographs and axial/sagittal/coronal cross-sections.', 120, TRUE, '[]'::jsonb),
  ('lum-rad-y2-conventional-xray', 'تقنيات التصوير بالأشعة السينية', 'Conventional Radiography & Positioning', 2, 'applied_health_lotus', 'radiology_tech', '📸', 'أوضاع تصوير الأطراف، العمود الفقري، الصدر، والبطن وضبط عوامل التعريض kVp و mAs.', 'Standard radiographic positioning for extremities, spine, chest, abdomen, and exposure factors.', 121, TRUE, '[]'::jsonb),
  ('lum-rad-y2-digital-imaging', 'التصوير الرقمي ومعالجة الصور الطبية', 'Digital Imaging & PACS', 2, 'applied_health_lotus', 'radiology_tech', '💻', 'أنظمة CR و DR، مستشعرات الصور المسطحة، معيار DICOM، وأنظمة الأرشفة PACS.', 'CR/DR flat-panel detectors, image matrix & artifacts, DICOM standard, and PACS/RIS integration.', 122, TRUE, '[]'::jsonb),
  ('lum-rad-y3-ct-tech', 'تكنولوجيا الأشعة المقطعية', 'Computed Tomography (CT) Technology', 3, 'applied_health_lotus', 'radiology_tech', '🔄', 'فيزياء المسح الحلزوني، وحدات هاونسفيلد، بروتوكولات CT للصدر والمخ والبطن والشرايين.', 'Helical/multislice CT physics, Hounsfield units, windowing, and CTA/trauma protocols.', 123, TRUE, '[]'::jsonb),
  ('lum-rad-y3-mri-tech', 'تكنولوجيا الرنين المغناطيسي', 'Magnetic Resonance Imaging (MRI)', 3, 'applied_health_lotus', 'radiology_tech', '🧲', 'أساسيات الرنين، التتابعات T1/T2/FLAIR/DWI، ملفات التردد، والسلامة المغناطيسية.', 'Spin physics, pulse sequences (SE, GRE, FLAIR, DWI), k-space, coils, and MRI safety zones.', 124, TRUE, '[]'::jsonb),
  ('lum-rad-y3-ultrasound', 'تكنولوجيا الموجات فوق الصوتية والدوبلر', 'Ultrasound & Doppler Technology', 3, 'applied_health_lotus', 'radiology_tech', '🔊', 'المجسات الصوتية، أوضاع B-mode و Color Doppler، وفحوصات البطن والحوض والأوعية.', 'Transducer physics, B-mode, color/spectral Doppler, abdominal, pelvic, and vascular sonography.', 125, TRUE, '[]'::jsonb),
  ('lum-rad-y3-contrast-procedures', 'الفحوصات التخصصية والصبغات', 'Contrast Media & Special Procedures', 3, 'applied_health_lotus', 'radiology_tech', '💉', 'أنواع الصبغات اليودية والجادولينيوم، التنظير الفلوري Fluoroscopy، والوقاية من تفاعلات الصبغة.', 'Iodinated & gadolinium contrast pharmacology, fluoroscopy procedures (IVU, barium), and contrast reactions.', 126, TRUE, '[]'::jsonb),
  ('lum-rad-y4-nuclear-med', 'الطب النووي والـ PET-CT', 'Nuclear Medicine & PET-CT', 4, 'applied_health_lotus', 'radiology_tech', '⚛️', 'كاميرات جاما، النظائر المشعة (Tc-99m, FDG)، وتطبيقات المسح الذري وPET-CT.', 'Gamma cameras, SPECT, PET-CT instrumentation, radiopharmaceuticals (Tc-99m, 18F-FDG), and hot-lab safety.', 127, TRUE, '[]'::jsonb),
  ('lum-rad-y4-radiotherapy', 'تكنولوجيا العلاج الإشعاعي', 'Radiotherapy Technology & Dosimetry', 4, 'applied_health_lotus', 'radiology_tech', '🎯', 'المعجلات الخطية LINAC، تخطيط العلاج الإشعاعي، وتثبيت المريض ومحاكاة الجلسات.', 'Linear accelerators (LINAC), CT simulation, immobilization devices, IMRT/IGRT, and patient setup.', 128, TRUE, '[]'::jsonb),
  ('lum-rad-y4-interventional-rad', 'الأشعة التداخلية والقسطرة', 'Interventional Radiology Technology', 4, 'applied_health_lotus', 'radiology_tech', '🩺', 'تجهيز قاعات القسطرة DSA، القساطر والأسلاك المرشدة، والتعقيم ومراقبة الجرعة.', 'Digital subtraction angiography (DSA), catheters & guidewires, sterile field prep, and C-arm operation.', 129, TRUE, '[]'::jsonb),
  ('lum-rad-y4-rad-qa', 'جودة أجهزة الأشعة والسلامة الإشعاعية', 'Radiology Quality Assurance & Safety', 4, 'applied_health_lotus', 'radiology_tech', '🛡️', 'اختبارات القبول والضبط الدوري لأجهزة الأشعة والـ CT والرنين ومعايير الاعتماد.', 'Acceptance testing, phantom QC for X-ray/CT/MRI, reject analysis, and regulatory compliance.', 130, TRUE, '[]'::jsonb),
  ('lum-den-y2-dental-anatomy', 'تشريح الأسنان والإطباق', 'Dental Anatomy & Occlusion', 2, 'applied_health_lotus', 'dental_prosthetics', '🦷', 'التشريح التفصيلي للأسنان الدائمة واللبنية، نحت الشمع، وميكانيكا الإطباق.', 'Morphology of primary and permanent dentition, wax carving, and occlusion biomechanics.', 131, TRUE, '[]'::jsonb),
  ('lum-den-y2-dental-materials-1', 'علم المواد السنية وتطبيقاتها', 'Dental Materials Science', 2, 'applied_health_lotus', 'dental_prosthetics', '🧪', 'الجبس السني، مواد الطبعة، الأكريليك، السبائك المعدنية، والخصائص الفيزيائية والميكانيكية.', 'Gypsum products, impression materials, denture base acrylics, casting alloys, and mechanical properties.', 132, TRUE, '[]'::jsonb),
  ('lum-den-y2-complete-denture-1', 'التركيبات المتحركة الكاملة (1)', 'Complete Denture Prosthodontics I', 2, 'applied_health_lotus', 'dental_prosthetics', '😁', 'صب النماذج، الطوابع الخاصة، الارتفاع الشمعي، التركيب على المطبق، ورص الأسنان.', 'Master casts, custom trays, occlusion rims, articulator mounting, and teeth arrangement.', 133, TRUE, '[]'::jsonb),
  ('lum-den-y2-fixed-prostho-1', 'التركيبات الثابتة والتيجان والجسور (1)', 'Fixed Prosthodontics I (Crowns & Bridges)', 2, 'applied_health_lotus', 'dental_prosthetics', '👑', 'إعداد نماذج الـ Die، التشميع الدقيق للتيجان والجسور، وقنوات الصب والسبك المعدني.', 'Working casts & removable dies, wax pattern fabrication, spruing, investing, and metal casting.', 134, TRUE, '[]'::jsonb),
  ('lum-den-y3-partial-denture', 'التركيبات الجزئية المتحركة والمسبوكات', 'Removable Partial Dentures & Casting', 3, 'applied_health_lotus', 'dental_prosthetics', '⚙️', 'تصنيف كينيدي، استخدام جهاز المساح Surveyor، وتصميم هياكل الكوبالت كروم.', 'Kennedy classification, dental surveying, blockout/duplication, and Co-Cr RPD framework design.', 135, TRUE, '[]'::jsonb),
  ('lum-den-y3-dental-ceramics', 'الخزف السني وتقنيات التجميل', 'Dental Ceramics & Esthetics', 3, 'applied_health_lotus', 'dental_prosthetics', '✨', 'علم الألوان والضوء، بناء الخزف على المعدن PFM، والايماكس والزيركونيا التجميلية.', 'Shade matching & color science, PFM layering, lithium disilicate (E-max), and zirconia ceramics.', 136, TRUE, '[]'::jsonb),
  ('lum-den-y3-fixed-prostho-2', 'التركيبات الثابتة المتقدمة (2)', 'Advanced Fixed Prosthodontics II', 3, 'applied_health_lotus', 'dental_prosthetics', '🛠️', 'الأوتاد والقلوب المعدنية، الجسور الممتدة، والملحقات الدقيقة Precision Attachments.', 'Post-and-core patterns, long-span bridges, soldering/laser welding, and precision attachments.', 137, TRUE, '[]'::jsonb),
  ('lum-den-y3-ortho-appliances', 'أجهزة تقويم الأسنان المعملية', 'Orthodontic Lab Appliances', 3, 'applied_health_lotus', 'dental_prosthetics', '📏', 'ثني الأسلاك المعدنية، المثبتات المتحركة والثابتة، وأجهزة توسيع الفك وحفظ المسافة.', 'Wire bending, Hawley retainers, space maintainers, clear aligners, and functional appliances.', 138, TRUE, '[]'::jsonb),
  ('lum-den-y4-cad-cam', 'التصميم والتصنيع الرقمي للأسنان', 'Digital Dentistry & CAD/CAM', 4, 'applied_health_lotus', 'dental_prosthetics', '🖥️', 'الماسحات الضوئية داخل الفم والمعمل، برامج Exocad، وماكينات التفريز والطباعة ثلاثية الأبعاد.', 'Intraoral & desktop 3D scanning, CAD design software, 5-axis milling, and 3D resin/metal printing.', 139, TRUE, '[]'::jsonb),
  ('lum-den-y4-implant-prostho', 'تركيبات زراعة الأسنان', 'Implant-Supported Prosthetics', 4, 'applied_health_lotus', 'dental_prosthetics', '🔩', 'الأدلة الجراحية، الدعامات المخصصة Ti-Base، التركيبات المثبتة بالبراغي، والأطقم المحمولة على زرعات.', 'Surgical guides, scan bodies, custom Ti-Base abutments, screw-retained crowns, and All-on-4 overdentures.', 140, TRUE, '[]'::jsonb),
  ('lum-den-y4-maxillofacial', 'الاستعاضة الوجهية والفكية', 'Maxillofacial Prosthetics', 4, 'applied_health_lotus', 'dental_prosthetics', '🛡️', 'السدادات الفكية Obturators، الاستعاضة الوجهية بالسيليكون الطبي، وأجهزة انقطاع النفس النومي.', 'Palatal obturators, maxillofacial medical silicones, ocular/auricular prostheses, and sleep splints.', 141, TRUE, '[]'::jsonb),
  ('lum-den-y4-dental-lab-qa', 'إدارة معامل الأسنان ومكافحة العدوى', 'Dental Lab Management & Quality Control', 4, 'applied_health_lotus', 'dental_prosthetics', '📋', 'تعقيم الطبعات والتركيبات، السلامة الكيميائية بالمعمل، تقييم الدقة الحافية، وإدارة المعامل.', 'Impression disinfection, lab biosafety, marginal fit inspection, communication with dentists, and lab QA.', 142, TRUE, '[]'::jsonb),
  ('lum-bio-y2-electronics', 'الإلكترونيات الطبية والدوائر الحيوية', 'Medical Electronics & Circuits', 2, 'applied_health_lotus', 'biomedical_equip', '⚡', 'الدوائر التناظرية والرقمية، مكبرات العمليات Op-Amps، مضخمات الإشارات الحيوية، ومصادر القدرة الطبية.', 'Analog/digital circuits, instrumentation op-amps, biopotential filtering, and medical power supplies.', 143, TRUE, '[]'::jsonb),
  ('lum-bio-y2-sensors-transducers', 'المجسات والمحولات الحيوية', 'Biomedical Sensors & Transducers', 2, 'applied_health_lotus', 'biomedical_equip', '📡', 'الأقطاب الحيوية، مجسات الضغط والحرارة والتدفق، ومجسات التأكسج النبضي SpO2.', 'Biopotential electrodes, pressure/temperature/flow transducers, strain gauges, and optical SpO2 sensors.', 144, TRUE, '[]'::jsonb),
  ('lum-bio-y2-anatomy-phys-eng', 'الهندسة الفسيولوجية وتكامل الأنظمة', 'Physiological Systems for Engineers', 2, 'applied_health_lotus', 'biomedical_equip', '🫀', 'نمذجة الأجهزة الفسيولوجية (القلب، التنفس، الكلى، الأعصاب) لربطها بمواصفات الأجهزة الطبية.', 'Engineering modeling of cardiovascular, respiratory, renal, and neural systems for medical instrumentation.', 145, TRUE, '[]'::jsonb),
  ('lum-bio-y2-diag-devices-1', 'أجهزة القياس والتشخيص الحيوي (ECG/EEG/BP)', 'Diagnostic Monitoring Devices I', 2, 'applied_health_lotus', 'biomedical_equip', '📈', 'أجهزة تخطيط القلب ECG، تخطيط المخ والعضلات، ومراقبة العلامات الحيوية Patient Monitors.', 'ECG/EEG/EMG machines, NIBP/IBP monitoring, bedside patient monitors, and alarm algorithms.', 146, TRUE, '[]'::jsonb),
  ('lum-bio-y3-icu-life-support', 'أجهزة العناية المركزة والتنفس الصناعي', 'ICU, Ventilators & Life Support Systems', 3, 'applied_health_lotus', 'biomedical_equip', '🫁', 'أجهزة التنفس الصناعي، أجهزة الصدمات الكهربائية Defibrillators، ومضخات المحاليل والحقن.', 'Mechanical ventilators, biphasic defibrillators, infusion/syringe pumps, and neonatal incubators.', 147, TRUE, '[]'::jsonb),
  ('lum-bio-y3-imaging-equip', 'هندسة وصيانة أجهزة التصوير الطبي', 'Medical Imaging Equipment Engineering', 3, 'applied_health_lotus', 'biomedical_equip', '🩻', 'مولدات الجهد العالي للأشعة، أجهزة المقطعية CT، مبردات الهيليوم للرنين MRI، ومجسات السونار.', 'High-voltage X-ray generators, CT slip-ring/gantry, MRI cryogenics & gradients, and ultrasound beamformers.', 148, TRUE, '[]'::jsonb),
  ('lum-bio-y3-lab-dialysis-equip', 'أجهزة المختبرات والغسيل الكلوي', 'Clinical Lab & Hemodialysis Equipment', 3, 'applied_health_lotus', 'biomedical_equip', '🧪', 'ماكينات الغسيل الكلوي ومحطات معالجة المياه RO، وأجهزة التحاليل الآلية والسنترفيوج.', 'Hemodialysis hydraulics/conductance, RO water treatment plants, spectrophotometers, and automated analyzers.', 149, TRUE, '[]'::jsonb),
  ('lum-bio-y3-microcontrollers', 'المتحكمات الدقيقة والأنظمة المدمجة الطبية', 'Medical Embedded Systems & Signal Processing', 3, 'applied_health_lotus', 'biomedical_equip', '💻', 'المعالجات الدقيقة في الأجهزة الطبية، معالجة الإشارات الرقمية DSP، وشبكات المستشفيات HL7/DICOM.', 'Microcontrollers in medical devices, digital filtering of ECG/PPG, and HL7/DICOM device connectivity.', 150, TRUE, '[]'::jsonb),
  ('lum-bio-y4-or-surgical-equip', 'أجهزة غرف العمليات والتعقيم والتخدير', 'Operating Room, Anesthesia & Sterilization Equip', 4, 'applied_health_lotus', 'biomedical_equip', '🏥', 'ماكينات التخدير، أجهزة الكي الكهربائي ESU، أجهزة التعقيم بالبخار Autoclave، وكشافات العمليات.', 'Anesthesia workstations, electrosurgical units (ESU), steam autoclaves, and OR surgical lights/tables.', 151, TRUE, '[]'::jsonb),
  ('lum-bio-y4-maintenance-calib', 'الصيانة الوقائية ومعايرة الأجهزة الطبية', 'Preventive Maintenance & Calibration', 4, 'applied_health_lotus', 'biomedical_equip', '🔧', 'أجهزة المحاكاة والاختبار (Fluke)، تتبع الأعطال Troubleshooting، وبرامج الصيانة الوقائية PPM.', 'Patient simulators & analyzers, systematic fault troubleshooting, and preventive maintenance (PPM) schedules.', 152, TRUE, '[]'::jsonb),
  ('lum-bio-y4-electrical-safety', 'السلامة الكهربائية ومعايير الجودة الطبية', 'Hospital Electrical Safety & IEC Standards', 4, 'applied_health_lotus', 'biomedical_equip', '🛡️', 'الصدمة الدقيقة والكبيرة، قياس تيار التسرب، المعيار الدولي IEC 60601، وأنظمة العزل IT.', 'Macroshock vs microshock, leakage current testing, IEC 60601-1/62353, and isolated power systems.', 153, TRUE, '[]'::jsonb),
  ('lum-bio-y4-biomed-mgmt', 'إدارة الهندسة الإكلينيكية بالمستشفيات', 'Clinical Engineering & Healthcare Technology Mgmt', 4, 'applied_health_lotus', 'biomedical_equip', '📊', 'نظم إدارة الصيانة CMMS، المواصفات الفنية للشراء والمناقصات، وإدارة المخاطر واستبدال الأجهزة.', 'CMMS asset lifecycle, technical procurement specs, vendor evaluation, and risk-based maintenance.', 154, TRUE, '[]'::jsonb)
ON CONFLICT (id) DO UPDATE SET name_ar = EXCLUDED.name_ar, name_en = EXCLUDED.name_en, year_level = EXCLUDED.year_level, faculty_type = EXCLUDED.faculty_type, department_id = EXCLUDED.department_id, icon = EXCLUDED.icon, description_ar = EXCLUDED.description_ar, description_en = EXCLUDED.description_en, display_order = EXCLUDED.display_order, is_active = TRUE;

INSERT INTO public.chapters (id, subject_id, name_ar, name_en, display_order, attachments) VALUES
  ('lum-y1-anatomy-intro-musculoskeletal', 'lum-y1-anatomy', 'مقدمة التشريح والجهاز العضلي الهيكلي', 'Anatomical Terminology & Musculoskeletal', 1, '[]'::jsonb),
  ('lum-y1-anatomy-thorax-cvs', 'lum-y1-anatomy', 'تشريح الصدر والقلب والأوعية', 'Thorax & Cardiovascular Anatomy', 2, '[]'::jsonb),
  ('lum-y1-anatomy-abdomen-pelvis-neuro', 'lum-y1-anatomy', 'البطن والحوض والجهاز العصبي', 'Abdomen, Pelvis & Nervous System', 3, '[]'::jsonb),
  ('lum-y1-anatomy-basic-histology', 'lum-y1-anatomy', 'أساسيات الأنسجة والخلية', 'Cell Biology & Fundamental Tissues', 4, '[]'::jsonb),
  ('lum-y1-physiology-cell-nerve-muscle', 'lum-y1-physiology', 'فسيولوجيا الخلية والأعصاب والعضلات', 'Cell, Nerve & Muscle Physiology', 1, '[]'::jsonb),
  ('lum-y1-physiology-blood-autonomic', 'lum-y1-physiology', 'الدم والجهاز العصبي الذاتي', 'Blood & Autonomic Nervous System', 2, '[]'::jsonb),
  ('lum-y1-physiology-cvs-respiratory', 'lum-y1-physiology', 'فسيولوجيا القلب والتنفس', 'Cardiovascular & Respiratory Systems', 3, '[]'::jsonb),
  ('lum-y1-physiology-renal-endocrine', 'lum-y1-physiology', 'فسيولوجيا الكلى والغدد الصماء', 'Renal & Endocrine Homeostasis', 4, '[]'::jsonb),
  ('lum-y1-biochem-biomolecules-enzymes', 'lum-y1-biochem', 'الجزيئات الحيوية والإنزيمات', 'Carbohydrates, Lipids, Proteins & Enzymes', 1, '[]'::jsonb),
  ('lum-y1-biochem-energy-metabolism', 'lum-y1-biochem', 'مسارات الطاقة والأيض الخلوي', 'Cellular Bioenergetics & Metabolism', 2, '[]'::jsonb),
  ('lum-y1-biochem-nucleic-acids', 'lum-y1-biochem', 'الأحماض النووية والوراثة الجزيئية', 'Nucleic Acids & Molecular Genetics', 3, '[]'::jsonb),
  ('lum-y1-micro-immuno-microbial-structure', 'lum-y1-micro-immuno', 'تركيب وتصنيف الكائنات الدقيقة', 'Microbial Structure & Taxonomy', 1, '[]'::jsonb),
  ('lum-y1-micro-immuno-sterilization-disinfection', 'lum-y1-micro-immuno', 'التعقيم والتطهير في المنشآت الصحية', 'Sterilization & Disinfection', 2, '[]'::jsonb),
  ('lum-y1-micro-immuno-basic-immunology', 'lum-y1-micro-immuno', 'أساسيات المناعة الفطرية والمكتسبة', 'Innate & Adaptive Immunity Basics', 3, '[]'::jsonb),
  ('lum-y1-med-physics-mechanics-fluids', 'lum-y1-med-physics', 'الميكانيكا الحيوية وميكانيكا السوائل', 'Biomechanics & Hemodynamics Physics', 1, '[]'::jsonb),
  ('lum-y1-med-physics-bioelectricity-optics', 'lum-y1-med-physics', 'الكهرباء الحيوية والبصريات الطبية', 'Bioelectricity & Medical Optics', 2, '[]'::jsonb),
  ('lum-y1-med-physics-waves-radiation', 'lum-y1-med-physics', 'الموجات الصوتية وأساسيات الإشعاع', 'Ultrasound Waves & Radiation Basics', 3, '[]'::jsonb),
  ('lum-y1-terminology-safety-terminology-roots', 'lum-y1-terminology-safety', 'جذور وبناء المصطلحات الطبية', 'Prefixes, Suffixes & Root Terms', 1, '[]'::jsonb),
  ('lum-y1-terminology-safety-infection-control', 'lum-y1-terminology-safety', 'الاحتياطات القياسية ومكافحة العدوى', 'Standard Precautions & Infection Control', 2, '[]'::jsonb),
  ('lum-y1-terminology-safety-lab-hospital-safety', 'lum-y1-terminology-safety', 'السلامة المهنية والتعامل مع المخلفات الطبية', 'Biosafety & Medical Waste Management', 3, '[]'::jsonb),
  ('lum-lab-y2-clinical-chem-1-instrumentation-samples', 'lum-lab-y2-clinical-chem-1', 'العينات وأجهزة القياس الطيفي', 'Specimen Processing & Spectrophotometry', 1, '[]'::jsonb),
  ('lum-lab-y2-clinical-chem-1-carbs-lipids', 'lum-lab-y2-clinical-chem-1', 'تحاليل السكر والدهون', 'Carbohydrates & Lipid Panel Assays', 2, '[]'::jsonb),
  ('lum-lab-y2-clinical-chem-1-liver-renal-panel', 'lum-lab-y2-clinical-chem-1', 'وظائف الكبد والكلى والإلكتروليتات', 'Hepatic, Renal & Electrolyte Panels', 3, '[]'::jsonb),
  ('lum-lab-y2-hematology-1-cbc-automated', 'lum-lab-y2-hematology-1', 'تحليل صورة الدم الكاملة والعدادات الآلية', 'CBC & Automated Hematology Analyzers', 1, '[]'::jsonb),
  ('lum-lab-y2-hematology-1-anemias-morphology', 'lum-lab-y2-hematology-1', 'مورفولوجيا كرات الدم الحمراء والأنيميا', 'RBC Morphology & Anemias', 2, '[]'::jsonb),
  ('lum-lab-y2-hematology-1-coagulation-basics', 'lum-lab-y2-hematology-1', 'اختبارات السيولة والتجلط الأساسية', 'PT, aPTT & Coagulation Basics', 3, '[]'::jsonb),
  ('lum-lab-y2-bacteriology-stains-culture-media', 'lum-lab-y2-bacteriology', 'الصبغات والأوساط الغذائية والزراعة', 'Staining & Culture Media Preparation', 1, '[]'::jsonb),
  ('lum-lab-y2-bacteriology-gram-pos-neg', 'lum-lab-y2-bacteriology', 'التشخيص المعملي للبكتيريا الموجبة والسالبة', 'Gram-Positive & Gram-Negative Identification', 2, '[]'::jsonb),
  ('lum-lab-y2-bacteriology-antibiogram', 'lum-lab-y2-bacteriology', 'اختبار الحساسية للمضادات الحيوية', 'Antimicrobial Susceptibility (AST)', 3, '[]'::jsonb),
  ('lum-lab-y2-parasitology-stool-concentration', 'lum-lab-y2-parasitology', 'تحاليل البراز وطرق التركيز المعملية', 'Stool Examination & Concentration Techniques', 1, '[]'::jsonb),
  ('lum-lab-y2-parasitology-intestinal-protozoa-helminths', 'lum-lab-y2-parasitology', 'تشخيص الأوليات والديدان المعوية', 'Intestinal Protozoa & Helminths', 2, '[]'::jsonb),
  ('lum-lab-y2-parasitology-blood-tissue-parasites', 'lum-lab-y2-parasitology', 'طفيليات الدم والأنسجة', 'Blood & Tissue Parasites', 3, '[]'::jsonb),
  ('lum-lab-y3-clinical-chem-2-hormones-markers', 'lum-lab-y3-clinical-chem-2', 'تحاليل الغدد الصماء ودلالات الأورام', 'Endocrine Assays & Tumor Markers', 1, '[]'::jsonb),
  ('lum-lab-y3-clinical-chem-2-abg-acid-base', 'lum-lab-y3-clinical-chem-2', 'غازات الدم والتوازن الحمضي القاعدي', 'Arterial Blood Gases & Acid-Base', 2, '[]'::jsonb),
  ('lum-lab-y3-clinical-chem-2-cardiac-enzymes-tdm', 'lum-lab-y3-clinical-chem-2', 'إنزيمات القلب ومتابعة مستوى الأدوية', 'Cardiac Biomarkers & TDM', 3, '[]'::jsonb),
  ('lum-lab-y3-immuno-serology-agglutination-elisa', 'lum-lab-y3-immuno-serology', 'تفاعلات التلازن واختبارات الـ ELISA', 'Agglutination, ELISA & CLIA', 1, '[]'::jsonb),
  ('lum-lab-y3-immuno-serology-autoimmune-serology', 'lum-lab-y3-immuno-serology', 'تشخيص أمراض المناعة الذاتية', 'Autoimmune & Rheumatologic Markers', 2, '[]'::jsonb),
  ('lum-lab-y3-immuno-serology-infectious-serology', 'lum-lab-y3-immuno-serology', 'الفحوصات المصلية للأمراض المعدية', 'Infectious Disease Serology', 3, '[]'::jsonb),
  ('lum-lab-y3-blood-bank-abo-rh-systems', 'lum-lab-y3-blood-bank', 'أنظمة فصائل الدم ABO و Rh', 'ABO & Rh Blood Group Systems', 1, '[]'::jsonb),
  ('lum-lab-y3-blood-bank-crossmatch-coombs', 'lum-lab-y3-blood-bank', 'اختبار التوافق واختبار كومبس', 'Cross-Matching & Antiglobulin (Coombs)', 2, '[]'::jsonb),
  ('lum-lab-y3-blood-bank-components-safety', 'lum-lab-y3-blood-bank', 'فصل مكونات الدم ومضاعفات النقل', 'Blood Components & Transfusion Reactions', 3, '[]'::jsonb),
  ('lum-lab-y3-virology-mycology-viral-diagnosis', 'lum-lab-y3-virology-mycology', 'طرق عزل وتشخيص الفيروسات الإكلينيكية', 'Clinical Viral Diagnostics', 1, '[]'::jsonb),
  ('lum-lab-y3-virology-mycology-hepatitis-retrovirus', 'lum-lab-y3-virology-mycology', 'فيروسات الكبد ونقص المناعة', 'Hepatitis Viruses & Retroviruses', 2, '[]'::jsonb),
  ('lum-lab-y3-virology-mycology-medical-mycology', 'lum-lab-y3-virology-mycology', 'الفطريات الطبية وطرق الزراعة والفحص', 'KOH Prep, Fungal Culture & Mycoses', 3, '[]'::jsonb),
  ('lum-lab-y4-molecular-diag-extraction-qc', 'lum-lab-y4-molecular-diag', 'استخلاص الأحماض النووية وقياس النقاء', 'Nucleic Acid Extraction & Purity', 1, '[]'::jsonb),
  ('lum-lab-y4-molecular-diag-pcr-qpcr', 'lum-lab-y4-molecular-diag', 'تقنيات الـ PCR و Real-Time qPCR', 'Conventional & Real-Time qPCR', 2, '[]'::jsonb),
  ('lum-lab-y4-molecular-diag-molecular-applications', 'lum-lab-y4-molecular-diag', 'التطبيقات الإكلينيكية في الفيروسات والأورام', 'Molecular Oncology & Viral Load', 3, '[]'::jsonb),
  ('lum-lab-y4-histopathology-tissue-processing', 'lum-lab-y4-histopathology', 'تثبيت وتمرير وطمر الأنسجة بالبارافين', 'Fixation, Processing & Embedding', 1, '[]'::jsonb),
  ('lum-lab-y4-histopathology-microtomy-staining', 'lum-lab-y4-histopathology', 'التقطيع بالميكروتوم والصبغات الروتينية والخاصة', 'Microtomy, H&E & Special Stains', 2, '[]'::jsonb),
  ('lum-lab-y4-histopathology-ihc-cytology', 'lum-lab-y4-histopathology', 'الصبغات المناعية ومسحات الخلايا', 'Immunohistochemistry & Exfoliative Cytology', 3, '[]'::jsonb),
  ('lum-lab-y4-lab-qc-internal-qc-westgard', 'lum-lab-y4-lab-qc', 'ضبط الجودة الداخلي وقواعد ويستجارد', 'Internal QC & Westgard Rules', 1, '[]'::jsonb),
  ('lum-lab-y4-lab-qc-iso-accreditation', 'lum-lab-y4-lab-qc', 'معايير الاعتماد ISO 15189 والسلامة', 'ISO 15189 & Quality Systems', 2, '[]'::jsonb),
  ('lum-lab-y4-lab-qc-lis-lab-management', 'lum-lab-y4-lab-qc', 'نظم معلومات المختبرات LIS وإدارة المعمل', 'LIS & Laboratory Operations', 3, '[]'::jsonb),
  ('lum-lab-y4-clinical-path-urinalysis-body-fluids', 'lum-lab-y4-clinical-path', 'تحليل البول وسوائل الجسم الحيوية', 'Urinalysis & Body Fluids (CSF, Effusions)', 1, '[]'::jsonb),
  ('lum-lab-y4-clinical-path-hematologic-malignancies', 'lum-lab-y4-clinical-path', 'تشخيص اللوكيميا وأورام الدم', 'Leukemias & Hematologic Malignancies', 2, '[]'::jsonb),
  ('lum-lab-y4-clinical-path-case-correlations', 'lum-lab-y4-clinical-path', 'دراسة الحالات المخبرية المتكاملة', 'Integrated Diagnostic Case Studies', 3, '[]'::jsonb),
  ('lum-rad-y2-rad-physics-xray-tube-physics', 'lum-rad-y2-rad-physics', 'أنبوبة الأشعة السينية وتوليد الفوتونات', 'X-Ray Tube & Photon Production', 1, '[]'::jsonb),
  ('lum-rad-y2-rad-physics-interactions-attenuation', 'lum-rad-y2-rad-physics', 'تفاعل الأشعة مع الأنسجة والتوهين', 'Compton, Photoelectric & Attenuation', 2, '[]'::jsonb),
  ('lum-rad-y2-rad-physics-dosimetry-alara', 'lum-rad-y2-rad-physics', 'قياس الجرعات والحماية الإشعاعية ALARA', 'Dosimetry & ALARA Radiation Protection', 3, '[]'::jsonb),
  ('lum-rad-y2-rad-anatomy-skeletal-radiographic-anatomy', 'lum-rad-y2-rad-anatomy', 'التشريح الإشعاعي للهيكل العظمي', 'Appendicular & Axial Skeletal Landmarks', 1, '[]'::jsonb),
  ('lum-rad-y2-rad-anatomy-chest-abdomen-sections', 'lum-rad-y2-rad-anatomy', 'المقاطع التشريحية للصدر والبطن والحوض', 'Thorax, Abdomen & Pelvis Cross-Sections', 2, '[]'::jsonb),
  ('lum-rad-y2-rad-anatomy-head-neck-neuro-anatomy', 'lum-rad-y2-rad-anatomy', 'التشريح المقطعي للمخ والرأس والرقبة', 'Brain, Head & Neck Cross-Sectional Anatomy', 3, '[]'::jsonb),
  ('lum-rad-y2-conventional-xray-upper-lower-extremities', 'lum-rad-y2-conventional-xray', 'أوضاع تصوير الأطراف العلوية والسفلية', 'Upper & Lower Extremity Positioning', 1, '[]'::jsonb),
  ('lum-rad-y2-conventional-xray-chest-abdomen-positioning', 'lum-rad-y2-conventional-xray', 'أوضاع تصوير الصدر والبطن والحوض', 'Chest, Abdomen & Pelvis Views', 2, '[]'::jsonb),
  ('lum-rad-y2-conventional-xray-spine-skull-trauma', 'lum-rad-y2-conventional-xray', 'تصوير العمود الفقري والجمجمة والطوارئ', 'Spine, Skull & Trauma Radiography', 3, '[]'::jsonb),
  ('lum-rad-y2-digital-imaging-cr-dr-detectors', 'lum-rad-y2-digital-imaging', 'كواشف التصوير الرقمي CR و DR', 'CR & DR Detector Physics', 1, '[]'::jsonb),
  ('lum-rad-y2-digital-imaging-image-processing-artifacts', 'lum-rad-y2-digital-imaging', 'معالجة الصور الرقمية وتشوهات الصورة', 'Post-Processing & Digital Artifacts', 2, '[]'::jsonb),
  ('lum-rad-y2-digital-imaging-dicom-pacs', 'lum-rad-y2-digital-imaging', 'معيار DICOM ونظم الأرشفة PACS/RIS', 'DICOM Standards & PACS Workflow', 3, '[]'::jsonb),
  ('lum-rad-y3-ct-tech-ct-physics-reconstruction', 'lum-rad-y3-ct-tech', 'فيزياء الـ CT وبناء الصورة', 'CT Instrumentation, Pitch & Reconstruction', 1, '[]'::jsonb),
  ('lum-rad-y3-ct-tech-ct-protocols-body', 'lum-rad-y3-ct-tech', 'بروتوكولات المخ والصدر والبطن', 'Brain, Chest & Abdominal CT Protocols', 2, '[]'::jsonb),
  ('lum-rad-y3-ct-tech-ct-angiography-3d', 'lum-rad-y3-ct-tech', 'تصوير الشرايين المقطعي وإعادة البناء 3D', 'CT Angiography & 3D/MPR Rendering', 3, '[]'::jsonb),
  ('lum-rad-y3-mri-tech-mri-physics-sequences', 'lum-rad-y3-mri-tech', 'فيزياء الرنين وتتابعات النبضات', 'T1/T2 Relaxation & Pulse Sequences', 1, '[]'::jsonb),
  ('lum-rad-y3-mri-tech-mri-protocols', 'lum-rad-y3-mri-tech', 'بروتوكولات المخ والعمود الفقري والمفاصل', 'Neuro, Spine & MSK MRI Protocols', 2, '[]'::jsonb),
  ('lum-rad-y3-mri-tech-mri-safety-artifacts', 'lum-rad-y3-mri-tech', 'أمان الرنين المغناطيسي وتشوهات الصورة', 'MRI Safety Zones & Image Artifacts', 3, '[]'::jsonb),
  ('lum-rad-y3-ultrasound-us-physics-transducers', 'lum-rad-y3-ultrasound', 'فيزياء السونار وأنواع المجسات', 'Acoustic Physics & Transducers', 1, '[]'::jsonb),
  ('lum-rad-y3-ultrasound-doppler-principles', 'lum-rad-y3-ultrasound', 'تقنيات الدوبلر الملون والطيفي للأوعية', 'Color & Spectral Doppler Principles', 2, '[]'::jsonb),
  ('lum-rad-y3-ultrasound-abdominal-obgyn-protocols', 'lum-rad-y3-ultrasound', 'بروتوكولات البطن والحوض والسطحي', 'Abdominal, Pelvic & Small Parts Scans', 3, '[]'::jsonb),
  ('lum-rad-y3-contrast-procedures-contrast-pharmacology', 'lum-rad-y3-contrast-procedures', 'خصائص الصبغات وموانع الاستخدام', 'Contrast Agents & Nephrotoxicity Prevention', 1, '[]'::jsonb),
  ('lum-rad-y3-contrast-procedures-fluoroscopy-gi-gu', 'lum-rad-y3-contrast-procedures', 'فحوصات التنظير الفلوري للجهاز الهضمي والبولي', 'GI Barium Studies, IVU & HSG', 2, '[]'::jsonb),
  ('lum-rad-y3-contrast-procedures-anaphylaxis-management', 'lum-rad-y3-contrast-procedures', 'التعامل الفوري مع حساسية الصبغات', 'Contrast Reaction Emergency Protocols', 3, '[]'::jsonb),
  ('lum-rad-y4-nuclear-med-radiopharmacy-gamma', 'lum-rad-y4-nuclear-med', 'النظائر المشعة وكاميرا جاما', 'Radiopharmaceuticals & Gamma Cameras', 1, '[]'::jsonb),
  ('lum-rad-y4-nuclear-med-spect-pet-ct', 'lum-rad-y4-nuclear-med', 'تقنيات SPECT و PET-CT المدمجة', 'SPECT & Hybrid PET-CT Imaging', 2, '[]'::jsonb),
  ('lum-rad-y4-nuclear-med-nuclear-safety', 'lum-rad-y4-nuclear-med', 'الحماية الإشعاعية في المعمل الحار', 'Hot-Lab Handling & Radiation Safety', 3, '[]'::jsonb),
  ('lum-rad-y4-radiotherapy-linac-simulation', 'lum-rad-y4-radiotherapy', 'المعجل الخطي ومحاكاة العلاج بالـ CT', 'LINAC Components & CT Simulation', 1, '[]'::jsonb),
  ('lum-rad-y4-radiotherapy-treatment-delivery', 'lum-rad-y4-radiotherapy', 'تقنيات IMRT و IGRT والعلاج الموضعي', '3D-CRT, IMRT, IGRT & Brachytherapy', 2, '[]'::jsonb),
  ('lum-rad-y4-radiotherapy-immobilization-qa', 'lum-rad-y4-radiotherapy', 'تثبيت المريض وضبط الجرعات اليومي', 'Immobilization & Daily Setup Verification', 3, '[]'::jsonb),
  ('lum-rad-y4-interventional-rad-dsa-c-arm', 'lum-rad-y4-interventional-rad', 'أنظمة DSA و C-Arm في القسطرة', 'DSA Suite & C-Arm Fluoroscopy', 1, '[]'::jsonb),
  ('lum-rad-y4-interventional-rad-catheters-wires-tools', 'lum-rad-y4-interventional-rad', 'القساطر والأسلاك المرشدة والدعامات', 'Catheters, Guidewires & Embolization Tools', 2, '[]'::jsonb),
  ('lum-rad-y4-interventional-rad-sterile-patient-monitoring', 'lum-rad-y4-interventional-rad', 'التعقيم وحماية الفريق الطبي في التداخلية', 'Sterile Technique & Staff Dose Reduction', 3, '[]'::jsonb),
  ('lum-rad-y4-rad-qa-xray-ct-qc-tests', 'lum-rad-y4-rad-qa', 'اختبارات ضبط الجودة لأجهزة X-Ray و CT', 'X-Ray & CT Phantom QC Protocols', 1, '[]'::jsonb),
  ('lum-rad-y4-rad-qa-mri-us-qc', 'lum-rad-y4-rad-qa', 'ضبط جودة أجهزة الرنين والـ Ultrasound', 'MRI & Ultrasound QA Testing', 2, '[]'::jsonb),
  ('lum-rad-y4-rad-qa-reject-analysis-standards', 'lum-rad-y4-rad-qa', 'تحليل الصور المرفوضة ومعايير السلامة', 'Reject Film Analysis & Safety Audits', 3, '[]'::jsonb),
  ('lum-den-y2-dental-anatomy-anterior-posterior-teeth', 'lum-den-y2-dental-anatomy', 'تشريح الأسنان الأمامية والخلفية', 'Incisors, Canines, Premolars & Molars', 1, '[]'::jsonb),
  ('lum-den-y2-dental-anatomy-wax-carving-morphology', 'lum-den-y2-dental-anatomy', 'تقنيات النحت الشمعي والأسطح الإطباقية', 'Wax Carving & Surface Contours', 2, '[]'::jsonb),
  ('lum-den-y2-dental-anatomy-occlusion-tmj', 'lum-den-y2-dental-anatomy', 'مفاهيم الإطباق والعلاقة الفكية', 'Occlusion Schemes & Mandibular Movements', 3, '[]'::jsonb),
  ('lum-den-y2-dental-materials-1-gypsum-impressions', 'lum-den-y2-dental-materials-1', 'الجبس السني ومواد أخذ الطبعات', 'Gypsum Products & Elastomeric Impressions', 1, '[]'::jsonb),
  ('lum-den-y2-dental-materials-1-polymers-acrylics', 'lum-den-y2-dental-materials-1', 'البوليمرات وراتنجات الأكريليك', 'Acrylic Resins & Polymerization Cycles', 2, '[]'::jsonb),
  ('lum-den-y2-dental-materials-1-dental-alloys-waxes', 'lum-den-y2-dental-materials-1', 'الشموع السنية والسبائك المعدنية', 'Dental Waxes & Casting Alloys', 3, '[]'::jsonb),
  ('lum-den-y2-complete-denture-1-casts-custom-trays', 'lum-den-y2-complete-denture-1', 'النماذج الرئيسية والطوابع الفردية', 'Master Casts & Custom Trays', 1, '[]'::jsonb),
  ('lum-den-y2-complete-denture-1-articulators-teeth-setup', 'lum-den-y2-complete-denture-1', 'المطبقات ورص الأسنان المتوازن', 'Articulator Mounting & Teeth Setup', 2, '[]'::jsonb),
  ('lum-den-y2-complete-denture-1-flasking-finishing', 'lum-den-y2-complete-denture-1', 'التشميع والطبخ والتشطيب والتلميع', 'Flasking, Processing & Polishing', 3, '[]'::jsonb),
  ('lum-den-y2-fixed-prostho-1-die-preparation', 'lum-den-y2-fixed-prostho-1', 'تجهيز الداي والفواصل وعزل السطح', 'Die Systems, Trimming & Die Spacer', 1, '[]'::jsonb),
  ('lum-den-y2-fixed-prostho-1-wax-pattern-spruing', 'lum-den-y2-fixed-prostho-1', 'بناء الشمع للتيجان والجسور وقنوات الصب', 'Wax Coping Fabrication & Spruing', 2, '[]'::jsonb),
  ('lum-den-y2-fixed-prostho-1-investing-casting', 'lum-den-y2-fixed-prostho-1', 'الاستثمار المعدني والسبك وإزالة الأكسدة', 'Investing, Burnout & Casting Defects', 3, '[]'::jsonb),
  ('lum-den-y3-partial-denture-kennedy-surveying', 'lum-den-y3-partial-denture', 'تصنيف كينيدي وتخطيط النموذج بالـ Surveyor', 'Kennedy Classification & Surveying', 1, '[]'::jsonb),
  ('lum-den-y3-partial-denture-rpd-components', 'lum-den-y3-partial-denture', 'تصميم المشابك والوصلات الكبرى والصغرى', 'Major/Minor Connectors & Clasps', 2, '[]'::jsonb),
  ('lum-den-y3-partial-denture-co-cr-casting', 'lum-den-y3-partial-denture', 'صب هياكل الكوبالت كروم والتشطيب', 'Refractory Casts & Co-Cr Casting', 3, '[]'::jsonb),
  ('lum-den-y3-dental-ceramics-color-shade-science', 'lum-den-y3-dental-ceramics', 'علم الألوان ومطابقة درجات الأسنان', 'Color Science & Shade Selection', 1, '[]'::jsonb),
  ('lum-den-y3-dental-ceramics-pfm-layering-firing', 'lum-den-y3-dental-ceramics', 'بناء وحرق البورسلين على المعدن', 'PFM Opaquing, Layering & Firing', 2, '[]'::jsonb),
  ('lum-den-y3-dental-ceramics-all-ceramic-veneers', 'lum-den-y3-dental-ceramics', 'التركيبات الخزفية الكاملة والعدسات', 'All-Ceramic Crowns & Laminate Veneers', 3, '[]'::jsonb),
  ('lum-den-y3-fixed-prostho-2-post-core-patterns', 'lum-den-y3-fixed-prostho-2', 'تصنيع الأوتاد والقلوب السنية', 'Cast & Fiber Post-and-Core Systems', 1, '[]'::jsonb),
  ('lum-den-y3-fixed-prostho-2-bridges-soldering', 'lum-den-y3-fixed-prostho-2', 'الجسور المتعددة واللحام بالليزر', 'Multi-Unit Bridges & Laser Welding', 2, '[]'::jsonb),
  ('lum-den-y3-fixed-prostho-2-precision-attachments', 'lum-den-y3-fixed-prostho-2', 'الملحقات الدقيقة والتركيبات المشتركة', 'Precision Attachments & Hybrid Cases', 3, '[]'::jsonb),
  ('lum-den-y3-ortho-appliances-wire-bending-clasps', 'lum-den-y3-ortho-appliances', 'مهارات ثني الأسلاك ومشابك آدمز', 'Wire Bending & Adams Clasps', 1, '[]'::jsonb),
  ('lum-den-y3-ortho-appliances-retainers-expanders', 'lum-den-y3-ortho-appliances', 'المثبتات التقويمية وأجهزة التوسيع', 'Hawley Retainers & Palatal Expanders', 2, '[]'::jsonb),
  ('lum-den-y3-ortho-appliances-thermoforming-aligners', 'lum-den-y3-ortho-appliances', 'التشكيل الحراري والقوالب الشفافة', 'Thermoforming & Clear Aligners', 3, '[]'::jsonb),
  ('lum-den-y4-cad-cam-3d-scanning-stl', 'lum-den-y4-cad-cam', 'المسح الرقمي ثلاثي الأبعاد وملفات STL', '3D Optical Scanning & STL Preparation', 1, '[]'::jsonb),
  ('lum-den-y4-cad-cam-cad-design-workflow', 'lum-den-y4-cad-cam', 'التصميم الرقمي للتيجان والابتسامة DSD', 'CAD Crown/Bridge Design & Digital Smile', 2, '[]'::jsonb),
  ('lum-den-y4-cad-cam-cam-milling-3dprint', 'lum-den-y4-cad-cam', 'التفريز الرقمي والطباعة ثلاثية الأبعاد', '5-Axis Milling & 3D Printing Workflows', 3, '[]'::jsonb),
  ('lum-den-y4-implant-prostho-implant-components-guides', 'lum-den-y4-implant-prostho', 'مكونات الزرعات والأدلة الجراحية الرقمية', 'Implant Analogs, Scan Bodies & Surgical Guides', 1, '[]'::jsonb),
  ('lum-den-y4-implant-prostho-custom-abutments-crowns', 'lum-den-y4-implant-prostho', 'الدعامات المخصصة والتركيبات المفردة', 'Custom Abutments & Screw-Retained Crowns', 2, '[]'::jsonb),
  ('lum-den-y4-implant-prostho-full-arch-overdentures', 'lum-den-y4-implant-prostho', 'التركيبات الكاملة المحمولة على زرعات', 'All-on-4 / Bar & Locator Overdentures', 3, '[]'::jsonb),
  ('lum-den-y4-maxillofacial-intraoral-obturators', 'lum-den-y4-maxillofacial', 'السدادات الحنكية والفكية', 'Maxillary Obturators & Speech Aids', 1, '[]'::jsonb),
  ('lum-den-y4-maxillofacial-extraoral-silicones', 'lum-den-y4-maxillofacial', 'مواد السيليكون الطبي والتلوين الوجهي', 'Maxillofacial Silicones & Intrinsic Coloring', 2, '[]'::jsonb),
  ('lum-den-y4-maxillofacial-splints-nightguards', 'lum-den-y4-maxillofacial', 'جبائر المفصل الصدغي وواقيات الأسنان', 'Occlusal Splints & Mouthguards', 3, '[]'::jsonb),
  ('lum-den-y4-dental-lab-qa-lab-infection-control', 'lum-den-y4-dental-lab-qa', 'بروتوكولات مكافحة العدوى بالمعمل السني', 'Impression Disinfection & Lab Biosafety', 1, '[]'::jsonb),
  ('lum-den-y4-dental-lab-qa-marginal-fit-qc', 'lum-den-y4-dental-lab-qa', 'ضبط جودة التركيبات والدقة الحافية', 'Marginal Fit, Occlusal Checks & QA', 2, '[]'::jsonb),
  ('lum-den-y4-dental-lab-qa-lab-operations', 'lum-den-y4-dental-lab-qa', 'إدارة معامل الأسنان وتسعير الخامات', 'Lab Workflow, Scheduling & Costing', 3, '[]'::jsonb),
  ('lum-bio-y2-electronics-analog-opamps', 'lum-bio-y2-electronics', 'مكبرات العمليات وتطبيقاتها الطبية', 'Op-Amps & Instrumentation Amplifiers', 1, '[]'::jsonb),
  ('lum-bio-y2-electronics-digital-logic-circuits', 'lum-bio-y2-electronics', 'الدوائر المنطقية والمحولات ADC/DAC', 'Digital Logic & ADC/DAC Converters', 2, '[]'::jsonb),
  ('lum-bio-y2-electronics-medical-power-isolation', 'lum-bio-y2-electronics', 'دوائر القدرة والعزل الطبي', 'Medical Power Supplies & Isolation', 3, '[]'::jsonb),
  ('lum-bio-y2-sensors-transducers-electrodes-interface', 'lum-bio-y2-sensors-transducers', 'الأقطاب الحيوية وتأثير التلامس مع الجلد', 'Ag/AgCl Electrodes & Skin Impedance', 1, '[]'::jsonb),
  ('lum-bio-y2-sensors-transducers-pressure-flow-temp', 'lum-bio-y2-sensors-transducers', 'مجسات الضغط والتدفق والحرارة', 'Pressure, Flow & Temperature Transducers', 2, '[]'::jsonb),
  ('lum-bio-y2-sensors-transducers-optical-chemical-sensors', 'lum-bio-y2-sensors-transducers', 'المجسات الضوئية والكيميائية الحيوية', 'Pulse Oximetry & Biosensors', 3, '[]'::jsonb),
  ('lum-bio-y2-anatomy-phys-eng-cardio-fluid-modeling', 'lum-bio-y2-anatomy-phys-eng', 'النمذجة الهندسية للقلب والدورة الدموية', 'Cardiovascular Hemodynamic Modeling', 1, '[]'::jsonb),
  ('lum-bio-y2-anatomy-phys-eng-respiratory-mechanics', 'lum-bio-y2-anatomy-phys-eng', 'ميكانيكا التنفس وحجم الرئة الهندسي', 'Lung Mechanics & Ventilatory Modeling', 2, '[]'::jsonb),
  ('lum-bio-y2-anatomy-phys-eng-neural-renal-systems', 'lum-bio-y2-anatomy-phys-eng', 'الإشارات العصبية ونمذجة النقل الكلوي', 'Action Potentials & Renal Clearance Models', 3, '[]'::jsonb),
  ('lum-bio-y2-diag-devices-1-ecg-circuitry', 'lum-bio-y2-diag-devices-1', 'أجهزة رسم القلب ECG وتقليل الضوضاء', '12-Lead ECG Architecture & CMRR Filtering', 1, '[]'::jsonb),
  ('lum-bio-y2-diag-devices-1-eeg-emg-systems', 'lum-bio-y2-diag-devices-1', 'أجهزة رسم المخ EEG ورسم العضلات EMG', 'EEG & EMG Acquisition Systems', 2, '[]'::jsonb),
  ('lum-bio-y2-diag-devices-1-patient-monitors', 'lum-bio-y2-diag-devices-1', 'أجهزة مونيتور المريض وضغط الدم غير التداخلي', 'Multiparameter Patient Monitors & NIBP', 3, '[]'::jsonb),
  ('lum-bio-y3-icu-life-support-mechanical-ventilators', 'lum-bio-y3-icu-life-support', 'أجهزة التنفس الصناعي وصمامات التحكم', 'Ventilator Pneumatics, Modes & Sensors', 1, '[]'::jsonb),
  ('lum-bio-y3-icu-life-support-defibrillators-pacemakers', 'lum-bio-y3-icu-life-support', 'أجهزة الصدمات الكهربائية ومنظمات القلب', 'Defibrillators & External Pacemakers', 2, '[]'::jsonb),
  ('lum-bio-y3-icu-life-support-infusion-incubators', 'lum-bio-y3-icu-life-support', 'مضخات المحاليل وحضانات حديثي الولادة', 'Infusion Pumps & Neonatal Incubators', 3, '[]'::jsonb),
  ('lum-bio-y3-imaging-equip-xray-ct-hardware', 'lum-bio-y3-imaging-equip', 'دوائر الجهد العالي وأعطال X-Ray و CT', 'HV Generators, Anodes & CT Gantry Systems', 1, '[]'::jsonb),
  ('lum-bio-y3-imaging-equip-mri-cryogenics-rf', 'lum-bio-y3-imaging-equip', 'أنظمة التبريد بالهيليوم ومضخمات الرنين MRI', 'MRI Superconducting Magnets & RF Coils', 2, '[]'::jsonb),
  ('lum-bio-y3-imaging-equip-ultrasound-maintenance', 'lum-bio-y3-imaging-equip', 'هندسة أجهزة السونار وفحص المجسات', 'Ultrasound Beamformers & Probe Testing', 3, '[]'::jsonb),
  ('lum-bio-y3-lab-dialysis-equip-hemodialysis-machines', 'lum-bio-y3-lab-dialysis-equip', 'ماكينات الغسيل الكلوي والدوائر الهيدروليكية', 'Hemodialysis Hydraulics, Ultrafiltration & Alarms', 1, '[]'::jsonb),
  ('lum-bio-y3-lab-dialysis-equip-ro-water-treatment', 'lum-bio-y3-lab-dialysis-equip', 'محطات معالجة المياه RO لوحدات الكلى', 'RO Water Purification Systems', 2, '[]'::jsonb),
  ('lum-bio-y3-lab-dialysis-equip-clinical-lab-analyzers', 'lum-bio-y3-lab-dialysis-equip', 'أجهزة التحاليل الكيميائية والدموية الآلية', 'Automated Chemistry, CBC & PCR Analyzers', 3, '[]'::jsonb),
  ('lum-bio-y3-microcontrollers-embedded-medical-mcu', 'lum-bio-y3-microcontrollers', 'المتحكمات الدقيقة والمشغلات الطبية', 'Microcontrollers & Real-Time Firmware', 1, '[]'::jsonb),
  ('lum-bio-y3-microcontrollers-biomedical-dsp', 'lum-bio-y3-microcontrollers', 'معالجة الإشارات الحيوية والمرشحات الرقمية', 'Digital Filtering & Feature Extraction', 2, '[]'::jsonb),
  ('lum-bio-y3-microcontrollers-hl7-iot-telemetry', 'lum-bio-y3-microcontrollers', 'اتصال الأجهزة الطبية بشبكات المستشفى', 'HL7/FHIR & Medical Telemetry', 3, '[]'::jsonb),
  ('lum-bio-y4-or-surgical-equip-anesthesia-workstations', 'lum-bio-y4-or-surgical-equip', 'ماكينات التخدير والمبخرات ومراقبة الغازات', 'Anesthesia Machines, Vaporizers & Scavenging', 1, '[]'::jsonb),
  ('lum-bio-y4-or-surgical-equip-esu-lasers', 'lum-bio-y4-or-surgical-equip', 'أجهزة الجراحة الكهربائية ESU والليزر الطبي', 'Electrosurgical Units (ESU) & Medical Lasers', 2, '[]'::jsonb),
  ('lum-bio-y4-or-surgical-equip-autoclaves-sterilization', 'lum-bio-y4-or-surgical-equip', 'أجهزة التعقيم بالبخار والبلازما CSSD', 'Steam Autoclaves & Sterilization CSSD', 3, '[]'::jsonb),
  ('lum-bio-y4-maintenance-calib-test-simulators-analyzers', 'lum-bio-y4-maintenance-calib', 'أجهزة المعايرة والمحاكاة الطبية', 'Biomedical Simulators & Flow/Defib Analyzers', 1, '[]'::jsonb),
  ('lum-bio-y4-maintenance-calib-troubleshooting-methodology', 'lum-bio-y4-maintenance-calib', 'منهجية تتبع الأعطال وتبديل الوحدات', 'Systematic Fault Troubleshooting', 2, '[]'::jsonb),
  ('lum-bio-y4-maintenance-calib-ppm-calibration-logs', 'lum-bio-y4-maintenance-calib', 'جداول الصيانة الوقائية وشهادات المعايرة', 'PPM Scheduling & Calibration Traceability', 3, '[]'::jsonb),
  ('lum-bio-y4-electrical-safety-macro-microshock', 'lum-bio-y4-electrical-safety', 'فيزيولوجيا الصدمة الكهربائية وحماية القلب', 'Macroshock, Microshock & Grounding', 1, '[]'::jsonb),
  ('lum-bio-y4-electrical-safety-iec-60601-testing', 'lum-bio-y4-electrical-safety', 'اختبارات الأمان الكهربائي IEC 60601 / 62353', 'IEC 60601 & Leakage Current Analyzers', 2, '[]'::jsonb),
  ('lum-bio-y4-electrical-safety-hospital-gas-isolated-power', 'lum-bio-y4-electrical-safety', 'أنظمة الطاقة المعزولة وشبكات الغازات الطبية', 'Isolated Power Panels & Medical Gas Safety', 3, '[]'::jsonb),
  ('lum-bio-y4-biomed-mgmt-cmms-lifecycle', 'lum-bio-y4-biomed-mgmt', 'إدارة أصول المستشفى ونظم CMMS', 'Medical Asset Inventory & CMMS Systems', 1, '[]'::jsonb),
  ('lum-bio-y4-biomed-mgmt-procurement-tenders', 'lum-bio-y4-biomed-mgmt', 'إعداد كراسات الشروط والاستلام الفني', 'Technical Specifications & Acceptance', 2, '[]'::jsonb),
  ('lum-bio-y4-biomed-mgmt-risk-fda-recall', 'lum-bio-y4-biomed-mgmt', 'إدارة المخاطر وتنبيهات السلامة والاستدعاءات', 'Risk Assessment, Recalls & JCI/GAHAR', 3, '[]'::jsonb)
ON CONFLICT (id) DO UPDATE SET subject_id = EXCLUDED.subject_id, name_ar = EXCLUDED.name_ar, name_en = EXCLUDED.name_en, display_order = EXCLUDED.display_order;


-- 4. Harden Sensitive Column Trigger on public.profiles
CREATE OR REPLACE FUNCTION public.protect_profile_sensitive_columns()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
    IF current_user IN ('postgres', 'supabase_admin', 'service_role')
       OR COALESCE(current_setting('request.jwt.claim.role', true), '') = 'service_role'
       OR private.is_admin() THEN
        RETURN NEW;
    END IF;

    IF NEW.role IS DISTINCT FROM OLD.role THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter account role.';
    END IF;
    IF NEW.is_suspended IS DISTINCT FROM OLD.is_suspended
       OR NEW.suspended_at IS DISTINCT FROM OLD.suspended_at
       OR NEW.suspension_reason IS DISTINCT FROM OLD.suspension_reason THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter suspension state.';
    END IF;
    IF NEW.subscription_tier IS DISTINCT FROM OLD.subscription_tier THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter subscription_tier.';
    END IF;
    IF NEW.status IS DISTINCT FROM OLD.status THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter account status.';
    END IF;
    IF NEW.streak_count IS DISTINCT FROM OLD.streak_count
       OR NEW.daily_streak IS DISTINCT FROM OLD.daily_streak THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter streak counters.';
    END IF;
    IF NEW.verification_status IS DISTINCT FROM OLD.verification_status
       OR NEW.verification_rejection_reason IS DISTINCT FROM OLD.verification_rejection_reason
       OR NEW.verified_at IS DISTINCT FROM OLD.verified_at
       OR NEW.verified_by IS DISTINCT FROM OLD.verified_by THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot alter verification fields.';
    END IF;
    IF OLD.verification_status = 'verified' AND (
       NEW.faculty_type IS DISTINCT FROM OLD.faculty_type
       OR NEW.department_id IS DISTINCT FROM OLD.department_id
       OR NEW.student_id_number IS DISTINCT FROM OLD.student_id_number
       OR NEW.student_id_card_path IS DISTINCT FROM OLD.student_id_card_path
       OR NEW.student_id_card_url IS DISTINCT FROM OLD.student_id_card_url
    ) THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Verified university identity fields are locked.';
    END IF;
    IF NEW.daily_answer_count < OLD.daily_answer_count
       AND NEW.daily_answer_date = OLD.daily_answer_date THEN
        RAISE EXCEPTION 'PERMISSION DENIED: Non-admin users cannot decrement daily quota counters.';
    END IF;

    RETURN NEW;
END;
$function$;

REVOKE ALL ON FUNCTION public.protect_profile_sensitive_columns() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.protect_profile_sensitive_columns() TO service_role;

-- 5. Enforce Lotus Verification inside private.has_active_subject_subscription
CREATE OR REPLACE FUNCTION private.has_active_subject_subscription(sub_id text)
RETURNS boolean
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
    sub_year INTEGER;
    sub_faculty TEXT;
    user_faculty TEXT;
    user_verif TEXT;
    is_active BOOLEAN;
BEGIN
    IF private.is_admin() THEN
        RETURN TRUE;
    END IF;

    IF auth.uid() IS NULL THEN
        RETURN FALSE;
    END IF;

    SELECT year_level, COALESCE(faculty_type, 'medicine')
    INTO sub_year, sub_faculty
    FROM public.subjects
    WHERE id = sub_id;

    SELECT COALESCE(faculty_type, 'medicine'), COALESCE(verification_status, 'unverified')
    INTO user_faculty, user_verif
    FROM public.profiles
    WHERE id = auth.uid();

    IF sub_faculty = 'applied_health_lotus' THEN
        IF user_faculty IS DISTINCT FROM 'applied_health_lotus' OR user_verif IS DISTINCT FROM 'verified' THEN
            RETURN FALSE;
        END IF;
    END IF;

    SELECT EXISTS (
        SELECT 1 FROM public.subscriptions
        WHERE user_id = auth.uid()
          AND status = 'active'
          AND end_date > pg_catalog.now()
          AND (
              (plan_type = 'single_subject' AND subject_id = sub_id) OR
              (plan_type = 'monthly_all') OR
              (plan_type = 'yearly_year' AND year_level = sub_year)
          )
    ) INTO is_active;

    RETURN is_active;
END;
$function$;

-- 6. Private Storage Bucket & Hardened RLS for Lotus Student ID Cards
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'student-ids',
  'student-ids',
  false,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']::text[]
)
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp']::text[];

DROP POLICY IF EXISTS "Students can only read their own student ID" ON storage.objects;
DROP POLICY IF EXISTS "Students can upload their own student ID" ON storage.objects;
DROP POLICY IF EXISTS "Lotus student ID select owner or admin" ON storage.objects;
DROP POLICY IF EXISTS "Lotus student ID insert owner" ON storage.objects;
DROP POLICY IF EXISTS "Lotus student ID update owner" ON storage.objects;
DROP POLICY IF EXISTS "Lotus student ID delete owner or admin" ON storage.objects;

CREATE POLICY "Lotus student ID select owner or admin"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'student-ids'
  AND (
    (storage.foldername(name))[1] = (SELECT auth.uid())::text
    OR (SELECT private.is_admin())
  )
);

CREATE POLICY "Lotus student ID insert owner"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'student-ids'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
);

CREATE POLICY "Lotus student ID update owner"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'student-ids'
  AND (
    (storage.foldername(name))[1] = (SELECT auth.uid())::text
    OR (SELECT private.is_admin())
  )
)
WITH CHECK (
  bucket_id = 'student-ids'
  AND (
    (storage.foldername(name))[1] = (SELECT auth.uid())::text
    OR (SELECT private.is_admin())
  )
);

CREATE POLICY "Lotus student ID delete owner or admin"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'student-ids'
  AND (
    (storage.foldername(name))[1] = (SELECT auth.uid())::text
    OR (SELECT private.is_admin())
  )
);
