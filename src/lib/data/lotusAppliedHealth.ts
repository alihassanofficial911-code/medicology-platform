import { Subject, Chapter, LotusDepartmentId, LotusYearLevel, FacultyType } from '../types';

// ============================================================================
// Medicology — Lotus University in Minya (LUM)
// كلية تكنولوجيا العلوم الصحية التطبيقية — جامعة اللوتس بالمنيا
// نظام الساعات المعتمدة (4 فرق دراسية — 4 أقسام تخصصية رسمية)
// ============================================================================

export const LOTUS_FACULTY_TYPE: FacultyType = 'applied_health_lotus';
export const LOTUS_UNIVERSITY_ID = 'lotus_applied_health';
export const LOTUS_UNIVERSITY_NAME_AR = 'جامعة اللوتس بالمنيا — تكنولوجيا العلوم الصحية التطبيقية';
export const LOTUS_UNIVERSITY_NAME_EN = 'Lotus University in Minya (LUM) — Applied Health Sciences Technology';
export const LOTUS_SHORT_NAME_AR = 'تكنولوجيا العلوم الصحية — جامعة اللوتس';
export const LOTUS_SHORT_NAME_EN = 'LUM Applied Health';
export const LOTUS_BADGE_AR = 'حصري لطلاب جامعة اللوتس بالمنيا';
export const LOTUS_BADGE_EN = 'Exclusive for Lotus University in Minya (LUM)';
export const LOTUS_BYLAW_AR = 'نظام الساعات المعتمدة (4 فرق دراسية — 4 أقسام تكنولوجية طبية)';
export const LOTUS_BYLAW_EN = 'Credit-Hour System (4 Academic Years — 4 Medical Technology Departments)';

export interface LotusDepartmentInfo {
  id: LotusDepartmentId;
  nameAr: string;
  nameEn: string;
  shortNameAr: string;
  shortNameEn: string;
  icon: string;
  color: string;
  descriptionAr: string;
  descriptionEn: string;
  enabled: boolean;
}

export const LOTUS_DEPARTMENTS: LotusDepartmentInfo[] = [
  {
    id: 'lab_tech',
    nameAr: 'تكنولوجيا المختبرات الطبية',
    nameEn: 'Medical Laboratory Technology',
    shortNameAr: 'المختبرات الطبية',
    shortNameEn: 'Medical Lab Tech',
    icon: '🧪',
    color: 'bg-emerald-600',
    descriptionAr: 'الكيمياء الإكلينيكية، أمراض الدم، بنك الدم، الميكروبيولوجيا التشخيصية، والتشخيص الجزيئي.',
    descriptionEn: 'Clinical chemistry, hematology, blood banking, diagnostic microbiology, and molecular diagnostics.',
    enabled: false,
  },
  {
    id: 'radiology_tech',
    nameAr: 'تكنولوجيا علوم الأشعة والتصوير الطبي',
    nameEn: 'Radiology & Medical Imaging Technology',
    shortNameAr: 'الأشعة والتصوير الطبي',
    shortNameEn: 'Radiology & Imaging',
    icon: '🩻',
    color: 'bg-sky-600',
    descriptionAr: 'الأشعة السينية، الأشعة المقطعية CT، الرنين المغناطيسي MRI، السونار، والطب النووي.',
    descriptionEn: 'Conventional radiography, CT, MRI, ultrasound & Doppler, nuclear medicine, and radiation protection.',
    enabled: true,
  },
  {
    id: 'dental_prosthetics',
    nameAr: 'تكنولوجيا صناعة تركيبات الأسنان',
    nameEn: 'Dental Prosthetics Manufacturing Technology',
    shortNameAr: 'تركيبات الأسنان',
    shortNameEn: 'Dental Prosthetics',
    icon: '🦷',
    color: 'bg-violet-600',
    descriptionAr: 'تشريح الأسنان، التركيبات الثابتة والمتحركة، الخزف السني، وتقنيات الـ CAD/CAM وزراعة الأسنان.',
    descriptionEn: 'Dental anatomy, fixed & removable prosthodontics, dental ceramics, CAD/CAM, and implant prosthetics.',
    enabled: false,
  },
  {
    id: 'biomedical_equip',
    nameAr: 'تكنولوجيا الأجهزة الطبية الحيوية',
    nameEn: 'Biomedical Equipment Technology',
    shortNameAr: 'الأجهزة الطبية الحيوية',
    shortNameEn: 'Biomedical Equipment',
    icon: '⚙️',
    color: 'bg-amber-600',
    descriptionAr: 'الإلكترونيات الطبية، أجهزة العناية المركزة والعمليات، صيانة أجهزة الأشعة والمختبرات، والمعايرة.',
    descriptionEn: 'Medical electronics, ICU & life-support devices, imaging equipment engineering, calibration, and hospital safety.',
    enabled: false,
  },
];

export const ACTIVE_LOTUS_DEPARTMENTS: LotusDepartmentInfo[] =
  LOTUS_DEPARTMENTS.filter((d) => d.enabled);

export const ACTIVE_LOTUS_DEPARTMENT_IDS: readonly LotusDepartmentId[] =
  ACTIVE_LOTUS_DEPARTMENTS.map((d) => d.id);

export const DEFAULT_LOTUS_DEPARTMENT_ID: LotusDepartmentId =
  ACTIVE_LOTUS_DEPARTMENT_IDS[0] || 'radiology_tech';

export const LOTUS_VALID_YEARS: readonly LotusYearLevel[] = [1, 2, 3, 4] as const;

export const LOTUS_YEAR_SUMMARIES: Record<
  LotusYearLevel,
  {
    titleAr: string;
    titleEn: string;
    shortAr: string;
    shortEn: string;
    summaryAr: string;
    summaryEn: string;
    icon: string;
  }
> = {
  1: {
    titleAr: 'الفرقة الأولى — العلوم التأسيسية المشتركة',
    titleEn: 'Year 1 — Foundational Medical & Basic Sciences',
    shortAr: 'الفرقة 1 (ساعات معتمدة)',
    shortEn: 'Year 1 (Credit Hours)',
    summaryAr: 'التشريح والأنسجة، الفسيولوجيا، الكيمياء الحيوية، الميكروبيولوجي العام، الفيزياء الطبية، والمصطلحات ومكافحة العدوى.',
    summaryEn: 'Anatomy & Histology, Human Physiology, Medical Biochemistry, General Microbiology, Medical Physics & Biosafety.',
    icon: '🧬',
  },
  2: {
    titleAr: 'الفرقة الثانية — التأسيس التخصصي للقسم',
    titleEn: 'Year 2 — Core Departmental Track',
    shortAr: 'الفرقة 2 (ساعات معتمدة)',
    shortEn: 'Year 2 (Credit Hours)',
    summaryAr: 'المقررات التكنولوجية التخصصية الأساسية وفق القسم الدراسي المختار.',
    summaryEn: 'Foundational specialized technology courses tailored to your chosen LUM department.',
    icon: '🔬',
  },
  3: {
    titleAr: 'الفرقة الثالثة — التطبيق التكنولوجي المتقدم',
    titleEn: 'Year 3 — Advanced Applied Technology',
    shortAr: 'الفرقة 3 (ساعات معتمدة)',
    shortEn: 'Year 3 (Credit Hours)',
    summaryAr: 'المقررات الإكلينيكية والتطبيقية المتقدمة والأجهزة التخصصية بالقسم.',
    summaryEn: 'Advanced clinical workflows, instrumentation, and departmental diagnostics/engineering.',
    icon: '🛠️',
  },
  4: {
    titleAr: 'الفرقة الرابعة — التخصص الدقيق وضمان الجودة',
    titleEn: 'Year 4 — Senior Specialization & Quality Control',
    shortAr: 'الفرقة 4 (ساعات معتمدة)',
    shortEn: 'Year 4 (Credit Hours)',
    summaryAr: 'التقنيات الحديثة المتقدمة، إدارة الجودة والسلامة المهنية، والتطبيق الميداني التخرجي.',
    summaryEn: 'Cutting-edge clinical technology, quality assurance, safety standards, and senior capstone readiness.',
    icon: '🎓',
  },
};

function makeChapters(
  subjectId: string,
  defs: Array<{ slug: string; nameAr: string; nameEn: string }>
): Chapter[] {
  return defs.map((d, idx) => ({
    id: `${subjectId}-${d.slug}`,
    subjectId,
    nameAr: d.nameAr,
    nameEn: d.nameEn,
    order: idx + 1,
    attachments: [],
  }));
}

function makeLotusSubject(params: {
  id: string;
  nameAr: string;
  nameEn: string;
  yearLevel: LotusYearLevel;
  departmentId: LotusDepartmentId | 'shared';
  icon: string;
  color: string;
  description: string;
  descriptionEn: string;
  chapters: Array<{ slug: string; nameAr: string; nameEn: string }>;
}): Subject {
  return {
    id: params.id,
    nameAr: params.nameAr,
    nameEn: params.nameEn,
    yearLevel: params.yearLevel,
    facultyType: 'applied_health_lotus',
    departmentId: params.departmentId,
    icon: params.icon,
    color: params.color,
    description: params.description,
    descriptionEn: params.descriptionEn,
    chapters: makeChapters(params.id, params.chapters),
    attachments: [],
    questionCount: 0,
    attachmentsCount: 0,
  };
}

// ============================================================================
// هيكل مقررات كلية تكنولوجيا العلوم الصحية التطبيقية — جامعة اللوتس (LUM)
// فارغة تماماً من الأسئلة والمذكرات الوهمية (0 أسئلة، 0 مذكرات) جاهزة للإضافة من /admin
// ============================================================================
export const LOTUS_CURRICULUM_SUBJECTS: Subject[] = [
  // --------------------------------------------------------------------------
  // الفرقة الأولى — العلوم الطبية والأساسية التأسيسية المشتركة (Shared Year 1)
  // --------------------------------------------------------------------------
  makeLotusSubject({
    id: 'lum-y1-anatomy',
    nameAr: 'التشريح البشري وعلم الأنسجة',
    nameEn: 'Human Anatomy & Histology',
    yearLevel: 1,
    departmentId: 'shared',
    icon: '🦴',
    color: 'bg-blue-600',
    description: 'أساسيات التشريح الوصفي والسطحي وأنسجة أعضاء جسم الإنسان التأسيسية.',
    descriptionEn: 'Foundational gross anatomy, surface landmarks, and basic human tissue histology.',
    chapters: [
      { slug: 'intro-musculoskeletal', nameAr: 'مقدمة التشريح والجهاز العضلي الهيكلي', nameEn: 'Anatomical Terminology & Musculoskeletal' },
      { slug: 'thorax-cvs', nameAr: 'تشريح الصدر والقلب والأوعية', nameEn: 'Thorax & Cardiovascular Anatomy' },
      { slug: 'abdomen-pelvis-neuro', nameAr: 'البطن والحوض والجهاز العصبي', nameEn: 'Abdomen, Pelvis & Nervous System' },
      { slug: 'basic-histology', nameAr: 'أساسيات الأنسجة والخلية', nameEn: 'Cell Biology & Fundamental Tissues' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-y1-physiology',
    nameAr: 'علم وظائف الأعضاء',
    nameEn: 'Human Physiology',
    yearLevel: 1,
    departmentId: 'shared',
    icon: '🫀',
    color: 'bg-rose-600',
    description: 'آليات عمل الخلية والأعصاب والدم والقلب والجهاز التنفسي والكلوي.',
    descriptionEn: 'Cellular transport, excitable tissues, blood, cardiovascular, respiratory, and renal physiology.',
    chapters: [
      { slug: 'cell-nerve-muscle', nameAr: 'فسيولوجيا الخلية والأعصاب والعضلات', nameEn: 'Cell, Nerve & Muscle Physiology' },
      { slug: 'blood-autonomic', nameAr: 'الدم والجهاز العصبي الذاتي', nameEn: 'Blood & Autonomic Nervous System' },
      { slug: 'cvs-respiratory', nameAr: 'فسيولوجيا القلب والتنفس', nameEn: 'Cardiovascular & Respiratory Systems' },
      { slug: 'renal-endocrine', nameAr: 'فسيولوجيا الكلى والغدد الصماء', nameEn: 'Renal & Endocrine Homeostasis' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-y1-biochem',
    nameAr: 'الكيمياء الحيوية العامة والطبية',
    nameEn: 'General & Medical Biochemistry',
    yearLevel: 1,
    departmentId: 'shared',
    icon: '🧬',
    color: 'bg-emerald-600',
    description: 'الإنزيمات، الجزيئات الحيوية، الأيض الخلوي، وأساسيات البيولوجيا الجزيئية.',
    descriptionEn: 'Biomolecules, enzymology, core metabolic pathways, and molecular biology foundations.',
    chapters: [
      { slug: 'biomolecules-enzymes', nameAr: 'الجزيئات الحيوية والإنزيمات', nameEn: 'Carbohydrates, Lipids, Proteins & Enzymes' },
      { slug: 'energy-metabolism', nameAr: 'مسارات الطاقة والأيض الخلوي', nameEn: 'Cellular Bioenergetics & Metabolism' },
      { slug: 'nucleic-acids', nameAr: 'الأحماض النووية والوراثة الجزيئية', nameEn: 'Nucleic Acids & Molecular Genetics' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-y1-micro-immuno',
    nameAr: 'الميكروبيولوجي العام والمناعة',
    nameEn: 'General Microbiology & Immunology',
    yearLevel: 1,
    departmentId: 'shared',
    icon: '🧫',
    color: 'bg-amber-600',
    description: 'مبادئ البكتيريا والفيروسات والفطريات، التعقيم، وأساسيات المناعة البشرية.',
    descriptionEn: 'Introduction to bacteria, viruses, fungi, sterilization principles, and innate/adaptive immunity.',
    chapters: [
      { slug: 'microbial-structure', nameAr: 'تركيب وتصنيف الكائنات الدقيقة', nameEn: 'Microbial Structure & Taxonomy' },
      { slug: 'sterilization-disinfection', nameAr: 'التعقيم والتطهير في المنشآت الصحية', nameEn: 'Sterilization & Disinfection' },
      { slug: 'basic-immunology', nameAr: 'أساسيات المناعة الفطرية والمكتسبة', nameEn: 'Innate & Adaptive Immunity Basics' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-y1-med-physics',
    nameAr: 'الفيزياء الحيوية والطبية',
    nameEn: 'Biophysics & Medical Physics',
    yearLevel: 1,
    departmentId: 'shared',
    icon: '⚛️',
    color: 'bg-indigo-600',
    description: 'فيزياء الإشعاع، الموجات الصوتية، الكهرباء الحيوية، والبصريات الطبية.',
    descriptionEn: 'Radiation basics, acoustics & ultrasound physics, bioelectricity, optics, and fluid mechanics.',
    chapters: [
      { slug: 'mechanics-fluids', nameAr: 'الميكانيكا الحيوية وميكانيكا السوائل', nameEn: 'Biomechanics & Hemodynamics Physics' },
      { slug: 'bioelectricity-optics', nameAr: 'الكهرباء الحيوية والبصريات الطبية', nameEn: 'Bioelectricity & Medical Optics' },
      { slug: 'waves-radiation', nameAr: 'الموجات الصوتية وأساسيات الإشعاع', nameEn: 'Ultrasound Waves & Radiation Basics' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-y1-terminology-safety',
    nameAr: 'المصطلحات الطبية ومكافحة العدوى والسلامة المهنية',
    nameEn: 'Medical Terminology, Infection Control & Biosafety',
    yearLevel: 1,
    departmentId: 'shared',
    icon: '🛡️',
    color: 'bg-teal-600',
    description: 'بناء المصطلحات الطبية اللاتينية واليونانية، وبروتوكولات السلامة المهنية ومكافحة العدوى.',
    descriptionEn: 'Medical word roots/prefixes/suffixes, standard precautions, PPE, and occupational biosafety.',
    chapters: [
      { slug: 'terminology-roots', nameAr: 'جذور وبناء المصطلحات الطبية', nameEn: 'Prefixes, Suffixes & Root Terms' },
      { slug: 'infection-control', nameAr: 'الاحتياطات القياسية ومكافحة العدوى', nameEn: 'Standard Precautions & Infection Control' },
      { slug: 'lab-hospital-safety', nameAr: 'السلامة المهنية والتعامل مع المخلفات الطبية', nameEn: 'Biosafety & Medical Waste Management' },
    ],
  }),

  // --------------------------------------------------------------------------
  // القسم 1: تكنولوجيا المختبرات الطبية (lab_tech) — الفرق 2، 3، 4
  // --------------------------------------------------------------------------
  makeLotusSubject({
    id: 'lum-lab-y2-clinical-chem-1',
    nameAr: 'الكيمياء الإكلينيكية (1)',
    nameEn: 'Clinical Chemistry I',
    yearLevel: 2,
    departmentId: 'lab_tech',
    icon: '🧪',
    color: 'bg-emerald-600',
    description: 'طرق سحب وحفظ العينات، أجهزة القياس الطيفي، تحاليل السكر والدهون والكلى والكبد.',
    descriptionEn: 'Specimen handling, spectrophotometry, glucose, lipid profile, renal and liver function assays.',
    chapters: [
      { slug: 'instrumentation-samples', nameAr: 'العينات وأجهزة القياس الطيفي', nameEn: 'Specimen Processing & Spectrophotometry' },
      { slug: 'carbs-lipids', nameAr: 'تحاليل السكر والدهون', nameEn: 'Carbohydrates & Lipid Panel Assays' },
      { slug: 'liver-renal-panel', nameAr: 'وظائف الكبد والكلى والإلكتروليتات', nameEn: 'Hepatic, Renal & Electrolyte Panels' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-lab-y2-hematology-1',
    nameAr: 'أمراض الدم والتقنيات المخبرية (1)',
    nameEn: 'Hematology & Lab Techniques I',
    yearLevel: 2,
    departmentId: 'lab_tech',
    icon: '🩸',
    color: 'bg-red-600',
    description: 'صورة الدم الكاملة CBC، تحضير وفحص أفلام الدم، وتشخيص الأنيميا وتجلط الدم.',
    descriptionEn: 'Complete blood count (CBC), peripheral blood smear staining, anemias, and hemostasis testing.',
    chapters: [
      { slug: 'cbc-automated', nameAr: 'تحليل صورة الدم الكاملة والعدادات الآلية', nameEn: 'CBC & Automated Hematology Analyzers' },
      { slug: 'anemias-morphology', nameAr: 'مورفولوجيا كرات الدم الحمراء والأنيميا', nameEn: 'RBC Morphology & Anemias' },
      { slug: 'coagulation-basics', nameAr: 'اختبارات السيولة والتجلط الأساسية', nameEn: 'PT, aPTT & Coagulation Basics' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-lab-y2-bacteriology',
    nameAr: 'البكتيريا التشخيصية',
    nameEn: 'Diagnostic Bacteriology',
    yearLevel: 2,
    departmentId: 'lab_tech',
    icon: '🦠',
    color: 'bg-lime-600',
    description: 'المزارع البكتيرية، صبغات جرام، الاختبارات البيوكيميائية، واختبار حساسية المضادات الحيوية.',
    descriptionEn: 'Culture media, Gram staining, biochemical identification, and antimicrobial susceptibility testing.',
    chapters: [
      { slug: 'stains-culture-media', nameAr: 'الصبغات والأوساط الغذائية والزراعة', nameEn: 'Staining & Culture Media Preparation' },
      { slug: 'gram-pos-neg', nameAr: 'التشخيص المعملي للبكتيريا الموجبة والسالبة', nameEn: 'Gram-Positive & Gram-Negative Identification' },
      { slug: 'antibiogram', nameAr: 'اختبار الحساسية للمضادات الحيوية', nameEn: 'Antimicrobial Susceptibility (AST)' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-lab-y2-parasitology',
    nameAr: 'الطفيليات الطبية والتشخيص المعملي',
    nameEn: 'Diagnostic Medical Parasitology',
    yearLevel: 2,
    departmentId: 'lab_tech',
    icon: '🔬',
    color: 'bg-teal-600',
    description: 'تقنيات فحص البراز والبول والدم للكشف عن الأوليات والديدان الطفيلية.',
    descriptionEn: 'Stool concentration techniques, blood films for malaria/filaria, and diagnostic helminthology.',
    chapters: [
      { slug: 'stool-concentration', nameAr: 'تحاليل البراز وطرق التركيز المعملية', nameEn: 'Stool Examination & Concentration Techniques' },
      { slug: 'intestinal-protozoa-helminths', nameAr: 'تشخيص الأوليات والديدان المعوية', nameEn: 'Intestinal Protozoa & Helminths' },
      { slug: 'blood-tissue-parasites', nameAr: 'طفيليات الدم والأنسجة', nameEn: 'Blood & Tissue Parasites' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-lab-y3-clinical-chem-2',
    nameAr: 'الكيمياء الإكلينيكية المتقدمة (2)',
    nameEn: 'Advanced Clinical Chemistry II',
    yearLevel: 3,
    departmentId: 'lab_tech',
    icon: '⚗️',
    color: 'bg-emerald-700',
    description: 'الهرمونات، دلالات الأورام، غازات الدم ABG، والإنزيمات القلبية والتخصصية.',
    descriptionEn: 'Endocrine immunoassays, tumor markers, arterial blood gases (ABG), and cardiac biomarkers.',
    chapters: [
      { slug: 'hormones-markers', nameAr: 'تحاليل الغدد الصماء ودلالات الأورام', nameEn: 'Endocrine Assays & Tumor Markers' },
      { slug: 'abg-acid-base', nameAr: 'غازات الدم والتوازن الحمضي القاعدي', nameEn: 'Arterial Blood Gases & Acid-Base' },
      { slug: 'cardiac-enzymes-tdm', nameAr: 'إنزيمات القلب ومتابعة مستوى الأدوية', nameEn: 'Cardiac Biomarkers & TDM' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-lab-y3-immuno-serology',
    nameAr: 'المناعة التشخيصية والمصول',
    nameEn: 'Diagnostic Immunology & Serology',
    yearLevel: 3,
    departmentId: 'lab_tech',
    icon: '🛡️',
    color: 'bg-cyan-600',
    description: 'تقنيات ELISA و CLIA والفلورسنت المناعي وتشخيص الأمراض المناعية الذاتية.',
    descriptionEn: 'ELISA, chemiluminescence (CLIA), immunofluorescence, and autoimmune serology panels.',
    chapters: [
      { slug: 'agglutination-elisa', nameAr: 'تفاعلات التلازن واختبارات الـ ELISA', nameEn: 'Agglutination, ELISA & CLIA' },
      { slug: 'autoimmune-serology', nameAr: 'تشخيص أمراض المناعة الذاتية', nameEn: 'Autoimmune & Rheumatologic Markers' },
      { slug: 'infectious-serology', nameAr: 'الفحوصات المصلية للأمراض المعدية', nameEn: 'Infectious Disease Serology' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-lab-y3-blood-bank',
    nameAr: 'بنك الدم والمناعة الدموية',
    nameEn: 'Blood Banking & Immunohematology',
    yearLevel: 3,
    departmentId: 'lab_tech',
    icon: '🏥',
    color: 'bg-rose-700',
    description: 'فصائل الدم ABO/Rh، اختبار التوافق Cross-matching، وفصل وحفظ مكونات الدم.',
    descriptionEn: 'ABO/Rh grouping, compatibility testing, Coombs test, component preparation, and transfusion reactions.',
    chapters: [
      { slug: 'abo-rh-systems', nameAr: 'أنظمة فصائل الدم ABO و Rh', nameEn: 'ABO & Rh Blood Group Systems' },
      { slug: 'crossmatch-coombs', nameAr: 'اختبار التوافق واختبار كومبس', nameEn: 'Cross-Matching & Antiglobulin (Coombs)' },
      { slug: 'components-safety', nameAr: 'فصل مكونات الدم ومضاعفات النقل', nameEn: 'Blood Components & Transfusion Reactions' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-lab-y3-virology-mycology',
    nameAr: 'الفيروسات والفطريات الطبية',
    nameEn: 'Medical Virology & Mycology',
    yearLevel: 3,
    departmentId: 'lab_tech',
    icon: '🧫',
    color: 'bg-amber-700',
    description: 'التشخيص المعملي لفيروسات الكبد والفيروسات التنفسية والفطريات السطحية والعميقة.',
    descriptionEn: 'Laboratory diagnosis of viral hepatitis, respiratory viruses, dermatophytes, and systemic mycoses.',
    chapters: [
      { slug: 'viral-diagnosis', nameAr: 'طرق عزل وتشخيص الفيروسات الإكلينيكية', nameEn: 'Clinical Viral Diagnostics' },
      { slug: 'hepatitis-retrovirus', nameAr: 'فيروسات الكبد ونقص المناعة', nameEn: 'Hepatitis Viruses & Retroviruses' },
      { slug: 'medical-mycology', nameAr: 'الفطريات الطبية وطرق الزراعة والفحص', nameEn: 'KOH Prep, Fungal Culture & Mycoses' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-lab-y4-molecular-diag',
    nameAr: 'التشخيص الجزيئي والـ PCR',
    nameEn: 'Molecular Diagnostics & PCR',
    yearLevel: 4,
    departmentId: 'lab_tech',
    icon: '🧬',
    color: 'bg-indigo-600',
    description: 'استخلاص الأحماض النووية، تفاعل البلمرة المتسلسل Real-Time PCR، والتسلسل الجيني.',
    descriptionEn: 'DNA/RNA extraction, conventional and Real-Time qPCR, electrophoresis, and NGS workflows.',
    chapters: [
      { slug: 'extraction-qc', nameAr: 'استخلاص الأحماض النووية وقياس النقاء', nameEn: 'Nucleic Acid Extraction & Purity' },
      { slug: 'pcr-qpcr', nameAr: 'تقنيات الـ PCR و Real-Time qPCR', nameEn: 'Conventional & Real-Time qPCR' },
      { slug: 'molecular-applications', nameAr: 'التطبيقات الإكلينيكية في الفيروسات والأورام', nameEn: 'Molecular Oncology & Viral Load' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-lab-y4-histopathology',
    nameAr: 'تقنيات الأنسجة والخلايا المرضية',
    nameEn: 'Histotechnology & Cytopathology',
    yearLevel: 4,
    departmentId: 'lab_tech',
    icon: '🔍',
    color: 'bg-purple-600',
    description: 'تثبيت وتمرير وتقطيع العينات النسيجية، صبغات H&E والصبغات المناعية IHC.',
    descriptionEn: 'Tissue fixation, processing, microtomy, H&E staining, special stains, and immunohistochemistry.',
    chapters: [
      { slug: 'tissue-processing', nameAr: 'تثبيت وتمرير وطمر الأنسجة بالبارافين', nameEn: 'Fixation, Processing & Embedding' },
      { slug: 'microtomy-staining', nameAr: 'التقطيع بالميكروتوم والصبغات الروتينية والخاصة', nameEn: 'Microtomy, H&E & Special Stains' },
      { slug: 'ihc-cytology', nameAr: 'الصبغات المناعية ومسحات الخلايا', nameEn: 'Immunohistochemistry & Exfoliative Cytology' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-lab-y4-lab-qc',
    nameAr: 'ضمان الجودة وإدارة المختبرات الطبية',
    nameEn: 'Laboratory Quality Control & Management',
    yearLevel: 4,
    departmentId: 'lab_tech',
    icon: '📊',
    color: 'bg-teal-700',
    description: 'منحنيات ليفي-جينينجز، قواعد ويستجارد، معايرة الجودة الخارجية، ومعايير ISO 15189.',
    descriptionEn: 'Levey-Jennings charts, Westgard rules, external quality assessment, LIS, and ISO 15189 accreditation.',
    chapters: [
      { slug: 'internal-qc-westgard', nameAr: 'ضبط الجودة الداخلي وقواعد ويستجارد', nameEn: 'Internal QC & Westgard Rules' },
      { slug: 'iso-accreditation', nameAr: 'معايير الاعتماد ISO 15189 والسلامة', nameEn: 'ISO 15189 & Quality Systems' },
      { slug: 'lis-lab-management', nameAr: 'نظم معلومات المختبرات LIS وإدارة المعمل', nameEn: 'LIS & Laboratory Operations' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-lab-y4-clinical-path',
    nameAr: 'علم الأمراض الإكلينيكي المتكامل',
    nameEn: 'Integrated Clinical Pathology',
    yearLevel: 4,
    departmentId: 'lab_tech',
    icon: '📋',
    color: 'bg-slate-700',
    description: 'ربط النتائج المخبرية بالحالات الإكلينيكية في أمراض الدم والأورام والسوائل الحيوية.',
    descriptionEn: 'Clinical correlation of hematopathology, body fluids (CSF/pleural), and urinalysis.',
    chapters: [
      { slug: 'urinalysis-body-fluids', nameAr: 'تحليل البول وسوائل الجسم الحيوية', nameEn: 'Urinalysis & Body Fluids (CSF, Effusions)' },
      { slug: 'hematologic-malignancies', nameAr: 'تشخيص اللوكيميا وأورام الدم', nameEn: 'Leukemias & Hematologic Malignancies' },
      { slug: 'case-correlations', nameAr: 'دراسة الحالات المخبرية المتكاملة', nameEn: 'Integrated Diagnostic Case Studies' },
    ],
  }),

  // --------------------------------------------------------------------------
  // القسم 2: تكنولوجيا علوم الأشعة والتصوير الطبي (radiology_tech) — الفرق 2، 3، 4
  // --------------------------------------------------------------------------
  makeLotusSubject({
    id: 'lum-rad-y2-rad-physics',
    nameAr: 'فيزياء الأشعة والحماية الإشعاعية',
    nameEn: 'Radiation Physics & Protection',
    yearLevel: 2,
    departmentId: 'radiology_tech',
    icon: '☢️',
    color: 'bg-sky-600',
    description: 'توليد الأشعة السينية، تفاعل الإشعاع مع المادة، قياس الجرعات، ومبدأ ALARA للوقاية.',
    descriptionEn: 'X-ray production, photon interactions, dosimetry units, shielding, and ALARA radiation safety.',
    chapters: [
      { slug: 'xray-tube-physics', nameAr: 'أنبوبة الأشعة السينية وتوليد الفوتونات', nameEn: 'X-Ray Tube & Photon Production' },
      { slug: 'interactions-attenuation', nameAr: 'تفاعل الأشعة مع الأنسجة والتوهين', nameEn: 'Compton, Photoelectric & Attenuation' },
      { slug: 'dosimetry-alara', nameAr: 'قياس الجرعات والحماية الإشعاعية ALARA', nameEn: 'Dosimetry & ALARA Radiation Protection' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-rad-y2-rad-anatomy',
    nameAr: 'التشريح الإشعاعي والمقطعي',
    nameEn: 'Radiographic & Cross-Sectional Anatomy',
    yearLevel: 2,
    departmentId: 'radiology_tech',
    icon: '🩻',
    color: 'bg-blue-700',
    description: 'التعرف على التراكيب التشريحية في صور الأشعة العادية والمقاطع المحورية والسهمية والإكليلية.',
    descriptionEn: 'Normal anatomical landmarks on plain radiographs and axial/sagittal/coronal cross-sections.',
    chapters: [
      { slug: 'skeletal-radiographic-anatomy', nameAr: 'التشريح الإشعاعي للهيكل العظمي', nameEn: 'Appendicular & Axial Skeletal Landmarks' },
      { slug: 'chest-abdomen-sections', nameAr: 'المقاطع التشريحية للصدر والبطن والحوض', nameEn: 'Thorax, Abdomen & Pelvis Cross-Sections' },
      { slug: 'head-neck-neuro-anatomy', nameAr: 'التشريح المقطعي للمخ والرأس والرقبة', nameEn: 'Brain, Head & Neck Cross-Sectional Anatomy' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-rad-y2-conventional-xray',
    nameAr: 'تقنيات التصوير بالأشعة السينية',
    nameEn: 'Conventional Radiography & Positioning',
    yearLevel: 2,
    departmentId: 'radiology_tech',
    icon: '📸',
    color: 'bg-cyan-700',
    description: 'أوضاع تصوير الأطراف، العمود الفقري، الصدر، والبطن وضبط عوامل التعريض kVp و mAs.',
    descriptionEn: 'Standard radiographic positioning for extremities, spine, chest, abdomen, and exposure factors.',
    chapters: [
      { slug: 'upper-lower-extremities', nameAr: 'أوضاع تصوير الأطراف العلوية والسفلية', nameEn: 'Upper & Lower Extremity Positioning' },
      { slug: 'chest-abdomen-positioning', nameAr: 'أوضاع تصوير الصدر والبطن والحوض', nameEn: 'Chest, Abdomen & Pelvis Views' },
      { slug: 'spine-skull-trauma', nameAr: 'تصوير العمود الفقري والجمجمة والطوارئ', nameEn: 'Spine, Skull & Trauma Radiography' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-rad-y2-digital-imaging',
    nameAr: 'التصوير الرقمي ومعالجة الصور الطبية',
    nameEn: 'Digital Imaging & PACS',
    yearLevel: 2,
    departmentId: 'radiology_tech',
    icon: '💻',
    color: 'bg-indigo-600',
    description: 'أنظمة CR و DR، مستشعرات الصور المسطحة، معيار DICOM، وأنظمة الأرشفة PACS.',
    descriptionEn: 'CR/DR flat-panel detectors, image matrix & artifacts, DICOM standard, and PACS/RIS integration.',
    chapters: [
      { slug: 'cr-dr-detectors', nameAr: 'كواشف التصوير الرقمي CR و DR', nameEn: 'CR & DR Detector Physics' },
      { slug: 'image-processing-artifacts', nameAr: 'معالجة الصور الرقمية وتشوهات الصورة', nameEn: 'Post-Processing & Digital Artifacts' },
      { slug: 'dicom-pacs', nameAr: 'معيار DICOM ونظم الأرشفة PACS/RIS', nameEn: 'DICOM Standards & PACS Workflow' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-rad-y3-ct-tech',
    nameAr: 'تكنولوجيا الأشعة المقطعية',
    nameEn: 'Computed Tomography (CT) Technology',
    yearLevel: 3,
    departmentId: 'radiology_tech',
    icon: '🔄',
    color: 'bg-sky-700',
    description: 'فيزياء المسح الحلزوني، وحدات هاونسفيلد، بروتوكولات CT للصدر والمخ والبطن والشرايين.',
    descriptionEn: 'Helical/multislice CT physics, Hounsfield units, windowing, and CTA/trauma protocols.',
    chapters: [
      { slug: 'ct-physics-reconstruction', nameAr: 'فيزياء الـ CT وبناء الصورة', nameEn: 'CT Instrumentation, Pitch & Reconstruction' },
      { slug: 'ct-protocols-body', nameAr: 'بروتوكولات المخ والصدر والبطن', nameEn: 'Brain, Chest & Abdominal CT Protocols' },
      { slug: 'ct-angiography-3d', nameAr: 'تصوير الشرايين المقطعي وإعادة البناء 3D', nameEn: 'CT Angiography & 3D/MPR Rendering' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-rad-y3-mri-tech',
    nameAr: 'تكنولوجيا الرنين المغناطيسي',
    nameEn: 'Magnetic Resonance Imaging (MRI)',
    yearLevel: 3,
    departmentId: 'radiology_tech',
    icon: '🧲',
    color: 'bg-blue-800',
    description: 'أساسيات الرنين، التتابعات T1/T2/FLAIR/DWI، ملفات التردد، والسلامة المغناطيسية.',
    descriptionEn: 'Spin physics, pulse sequences (SE, GRE, FLAIR, DWI), k-space, coils, and MRI safety zones.',
    chapters: [
      { slug: 'mri-physics-sequences', nameAr: 'فيزياء الرنين وتتابعات النبضات', nameEn: 'T1/T2 Relaxation & Pulse Sequences' },
      { slug: 'mri-protocols', nameAr: 'بروتوكولات المخ والعمود الفقري والمفاصل', nameEn: 'Neuro, Spine & MSK MRI Protocols' },
      { slug: 'mri-safety-artifacts', nameAr: 'أمان الرنين المغناطيسي وتشوهات الصورة', nameEn: 'MRI Safety Zones & Image Artifacts' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-rad-y3-ultrasound',
    nameAr: 'تكنولوجيا الموجات فوق الصوتية والدوبلر',
    nameEn: 'Ultrasound & Doppler Technology',
    yearLevel: 3,
    departmentId: 'radiology_tech',
    icon: '🔊',
    color: 'bg-teal-600',
    description: 'المجسات الصوتية، أوضاع B-mode و Color Doppler، وفحوصات البطن والحوض والأوعية.',
    descriptionEn: 'Transducer physics, B-mode, color/spectral Doppler, abdominal, pelvic, and vascular sonography.',
    chapters: [
      { slug: 'us-physics-transducers', nameAr: 'فيزياء السونار وأنواع المجسات', nameEn: 'Acoustic Physics & Transducers' },
      { slug: 'doppler-principles', nameAr: 'تقنيات الدوبلر الملون والطيفي للأوعية', nameEn: 'Color & Spectral Doppler Principles' },
      { slug: 'abdominal-obgyn-protocols', nameAr: 'بروتوكولات البطن والحوض والسطحي', nameEn: 'Abdominal, Pelvic & Small Parts Scans' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-rad-y3-contrast-procedures',
    nameAr: 'الفحوصات التخصصية والصبغات',
    nameEn: 'Contrast Media & Special Procedures',
    yearLevel: 3,
    departmentId: 'radiology_tech',
    icon: '💉',
    color: 'bg-amber-600',
    description: 'أنواع الصبغات اليودية والجادولينيوم، التنظير الفلوري Fluoroscopy، والوقاية من تفاعلات الصبغة.',
    descriptionEn: 'Iodinated & gadolinium contrast pharmacology, fluoroscopy procedures (IVU, barium), and contrast reactions.',
    chapters: [
      { slug: 'contrast-pharmacology', nameAr: 'خصائص الصبغات وموانع الاستخدام', nameEn: 'Contrast Agents & Nephrotoxicity Prevention' },
      { slug: 'fluoroscopy-gi-gu', nameAr: 'فحوصات التنظير الفلوري للجهاز الهضمي والبولي', nameEn: 'GI Barium Studies, IVU & HSG' },
      { slug: 'anaphylaxis-management', nameAr: 'التعامل الفوري مع حساسية الصبغات', nameEn: 'Contrast Reaction Emergency Protocols' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-rad-y4-nuclear-med',
    nameAr: 'الطب النووي والـ PET-CT',
    nameEn: 'Nuclear Medicine & PET-CT',
    yearLevel: 4,
    departmentId: 'radiology_tech',
    icon: '⚛️',
    color: 'bg-purple-600',
    description: 'كاميرات جاما، النظائر المشعة (Tc-99m, FDG)، وتطبيقات المسح الذري وPET-CT.',
    descriptionEn: 'Gamma cameras, SPECT, PET-CT instrumentation, radiopharmaceuticals (Tc-99m, 18F-FDG), and hot-lab safety.',
    chapters: [
      { slug: 'radiopharmacy-gamma', nameAr: 'النظائر المشعة وكاميرا جاما', nameEn: 'Radiopharmaceuticals & Gamma Cameras' },
      { slug: 'spect-pet-ct', nameAr: 'تقنيات SPECT و PET-CT المدمجة', nameEn: 'SPECT & Hybrid PET-CT Imaging' },
      { slug: 'nuclear-safety', nameAr: 'الحماية الإشعاعية في المعمل الحار', nameEn: 'Hot-Lab Handling & Radiation Safety' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-rad-y4-radiotherapy',
    nameAr: 'تكنولوجيا العلاج الإشعاعي',
    nameEn: 'Radiotherapy Technology & Dosimetry',
    yearLevel: 4,
    departmentId: 'radiology_tech',
    icon: '🎯',
    color: 'bg-rose-600',
    description: 'المعجلات الخطية LINAC، تخطيط العلاج الإشعاعي، وتثبيت المريض ومحاكاة الجلسات.',
    descriptionEn: 'Linear accelerators (LINAC), CT simulation, immobilization devices, IMRT/IGRT, and patient setup.',
    chapters: [
      { slug: 'linac-simulation', nameAr: 'المعجل الخطي ومحاكاة العلاج بالـ CT', nameEn: 'LINAC Components & CT Simulation' },
      { slug: 'treatment-delivery', nameAr: 'تقنيات IMRT و IGRT والعلاج الموضعي', nameEn: '3D-CRT, IMRT, IGRT & Brachytherapy' },
      { slug: 'immobilization-qa', nameAr: 'تثبيت المريض وضبط الجرعات اليومي', nameEn: 'Immobilization & Daily Setup Verification' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-rad-y4-interventional-rad',
    nameAr: 'الأشعة التداخلية والقسطرة',
    nameEn: 'Interventional Radiology Technology',
    yearLevel: 4,
    departmentId: 'radiology_tech',
    icon: '🩺',
    color: 'bg-red-600',
    description: 'تجهيز قاعات القسطرة DSA، القساطر والأسلاك المرشدة، والتعقيم ومراقبة الجرعة.',
    descriptionEn: 'Digital subtraction angiography (DSA), catheters & guidewires, sterile field prep, and C-arm operation.',
    chapters: [
      { slug: 'dsa-c-arm', nameAr: 'أنظمة DSA و C-Arm في القسطرة', nameEn: 'DSA Suite & C-Arm Fluoroscopy' },
      { slug: 'catheters-wires-tools', nameAr: 'القساطر والأسلاك المرشدة والدعامات', nameEn: 'Catheters, Guidewires & Embolization Tools' },
      { slug: 'sterile-patient-monitoring', nameAr: 'التعقيم وحماية الفريق الطبي في التداخلية', nameEn: 'Sterile Technique & Staff Dose Reduction' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-rad-y4-rad-qa',
    nameAr: 'جودة أجهزة الأشعة والسلامة الإشعاعية',
    nameEn: 'Radiology Quality Assurance & Safety',
    yearLevel: 4,
    departmentId: 'radiology_tech',
    icon: '🛡️',
    color: 'bg-slate-700',
    description: 'اختبارات القبول والضبط الدوري لأجهزة الأشعة والـ CT والرنين ومعايير الاعتماد.',
    descriptionEn: 'Acceptance testing, phantom QC for X-ray/CT/MRI, reject analysis, and regulatory compliance.',
    chapters: [
      { slug: 'xray-ct-qc-tests', nameAr: 'اختبارات ضبط الجودة لأجهزة X-Ray و CT', nameEn: 'X-Ray & CT Phantom QC Protocols' },
      { slug: 'mri-us-qc', nameAr: 'ضبط جودة أجهزة الرنين والـ Ultrasound', nameEn: 'MRI & Ultrasound QA Testing' },
      { slug: 'reject-analysis-standards', nameAr: 'تحليل الصور المرفوضة ومعايير السلامة', nameEn: 'Reject Film Analysis & Safety Audits' },
    ],
  }),

  // --------------------------------------------------------------------------
  // القسم 3: تكنولوجيا صناعة تركيبات الأسنان (dental_prosthetics) — الفرق 2، 3، 4
  // --------------------------------------------------------------------------
  makeLotusSubject({
    id: 'lum-den-y2-dental-anatomy',
    nameAr: 'تشريح الأسنان والإطباق',
    nameEn: 'Dental Anatomy & Occlusion',
    yearLevel: 2,
    departmentId: 'dental_prosthetics',
    icon: '🦷',
    color: 'bg-violet-600',
    description: 'التشريح التفصيلي للأسنان الدائمة واللبنية، نحت الشمع، وميكانيكا الإطباق.',
    descriptionEn: 'Morphology of primary and permanent dentition, wax carving, and occlusion biomechanics.',
    chapters: [
      { slug: 'anterior-posterior-teeth', nameAr: 'تشريح الأسنان الأمامية والخلفية', nameEn: 'Incisors, Canines, Premolars & Molars' },
      { slug: 'wax-carving-morphology', nameAr: 'تقنيات النحت الشمعي والأسطح الإطباقية', nameEn: 'Wax Carving & Surface Contours' },
      { slug: 'occlusion-tmj', nameAr: 'مفاهيم الإطباق والعلاقة الفكية', nameEn: 'Occlusion Schemes & Mandibular Movements' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-den-y2-dental-materials-1',
    nameAr: 'علم المواد السنية وتطبيقاتها',
    nameEn: 'Dental Materials Science',
    yearLevel: 2,
    departmentId: 'dental_prosthetics',
    icon: '🧪',
    color: 'bg-indigo-600',
    description: 'الجبس السني، مواد الطبعة، الأكريليك، السبائك المعدنية، والخصائص الفيزيائية والميكانيكية.',
    descriptionEn: 'Gypsum products, impression materials, denture base acrylics, casting alloys, and mechanical properties.',
    chapters: [
      { slug: 'gypsum-impressions', nameAr: 'الجبس السني ومواد أخذ الطبعات', nameEn: 'Gypsum Products & Elastomeric Impressions' },
      { slug: 'polymers-acrylics', nameAr: 'البوليمرات وراتنجات الأكريليك', nameEn: 'Acrylic Resins & Polymerization Cycles' },
      { slug: 'dental-alloys-waxes', nameAr: 'الشموع السنية والسبائك المعدنية', nameEn: 'Dental Waxes & Casting Alloys' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-den-y2-complete-denture-1',
    nameAr: 'التركيبات المتحركة الكاملة (1)',
    nameEn: 'Complete Denture Prosthodontics I',
    yearLevel: 2,
    departmentId: 'dental_prosthetics',
    icon: '😁',
    color: 'bg-fuchsia-600',
    description: 'صب النماذج، الطوابع الخاصة، الارتفاع الشمعي، التركيب على المطبق، ورص الأسنان.',
    descriptionEn: 'Master casts, custom trays, occlusion rims, articulator mounting, and teeth arrangement.',
    chapters: [
      { slug: 'casts-custom-trays', nameAr: 'النماذج الرئيسية والطوابع الفردية', nameEn: 'Master Casts & Custom Trays' },
      { slug: 'articulators-teeth-setup', nameAr: 'المطبقات ورص الأسنان المتوازن', nameEn: 'Articulator Mounting & Teeth Setup' },
      { slug: 'flasking-finishing', nameAr: 'التشميع والطبخ والتشطيب والتلميع', nameEn: 'Flasking, Processing & Polishing' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-den-y2-fixed-prostho-1',
    nameAr: 'التركيبات الثابتة والتيجان والجسور (1)',
    nameEn: 'Fixed Prosthodontics I (Crowns & Bridges)',
    yearLevel: 2,
    departmentId: 'dental_prosthetics',
    icon: '👑',
    color: 'bg-purple-600',
    description: 'إعداد نماذج الـ Die، التشميع الدقيق للتيجان والجسور، وقنوات الصب والسبك المعدني.',
    descriptionEn: 'Working casts & removable dies, wax pattern fabrication, spruing, investing, and metal casting.',
    chapters: [
      { slug: 'die-preparation', nameAr: 'تجهيز الداي والفواصل وعزل السطح', nameEn: 'Die Systems, Trimming & Die Spacer' },
      { slug: 'wax-pattern-spruing', nameAr: 'بناء الشمع للتيجان والجسور وقنوات الصب', nameEn: 'Wax Coping Fabrication & Spruing' },
      { slug: 'investing-casting', nameAr: 'الاستثمار المعدني والسبك وإزالة الأكسدة', nameEn: 'Investing, Burnout & Casting Defects' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-den-y3-partial-denture',
    nameAr: 'التركيبات الجزئية المتحركة والمسبوكات',
    nameEn: 'Removable Partial Dentures & Casting',
    yearLevel: 3,
    departmentId: 'dental_prosthetics',
    icon: '⚙️',
    color: 'bg-violet-700',
    description: 'تصنيف كينيدي، استخدام جهاز المساح Surveyor، وتصميم هياكل الكوبالت كروم.',
    descriptionEn: 'Kennedy classification, dental surveying, blockout/duplication, and Co-Cr RPD framework design.',
    chapters: [
      { slug: 'kennedy-surveying', nameAr: 'تصنيف كينيدي وتخطيط النموذج بالـ Surveyor', nameEn: 'Kennedy Classification & Surveying' },
      { slug: 'rpd-components', nameAr: 'تصميم المشابك والوصلات الكبرى والصغرى', nameEn: 'Major/Minor Connectors & Clasps' },
      { slug: 'co-cr-casting', nameAr: 'صب هياكل الكوبالت كروم والتشطيب', nameEn: 'Refractory Casts & Co-Cr Casting' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-den-y3-dental-ceramics',
    nameAr: 'الخزف السني وتقنيات التجميل',
    nameEn: 'Dental Ceramics & Esthetics',
    yearLevel: 3,
    departmentId: 'dental_prosthetics',
    icon: '✨',
    color: 'bg-pink-600',
    description: 'علم الألوان والضوء، بناء الخزف على المعدن PFM، والايماكس والزيركونيا التجميلية.',
    descriptionEn: 'Shade matching & color science, PFM layering, lithium disilicate (E-max), and zirconia ceramics.',
    chapters: [
      { slug: 'color-shade-science', nameAr: 'علم الألوان ومطابقة درجات الأسنان', nameEn: 'Color Science & Shade Selection' },
      { slug: 'pfm-layering-firing', nameAr: 'بناء وحرق البورسلين على المعدن', nameEn: 'PFM Opaquing, Layering & Firing' },
      { slug: 'all-ceramic-veneers', nameAr: 'التركيبات الخزفية الكاملة والعدسات', nameEn: 'All-Ceramic Crowns & Laminate Veneers' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-den-y3-fixed-prostho-2',
    nameAr: 'التركيبات الثابتة المتقدمة (2)',
    nameEn: 'Advanced Fixed Prosthodontics II',
    yearLevel: 3,
    departmentId: 'dental_prosthetics',
    icon: '🛠️',
    color: 'bg-indigo-700',
    description: 'الأوتاد والقلوب المعدنية، الجسور الممتدة، والملحقات الدقيقة Precision Attachments.',
    descriptionEn: 'Post-and-core patterns, long-span bridges, soldering/laser welding, and precision attachments.',
    chapters: [
      { slug: 'post-core-patterns', nameAr: 'تصنيع الأوتاد والقلوب السنية', nameEn: 'Cast & Fiber Post-and-Core Systems' },
      { slug: 'bridges-soldering', nameAr: 'الجسور المتعددة واللحام بالليزر', nameEn: 'Multi-Unit Bridges & Laser Welding' },
      { slug: 'precision-attachments', nameAr: 'الملحقات الدقيقة والتركيبات المشتركة', nameEn: 'Precision Attachments & Hybrid Cases' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-den-y3-ortho-appliances',
    nameAr: 'أجهزة تقويم الأسنان المعملية',
    nameEn: 'Orthodontic Lab Appliances',
    yearLevel: 3,
    departmentId: 'dental_prosthetics',
    icon: '📏',
    color: 'bg-cyan-600',
    description: 'ثني الأسلاك المعدنية، المثبتات المتحركة والثابتة، وأجهزة توسيع الفك وحفظ المسافة.',
    descriptionEn: 'Wire bending, Hawley retainers, space maintainers, clear aligners, and functional appliances.',
    chapters: [
      { slug: 'wire-bending-clasps', nameAr: 'مهارات ثني الأسلاك ومشابك آدمز', nameEn: 'Wire Bending & Adams Clasps' },
      { slug: 'retainers-expanders', nameAr: 'المثبتات التقويمية وأجهزة التوسيع', nameEn: 'Hawley Retainers & Palatal Expanders' },
      { slug: 'thermoforming-aligners', nameAr: 'التشكيل الحراري والقوالب الشفافة', nameEn: 'Thermoforming & Clear Aligners' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-den-y4-cad-cam',
    nameAr: 'التصميم والتصنيع الرقمي للأسنان',
    nameEn: 'Digital Dentistry & CAD/CAM',
    yearLevel: 4,
    departmentId: 'dental_prosthetics',
    icon: '🖥️',
    color: 'bg-sky-600',
    description: 'الماسحات الضوئية داخل الفم والمعمل، برامج Exocad، وماكينات التفريز والطباعة ثلاثية الأبعاد.',
    descriptionEn: 'Intraoral & desktop 3D scanning, CAD design software, 5-axis milling, and 3D resin/metal printing.',
    chapters: [
      { slug: '3d-scanning-stl', nameAr: 'المسح الرقمي ثلاثي الأبعاد وملفات STL', nameEn: '3D Optical Scanning & STL Preparation' },
      { slug: 'cad-design-workflow', nameAr: 'التصميم الرقمي للتيجان والابتسامة DSD', nameEn: 'CAD Crown/Bridge Design & Digital Smile' },
      { slug: 'cam-milling-3dprint', nameAr: 'التفريز الرقمي والطباعة ثلاثية الأبعاد', nameEn: '5-Axis Milling & 3D Printing Workflows' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-den-y4-implant-prostho',
    nameAr: 'تركيبات زراعة الأسنان',
    nameEn: 'Implant-Supported Prosthetics',
    yearLevel: 4,
    departmentId: 'dental_prosthetics',
    icon: '🔩',
    color: 'bg-teal-600',
    description: 'الأدلة الجراحية، الدعامات المخصصة Ti-Base، التركيبات المثبتة بالبراغي، والأطقم المحمولة على زرعات.',
    descriptionEn: 'Surgical guides, scan bodies, custom Ti-Base abutments, screw-retained crowns, and All-on-4 overdentures.',
    chapters: [
      { slug: 'implant-components-guides', nameAr: 'مكونات الزرعات والأدلة الجراحية الرقمية', nameEn: 'Implant Analogs, Scan Bodies & Surgical Guides' },
      { slug: 'custom-abutments-crowns', nameAr: 'الدعامات المخصصة والتركيبات المفردة', nameEn: 'Custom Abutments & Screw-Retained Crowns' },
      { slug: 'full-arch-overdentures', nameAr: 'التركيبات الكاملة المحمولة على زرعات', nameEn: 'All-on-4 / Bar & Locator Overdentures' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-den-y4-maxillofacial',
    nameAr: 'الاستعاضة الوجهية والفكية',
    nameEn: 'Maxillofacial Prosthetics',
    yearLevel: 4,
    departmentId: 'dental_prosthetics',
    icon: '🛡️',
    color: 'bg-emerald-700',
    description: 'السدادات الفكية Obturators، الاستعاضة الوجهية بالسيليكون الطبي، وأجهزة انقطاع النفس النومي.',
    descriptionEn: 'Palatal obturators, maxillofacial medical silicones, ocular/auricular prostheses, and sleep splints.',
    chapters: [
      { slug: 'intraoral-obturators', nameAr: 'السدادات الحنكية والفكية', nameEn: 'Maxillary Obturators & Speech Aids' },
      { slug: 'extraoral-silicones', nameAr: 'مواد السيليكون الطبي والتلوين الوجهي', nameEn: 'Maxillofacial Silicones & Intrinsic Coloring' },
      { slug: 'splints-nightguards', nameAr: 'جبائر المفصل الصدغي وواقيات الأسنان', nameEn: 'Occlusal Splints & Mouthguards' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-den-y4-dental-lab-qa',
    nameAr: 'إدارة معامل الأسنان ومكافحة العدوى',
    nameEn: 'Dental Lab Management & Quality Control',
    yearLevel: 4,
    departmentId: 'dental_prosthetics',
    icon: '📋',
    color: 'bg-slate-700',
    description: 'تعقيم الطبعات والتركيبات، السلامة الكيميائية بالمعمل، تقييم الدقة الحافية، وإدارة المعامل.',
    descriptionEn: 'Impression disinfection, lab biosafety, marginal fit inspection, communication with dentists, and lab QA.',
    chapters: [
      { slug: 'lab-infection-control', nameAr: 'بروتوكولات مكافحة العدوى بالمعمل السني', nameEn: 'Impression Disinfection & Lab Biosafety' },
      { slug: 'marginal-fit-qc', nameAr: 'ضبط جودة التركيبات والدقة الحافية', nameEn: 'Marginal Fit, Occlusal Checks & QA' },
      { slug: 'lab-operations', nameAr: 'إدارة معامل الأسنان وتسعير الخامات', nameEn: 'Lab Workflow, Scheduling & Costing' },
    ],
  }),

  // --------------------------------------------------------------------------
  // القسم 4: تكنولوجيا الأجهزة الطبية الحيوية (biomedical_equip) — الفرق 2، 3، 4
  // --------------------------------------------------------------------------
  makeLotusSubject({
    id: 'lum-bio-y2-electronics',
    nameAr: 'الإلكترونيات الطبية والدوائر الحيوية',
    nameEn: 'Medical Electronics & Circuits',
    yearLevel: 2,
    departmentId: 'biomedical_equip',
    icon: '⚡',
    color: 'bg-amber-600',
    description: 'الدوائر التناظرية والرقمية، مكبرات العمليات Op-Amps، مضخمات الإشارات الحيوية، ومصادر القدرة الطبية.',
    descriptionEn: 'Analog/digital circuits, instrumentation op-amps, biopotential filtering, and medical power supplies.',
    chapters: [
      { slug: 'analog-opamps', nameAr: 'مكبرات العمليات وتطبيقاتها الطبية', nameEn: 'Op-Amps & Instrumentation Amplifiers' },
      { slug: 'digital-logic-circuits', nameAr: 'الدوائر المنطقية والمحولات ADC/DAC', nameEn: 'Digital Logic & ADC/DAC Converters' },
      { slug: 'medical-power-isolation', nameAr: 'دوائر القدرة والعزل الطبي', nameEn: 'Medical Power Supplies & Isolation' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-bio-y2-sensors-transducers',
    nameAr: 'المجسات والمحولات الحيوية',
    nameEn: 'Biomedical Sensors & Transducers',
    yearLevel: 2,
    departmentId: 'biomedical_equip',
    icon: '📡',
    color: 'bg-orange-600',
    description: 'الأقطاب الحيوية، مجسات الضغط والحرارة والتدفق، ومجسات التأكسج النبضي SpO2.',
    descriptionEn: 'Biopotential electrodes, pressure/temperature/flow transducers, strain gauges, and optical SpO2 sensors.',
    chapters: [
      { slug: 'electrodes-interface', nameAr: 'الأقطاب الحيوية وتأثير التلامس مع الجلد', nameEn: 'Ag/AgCl Electrodes & Skin Impedance' },
      { slug: 'pressure-flow-temp', nameAr: 'مجسات الضغط والتدفق والحرارة', nameEn: 'Pressure, Flow & Temperature Transducers' },
      { slug: 'optical-chemical-sensors', nameAr: 'المجسات الضوئية والكيميائية الحيوية', nameEn: 'Pulse Oximetry & Biosensors' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-bio-y2-anatomy-phys-eng',
    nameAr: 'الهندسة الفسيولوجية وتكامل الأنظمة',
    nameEn: 'Physiological Systems for Engineers',
    yearLevel: 2,
    departmentId: 'biomedical_equip',
    icon: '🫀',
    color: 'bg-rose-600',
    description: 'نمذجة الأجهزة الفسيولوجية (القلب، التنفس، الكلى، الأعصاب) لربطها بمواصفات الأجهزة الطبية.',
    descriptionEn: 'Engineering modeling of cardiovascular, respiratory, renal, and neural systems for medical instrumentation.',
    chapters: [
      { slug: 'cardio-fluid-modeling', nameAr: 'النمذجة الهندسية للقلب والدورة الدموية', nameEn: 'Cardiovascular Hemodynamic Modeling' },
      { slug: 'respiratory-mechanics', nameAr: 'ميكانيكا التنفس وحجم الرئة الهندسي', nameEn: 'Lung Mechanics & Ventilatory Modeling' },
      { slug: 'neural-renal-systems', nameAr: 'الإشارات العصبية ونمذجة النقل الكلوي', nameEn: 'Action Potentials & Renal Clearance Models' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-bio-y2-diag-devices-1',
    nameAr: 'أجهزة القياس والتشخيص الحيوي (ECG/EEG/BP)',
    nameEn: 'Diagnostic Monitoring Devices I',
    yearLevel: 2,
    departmentId: 'biomedical_equip',
    icon: '📈',
    color: 'bg-emerald-600',
    description: 'أجهزة تخطيط القلب ECG، تخطيط المخ والعضلات، ومراقبة العلامات الحيوية Patient Monitors.',
    descriptionEn: 'ECG/EEG/EMG machines, NIBP/IBP monitoring, bedside patient monitors, and alarm algorithms.',
    chapters: [
      { slug: 'ecg-circuitry', nameAr: 'أجهزة رسم القلب ECG وتقليل الضوضاء', nameEn: '12-Lead ECG Architecture & CMRR Filtering' },
      { slug: 'eeg-emg-systems', nameAr: 'أجهزة رسم المخ EEG ورسم العضلات EMG', nameEn: 'EEG & EMG Acquisition Systems' },
      { slug: 'patient-monitors', nameAr: 'أجهزة مونيتور المريض وضغط الدم غير التداخلي', nameEn: 'Multiparameter Patient Monitors & NIBP' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-bio-y3-icu-life-support',
    nameAr: 'أجهزة العناية المركزة والتنفس الصناعي',
    nameEn: 'ICU, Ventilators & Life Support Systems',
    yearLevel: 3,
    departmentId: 'biomedical_equip',
    icon: '🫁',
    color: 'bg-sky-600',
    description: 'أجهزة التنفس الصناعي، أجهزة الصدمات الكهربائية Defibrillators، ومضخات المحاليل والحقن.',
    descriptionEn: 'Mechanical ventilators, biphasic defibrillators, infusion/syringe pumps, and neonatal incubators.',
    chapters: [
      { slug: 'mechanical-ventilators', nameAr: 'أجهزة التنفس الصناعي وصمامات التحكم', nameEn: 'Ventilator Pneumatics, Modes & Sensors' },
      { slug: 'defibrillators-pacemakers', nameAr: 'أجهزة الصدمات الكهربائية ومنظمات القلب', nameEn: 'Defibrillators & External Pacemakers' },
      { slug: 'infusion-incubators', nameAr: 'مضخات المحاليل وحضانات حديثي الولادة', nameEn: 'Infusion Pumps & Neonatal Incubators' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-bio-y3-imaging-equip',
    nameAr: 'هندسة وصيانة أجهزة التصوير الطبي',
    nameEn: 'Medical Imaging Equipment Engineering',
    yearLevel: 3,
    departmentId: 'biomedical_equip',
    icon: '🩻',
    color: 'bg-indigo-600',
    description: 'مولدات الجهد العالي للأشعة، أجهزة المقطعية CT، مبردات الهيليوم للرنين MRI، ومجسات السونار.',
    descriptionEn: 'High-voltage X-ray generators, CT slip-ring/gantry, MRI cryogenics & gradients, and ultrasound beamformers.',
    chapters: [
      { slug: 'xray-ct-hardware', nameAr: 'دوائر الجهد العالي وأعطال X-Ray و CT', nameEn: 'HV Generators, Anodes & CT Gantry Systems' },
      { slug: 'mri-cryogenics-rf', nameAr: 'أنظمة التبريد بالهيليوم ومضخمات الرنين MRI', nameEn: 'MRI Superconducting Magnets & RF Coils' },
      { slug: 'ultrasound-maintenance', nameAr: 'هندسة أجهزة السونار وفحص المجسات', nameEn: 'Ultrasound Beamformers & Probe Testing' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-bio-y3-lab-dialysis-equip',
    nameAr: 'أجهزة المختبرات والغسيل الكلوي',
    nameEn: 'Clinical Lab & Hemodialysis Equipment',
    yearLevel: 3,
    departmentId: 'biomedical_equip',
    icon: '🧪',
    color: 'bg-teal-600',
    description: 'ماكينات الغسيل الكلوي ومحطات معالجة المياه RO، وأجهزة التحاليل الآلية والسنترفيوج.',
    descriptionEn: 'Hemodialysis hydraulics/conductance, RO water treatment plants, spectrophotometers, and automated analyzers.',
    chapters: [
      { slug: 'hemodialysis-machines', nameAr: 'ماكينات الغسيل الكلوي والدوائر الهيدروليكية', nameEn: 'Hemodialysis Hydraulics, Ultrafiltration & Alarms' },
      { slug: 'ro-water-treatment', nameAr: 'محطات معالجة المياه RO لوحدات الكلى', nameEn: 'RO Water Purification Systems' },
      { slug: 'clinical-lab-analyzers', nameAr: 'أجهزة التحاليل الكيميائية والدموية الآلية', nameEn: 'Automated Chemistry, CBC & PCR Analyzers' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-bio-y3-microcontrollers',
    nameAr: 'المتحكمات الدقيقة والأنظمة المدمجة الطبية',
    nameEn: 'Medical Embedded Systems & Signal Processing',
    yearLevel: 3,
    departmentId: 'biomedical_equip',
    icon: '💻',
    color: 'bg-purple-600',
    description: 'المعالجات الدقيقة في الأجهزة الطبية، معالجة الإشارات الرقمية DSP، وشبكات المستشفيات HL7/DICOM.',
    descriptionEn: 'Microcontrollers in medical devices, digital filtering of ECG/PPG, and HL7/DICOM device connectivity.',
    chapters: [
      { slug: 'embedded-medical-mcu', nameAr: 'المتحكمات الدقيقة والمشغلات الطبية', nameEn: 'Microcontrollers & Real-Time Firmware' },
      { slug: 'biomedical-dsp', nameAr: 'معالجة الإشارات الحيوية والمرشحات الرقمية', nameEn: 'Digital Filtering & Feature Extraction' },
      { slug: 'hl7-iot-telemetry', nameAr: 'اتصال الأجهزة الطبية بشبكات المستشفى', nameEn: 'HL7/FHIR & Medical Telemetry' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-bio-y4-or-surgical-equip',
    nameAr: 'أجهزة غرف العمليات والتعقيم والتخدير',
    nameEn: 'Operating Room, Anesthesia & Sterilization Equip',
    yearLevel: 4,
    departmentId: 'biomedical_equip',
    icon: '🏥',
    color: 'bg-red-600',
    description: 'ماكينات التخدير، أجهزة الكي الكهربائي ESU، أجهزة التعقيم بالبخار Autoclave، وكشافات العمليات.',
    descriptionEn: 'Anesthesia workstations, electrosurgical units (ESU), steam autoclaves, and OR surgical lights/tables.',
    chapters: [
      { slug: 'anesthesia-workstations', nameAr: 'ماكينات التخدير والمبخرات ومراقبة الغازات', nameEn: 'Anesthesia Machines, Vaporizers & Scavenging' },
      { slug: 'esu-lasers', nameAr: 'أجهزة الجراحة الكهربائية ESU والليزر الطبي', nameEn: 'Electrosurgical Units (ESU) & Medical Lasers' },
      { slug: 'autoclaves-sterilization', nameAr: 'أجهزة التعقيم بالبخار والبلازما CSSD', nameEn: 'Steam Autoclaves & Sterilization CSSD' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-bio-y4-maintenance-calib',
    nameAr: 'الصيانة الوقائية ومعايرة الأجهزة الطبية',
    nameEn: 'Preventive Maintenance & Calibration',
    yearLevel: 4,
    departmentId: 'biomedical_equip',
    icon: '🔧',
    color: 'bg-amber-700',
    description: 'أجهزة المحاكاة والاختبار (Fluke)، تتبع الأعطال Troubleshooting، وبرامج الصيانة الوقائية PPM.',
    descriptionEn: 'Patient simulators & analyzers, systematic fault troubleshooting, and preventive maintenance (PPM) schedules.',
    chapters: [
      { slug: 'test-simulators-analyzers', nameAr: 'أجهزة المعايرة والمحاكاة الطبية', nameEn: 'Biomedical Simulators & Flow/Defib Analyzers' },
      { slug: 'troubleshooting-methodology', nameAr: 'منهجية تتبع الأعطال وتبديل الوحدات', nameEn: 'Systematic Fault Troubleshooting' },
      { slug: 'ppm-calibration-logs', nameAr: 'جداول الصيانة الوقائية وشهادات المعايرة', nameEn: 'PPM Scheduling & Calibration Traceability' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-bio-y4-electrical-safety',
    nameAr: 'السلامة الكهربائية ومعايير الجودة الطبية',
    nameEn: 'Hospital Electrical Safety & IEC Standards',
    yearLevel: 4,
    departmentId: 'biomedical_equip',
    icon: '🛡️',
    color: 'bg-cyan-700',
    description: 'الصدمة الدقيقة والكبيرة، قياس تيار التسرب، المعيار الدولي IEC 60601، وأنظمة العزل IT.',
    descriptionEn: 'Macroshock vs microshock, leakage current testing, IEC 60601-1/62353, and isolated power systems.',
    chapters: [
      { slug: 'macro-microshock', nameAr: 'فيزيولوجيا الصدمة الكهربائية وحماية القلب', nameEn: 'Macroshock, Microshock & Grounding' },
      { slug: 'iec-60601-testing', nameAr: 'اختبارات الأمان الكهربائي IEC 60601 / 62353', nameEn: 'IEC 60601 & Leakage Current Analyzers' },
      { slug: 'hospital-gas-isolated-power', nameAr: 'أنظمة الطاقة المعزولة وشبكات الغازات الطبية', nameEn: 'Isolated Power Panels & Medical Gas Safety' },
    ],
  }),
  makeLotusSubject({
    id: 'lum-bio-y4-biomed-mgmt',
    nameAr: 'إدارة الهندسة الإكلينيكية بالمستشفيات',
    nameEn: 'Clinical Engineering & Healthcare Technology Mgmt',
    yearLevel: 4,
    departmentId: 'biomedical_equip',
    icon: '📊',
    color: 'bg-slate-700',
    description: 'نظم إدارة الصيانة CMMS، المواصفات الفنية للشراء والمناقصات، وإدارة المخاطر واستبدال الأجهزة.',
    descriptionEn: 'CMMS asset lifecycle, technical procurement specs, vendor evaluation, and risk-based maintenance.',
    chapters: [
      { slug: 'cmms-lifecycle', nameAr: 'إدارة أصول المستشفى ونظم CMMS', nameEn: 'Medical Asset Inventory & CMMS Systems' },
      { slug: 'procurement-tenders', nameAr: 'إعداد كراسات الشروط والاستلام الفني', nameEn: 'Technical Specifications & Acceptance' },
      { slug: 'risk-fda-recall', nameAr: 'إدارة المخاطر وتنبيهات السلامة والاستدعاءات', nameEn: 'Risk Assessment, Recalls & JCI/GAHAR' },
    ],
  }),
];

// ----------------------------------------------------------------------------
// دوال مساعدة لكلية تكنولوجيا العلوم الصحية التطبيقية — جامعة اللوتس (LUM)
// ----------------------------------------------------------------------------

export function isLotusUniversity(universityNameOrId?: string | null): boolean {
  if (!universityNameOrId || typeof universityNameOrId !== 'string') return false;
  const q = universityNameOrId.trim().toLowerCase();
  return (
    q.includes('لوتس') ||
    q.includes('lotus') ||
    q === LOTUS_UNIVERSITY_ID ||
    q.includes('العلوم الصحية التطبيقية')
  );
}

export function isLotusSubjectId(subjectId?: string | null): boolean {
  if (!subjectId) return false;
  return LOTUS_CURRICULUM_SUBJECTS.some((s) => s.id === subjectId) || subjectId.startsWith('lum-');
}

export function getLotusDepartmentById(id?: string | null): LotusDepartmentInfo | undefined {
  if (!id) return undefined;
  return LOTUS_DEPARTMENTS.find((d) => d.id === id);
}

export function isValidLotusDepartment(id: unknown): id is LotusDepartmentId {
  return (
    typeof id === 'string' &&
    LOTUS_DEPARTMENTS.some((d) => d.id === id)
  );
}

export function isActiveLotusDepartment(id: unknown): id is LotusDepartmentId {
  return (
    typeof id === 'string' &&
    ACTIVE_LOTUS_DEPARTMENT_IDS.includes(id as LotusDepartmentId)
  );
}

export const isLotusDepartmentId = isValidLotusDepartment;

export const LOTUS_YEARS: Array<{
  year: LotusYearLevel;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
}> = LOTUS_VALID_YEARS.map((year) => ({
  year,
  titleAr: LOTUS_YEAR_SUMMARIES[year].titleAr,
  titleEn: LOTUS_YEAR_SUMMARIES[year].titleEn,
  subtitleAr: LOTUS_YEAR_SUMMARIES[year].summaryAr,
  subtitleEn: LOTUS_YEAR_SUMMARIES[year].summaryEn,
}));

export function normalizeLotusYearLevel(value: unknown): LotusYearLevel | undefined {
  let parsed: number | undefined;
  if (typeof value === 'number' && Number.isInteger(value)) {
    parsed = value;
  } else if (typeof value === 'string' && /^[1-4]$/.test(value.trim())) {
    parsed = Number.parseInt(value.trim(), 10);
  }
  if (parsed && parsed >= 1 && parsed <= 4) {
    return parsed as LotusYearLevel;
  }
  return undefined;
}

export function formatLotusYearLabel(
  level: number | string | undefined | null,
  language: 'ar' | 'en' = 'ar',
  short = false
): string {
  const yr = normalizeLotusYearLevel(level) || 1;
  const info = LOTUS_YEAR_SUMMARIES[yr];
  if (language === 'ar') {
    if (short) return info.shortAr;
    const names: Record<LotusYearLevel, string> = {
      1: 'الفرقة الأولى — الساعات المعتمدة',
      2: 'الفرقة الثانية — الساعات المعتمدة',
      3: 'الفرقة الثالثة — الساعات المعتمدة',
      4: 'الفرقة الرابعة — الساعات المعتمدة',
    };
    return names[yr];
  }
  return short ? info.shortEn : `Year ${yr} — Credit Hours`;
}

/**
 * Returns Lotus Applied Health subjects filtered by optional department & year.
 * Year 1 is foundational shared across all 4 departments.
 * Years 2..4 belong to each specific department.
 */
export function getLotusSubjectsFor(
  departmentId?: LotusDepartmentId | 'all' | null,
  yearLevel?: number | null
): Subject[] {
  return LOTUS_CURRICULUM_SUBJECTS.filter((sub) => {
    if (yearLevel && yearLevel >= 1 && yearLevel <= 4 && sub.yearLevel !== yearLevel) {
      return false;
    }
    if (!departmentId || departmentId === 'all') {
      return true;
    }
    if (sub.yearLevel === 1 || sub.departmentId === 'shared') {
      return true;
    }
    return sub.departmentId === departmentId;
  });
}
