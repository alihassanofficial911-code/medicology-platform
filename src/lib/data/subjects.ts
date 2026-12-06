import { Subject, YearInfo, University, YearLevel, FacultyType } from '../types';
import { UNIVERSITY_CURRICULA } from './universityCurricula';
import { LOTUS_CURRICULUM_SUBJECTS, isLotusSubjectId } from './lotusAppliedHealth';

// ============================================
// الجامعات المصرية (نظام 5+2 المعتمد)
// ============================================
export const universities: University[] = UNIVERSITY_CURRICULA.filter((u) => u.id !== 'other').map((u) => ({
  id: u.id,
  nameAr: u.nameAr,
  nameEn: u.nameEn,
}));

// ============================================
// السنوات الدراسية ومسار الامتياز (نظام 5+2: 5 سنوات دراسية + سنتين امتياز)
// ============================================
export const years: YearInfo[] = [
  {
    level: 1,
    nameAr: 'الفرقة الأولى',
    nameEn: 'Year 1 (Foundations & Basic Modules)',
    shortNameAr: 'الفرقة 1',
    shortNameEn: 'Year 1',
    subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
  },
  {
    level: 2,
    nameAr: 'الفرقة الثانية',
    nameEn: 'Year 2 (Integrated Organ Modules)',
    shortNameAr: 'الفرقة 2',
    shortNameEn: 'Year 2',
    subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
  },
  {
    level: 3,
    nameAr: 'الفرقة الثالثة',
    nameEn: 'Year 3 (Transitional & Special Clinical)',
    shortNameAr: 'الفرقة 3',
    shortNameEn: 'Year 3',
    subjects: ['community-medicine', 'forensic-toxicology', 'ophthalmology', 'ent'],
  },
  {
    level: 4,
    nameAr: 'الفرقة الرابعة',
    nameEn: 'Year 4 (Pediatrics & OB/GYN)',
    shortNameAr: 'الفرقة 4',
    shortNameEn: 'Year 4',
    subjects: ['pediatrics', 'obgyn'],
  },
  {
    level: 5,
    nameAr: 'الفرقة الخامسة',
    nameEn: 'Year 5 (Internal Medicine & General Surgery)',
    shortNameAr: 'الفرقة 5',
    shortNameEn: 'Year 5',
    subjects: ['internal-medicine', 'general-surgery'],
  },
  {
    level: 6,
    nameAr: 'الامتياز وEMLE (5+2)',
    nameEn: 'Internship & EMLE (5+2)',
    shortNameAr: 'الامتياز (5+2)',
    shortNameEn: 'Internship / EMLE',
    isInternship: true,
    subjects: [
      'internal-medicine',
      'general-surgery',
      'pediatrics',
      'obgyn',
      'ophthalmology',
      'ent',
      'forensic-toxicology',
      'community-medicine',
    ],
  },
];

/**
 * Checks whether a Full Academic Year subscription (`yearly_year` pass) covers a given subject.
 * Preserves 100% backward compatibility for existing `year_level = 6` passes (Internship / EMLE & legacy Year 6).
 */
export function doesYearPassCoverSubject(
  passYearLevel: number | undefined | null,
  subjectId: string,
  subjectYearLevel?: number | null,
  subscriberFacultyType?: FacultyType | null
): boolean {
  if (!passYearLevel) return false;
  const targetIsLotus = isLotusSubjectId(subjectId);

  // Enforce strict track isolation between Medicine (5+2) and Lotus Applied Health passes
  if (subscriberFacultyType === 'medicine' && targetIsLotus) {
    return false;
  }
  if (subscriberFacultyType === 'applied_health_lotus' && !targetIsLotus) {
    return false;
  }

  if (targetIsLotus) {
    const lotusSub = LOTUS_CURRICULUM_SUBJECTS.find((s) => s.id === subjectId);
    const effectiveYear = subjectYearLevel || lotusSub?.yearLevel;
    return Boolean(effectiveYear && passYearLevel === effectiveYear);
  }
  if (subjectYearLevel && passYearLevel === subjectYearLevel) return true;
  const yearEntry = years.find((y) => y.level === (passYearLevel as YearLevel));
  if (yearEntry && yearEntry.subjects.includes(subjectId)) return true;
  return false;
}

const SUBJECT_SHORT_LABELS: Record<string, { ar: string; en: string }> = {
  anatomy: { ar: 'التشريح', en: 'Anatomy' },
  physiology: { ar: 'الفسيولوجيا', en: 'Physiology' },
  biochemistry: { ar: 'الكيمياء الحيوية', en: 'Biochemistry' },
  histology: { ar: 'الهستولوجي', en: 'Histology' },
  pathology: { ar: 'الباثولوجي', en: 'Pathology' },
  pharmacology: { ar: 'الفارماكولوجي', en: 'Pharmacology' },
  microbiology: { ar: 'الميكروبيولوجي', en: 'Microbiology' },
  parasitology: { ar: 'الطفيليات', en: 'Parasitology' },
  'community-medicine': { ar: 'طب المجتمع', en: 'Community' },
  'forensic-toxicology': { ar: 'الشرعي والسموم', en: 'Forensics' },
  ophthalmology: { ar: 'الرمد', en: 'Ophthalmology' },
  ent: { ar: 'الأنف والأذن', en: 'ENT' },
  pediatrics: { ar: 'الأطفال', en: 'Pediatrics' },
  obgyn: { ar: 'النساء والتوليد', en: 'OB/GYN' },
  'internal-medicine': { ar: 'الباطنة', en: 'Internal Med' },
  'general-surgery': { ar: 'الجراحة', en: 'Surgery' },
};

/**
 * Returns a concise, unambiguous badge label for a medical subject in AR or EN.
 */
export function getSubjectShortLabel(
  subject: Pick<Subject, 'id' | 'nameAr' | 'nameEn'>,
  language: 'ar' | 'en'
): string {
  const mapped = SUBJECT_SHORT_LABELS[subject.id];
  if (mapped) return language === 'ar' ? mapped.ar : mapped.en;
  return language === 'ar' ? subject.nameAr : subject.nameEn;
}

// ============================================
// قائمة جميع المواد الطبية الـ 16
// ============================================
export const subjects: Subject[] = [
  // --- YEAR 1 ---
  {
    id: 'anatomy',
    nameAr: 'التشريح البشري',
    nameEn: 'Human Anatomy',
    yearLevel: 1,
    icon: '🦴',
    color: 'bg-blue-500',
    description: 'دراسة التراكيب التشريحية والأعضاء والعضلات والأوعية والأعصاب',
    descriptionEn: 'Comprehensive study of gross anatomy, musculoskeletal structures, neuroanatomy, thorax, abdomen, and pelvis.',
    chapters: [
      { id: 'upper-limb', nameAr: 'الطرف العلوي (Upper Limb)', nameEn: 'Upper Limb', subjectId: 'anatomy', order: 1 },
      { id: 'lower-limb', nameAr: 'الطرف السفلي (Lower Limb)', nameEn: 'Lower Limb', subjectId: 'anatomy', order: 2 },
      { id: 'thorax', nameAr: 'الصدر والمنصف (Thorax & Mediastinum)', nameEn: 'Thorax & Mediastinum', subjectId: 'anatomy', order: 3 },
      { id: 'abdomen', nameAr: 'البطن وجدار البطن (Abdomen)', nameEn: 'Abdomen & Abdominal Wall', subjectId: 'anatomy', order: 4 },
      { id: 'pelvis', nameAr: 'الحوض والعجان (Pelvis & Perineum)', nameEn: 'Pelvis & Perineum', subjectId: 'anatomy', order: 5 },
      { id: 'head-neck', nameAr: 'الرأس والرقبة (Head & Neck)', nameEn: 'Head & Neck', subjectId: 'anatomy', order: 6 },
      { id: 'neuroanatomy', nameAr: 'تشريح الجهاز العصبي (Neuroanatomy)', nameEn: 'Neuroanatomy', subjectId: 'anatomy', order: 7 },
    ],
  },
  {
    id: 'physiology',
    nameAr: 'علم وظائف الأعضاء',
    nameEn: 'Medical Physiology',
    yearLevel: 1,
    icon: '🫀',
    color: 'bg-red-500',
    description: 'دراسة آليات عمل أجهزة الجسم والتوازن الداخلي والوظائف الحيوية',
    descriptionEn: 'Functional mechanisms of human organ systems, cellular homeostasis, neuro-muscular, cardiovascular, and renal physiology.',
    chapters: [
      { id: 'general-nerve-muscle', nameAr: 'فسيولوجيا الأعصاب والعضلات (Nerve & Muscle)', nameEn: 'Nerve & Muscle Physiology', subjectId: 'physiology', order: 1 },
      { id: 'blood', nameAr: 'فسيولوجيا الدم (Blood Physiology)', nameEn: 'Blood Physiology', subjectId: 'physiology', order: 2 },
      { id: 'autonomic-ns', nameAr: 'الجهاز العصبي الذاتي (Autonomic NS)', nameEn: 'Autonomic Nervous System', subjectId: 'physiology', order: 3 },
      { id: 'cvs-physiology', nameAr: 'فسيولوجيا القلب والأوعية (CVS Physiology)', nameEn: 'Cardiovascular Physiology', subjectId: 'physiology', order: 4 },
      { id: 'respiratory-physiology', nameAr: 'فسيولوجيا التنفس (Respiratory Physiology)', nameEn: 'Respiratory Physiology', subjectId: 'physiology', order: 5 },
      { id: 'renal-physiology', nameAr: 'فسيولوجيا الكلى (Renal Physiology)', nameEn: 'Renal & Acid-Base Physiology', subjectId: 'physiology', order: 6 },
      { id: 'endocrine-physiology', nameAr: 'الغدد والتكاثر (Endocrine & Reproduction)', nameEn: 'Endocrine & Reproductive', subjectId: 'physiology', order: 7 },
    ],
  },
  {
    id: 'biochemistry',
    nameAr: 'الكيمياء الحيوية',
    nameEn: 'Medical Biochemistry & Molecular Biology',
    yearLevel: 1,
    icon: '🧬',
    color: 'bg-emerald-500',
    description: 'الأيض الخلوي، الإنزيمات، الوراثة الجزيئية، والمسارات الكيميائية في الصحة والمرض',
    descriptionEn: 'Cellular metabolism, biomolecules, clinical enzymology, vitamins, and molecular genetics in health and disease.',
    chapters: [
      { id: 'carbohydrate-metabolism', nameAr: 'أيض الكربوهيدرات (Carbohydrate Metabolism)', nameEn: 'Carbohydrate Metabolism', subjectId: 'biochemistry', order: 1 },
      { id: 'lipid-metabolism', nameAr: 'أيض الدهون (Lipid Metabolism)', nameEn: 'Lipid Metabolism', subjectId: 'biochemistry', order: 2 },
      { id: 'protein-aminoacids', nameAr: 'أيض البروتينات والأحماض (Protein Metabolism)', nameEn: 'Protein & Amino Acid Metabolism', subjectId: 'biochemistry', order: 3 },
      { id: 'molecular-genetics', nameAr: 'الوراثة الجزيئية (Molecular Genetics)', nameEn: 'Molecular Biology & Genetics', subjectId: 'biochemistry', order: 4 },
      { id: 'vitamins-minerals', nameAr: 'الفيتامينات والمعادن (Vitamins & Minerals)', nameEn: 'Vitamins & Minerals', subjectId: 'biochemistry', order: 5 },
      { id: 'clinical-enzymology', nameAr: 'الإنزيمات الإكلينيكية (Clinical Enzymology)', nameEn: 'Clinical Enzymology & Biomarkers', subjectId: 'biochemistry', order: 6 },
    ],
  },
  {
    id: 'histology',
    nameAr: 'علم الأنسجة',
    nameEn: 'Medical Histology & Cell Biology',
    yearLevel: 1,
    icon: '🔬',
    color: 'bg-cyan-500',
    description: 'التركيب المجهري الدقيق للخلايا والأنسجة وأعضاء الجسم تحت الميكروسكوب',
    descriptionEn: 'Microscopic study of cellular cytology, fundamental tissues, and organ system microstructures.',
    chapters: [
      { id: 'cytology', nameAr: 'بيولوجيا الخلية (Cytology & Organelles)', nameEn: 'Cytology & Organelles', subjectId: 'histology', order: 1 },
      { id: 'epithelial-tissue', nameAr: 'النسيج الطلائي والغدد (Epithelial Tissue)', nameEn: 'Epithelial Tissue & Glands', subjectId: 'histology', order: 2 },
      { id: 'connective-tissue', nameAr: 'النسيج الضام والعظام (Connective Tissue & Bone)', nameEn: 'Connective Tissue, Cartilage & Bone', subjectId: 'histology', order: 3 },
      { id: 'muscular-nervous', nameAr: 'النسيج العضلي والعصبي (Muscle & Nerve Tissue)', nameEn: 'Muscular & Nervous Tissues', subjectId: 'histology', order: 4 },
      { id: 'organ-systems-histo', nameAr: 'أنسجة الأجهزة المجهرية (Systemic Histology)', nameEn: 'Organ Systems Histology', subjectId: 'histology', order: 5 },
    ],
  },

  // --- YEAR 2 ---
  {
    id: 'pathology',
    nameAr: 'علم الأمراض',
    nameEn: 'General & Systemic Pathology',
    yearLevel: 2,
    icon: '🦠',
    color: 'bg-rose-500',
    description: 'دراسة أسباب وآليات التغيرات المرضية العيانية والمجهرية في الأنسجة',
    descriptionEn: 'Cell injury, acute and chronic inflammation, hemodynamics, tumor biology, and systemic organ pathology.',
    chapters: [
      { id: 'cell-injury', nameAr: 'أذية وموت الخلية (Cell Injury & Necrosis)', nameEn: 'Cell Injury, Adaptation & Necrosis', subjectId: 'pathology', order: 1 },
      { id: 'inflammation-repair', nameAr: 'الالتهاب والتئام الجروح (Inflammation & Repair)', nameEn: 'Inflammation & Tissue Repair', subjectId: 'pathology', order: 2 },
      { id: 'hemodynamic-disorders', nameAr: 'حركيات الدم والتجلط (Hemodynamics & Thrombosis)', nameEn: 'Hemodynamics, Thrombosis & Shock', subjectId: 'pathology', order: 3 },
      { id: 'neoplasia', nameAr: 'الأورام والبيولوجيا الخبيثة (Neoplasia)', nameEn: 'Neoplasia & Tumor Biology', subjectId: 'pathology', order: 4 },
      { id: 'infectious-pathology', nameAr: 'أمراض العدوى والمناعة (Infectious Pathology)', nameEn: 'Infectious & Immune Pathology', subjectId: 'pathology', order: 5 },
      { id: 'systemic-pathology', nameAr: 'أمراض الأجهزة المتخصصة (Systemic Pathology)', nameEn: 'Systemic Organ Pathology', subjectId: 'pathology', order: 6 },
    ],
  },
  {
    id: 'pharmacology',
    nameAr: 'علم الأدوية',
    nameEn: 'Medical Pharmacology & Therapeutics',
    yearLevel: 2,
    icon: '💊',
    color: 'bg-purple-500',
    description: 'حركية وديناميكية الأدوية، الآليات الجزيئية، الاستخدامات العلاجية والآثار الجانبية',
    descriptionEn: 'Pharmacokinetics, pharmacodynamics, autonomic, cardiovascular, CNS drugs, and antimicrobial chemotherapy.',
    chapters: [
      { id: 'general-pharmacology', nameAr: 'علم الأدوية العام (General Pharmacology)', nameEn: 'General Pharmacokinetics & Dynamics', subjectId: 'pharmacology', order: 1 },
      { id: 'ans-pharmacology', nameAr: 'أدوية الجهاز الذاتي (Autonomic Pharmacology)', nameEn: 'Autonomic Pharmacology', subjectId: 'pharmacology', order: 2 },
      { id: 'cvs-pharmacology', nameAr: 'أدوية القلب والضغط (Cardiovascular Drugs)', nameEn: 'Cardiovascular & Renal Drugs', subjectId: 'pharmacology', order: 3 },
      { id: 'cns-pharmacology', nameAr: 'أدوية الجهاز المركزي (CNS Pharmacology)', nameEn: 'CNS Pharmacology', subjectId: 'pharmacology', order: 4 },
      { id: 'antimicrobials', nameAr: 'المضادات الحيوية (Antimicrobial Chemotherapy)', nameEn: 'Antimicrobial Chemotherapy', subjectId: 'pharmacology', order: 5 },
      { id: 'analgesics', nameAr: 'المسكنات ومضادات الالتهاب (Analgesics & NSAIDs)', nameEn: 'Analgesics, NSAIDs & Steroids', subjectId: 'pharmacology', order: 6 },
    ],
  },
  {
    id: 'microbiology',
    nameAr: 'الأحياء الدقيقة والمناعة',
    nameEn: 'Medical Microbiology & Immunology',
    yearLevel: 2,
    icon: '🧫',
    color: 'bg-amber-500',
    description: 'البكتيريا، الفيروسات، الفطريات الطبية، واستجابات جهاز المناعة البشري',
    descriptionEn: 'Medical bacteriology, virology, immunology, mycology, and hospital infection control.',
    chapters: [
      { id: 'general-bacteriology', nameAr: 'علم البكتيريا العام (General Bacteriology)', nameEn: 'General Bacteriology', subjectId: 'microbiology', order: 1 },
      { id: 'systemic-bacteriology', nameAr: 'البكتيريا الطبية الممرضة (Systematic Bacteriology)', nameEn: 'Systematic Medical Bacteriology', subjectId: 'microbiology', order: 2 },
      { id: 'immunology', nameAr: 'علم المناعة الطبية (Immunology)', nameEn: 'Innate & Adaptive Immunology', subjectId: 'microbiology', order: 3 },
      { id: 'virology', nameAr: 'الفيروسات الطبية (Medical Virology)', nameEn: 'Medical Virology & Hepatitis', subjectId: 'microbiology', order: 4 },
      { id: 'mycology-infection', nameAr: 'الفطريات ومكافحة العدوى (Mycology & Infection Control)', nameEn: 'Medical Mycology & Infection Control', subjectId: 'microbiology', order: 5 },
    ],
  },
  {
    id: 'parasitology',
    nameAr: 'الطفيليات الطبية',
    nameEn: 'Medical Parasitology',
    yearLevel: 2,
    icon: '🪱',
    color: 'bg-lime-600',
    description: 'الديدان المفلطحة والأسطوانية، الأوليات الطبية، والحشرات الناقلة للأمراض في مصر والعالم',
    descriptionEn: 'Medical helminthology (trematodes, cestodes, nematodes), medical protozoa, and arthropod disease vectors.',
    chapters: [
      { id: 'trematodes', nameAr: 'الديدان الماصة (Trematodes)', nameEn: 'Trematodes (Schistosoma & Fasciola)', subjectId: 'parasitology', order: 1 },
      { id: 'cestodes', nameAr: 'الديدان الشريطية (Cestodes)', nameEn: 'Cestodes (Tapeworms)', subjectId: 'parasitology', order: 2 },
      { id: 'nematodes', nameAr: 'الديدان الخيطية والأسطوانية (Nematodes)', nameEn: 'Nematodes (Roundworms & Hookworms)', subjectId: 'parasitology', order: 3 },
      { id: 'protozoa', nameAr: 'الأوليات الطبية (Medical Protozoa)', nameEn: 'Medical Protozoa (Amoeba, Malaria)', subjectId: 'parasitology', order: 4 },
      { id: 'entomology', nameAr: 'الحشرات الطبية (Medical Entomology)', nameEn: 'Medical Entomology', subjectId: 'parasitology', order: 5 },
    ],
  },

  // --- YEAR 3 (Transitional Clinical & Special Senses in 5+2 System) ---
  {
    id: 'community-medicine',
    nameAr: 'طب المجتمع والصحة العامة',
    nameEn: 'Community Medicine & Public Health',
    yearLevel: 3,
    icon: '🌐',
    color: 'bg-teal-500',
    description: 'الوبائيات، الإحصاء الحيوي، صحة الأم والطفل، جدول التطعيمات، والطب الوقائي',
    descriptionEn: 'Epidemiological methods, biostatistics, preventive medicine, maternal-child health, and immunization programs.',
    chapters: [
      { id: 'epidemiology', nameAr: 'علم الوبائيات (Epidemiology)', nameEn: 'General & Analytical Epidemiology', subjectId: 'community-medicine', order: 1 },
      { id: 'biostatistics', nameAr: 'الإحصاء الحيوي (Medical Biostatistics)', nameEn: 'Medical Biostatistics', subjectId: 'community-medicine', order: 2 },
      { id: 'communicable-diseases', nameAr: 'مكافحة الأمراض المعدية (Infectious Disease Control)', nameEn: 'Communicable Disease Control', subjectId: 'community-medicine', order: 3 },
      { id: 'mch-nutrition', nameAr: 'صحة الأم والطفل (Maternal & Child Health)', nameEn: 'Maternal & Child Health (MCH)', subjectId: 'community-medicine', order: 4 },
      { id: 'vaccination-schedule', nameAr: 'برامج التطعيمات (Immunization & EPI)', nameEn: 'Immunization & Egyptian EPI', subjectId: 'community-medicine', order: 5 },
    ],
  },
  {
    id: 'forensic-toxicology',
    nameAr: 'الطب الشرعي والسموم',
    nameEn: 'Forensic Medicine & Clinical Toxicology',
    yearLevel: 3,
    icon: '⚖️',
    color: 'bg-indigo-500',
    description: 'علامات الوفاة، الجروح والإصابات، المقذوفات النارية، وحالات التسمم الحاد والمضادات',
    descriptionEn: 'Thanatology, wound ballistics, mechanical asphyxia, clinical toxicology, drug overdoses, and antidotes.',
    chapters: [
      { id: 'thanatology', nameAr: 'علم الوفاة والتغيرات الرمية (Thanatology)', nameEn: 'Thanatology & Postmortem Changes', subjectId: 'forensic-toxicology', order: 1 },
      { id: 'traumatology', nameAr: 'الجروح والمقذوفات (Traumatology & Firearm)', nameEn: 'Forensic Traumatology & Firearm Wounds', subjectId: 'forensic-toxicology', order: 2 },
      { id: 'asphyxia', nameAr: 'الوفيات الاختناقية (Asphyxial Deaths)', nameEn: 'Asphyxial Deaths & Drowning', subjectId: 'forensic-toxicology', order: 3 },
      { id: 'general-toxicology', nameAr: 'السموم العامة والمبيدات (General Toxicology)', nameEn: 'Corrosives, Pesticides & Heavy Metals', subjectId: 'forensic-toxicology', order: 4 },
      { id: 'drugs-abuse-overdose', nameAr: 'جرعات الأدوية الزائدة والترياقات (Drug Overdose & Antidotes)', nameEn: 'Drug Overdose, Abuse & Antidotes', subjectId: 'forensic-toxicology', order: 5 },
    ],
  },

  {
    id: 'ophthalmology',
    nameAr: 'طب وجراحة العيون',
    nameEn: 'Ophthalmology',
    yearLevel: 3,
    icon: '👁️',
    color: 'bg-sky-500',
    description: 'أمراض الجفون، القرنية، المياه البيضاء، الجلوكوما، الشبكية، وطوارئ العيون',
    descriptionEn: 'Diseases of the cornea, cataract surgery, glaucoma, retina, strabismus, and ocular emergencies.',
    chapters: [
      { id: 'cornea-conjunctiva', nameAr: 'أمراض الملتحمة والقرنية (Conjunctiva & Cornea)', nameEn: 'Conjunctiva & Cornea', subjectId: 'ophthalmology', order: 1 },
      { id: 'cataract', nameAr: 'المياه البيضاء (Lens & Cataract)', nameEn: 'Lens & Cataract Surgery', subjectId: 'ophthalmology', order: 2 },
      { id: 'glaucoma', nameAr: 'ارتفاع ضغط العين (Glaucoma)', nameEn: 'Glaucoma Management', subjectId: 'ophthalmology', order: 3 },
      { id: 'uvea-retina', nameAr: 'الشبكية والقزحية (Uvea & Retina)', nameEn: 'Uvea, Retina & Retinopathy', subjectId: 'ophthalmology', order: 4 },
      { id: 'strabismus-neuro', nameAr: 'الحول وطب العيون العصبي (Strabismus & Neuro)', nameEn: 'Strabismus, Neuro-ophthalmology & Trauma', subjectId: 'ophthalmology', order: 5 },
    ],
  },
  {
    id: 'ent',
    nameAr: 'الأنف والأذن والحنجرة',
    nameEn: 'Otorhinolaryngology (ENT)',
    yearLevel: 3,
    icon: '👂',
    color: 'bg-orange-500',
    description: 'التهابات الأذن الوسطى، فقدان السمع، الجيوب الأنفية، الرعاف، وبحة الصوت',
    descriptionEn: 'Otology and hearing disorders, rhinology, tonsils, adenoids, larynx, hoarseness, and head/neck masses.',
    chapters: [
      { id: 'otology', nameAr: 'أمراض الأذن والسمع (Otology & Vertigo)', nameEn: 'Otology, Hearing Loss & Vertigo', subjectId: 'ent', order: 1 },
      { id: 'rhinology', nameAr: 'أمراض الأنف والرعاف (Rhinology & Epistaxis)', nameEn: 'Rhinology, Sinusitis & Epistaxis', subjectId: 'ent', order: 2 },
      { id: 'pharynx-tonsils', nameAr: 'البلعوم واللوزتين (Pharynx & Tonsils)', nameEn: 'Pharynx, Tonsillitis & Quinsy', subjectId: 'ent', order: 3 },
      { id: 'larynx-stridor', nameAr: 'الحنجرة وبحة الصوت (Larynx & Stridor)', nameEn: 'Larynx, Hoarseness & Stridor', subjectId: 'ent', order: 4 },
      { id: 'head-neck-ent', nameAr: 'كتل الرقبة وأورام الأنف والأذن (Head & Neck)', nameEn: 'Head & Neck Masses in ENT', subjectId: 'ent', order: 5 },
    ],
  },

  // --- YEAR 4 (Major Clinical Rotations I in 5+2 System) ---
  {
    id: 'pediatrics',
    nameAr: 'طب الأطفال وحديثي الولادة',
    nameEn: 'Pediatrics & Neonatology',
    yearLevel: 4,
    icon: '👶',
    color: 'bg-pink-500',
    description: 'حديثي الولادة، النمو والتطور، الجفاف، سوء التغذية، أمراض الصدر، وقلب الأطفال',
    descriptionEn: 'Neonatal intensive care, growth and developmental milestones, pediatric gastroenterology, dehydration, and congenital disorders.',
    chapters: [
      { id: 'neonatology', nameAr: 'حديثي الولادة والصفراء (Neonatology)', nameEn: 'Neonatology & Neonatal Jaundice', subjectId: 'pediatrics', order: 1 },
      { id: 'growth-development', nameAr: 'النمو والتغذية (Growth & Nutrition)', nameEn: 'Growth, Development & Feeding', subjectId: 'pediatrics', order: 2 },
      { id: 'gastro-dehydration', nameAr: 'النزلات المعوية والجفاف (Gastroenteritis & Dehydration)', nameEn: 'Gastroenteritis & Dehydration Plans', subjectId: 'pediatrics', order: 3 },
      { id: 'malnutrition-rickets', nameAr: 'سوء التغذية والكساح (Malnutrition & Rickets)', nameEn: 'Malnutrition & Nutritional Rickets', subjectId: 'pediatrics', order: 4 },
      { id: 'pediatric-chest-cardio', nameAr: 'صدرية وقلب الأطفال (Pediatric Pulmonology & Cardiology)', nameEn: 'Pediatric Pulmonology & Congenital Heart', subjectId: 'pediatrics', order: 5 },
      { id: 'pediatric-nephro-neuro', nameAr: 'كلى وأعصاب الأطفال (Pediatric Nephrology & Neurology)', nameEn: 'Pediatric Nephrology & Neurology', subjectId: 'pediatrics', order: 6 },
    ],
  },
  {
    id: 'obgyn',
    nameAr: 'التوليد وأمراض النساء',
    nameEn: 'Obstetrics & Gynecology (OB/GYN)',
    yearLevel: 4,
    icon: '🤰',
    color: 'bg-fuchsia-500',
    description: 'رعاية الحمل، نزيف الحمل والولادة، تسمم الحمل، العقم، وأورام الجهاز التناسلي',
    descriptionEn: 'Obstetric antenatal care, labor management, antepartum and postpartum hemorrhage, gynecology, and reproductive endocrinology.',
    chapters: [
      { id: 'antenatal-normal-pregnancy', nameAr: 'الحمل الطبيعي والرعاية (Antenatal Care)', nameEn: 'Normal Pregnancy & Antenatal Care', subjectId: 'obgyn', order: 1 },
      { id: 'early-pregnancy-bleeding', nameAr: 'نزيف أوائل الحمل (Early Pregnancy Bleeding)', nameEn: 'Early Pregnancy Bleeding & Ectopic', subjectId: 'obgyn', order: 2 },
      { id: 'antepartum-hemorrhage', nameAr: 'نزيف أواخر الحمل (Antepartum Hemorrhage)', nameEn: 'Antepartum Hemorrhage (Previa & Abruptio)', subjectId: 'obgyn', order: 3 },
      { id: 'preeclampsia-medical', nameAr: 'تسمم الحمل وارتفاع الضغط (Preeclampsia)', nameEn: 'Preeclampsia & Medical Disorders', subjectId: 'obgyn', order: 4 },
      { id: 'labor-delivery', nameAr: 'الولادة ومضاعفاتها (Labor & Delivery)', nameEn: 'Labor, Malpresentations & PPH', subjectId: 'obgyn', order: 5 },
      { id: 'infertility-contraception', nameAr: 'تأخر الإنجاب وتنظيم الأسرة (Infertility & Contraception)', nameEn: 'Infertility, ART & Contraception', subjectId: 'obgyn', order: 6 },
      { id: 'gyn-oncology-pcos', nameAr: 'تكيس المبايض وأورام النساء (PCOS & Gyn Oncology)', nameEn: 'PCOS, Menstrual Disorders & Gyn Oncology', subjectId: 'obgyn', order: 7 },
    ],
  },

  // --- YEAR 5 (Major Clinical Rotations II — Senior Year in 5+2 System) ---
  {
    id: 'internal-medicine',
    nameAr: 'الباطنة العامة والتخصصية والجلدية',
    nameEn: 'Internal Medicine & Subspecialties',
    yearLevel: 5,
    icon: '🩺',
    color: 'bg-blue-600',
    description: 'أمراض القلب، الصدر، الجهاز الهضمي والكبد، الكلى، السكر والغدد، الأعصاب، الدم والروماتيزم والجلدية',
    descriptionEn: 'Cardiovascular disorders, pulmonology, gastroenterology, hepatology, nephrology, diabetes, endocrinology, neurology, and dermatology.',
    chapters: [
      { id: 'cardiology', nameAr: 'أمراض القلب والشرايين (Cardiology)', nameEn: 'Cardiology, ACS & Heart Failure', subjectId: 'internal-medicine', order: 1 },
      { id: 'pulmonology', nameAr: 'أمراض الصدر (Pulmonology)', nameEn: 'Pulmonology, Asthma & COPD', subjectId: 'internal-medicine', order: 2 },
      { id: 'hepatology-git', nameAr: 'أمراض الكبد والجهاز الهضمي (Hepatology & GIT)', nameEn: 'Gastroenterology, Cirrhosis & Portal HTN', subjectId: 'internal-medicine', order: 3 },
      { id: 'nephrology', nameAr: 'أمراض الكلى والفشل الكلوي (Nephrology)', nameEn: 'Nephrology, AKI & Glomerulonephritis', subjectId: 'internal-medicine', order: 4 },
      { id: 'endocrinology-diabetes', nameAr: 'السكر والغدد الصماء (Endocrinology & Diabetes)', nameEn: 'Diabetes, DKA, Thyroid & Adrenal', subjectId: 'internal-medicine', order: 5 },
      { id: 'neurology-internal', nameAr: 'الأمراض العصبية والسكتة الدماغية (Neurology)', nameEn: 'Clinical Neurology, Stroke & Epilepsy', subjectId: 'internal-medicine', order: 6 },
      { id: 'hematology-rheumatology', nameAr: 'أمراض الدم والروماتيزم والجلدية (Hematology, Rheum & Derm)', nameEn: 'Hematology, Rheumatology & Clinical Dermatology', subjectId: 'internal-medicine', order: 7 },
    ],
  },
  {
    id: 'general-surgery',
    nameAr: 'الجراحة العامة والتخصصات والطوارئ',
    nameEn: 'General Surgery & Subspecialties',
    yearLevel: 5,
    icon: '🔪',
    color: 'bg-red-600',
    description: 'البطن الحاد، الفتوق، جراحة القنوات المرارية، أورام الثدي، الحروق والصدمة الجراحية',
    descriptionEn: 'Principles of surgery, surgical shock, acute abdomen, hernias, hepatobiliary, breast oncology, and trauma ATLS.',
    chapters: [
      { id: 'surgical-principles-shock', nameAr: 'مبادئ الجراحة والصدمة (Surgical Principles & Shock)', nameEn: 'Surgical Principles, Shock & Fluids', subjectId: 'general-surgery', order: 1 },
      { id: 'acute-abdomen', nameAr: 'البطن الحاد والانسداد (Acute Abdomen)', nameEn: 'Acute Abdomen, Appendicitis & Obstruction', subjectId: 'general-surgery', order: 2 },
      { id: 'hernias', nameAr: 'الفتوق الجراحية (Hernias)', nameEn: 'Hernias (Inguinal, Femoral, Incisional)', subjectId: 'general-surgery', order: 3 },
      { id: 'hepatobiliary-pancreas', nameAr: 'المرارة والقنوات والبنكرياس (Hepatobiliary)', nameEn: 'Gallstones, Jaundice & Pancreas Surgery', subjectId: 'general-surgery', order: 4 },
      { id: 'breast-endocrine-surgery', nameAr: 'أورام الثدي وجراحة الغدة (Breast & Thyroid Surgery)', nameEn: 'Breast Cancer & Thyroid Surgery', subjectId: 'general-surgery', order: 5 },
      { id: 'colorectal-surgery', nameAr: 'أمراض القولون والشرج (Colorectal Surgery)', nameEn: 'Colorectal & Anorectal Surgery', subjectId: 'general-surgery', order: 6 },
      { id: 'trauma-burns', nameAr: 'إصابات الحوادث والحروق (Trauma & Burns)', nameEn: 'Trauma, ATLS & Burns Management', subjectId: 'general-surgery', order: 7 },
    ],
  },
];
