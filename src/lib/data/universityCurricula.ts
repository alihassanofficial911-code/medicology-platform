import { YearLevel } from '../types';
import {
  LOTUS_BADGE_AR,
  LOTUS_BADGE_EN,
  LOTUS_BYLAW_AR,
  LOTUS_BYLAW_EN,
  LOTUS_SHORT_NAME_AR,
  LOTUS_SHORT_NAME_EN,
  LOTUS_UNIVERSITY_ID,
  LOTUS_UNIVERSITY_NAME_AR,
  LOTUS_UNIVERSITY_NAME_EN,
  isLotusUniversity,
  formatLotusYearLabel,
} from './lotusAppliedHealth';

// ============================================================================
// Medicology — Egyptian Medical Faculties Curricula & Schedules (5+2 System)
// نظام التعليم الطبي المصري المحدث (5 سنوات دراسية تكاملية + سنتان تدريب امتياز إلزامي)
// ============================================================================

export interface UniversityYearCurriculum {
  level: YearLevel;
  titleAr: string;
  titleEn: string;
  modulesSummaryAr: string;
  modulesSummaryEn: string;
  subjects: string[]; // Canonical subject IDs taught/examined in this year
}

export interface ExamWindowInfo {
  labelAr: string;
  labelEn: string;
  windowAr: string;
  windowEn: string;
  /** ISO YYYY-MM-DD representative start date for smart countdown defaults */
  defaultMonthDay: string; // MM-DD
}

export interface EmleCycleInfo {
  id: 'feb' | 'may' | 'nov';
  labelAr: string;
  labelEn: string;
  monthDay: string; // MM-DD
  windowAr: string;
  windowEn: string;
}

export interface UniversityAcademicSchedule {
  academicYear: string;
  moduleExamPatternAr: string;
  moduleExamPatternEn: string;
  semester1Final: ExamWindowInfo;
  semester2Final: ExamWindowInfo;
  clinicalRoundExams: ExamWindowInfo;
  officialNoteAr: string;
  officialNoteEn: string;
}

export interface UniversityCurriculumProfile {
  id: string;
  nameAr: string;
  nameEn: string;
  shortNameAr: string;
  shortNameEn: string;
  badgeAr: string;
  badgeEn: string;
  bylawNameAr: string;
  bylawNameEn: string;
  aliases: string[];
  years: Record<YearLevel, UniversityYearCurriculum>;
  schedule: UniversityAcademicSchedule;
}

// ============================================================================
// أدوار الامتحان القومي الموحد لمزاولة مهنة الطب البشري (EMLE — المجلس الصحي المصري)
// ============================================================================
export const EMLE_NATIONAL_CYCLES: EmleCycleInfo[] = [
  {
    id: 'feb',
    labelAr: 'الامتحان القومي لمزاولة المهنة (EMLE — دور فبراير)',
    labelEn: 'Egyptian Medical Licensing Exam (EMLE — February Cycle)',
    monthDay: '02-15',
    windowAr: 'منتصف فبراير (المجلس الصحي المصري)',
    windowEn: 'Mid-February (Egyptian Health Council)',
  },
  {
    id: 'may',
    labelAr: 'الامتحان القومي لمزاولة المهنة (EMLE — دور مايو)',
    labelEn: 'Egyptian Medical Licensing Exam (EMLE — May Cycle)',
    monthDay: '05-18',
    windowAr: 'النصف الثاني من مايو (المجلس الصحي المصري)',
    windowEn: 'Mid-to-Late May (Egyptian Health Council)',
  },
  {
    id: 'nov',
    labelAr: 'الامتحان القومي لمزاولة المهنة (EMLE — دور نوفمبر)',
    labelEn: 'Egyptian Medical Licensing Exam (EMLE — November Cycle)',
    monthDay: '11-16',
    windowAr: 'منتصف نوفمبر (المجلس الصحي المصري)',
    windowEn: 'Mid-November (Egyptian Health Council)',
  },
];

export const OFFICIAL_SCHEDULE_DISCLAIMER_AR =
  'ملاحظة: المواعيد النهائية لامتحانات الفصلين والموديولات تُعتمد رسمياً بقرار مجلس كل كلية، ومواعيد أدوار EMLE تُعلن رسمياً عبر المجلس الصحي المصري لكل دور.';

export const OFFICIAL_SCHEDULE_DISCLAIMER_EN =
  'Note: Final module/semester exam dates are confirmed by each Faculty Council, and official EMLE sitting dates are announced per cycle by the Egyptian Health Council.';

const INTERNSHIP_EMLE_CURRICULUM: UniversityYearCurriculum = {
  level: 6,
  titleAr: 'امتياز الطب البشري والامتحان القومي (5+2)',
  titleEn: 'Internship (2 Years) & EMLE Track',
  modulesSummaryAr: 'التدريب الإكلينيكي الإلزامي (باطنة، جراحة، أطفال، نساء، طوارئ، تخصصات خاصة) + التحضير لامتحان EMLE',
  modulesSummaryEn: '2-Year Mandatory Clinical Rotations + Egyptian Medical Licensing Examination (EMLE) Prep',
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
};

function makeStandardSchedule(
  sem1MonthDay: string,
  sem2MonthDay: string,
  modulePatternAr: string,
  modulePatternEn: string
): UniversityAcademicSchedule {
  return {
    academicYear: '2026/2027',
    moduleExamPatternAr: modulePatternAr,
    moduleExamPatternEn: modulePatternEn,
    semester1Final: {
      labelAr: 'امتحانات نهاية الفصل الدراسي الأول (يناير)',
      labelEn: 'Semester 1 Final Exams (January)',
      windowAr: 'يناير 2027',
      windowEn: 'January 2027',
      defaultMonthDay: sem1MonthDay,
    },
    semester2Final: {
      labelAr: 'امتحانات نهاية الفصل الدراسي الثاني / نهاية العام (مايو/يونيو)',
      labelEn: 'Semester 2 / End-of-Year Final Exams (May/June)',
      windowAr: 'مايو – يونيو 2027',
      windowEn: 'May – June 2027',
      defaultMonthDay: sem2MonthDay,
    },
    clinicalRoundExams: {
      labelAr: 'امتحانات نهاية الراوندات الإكلينيكية والـ OSCE',
      labelEn: 'End-of-Rotation Clinical & OSCE Exams',
      windowAr: 'دورية كل راوند (8–10 أسابيع) + فاينال مايو/يونيو',
      windowEn: 'End of each 8–10 week rotation + May/June Final',
      defaultMonthDay: sem2MonthDay,
    },
    officialNoteAr: OFFICIAL_SCHEDULE_DISCLAIMER_AR,
    officialNoteEn: OFFICIAL_SCHEDULE_DISCLAIMER_EN,
  };
}

// ============================================================================
// خريطة مناهج كليات الطب المصرية (نظام 5+2 المعتمد)
// ============================================================================
export const UNIVERSITY_CURRICULA: UniversityCurriculumProfile[] = [
  // 1. القاهرة — قصر العيني
  {
    id: 'cairo',
    nameAr: 'جامعة القاهرة — طب قصر العيني',
    nameEn: 'Cairo University — Kasr Al-Ainy',
    shortNameAr: 'قصر العيني',
    shortNameEn: 'Kasr Al-Ainy',
    badgeAr: 'نظام 5+2 — قصر العيني',
    badgeEn: '5+2 System — Kasr Al-Ainy',
    bylawNameAr: 'نظام 5+2 التكاملي الموديولار بنظام النقاط المعتمدة (Kasr Al-Ainy 5+2 Credit Points)',
    bylawNameEn: '5+2 Integrated Modular Credit-Point System (Kasr Al-Ainy)',
    aliases: ['cairo', 'القاهرة (قصر العيني)', 'جامعة القاهرة - قصر العيني', 'طب قصر العيني - جامعة القاهرة', 'طب قصر العيني', 'قصر العيني', 'Cairo University', 'Kasr Al-Ainy'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'أساسيات الطب، الجهاز الحركي (MSK)، الدم والمناعة، القلب والأوعية، والجهاز التنفسي',
        modulesSummaryEn: 'Medical Foundations, Musculoskeletal, Blood & Immunity, CVS & Respiratory Modules',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'الجهاز الهضمي والكبد، الكلى والمسالك، الغدد الصماء والتكاثر، والجهاز العصبي المركزي',
        modulesSummaryEn: 'GIT & Hepatobiliary, Renal, Endocrine & Reproductive, and Neuroscience Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'المرحلة الانتقالية الإكلينيكية: طب العيون (الرمد)، الأنف والأذن، الطب الشرعي والسموم، وطب المجتمع',
        modulesSummaryEn: 'Transitional Clinical Phase: Ophthalmology, ENT, Forensic & Toxicology, Community Medicine',
        subjects: ['ophthalmology', 'ent', 'forensic-toxicology', 'community-medicine'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'الراوندات الإكلينيكية الكبرى I: طب الأطفال، النساء والتوليد، وموديولات الباطنة التخصصية والجلدية',
        modulesSummaryEn: 'Major Clerkships I: Pediatrics, OB/GYN, Internal Medicine Subspecialties & Dermatology',
        subjects: ['pediatrics', 'obgyn', 'internal-medicine'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الراوندات الإكلينيكية الكبرى II: الباطنة العامة والطوارئ، والجراحة العامة والتخصصات الجراحية',
        modulesSummaryEn: 'Major Clerkships II: General Internal Medicine, General & Subspecialty Surgery, Emergency',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-09',
      '05-22',
      'امتحانات دورية نهاية كل موديول + عملي OSPE/OSCE + امتحانات فصلية في يناير ومايو/يونيو',
      'End-of-module continuous assessments + OSPE/OSCE + Semester finals in Jan & May/June'
    ),
  },

  // 2. عين شمس — الدمرداش
  {
    id: 'ain-shams',
    nameAr: 'جامعة عين شمس — طب الدمرداش',
    nameEn: 'Ain Shams University — Faculty of Medicine',
    shortNameAr: 'طب عين شمس',
    shortNameEn: 'Ain Shams Medicine',
    badgeAr: 'نظام 5+2 — طب عين شمس',
    badgeEn: '5+2 System — Ain Shams',
    bylawNameAr: 'نظام 5+2 التكاملي الموديولار المعتمد دولياً (Ain Shams Modular 5+2)',
    bylawNameEn: '5+2 Integrated Modular System (Ain Shams)',
    aliases: ['ain-shams', 'ain_shams', 'عين شمس (الدمرداش)', 'جامعة عين شمس', 'كلية الطب - جامعة عين شمس', 'طب عين شمس', 'Ain Shams University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'العلوم الطبية التأسيسية، الخلية والجينات، الجهاز الحركي، الدم والمناعة',
        modulesSummaryEn: 'Foundations of Medicine, Molecular/Cell Biology, Locomotor, Blood & Immunology',
        subjects: ['anatomy', 'histology', 'physiology', 'biochemistry'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'موديولات القلب، التنفس، الهضمي، البولي، والغدد الصماء مع الباثولوجي والفارما والميكرو',
        modulesSummaryEn: 'Cardiopulmonary, GIT, Genitourinary & Endocrine Systemic Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'العلوم العصبية، طب المجتمع والوبائيات، الطب الشرعي والسموم، ومهارات الباطنة والجراحة المبكرة',
        modulesSummaryEn: 'Neurosciences, Community Medicine, Forensic Toxicology & Early Clinical Foundations',
        subjects: ['community-medicine', 'forensic-toxicology', 'internal-medicine', 'general-surgery'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'طب وجراحة العيون، الأنف والأذن والحنجرة، طب الأطفال، والنساء والتوليد',
        modulesSummaryEn: 'Ophthalmology, ENT, Pediatrics & Obstetrics/Gynecology Rotations',
        subjects: ['ophthalmology', 'ent', 'pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة والتخصصات والجلدية، والجراحة العامة والتخصصات والطوارئ',
        modulesSummaryEn: 'Comprehensive Internal Medicine, General Surgery, Subspecialties & Emergency Care',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-10',
      '05-24',
      'تقييم مستمر ونهاية كل موديول/بلوك إكلينيكي + امتحانات الفصلين الأول (يناير) والثاني (مايو/يونيو)',
      'Continuous & end-of-block assessments + Semester finals in January and May/June'
    ),
  },

  // 3. المنصورة
  {
    id: 'mansoura',
    nameAr: 'جامعة المنصورة — كلية الطب',
    nameEn: 'Mansoura University — Faculty of Medicine',
    shortNameAr: 'طب المنصورة',
    shortNameEn: 'Mansoura Medicine',
    badgeAr: 'نظام 5+2 — طب المنصورة',
    badgeEn: '5+2 System — Mansoura',
    bylawNameAr: 'نظام 5+2 التكاملي الموديولار الفصلي بالساعات المعتمدة (Mansoura Modular & Manchester 5+2)',
    bylawNameEn: '5+2 Semester Modular & Manchester-Aligned System (Mansoura)',
    aliases: ['mansoura', 'المنصورة', 'جامعة المنصورة', 'كلية الطب - جامعة المنصورة', 'طب المنصورة', 'Mansoura University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى (المستوى الأول)',
        titleEn: 'Year 1 (Level 1)',
        modulesSummaryAr: 'الهيكل العام للجسم، الجهاز العضلي الهيكلي، الدم والأوعية الليمفاوية، والتنفسي',
        modulesSummaryEn: 'General Medical Sciences, MSK, Hematopoietic & Respiratory Semesters',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية (المستوى الثاني)',
        titleEn: 'Year 2 (Level 2)',
        modulesSummaryAr: 'القلب والأوعية، الجهاز الهضمي والكبد، الكلى، والغدد الصماء والتناسل',
        modulesSummaryEn: 'Cardiovascular, Gastrointestinal/Hepatic, Renal & Endocrine Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة (المستوى الثالث)',
        titleEn: 'Year 3 (Level 3)',
        modulesSummaryAr: 'العصبي والحواس الخاصة، الرمد، الأنف والأذن، الطب الشرعي والسموم، وطب المجتمع',
        modulesSummaryEn: 'CNS, Special Senses (Ophthalmology & ENT), Forensic Medicine & Community Health',
        subjects: ['ophthalmology', 'ent', 'forensic-toxicology', 'community-medicine'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة (المستوى الرابع)',
        titleEn: 'Year 4 (Level 4)',
        modulesSummaryAr: 'طب الأطفال وحديثي الولادة، التوليد وأمراض النساء، وتخصصات الباطنة والجلدية',
        modulesSummaryEn: 'Pediatrics, Obstetrics & Gynecology, Dermatology & Medical Subspecialties',
        subjects: ['pediatrics', 'obgyn', 'internal-medicine'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (المستوى الخامس)',
        titleEn: 'Year 5 (Level 5)',
        modulesSummaryAr: 'الجراحة العامة والتخصصات الجراحية، الباطنة العامة والحالات الحرجة والطوارئ',
        modulesSummaryEn: 'General & Specialized Surgery, General Internal Medicine & Acute Care',
        subjects: ['general-surgery', 'internal-medicine'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-06',
      '05-20',
      'امتحانات MCQ إلكترونية بنهاية كل موديول + امتحانات نهاية الفصل الأول (يناير) والفصل الثاني (مايو)',
      'Computer-based end-of-module MCQ exams + Semester 1 (Jan) & Semester 2 (May) finals'
    ),
  },

  // 4. الإسكندرية
  {
    id: 'alexandria',
    nameAr: 'جامعة الإسكندرية — كلية الطب',
    nameEn: 'Alexandria University — Faculty of Medicine',
    shortNameAr: 'طب الإسكندرية',
    shortNameEn: 'Alexandria Medicine',
    badgeAr: 'نظام 5+2 — طب الإسكندرية',
    badgeEn: '5+2 System — Alexandria',
    bylawNameAr: 'نظام 5+2 التكاملي المبني على الجدارات المهنية (Alexandria Competency-Based 5+2)',
    bylawNameEn: '5+2 Competency-Based Integrated Modular Curriculum (Alexandria)',
    aliases: ['alexandria', 'الإسكندرية', 'جامعة الإسكندرية', 'كلية الطب - جامعة الإسكندرية', 'طب الإسكندرية', 'Alexandria University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'بيولوجيا الخلية والجزيئات، الجهاز الحركي، الدم والمناعة، والقلب والتنفس',
        modulesSummaryEn: 'Cell & Molecular Biology, Locomotor, Hemato-Immunology & Cardiorespiratory',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'موديولات الهضمي والكبد، الكلى، الغدد والتكاثر، والأعصاب مع العدوى والأدوية',
        modulesSummaryEn: 'GIT/Liver, Renal, Endocrine/Reproductive & Neuroscience Integrated Modules',
        subjects: ['pathology', 'microbiology', 'pharmacology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'طب المجتمع والصحة العامة، الطب الشرعي والسموم الإكلينيكية، طب العيون، والأنف والأذن',
        modulesSummaryEn: 'Community Medicine, Forensic & Clinical Toxicology, Ophthalmology & ENT',
        subjects: ['community-medicine', 'forensic-toxicology', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'راوندات طب الأطفال، التوليد وأمراض النساء، والباطنة التخصصية والجلدية',
        modulesSummaryEn: 'Pediatrics, Obstetrics & Gynecology, and Medical Specialties Clerkships',
        subjects: ['pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة والطوارئ، الجراحة العامة وجراحات التخصصات الدقيقة',
        modulesSummaryEn: 'Internal Medicine, General Surgery, Trauma & Emergency Medicine',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-09',
      '05-23',
      'امتحانات موديولات تكاملية + عملي وإكلينيكي OSCE + امتحانات نهاية الترم (يناير / مايو–يونيو)',
      'Integrated module exams + OSCE + Semester finals in January & May/June'
    ),
  },

  // 5. أسيوط
  {
    id: 'assiut',
    nameAr: 'جامعة أسيوط — كلية الطب',
    nameEn: 'Assiut University — Faculty of Medicine',
    shortNameAr: 'طب أسيوط',
    shortNameEn: 'Assiut Medicine',
    badgeAr: 'نظام 5+2 — طب أسيوط',
    badgeEn: '5+2 System — Assiut',
    bylawNameAr: 'نظام 5+2 التكاملي الموديولار بنقاط الساعات المعتمدة (Assiut Integrated 5+2)',
    bylawNameEn: '5+2 Integrated Credit-Point Modular Curriculum (Assiut)',
    aliases: ['assiut', 'أسيوط', 'جامعة أسيوط', 'كلية الطب - جامعة أسيوط', 'طب أسيوط', 'Assiut University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'مبادئ العلوم الطبية الأساسية، الجهاز العضلي الهيكلي، الدم والمناعة، والتنفس',
        modulesSummaryEn: 'Basic Medical Sciences, Musculoskeletal, Blood/Immunity & Respiratory',
        subjects: ['anatomy', 'histology', 'biochemistry', 'physiology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'القلب والأوعية، الجهاز الهضمي، المسالك والكلى، الغدد الصماء، ومكافحة العدوى',
        modulesSummaryEn: 'CVS, Gastrointestinal, Renal, Endocrine & Infection Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'الجهاز العصبي، الرمد، الأنف والأذن، الطب الشرعي والسموم، وطب المجتمع',
        modulesSummaryEn: 'Neuroscience, Ophthalmology, ENT, Forensic Medicine & Community Medicine',
        subjects: ['community-medicine', 'forensic-toxicology', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'راوندات طب الأطفال، النساء والتوليد، وموديولات التخصصات الباطنية والجلدية',
        modulesSummaryEn: 'Pediatrics, OB/GYN & Specialized Internal Medicine/Dermatology Clerkships',
        subjects: ['pediatrics', 'obgyn', 'internal-medicine'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الجراحة العامة والإصابات، الباطنة العامة والعناية المركزة والطوارئ',
        modulesSummaryEn: 'General Surgery & Trauma, General Internal Medicine & Critical Care',
        subjects: ['general-surgery', 'internal-medicine'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-10',
      '05-25',
      'امتحانات نهاية كل موديول + امتحانات فصلية تحريرية وعملي في يناير ومايو/يونيو',
      'End-of-module exams + Written & clinical semester finals in January & May/June'
    ),
  },

  // 6. المنيا
  {
    id: 'minia',
    nameAr: 'جامعة المنيا — كلية الطب',
    nameEn: 'Minia University — Faculty of Medicine',
    shortNameAr: 'طب المنيا',
    shortNameEn: 'Minia Medicine',
    badgeAr: 'نظام 5+2 — طب المنيا',
    badgeEn: '5+2 System — Minia',
    bylawNameAr: 'نظام 5+2 التكاملي الموديولار — طب المنيا (Minia Integrated Modular 5+2)',
    bylawNameEn: '5+2 Integrated Modular Medical System — Minia University',
    aliases: ['minia', 'المنيا', 'جامعة المنيا', 'كلية الطب - جامعة المنيا', 'طب المنيا', 'Minia University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'العلوم الأساسية التأسيسية، الجهاز الحركي (MSK)، الدم والمناعة، ومقدمة الفسيولوجي والأناتومي',
        modulesSummaryEn: 'Foundational Basic Sciences, Musculoskeletal (MSK), Blood & Immunity Modules',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'موديولات القلب والأوعية، الجهاز التنفسي، الهضمي والكبد، الكلى، والغدد الصماء',
        modulesSummaryEn: 'CVS, Respiratory, GIT/Hepatology, Renal & Endocrine Integrated Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'الجهاز العصبي والحواس الخاصة، طب العيون، الأنف والأذن، الطب الشرعي والسموم، وطب المجتمع',
        modulesSummaryEn: 'Neuroscience, Ophthalmology, ENT, Forensic & Toxicology, Community Medicine',
        subjects: ['forensic-toxicology', 'community-medicine', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'التدريب الإكلينيكي: طب الأطفال وحديثي الولادة، النساء والتوليد، والجلدية والتخصصات الباطنية',
        modulesSummaryEn: 'Clinical Clerkships: Pediatrics & Neonatology, OB/GYN, Dermatology & Subspecialties',
        subjects: ['pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة والتخصصية، الجراحة العامة والتخصصات الجراحية، وطب الطوارئ',
        modulesSummaryEn: 'General & Subspecialty Internal Medicine, General Surgery & Emergency Medicine',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-09',
      '05-24',
      'امتحانات نهاية موديول دورية + عملي OSPE/OSCE + امتحانات الترم الأول (يناير) والترم الثاني (مايو/يونيو)',
      'Periodic end-of-module exams + OSPE/OSCE + Semester 1 (Jan) & Semester 2 (May/June) finals'
    ),
  },

  // 7. الأزهر (القاهرة / دمياط / أسيوط — بنين وبنات)
  {
    id: 'azhar',
    nameAr: 'جامعة الأزهر — كليات الطب (القاهرة / دمياط / أسيوط)',
    nameEn: 'Al-Azhar University — Faculties of Medicine',
    shortNameAr: 'طب الأزهر',
    shortNameEn: 'Al-Azhar Medicine',
    badgeAr: 'نظام 5+2 — طب الأزهر',
    badgeEn: '5+2 System — Al-Azhar',
    bylawNameAr: 'نظام 5+2 التكاملي الموديولار المعتمد بكليات طب الأزهر',
    bylawNameEn: '5+2 Integrated Modular Medical System — Al-Azhar University',
    aliases: ['azhar', 'الأزهر', 'جامعة الأزهر', 'طب الأزهر', 'Al-Azhar University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'العلوم الطبية التأسيسية، الجهاز الحركي، الدم والمناعة، مع الفقه والأخلاقيات الطبية',
        modulesSummaryEn: 'Medical Foundations, Locomotor, Blood/Immunity & Medical Ethics Modules',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'موديولات القلب، التنفسي، الجهاز الهضمي، المسالك البولية، والغدد الصماء',
        modulesSummaryEn: 'Cardiovascular, Respiratory, GIT, Renal & Endocrine Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'العصبي، طب المجتمع والصحة العامة، الطب الشرعي والسموم، طب العيون، والأنف والأذن',
        modulesSummaryEn: 'Neuroscience, Community Medicine, Forensic Toxicology, Ophthalmology & ENT',
        subjects: ['community-medicine', 'forensic-toxicology', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'راوندات طب الأطفال، التوليد وأمراض النساء، والأمراض الجلدية والتناسلية',
        modulesSummaryEn: 'Pediatrics, Obstetrics & Gynecology, and Dermatology/Andrology Rotations',
        subjects: ['pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة بفروعها، الجراحة العامة وجراحات التخصصات والطوارئ',
        modulesSummaryEn: 'Comprehensive Internal Medicine, General Surgery & Trauma/Emergency',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-04',
      '05-19',
      'امتحانات موديولات فصلية + امتحانات الفصل الدراسي الأول (يناير) والفصل الثاني (مايو/يونيو)',
      'Modular assessments + Semester 1 (January) & Semester 2 (May/June) finals'
    ),
  },

  // 8. طنطا
  {
    id: 'tanta',
    nameAr: 'جامعة طنطا — كلية الطب',
    nameEn: 'Tanta University — Faculty of Medicine',
    shortNameAr: 'طب طنطا',
    shortNameEn: 'Tanta Medicine',
    badgeAr: 'نظام 5+2 — طب طنطا',
    badgeEn: '5+2 System — Tanta',
    bylawNameAr: 'نظام 5+2 التكاملي المبني على الجدارات بالساعات المعتمدة (Tanta CBME 5+2)',
    bylawNameEn: '5+2 Competency-Based Credit-Hour System (Tanta)',
    aliases: ['tanta', 'طنطا', 'جامعة طنطا', 'كلية الطب - جامعة طنطا', 'طب طنطا', 'Tanta University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'أساسيات العلوم الطبية، الجهاز العضلي الهيكلي، الدم والمناعة، والتنفس',
        modulesSummaryEn: 'Basic Medical Sciences, Musculoskeletal, Blood/Immunity & Respiratory',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'موديولات القلب، الهضمي والكبد، الكلى، والغدد الصماء والتناسل',
        modulesSummaryEn: 'Cardiovascular, GIT/Liver, Renal & Endocrine/Reproductive Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'الأعصاب، طب المجتمع، الطب الشرعي والسموم، الرمد، والأنف والأذن والحنجرة',
        modulesSummaryEn: 'Neuroscience, Community Medicine, Forensic Toxicology, Ophthalmology & ENT',
        subjects: ['community-medicine', 'forensic-toxicology', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'طب الأطفال وحديثي الولادة، التوليد وأمراض النساء، والتخصصات الباطنية والجلدية',
        modulesSummaryEn: 'Pediatrics, Obstetrics & Gynecology, Dermatology & Internal Subspecialties',
        subjects: ['pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة والطوارئ، الجراحة العامة والتخصصات الجراحية',
        modulesSummaryEn: 'General Internal Medicine, General Surgery & Emergency Care',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-09',
      '05-23',
      'امتحانات دورية نهاية كل موديول + امتحانات نهاية الفصلين في يناير ومايو/يونيو',
      'End-of-module exams + Semester 1 (Jan) & Semester 2 (May/June) finals'
    ),
  },

  // 9. الزقازيق
  {
    id: 'zagazig',
    nameAr: 'جامعة الزقازيق — كلية الطب',
    nameEn: 'Zagazig University — Faculty of Medicine',
    shortNameAr: 'طب الزقازيق',
    shortNameEn: 'Zagazig Medicine',
    badgeAr: 'نظام 5+2 — طب الزقازيق',
    badgeEn: '5+2 System — Zagazig',
    bylawNameAr: 'نظام 5+2 التكاملي الموديولار المبني على الجدارات (Zagazig Modular 5+2)',
    bylawNameEn: '5+2 Competency-Based Integrated Modular System (Zagazig)',
    aliases: ['zagazig', 'الزقازيق', 'جامعة الزقازيق', 'كلية الطب - جامعة الزقازيق', 'طب الزقازيق', 'Zagazig University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'العلوم الأساسية والجزيئية، الجهاز الحركي، الدم والمناعة، والقلب والأوعية',
        modulesSummaryEn: 'Molecular Foundations, Locomotor, Blood/Immunity & Cardiovascular Modules',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'التنفسي، الهضمي والكبد، البولي والتناسلي، الغدد الصماء، والأعصاب',
        modulesSummaryEn: 'Respiratory, GIT/Liver, Urogenital, Endocrine & CNS Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'الطب الشرعي والسموم، طب المجتمع، طب وجراحة العيون، والأنف والأذن والحنجرة',
        modulesSummaryEn: 'Forensic & Toxicology, Community Medicine, Ophthalmology & ENT',
        subjects: ['forensic-toxicology', 'community-medicine', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'راوندات الأطفال، النساء والتوليد، والجلدية والباطنة الخاصة',
        modulesSummaryEn: 'Pediatrics, Obstetrics & Gynecology, Dermatology & Special Medicine',
        subjects: ['pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة والطوارئ، الجراحة العامة والتخصصات الجراحية',
        modulesSummaryEn: 'General Internal Medicine, General Surgery & Acute Care',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-10',
      '05-24',
      'امتحانات نهاية كل موديول/راوند + امتحانات نهاية الترم في يناير ومايو/يونيو',
      'End-of-module/rotation assessments + January & May/June semester finals'
    ),
  },

  // 10. بني سويف
  {
    id: 'beni-suef',
    nameAr: 'جامعة بني سويف — كلية الطب',
    nameEn: 'Beni-Suef University — Faculty of Medicine',
    shortNameAr: 'طب بني سويف',
    shortNameEn: 'Beni-Suef Medicine',
    badgeAr: 'نظام 5+2 — طب بني سويف',
    badgeEn: '5+2 System — Beni-Suef',
    bylawNameAr: 'نظام 5+2 التكاملي الموديولار — طب بني سويف',
    bylawNameEn: '5+2 Integrated Modular Medical System — Beni-Suef University',
    aliases: ['beni-suef', 'beni_suef', 'بني سويف', 'جامعة بني سويف', 'طب بني سويف', 'Beni Suef University', 'Beni-Suef University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'مقدمة العلوم الطبية، الجهاز العضلي الهيكلي، الدم والمناعة، والتنفسي',
        modulesSummaryEn: 'Medical Foundations, Musculoskeletal, Blood/Immunity & Respiratory',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'القلب والأوعية، الجهاز الهضمي، الكلى، الغدد الصماء، ومسببات العدوى',
        modulesSummaryEn: 'CVS, Gastrointestinal, Renal, Endocrine & Infectious Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'العصبي، طب المجتمع، الطب الشرعي والسموم، الرمد، والأنف والأذن',
        modulesSummaryEn: 'Neuroscience, Community Medicine, Forensic Medicine, Ophthalmology & ENT',
        subjects: ['community-medicine', 'forensic-toxicology', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'طب الأطفال وحديثي الولادة، التوليد وأمراض النساء، والتخصصات الخاصة',
        modulesSummaryEn: 'Pediatrics, Obstetrics & Gynecology, and Clinical Subspecialties',
        subjects: ['pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة والطوارئ، والجراحة العامة والتخصصات الجراحية',
        modulesSummaryEn: 'Internal Medicine, General Surgery & Emergency Medicine',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-09',
      '05-24',
      'تقييم دوري بنهاية كل موديول + امتحانات الفصل الأول (يناير) والفصل الثاني (مايو/يونيو)',
      'Periodic end-of-module exams + Semester 1 (Jan) & Semester 2 (May/June) finals'
    ),
  },

  // 11. الفيوم
  {
    id: 'fayoum',
    nameAr: 'جامعة الفيوم — كلية الطب',
    nameEn: 'Fayoum University — Faculty of Medicine',
    shortNameAr: 'طب الفيوم',
    shortNameEn: 'Fayoum Medicine',
    badgeAr: 'نظام 5+2 — طب الفيوم',
    badgeEn: '5+2 System — Fayoum',
    bylawNameAr: 'نظام 5+2 التكاملي الهجين والتعلم التفاعلي (Fayoum Hybrid Modular & TBL 5+2)',
    bylawNameEn: '5+2 Hybrid Modular & Team-Based Learning System (Fayoum)',
    aliases: ['fayoum', 'الفيوم', 'جامعة الفيوم', 'طب الفيوم', 'Fayoum University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'العلوم التأسيسية، الخلية والمناعة المبكرة، الجهاز الحركي، والدم',
        modulesSummaryEn: 'Foundational Sciences, Early Immunity/Infection, MSK & Hematology Blocks',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology', 'microbiology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'بلوكات القلب والتنفس، الهضمي والكبد، الكلى، الغدد والتكاثر مع الفارما والباثولوجي',
        modulesSummaryEn: 'Cardiopulmonary, GIT, Renal & Endocrine Blocks with Pathology & Pharmacology',
        subjects: ['pathology', 'pharmacology', 'parasitology', 'microbiology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'الجهاز العصبي والحواس، طب المجتمع، الطب الشرعي والسموم، الرمد، والأنف والأذن',
        modulesSummaryEn: 'CNS & Special Senses, Community Medicine, Forensic Toxicology, Ophthalmology & ENT',
        subjects: ['community-medicine', 'forensic-toxicology', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'راوندات طب الأطفال، النساء والتوليد، والجلدية والتخصصات الباطنية',
        modulesSummaryEn: 'Pediatrics, Obstetrics & Gynecology, Dermatology & Subspecialty Clerkships',
        subjects: ['pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة والطوارئ، الجراحة العامة والتخصصات الجراحية',
        modulesSummaryEn: 'General Internal Medicine, General Surgery & Emergency Care',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-10',
      '05-23',
      'جلسات TBL وتقييم بلوكات مستمر + امتحانات الفصلين في يناير ومايو/يونيو',
      'TBL & end-of-block exams + January & May/June semester finals'
    ),
  },

  // 12. سوهاج
  {
    id: 'sohag',
    nameAr: 'جامعة سوهاج — كلية الطب',
    nameEn: 'Sohag University — Faculty of Medicine',
    shortNameAr: 'طب سوهاج',
    shortNameEn: 'Sohag Medicine',
    badgeAr: 'نظام 5+2 — طب سوهاج',
    badgeEn: '5+2 System — Sohag',
    bylawNameAr: 'نظام 5+2 التكاملي الموديولار — طب سوهاج',
    bylawNameEn: '5+2 Integrated Modular Medical System — Sohag University',
    aliases: ['sohag', 'سوهاج', 'جامعة سوهاج', 'طب سوهاج', 'Sohag University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'أساسيات الطب البشري، الجهاز العضلي الهيكلي، الدم والمناعة، والتنفس',
        modulesSummaryEn: 'Human Medicine Foundations, Locomotor, Blood/Immunity & Respiratory',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'القلب والأوعية، الجهاز الهضمي والكبد، الكلى، والغدد الصماء والتكاثر',
        modulesSummaryEn: 'Cardiovascular, GIT/Hepatology, Renal & Endocrine/Reproductive Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'العصبي، الطب الشرعي والسموم، طب المجتمع، طب وجراحة العيون، والأنف والأذن',
        modulesSummaryEn: 'Neuroscience, Forensic Medicine, Community Medicine, Ophthalmology & ENT',
        subjects: ['forensic-toxicology', 'community-medicine', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'راوندات طب الأطفال، التوليد وأمراض النساء، والجلدية',
        modulesSummaryEn: 'Pediatrics, Obstetrics & Gynecology, and Dermatology Rotations',
        subjects: ['pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة والتخصصات، الجراحة العامة والطوارئ والإصابات',
        modulesSummaryEn: 'Internal Medicine, General Surgery, Trauma & Emergency Medicine',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-09',
      '05-25',
      'امتحانات نهاية موديول دورية + امتحانات نهاية الفصلين في يناير ومايو/يونيو',
      'Periodic end-of-module exams + Semester 1 (Jan) & Semester 2 (May/June) finals'
    ),
  },

  // 13. قناة السويس (PBL)
  {
    id: 'suez',
    nameAr: 'جامعة قناة السويس — كلية الطب (PBL)',
    nameEn: 'Suez Canal University — Faculty of Medicine (PBL)',
    shortNameAr: 'طب قناة السويس (PBL)',
    shortNameEn: 'Suez Canal (PBL)',
    badgeAr: 'نظام 5+2 PBL — قناة السويس',
    badgeEn: '5+2 PBL System — Suez Canal',
    bylawNameAr: 'نظام 5+2 التكاملي القائم على حل المشكلات والمجتمع (PBL & Community-Oriented 5+2)',
    bylawNameEn: '5+2 Problem-Based & Community-Oriented Medical System (PBL)',
    aliases: ['suez', 'قناة السويس', 'جامعة قناة السويس', 'طب قناة السويس', 'Suez Canal University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى (Phase I — PBL)',
        titleEn: 'Year 1 (Phase I — PBL)',
        modulesSummaryAr: 'بلوكات النمو والتطور، الخلية والأنسجة، الحركي، مع النزول الميداني المبكر لطب المجتمع (PHC)',
        modulesSummaryEn: 'Growth & Development PBL Blocks, MSK, plus Early Primary Health Care & Community Visits',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology', 'community-medicine'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية (Phase II — PBL)',
        titleEn: 'Year 2 (Phase II — PBL)',
        modulesSummaryAr: 'بلوكات حل المشكلات الإكلينيكية لأجهزة القلب، التنفس، الهضمي، الكلى، والعدوى والمناعة',
        modulesSummaryEn: 'Organ-System Problem-Solving Blocks (Cardiorespiratory, GIT, Renal, Infection & Immunity)',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة (Phase II/III — PBL)',
        titleEn: 'Year 3 (Transitional PBL)',
        modulesSummaryAr: 'العصبي والحواس، الطب الشرعي والسموم، طب المجتمع المتقدم، الرمد، والأنف والأذن',
        modulesSummaryEn: 'Neuroscience, Forensic Toxicology, Community Medicine, Ophthalmology & ENT',
        subjects: ['forensic-toxicology', 'community-medicine', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة (Clerkships I)',
        titleEn: 'Year 4 (Clerkships I)',
        modulesSummaryAr: 'التدريب السريري المتكامل: طب الأطفال، التوليد وأمراض النساء، ومهارات الباطنة الإكلينيكية',
        modulesSummaryEn: 'Clinical Clerkships: Pediatrics, Obstetrics & Gynecology, and Internal Medicine',
        subjects: ['pediatrics', 'obgyn', 'internal-medicine'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (Clerkships II — سنة التخرج)',
        titleEn: 'Year 5 (Senior Clerkships)',
        modulesSummaryAr: 'الباطنة العامة والطوارئ، الجراحة العامة والتخصصات، وطب الأسرة والرعاية الأولية',
        modulesSummaryEn: 'Internal Medicine, General Surgery, Emergency & Family/Primary Care Integration',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-11',
      '05-25',
      'تقييم جلسات PBL أسبوعي + امتحانات نهاية البلوك (End-of-Block) + OSCE وامتحانات يناير ومايو/يونيو',
      'Weekly PBL tutorials + End-of-Block written/OSPE/OSCE exams + Jan & May/June finals'
    ),
  },

  // 14. بنها
  {
    id: 'benha',
    nameAr: 'جامعة بنها — كلية الطب البشري',
    nameEn: 'Benha University — Faculty of Medicine',
    shortNameAr: 'طب بنها',
    shortNameEn: 'Benha Medicine',
    badgeAr: 'نظام 5+2 — طب بنها',
    badgeEn: '5+2 System — Benha',
    bylawNameAr: 'نظام 5+2 التكاملي الموديولار بنظام النقاط المعتمدة — طب بنها',
    bylawNameEn: '5+2 Integrated Credit-Point Modular System — Benha University',
    aliases: ['benha', 'بنها', 'جامعة بنها', 'طب بنها', 'Benha University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'العلوم الأساسية التأسيسية، الجهاز الحركي، الدم والمناعة، والتنفسي',
        modulesSummaryEn: 'Foundational Sciences, Musculoskeletal, Blood/Immunity & Respiratory Modules',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'القلب والأوعية، الجهاز الهضمي، الكلى، والغدد الصماء والتكاثر',
        modulesSummaryEn: 'Cardiovascular, Gastrointestinal, Renal & Endocrine/Reproductive Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'العصبي، طب المجتمع، الطب الشرعي والسموم، طب العيون، والأنف والأذن',
        modulesSummaryEn: 'Neuroscience, Community Medicine, Forensic Toxicology, Ophthalmology & ENT',
        subjects: ['community-medicine', 'forensic-toxicology', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'راوندات طب الأطفال، التوليد وأمراض النساء، والجلدية',
        modulesSummaryEn: 'Pediatrics, Obstetrics & Gynecology, and Dermatology Rotations',
        subjects: ['pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة والتخصصات، الجراحة العامة والطوارئ',
        modulesSummaryEn: 'General Internal Medicine, General Surgery & Emergency Medicine',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-09',
      '05-23',
      'امتحانات دورية نهاية كل موديول + امتحانات نهاية الفصلين في يناير ومايو/يونيو',
      'Periodic end-of-module exams + Semester 1 (Jan) & Semester 2 (May/June) finals'
    ),
  },

  // 15. المنوفية
  {
    id: 'menofia',
    nameAr: 'جامعة المنوفية — كلية الطب',
    nameEn: 'Menofia University — Faculty of Medicine',
    shortNameAr: 'طب المنوفية',
    shortNameEn: 'Menofia Medicine',
    badgeAr: 'نظام 5+2 — طب المنوفية',
    badgeEn: '5+2 System — Menofia',
    bylawNameAr: 'نظام 5+2 التكاملي الموديولار — طب المنوفية (شبين الكوم)',
    bylawNameEn: '5+2 Integrated Modular System — Menofia University',
    aliases: ['menofia', 'المنوفية', 'جامعة المنوفية', 'طب المنوفية', 'Menofia University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'العلوم الأساسية، الجهاز العضلي الهيكلي، الدم والمناعة، والقلب والتنفس',
        modulesSummaryEn: 'Basic Sciences, Musculoskeletal, Blood/Immunity & Cardiorespiratory Modules',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'الهضمي والكبد، الكلى والمسالك، الغدد الصماء، وموديولات العدوى والأدوية',
        modulesSummaryEn: 'GIT/Hepatology, Renal, Endocrine & Infection/Pharmacology Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'العصبي، الطب الشرعي والسموم، طب المجتمع، الرمد، والأنف والأذن والحنجرة',
        modulesSummaryEn: 'Neuroscience, Forensic Toxicology, Community Medicine, Ophthalmology & ENT',
        subjects: ['forensic-toxicology', 'community-medicine', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'راوندات طب الأطفال، النساء والتوليد، والجلدية والتخصصات الباطنية',
        modulesSummaryEn: 'Pediatrics, Obstetrics & Gynecology, Dermatology & Special Medicine',
        subjects: ['pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة والطوارئ، الجراحة العامة والتخصصات الجراحية',
        modulesSummaryEn: 'Internal Medicine, General Surgery & Emergency Care',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-10',
      '05-24',
      'امتحانات نهاية كل موديول + امتحانات نهاية الفصلين في يناير ومايو/يونيو',
      'End-of-module exams + Semester 1 (Jan) & Semester 2 (May/June) finals'
    ),
  },

  // 16. حلوان
  {
    id: 'helwan',
    nameAr: 'جامعة حلوان — كلية الطب',
    nameEn: 'Helwan University — Faculty of Medicine',
    shortNameAr: 'طب حلوان',
    shortNameEn: 'Helwan Medicine',
    badgeAr: 'نظام 5+2 — طب حلوان',
    badgeEn: '5+2 System — Helwan',
    bylawNameAr: 'نظام 5+2 التكاملي الحديث ذو التعرض الإكلينيكي المبكر (Helwan Early-Clinical 5+2)',
    bylawNameEn: '5+2 Integrated Early-Clinical Exposure Curriculum (Helwan)',
    aliases: ['helwan', 'حلوان', 'جامعة حلوان', 'طب حلوان', 'Helwan University'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'العلوم الطبية التأسيسية، الخلية والجينات، الجهاز الحركي، والدم والمناعة',
        modulesSummaryEn: 'Foundations of Medicine, Molecular Biology, Locomotor & Blood/Immunity',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'موديولات القلب، التنفس، الهضمي، الكلى، والغدد الصماء مع المهارات الإكلينيكية المبكرة',
        modulesSummaryEn: 'CVS, Respiratory, GIT, Renal & Endocrine Modules + Early Clinical Skills',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'العصبي، طب المجتمع، الشرعي والسموم، مع بداية أساسيات الباطنة والجراحة الإكلينيكية',
        modulesSummaryEn: 'Neuroscience, Community & Forensic Medicine + Early Internal Med & Surgery Clerkships',
        subjects: ['community-medicine', 'forensic-toxicology', 'internal-medicine', 'general-surgery'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'طب وجراحة العيون، الأنف والأذن، طب الأطفال، والنساء والتوليد',
        modulesSummaryEn: 'Ophthalmology, ENT, Pediatrics & Obstetrics/Gynecology Clerkships',
        subjects: ['ophthalmology', 'ent', 'pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الباطنة العامة المتقدمة والحالات الحرجة، والجراحة العامة والتخصصية والطوارئ',
        modulesSummaryEn: 'Advanced Internal Medicine, General & Subspecialty Surgery, Critical Care',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-10',
      '05-24',
      'تقييم مستمر ومهارات إكلينيكية OSCE + امتحانات بلوكات وفصول في يناير ومايو/يونيو',
      'Continuous assessment & OSCE + Block & semester finals in January & May/June'
    ),
  },

  // 17. الجامعات الأهلية والخاصة
  {
    id: 'private-national',
    nameAr: 'الجامعات الأهلية والخاصة (الجلالة، العلمين، المنصورة الجديدة، MUST، NGU، أكتوبر)',
    nameEn: 'National & Private Universities (Galala, Alamein, NGU, MUST, O6U, BUE)',
    shortNameAr: 'الجامعات الأهلية والخاصة',
    shortNameEn: 'National & Private Univs',
    badgeAr: 'نظام 5+2 — الجامعات الأهلية والخاصة',
    badgeEn: '5+2 ECTS/Credit — National & Private',
    bylawNameAr: 'نظام 5+2 التكاملي بالساعات المعتمدة ونقاط ECTS الأوروبية',
    bylawNameEn: '5+2 Integrated Modular Credit-Hour / ECTS System',
    aliases: [
      'private-national',
      'private_national',
      'الجامعات الأهلية والخاصة',
      'National & Private Universities',
      'NGU',
      'MUST',
      'Galala',
      'الجلالة',
      'العلمين',
      'المنصورة الجديدة',
      '6 أكتوبر',
      'نيو جيزة',
    ],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى (Year 1)',
        titleEn: 'Year 1',
        modulesSummaryAr: 'بيولوجيا الإنسان الجزيئية، الجهاز الحركي، الدم والمناعة، ومهارات التواصل الإكلينيكي',
        modulesSummaryEn: 'Molecular Human Biology, Musculoskeletal, Blood/Immunity & Early Clinical Skills',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية (Year 2)',
        titleEn: 'Year 2',
        modulesSummaryAr: 'موديولات القلب والتنفس، الهضمي والكبد، الكلى، والغدد الصماء والتكاثر',
        modulesSummaryEn: 'Cardiorespiratory, GIT/Hepatology, Renal & Endocrine/Reproductive Modules',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة (Year 3)',
        titleEn: 'Year 3',
        modulesSummaryAr: 'العلوم العصبية، طب المجتمع والبحث العلمي، الشرعي والسموم، الرمد، والأنف والأذن',
        modulesSummaryEn: 'Neurosciences, Public Health & Research, Forensic Toxicology, Ophthalmology & ENT',
        subjects: ['community-medicine', 'forensic-toxicology', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة (Year 4)',
        titleEn: 'Year 4',
        modulesSummaryAr: 'التدريب الإكلينيكي: طب الأطفال، النساء والتوليد، وموديولات الباطنة التخصصية والجلدية',
        modulesSummaryEn: 'Clinical Clerkships: Pediatrics, OB/GYN, Dermatology & Medical Subspecialties',
        subjects: ['pediatrics', 'obgyn', 'internal-medicine'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (Year 5 — التخرج)',
        titleEn: 'Year 5 (Graduation Clerkships)',
        modulesSummaryAr: 'الباطنة العامة والحالات الحرجة، الجراحة العامة والتخصصات، والتحضير لـ EMLE & USMLE',
        modulesSummaryEn: 'General Internal Medicine, General Surgery, Critical Care & Licensing Prep',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-08',
      '05-22',
      'امتحانات نهاية كل بلوك/موديول إلكترونياً + OSCE + امتحانات الفصلين في يناير ومايو/يونيو',
      'Computerized end-of-block exams + OSCE + Fall (Jan) & Spring (May/June) finals'
    ),
  },

  // 18. كليات الطب المصرية الأخرى (اللائحة المرجعية الموحدة 5+2)
  {
    id: 'other',
    nameAr: 'كليات الطب المصرية الأخرى (اللائحة الموحدة 5+2)',
    nameEn: 'Other Egyptian Medical Faculties (Standard 5+2 Bylaw)',
    shortNameAr: 'اللائحة المصرية 5+2',
    shortNameEn: 'Standard Egyptian 5+2',
    badgeAr: 'نظام 5+2 التكاملي الموحد',
    badgeEn: 'Standard 5+2 Modular System',
    bylawNameAr: 'اللائحة الإرشادية الموحدة لكليات الطب البشري في مصر (نظام 5+2 التكاملي)',
    bylawNameEn: 'Supreme Council of Universities Standard 5+2 Integrated Medical Bylaw',
    aliases: ['other', 'أخرى', 'Other Medical School', 'كلية الطب البشري'],
    years: {
      1: {
        level: 1,
        titleAr: 'الفرقة الأولى',
        titleEn: 'Year 1',
        modulesSummaryAr: 'العلوم الأساسية والموديولات التأسيسية (تشريح، فسيولوجي، كيمياء حيوية، هستولوجي)',
        modulesSummaryEn: 'Basic Medical Sciences & Foundational Modules (Anatomy, Physiology, Biochem, Histology)',
        subjects: ['anatomy', 'physiology', 'biochemistry', 'histology'],
      },
      2: {
        level: 2,
        titleAr: 'الفرقة الثانية',
        titleEn: 'Year 2',
        modulesSummaryAr: 'الموديولات التكاملية لأجهزة الجسم (باثولوجي، فارماكولوجي، ميكروبيولوجي، طفيليات)',
        modulesSummaryEn: 'Organ-System Integrated Modules (Pathology, Pharmacology, Microbiology, Parasitology)',
        subjects: ['pathology', 'pharmacology', 'microbiology', 'parasitology'],
      },
      3: {
        level: 3,
        titleAr: 'الفرقة الثالثة',
        titleEn: 'Year 3',
        modulesSummaryAr: 'بداية الإكلينيكي والتخصصات البينية (طب المجتمع، الشرعي والسموم، الرمد، الأنف والأذن)',
        modulesSummaryEn: 'Transitional Clinical & Special Senses (Community, Forensic, Ophthalmology, ENT)',
        subjects: ['community-medicine', 'forensic-toxicology', 'ophthalmology', 'ent'],
      },
      4: {
        level: 4,
        titleAr: 'الفرقة الرابعة',
        titleEn: 'Year 4',
        modulesSummaryAr: 'الراوندات الإكلينيكية الكبرى I (طب الأطفال وحديثي الولادة، النساء والتوليد، والجلدية)',
        modulesSummaryEn: 'Major Clinical Clerkships I (Pediatrics & Neonatology, Obstetrics & Gynecology)',
        subjects: ['pediatrics', 'obgyn'],
      },
      5: {
        level: 5,
        titleAr: 'الفرقة الخامسة (سنة التخرج)',
        titleEn: 'Year 5 (Senior Clinical)',
        modulesSummaryAr: 'الراوندات الإكلينيكية الكبرى II (الباطنة العامة والتخصصية، الجراحة العامة والطوارئ)',
        modulesSummaryEn: 'Major Clinical Clerkships II (Internal Medicine, General Surgery & Emergency)',
        subjects: ['internal-medicine', 'general-surgery'],
      },
      6: INTERNSHIP_EMLE_CURRICULUM,
    },
    schedule: makeStandardSchedule(
      '01-09',
      '05-23',
      'امتحانات موديولات دورية + امتحانات نهاية الفصل الأول (يناير) والفصل الثاني (مايو/يونيو)',
      'Periodic module exams + Semester 1 (Jan) & Semester 2 (May/June) finals'
    ),
  },
];

// ============================================================================
// دوال مساعدة لتنسيق السنوات واسترجاع منهج ومواعيد كل جامعة
// ============================================================================

/**
 * Normalizes any year input (1..6 or 'internship') into canonical YearLevel (1..6).
 */
export function normalizeYearLevel(value: unknown): YearLevel | undefined {
  if (value === 'internship' || value === 'emle') return 6;
  if (typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 6) {
    return value as YearLevel;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim().toLowerCase();
    if (trimmed === 'internship' || trimmed === 'emle') return 6;
    if (/^[1-6]$/.test(trimmed)) return Number.parseInt(trimmed, 10) as YearLevel;
  }
  return undefined;
}

/**
 * Formats any YearLevel (1..6) for UI display in the 5+2 system so "Year 6 / الفرقة 6" never appears.
 */
export function formatYearLevelLabel(
  level: number | string | undefined | null,
  language: 'ar' | 'en' = 'ar',
  short = false
): string {
  const yr = normalizeYearLevel(level) || 1;
  if (yr === 6) {
    if (language === 'ar') return short ? 'الامتياز (5+2)' : 'الامتياز وEMLE (5+2)';
    return short ? 'Intern/EMLE' : 'Internship & EMLE (5+2)';
  }

  if (language === 'ar') {
    if (short) return `الفرقة ${yr}`;
    const namesAr: Record<number, string> = {
      1: 'الفرقة الأولى',
      2: 'الفرقة الثانية',
      3: 'الفرقة الثالثة',
      4: 'الفرقة الرابعة',
      5: 'الفرقة الخامسة',
    };
    return namesAr[yr] || `الفرقة ${yr}`;
  }

  return short ? `Y${yr}` : `Year ${yr}`;
}

/**
 * Resolves a UniversityCurriculumProfile by ID, Arabic/English name, or partial match.
 */
export function resolveUniversityCurriculum(universityNameOrId?: string | null): UniversityCurriculumProfile {
  const fallback = UNIVERSITY_CURRICULA[UNIVERSITY_CURRICULA.length - 1]; // 'other'
  if (!universityNameOrId || typeof universityNameOrId !== 'string') {
    return UNIVERSITY_CURRICULA[0]; // Default to Cairo / Kasr Al-Ainy when unspecified
  }

  const q = universityNameOrId.trim().toLowerCase();
  if (!q) return UNIVERSITY_CURRICULA[0];

  // 1. Exact ID or alias match
  for (const profile of UNIVERSITY_CURRICULA) {
    if (
      profile.id.toLowerCase() === q ||
      profile.nameAr.toLowerCase() === q ||
      profile.nameEn.toLowerCase() === q ||
      profile.shortNameAr.toLowerCase() === q ||
      profile.aliases.some((a) => a.toLowerCase() === q)
    ) {
      return profile;
    }
  }

  // 2. Substring match on aliases / short names
  for (const profile of UNIVERSITY_CURRICULA) {
    if (profile.id === 'other') continue;
    if (
      q.includes(profile.shortNameAr.replace('طب ', '').toLowerCase()) ||
      profile.aliases.some((a) => a.length >= 3 && q.includes(a.toLowerCase()))
    ) {
      return profile;
    }
  }

  return fallback;
}

/**
 * Returns the primary YearLevel (1..5) in which a subject is taught at a specific university.
 */
export function getSubjectYearForUniversity(
  subjectId: string,
  universityNameOrId?: string | null,
  defaultYearLevel: YearLevel = 1
): YearLevel {
  const profile = resolveUniversityCurriculum(universityNameOrId);
  for (const lvl of [1, 2, 3, 4, 5] as const) {
    if (profile.years[lvl]?.subjects.includes(subjectId)) {
      return lvl;
    }
  }
  return defaultYearLevel;
}

/**
 * Returns all YearLevels (1..6) in which a subject appears for a university (useful when a major clinical subject spans Y4 & Y5 + Internship).
 */
export function getSubjectYearsForUniversity(
  subjectId: string,
  universityNameOrId?: string | null
): YearLevel[] {
  const profile = resolveUniversityCurriculum(universityNameOrId);
  const matched: YearLevel[] = [];
  for (const lvl of [1, 2, 3, 4, 5, 6] as const) {
    if (profile.years[lvl]?.subjects.includes(subjectId)) {
      matched.push(lvl);
    }
  }
  return matched;
}

export interface SuggestedExamOption {
  id: string;
  nameAr: string;
  nameEn: string;
  date: string; // YYYY-MM-DD
  badgeAr: string;
  badgeEn: string;
}

function nextOccurrenceIso(monthDay: string, refDate: Date): string {
  const [mmStr, ddStr] = monthDay.split('-');
  const month = Number.parseInt(mmStr, 10);
  const day = Number.parseInt(ddStr, 10);
  const refYear = refDate.getFullYear();

  // Compare at midnight local time
  const todayMidnight = new Date(refYear, refDate.getMonth(), refDate.getDate()).getTime();
  const candidateThisYear = new Date(refYear, month - 1, day);
  if (candidateThisYear.getTime() >= todayMidnight) {
    return `${refYear}-${mmStr}-${ddStr}`;
  }
  return `${refYear + 1}-${mmStr}-${ddStr}`;
}

/**
 * Computes smart, non-expired upcoming exam presets and the #1 recommended target exam
 * tailored to the student's Egyptian medical faculty and 5+2 year level.
 */
export function getSmartExamSuggestions(
  universityNameOrId?: string | null,
  yearLevel?: number | null,
  referenceDate: Date = new Date()
): {
  recommended: SuggestedExamOption;
  presets: SuggestedExamOption[];
  curriculum: UniversityCurriculumProfile;
} {
  if (isLotusUniversity(universityNameOrId)) {
    const lotusYear = Math.min(Math.max(normalizeYearLevel(yearLevel) || 1, 1), 4);
    const sem1Date = nextOccurrenceIso('01-12', referenceDate);
    const sem2Date = nextOccurrenceIso('05-25', referenceDate);
    const yrAr = formatLotusYearLabel(lotusYear, 'ar', true);
    const yrEn = formatLotusYearLabel(lotusYear, 'en', true);

    const sem1Option: SuggestedExamOption = {
      id: 'lotus-sem1',
      nameAr: `امتحانات نهاية الفصل الأول — جامعة اللوتس (${yrAr})`,
      nameEn: `Semester 1 Finals — LUM Applied Health (${yrEn})`,
      date: sem1Date,
      badgeAr: 'يناير (فصل 1)',
      badgeEn: 'Jan (Term 1)',
    };
    const sem2Option: SuggestedExamOption = {
      id: 'lotus-sem2',
      nameAr: `امتحانات نهاية الفصل الثاني — جامعة اللوتس (${yrAr})`,
      nameEn: `Semester 2 Finals — LUM Applied Health (${yrEn})`,
      date: sem2Date,
      badgeAr: 'مايو (فصل 2)',
      badgeEn: 'May (Term 2)',
    };
    const academicOptions = [sem1Option, sem2Option].sort((a, b) => a.date.localeCompare(b.date));
    const lotusCurriculum: UniversityCurriculumProfile = {
      id: LOTUS_UNIVERSITY_ID,
      nameAr: LOTUS_UNIVERSITY_NAME_AR,
      nameEn: LOTUS_UNIVERSITY_NAME_EN,
      shortNameAr: LOTUS_SHORT_NAME_AR,
      shortNameEn: LOTUS_SHORT_NAME_EN,
      badgeAr: LOTUS_BADGE_AR,
      badgeEn: LOTUS_BADGE_EN,
      bylawNameAr: LOTUS_BYLAW_AR,
      bylawNameEn: LOTUS_BYLAW_EN,
      aliases: ['lotus', 'جامعة اللوتس'],
      years: UNIVERSITY_CURRICULA[0].years,
      schedule: makeStandardSchedule(
        '01-12',
        '05-25',
        'نظام الساعات المعتمدة: تقييمات منتصف الفصل (Midterm) + عملي المعامل + الفاينال الفصلي',
        'Credit-Hour System: Midterms + Practical Lab Assessments + Semester Finals'
      ),
    };
    return {
      recommended: academicOptions[0],
      presets: academicOptions,
      curriculum: lotusCurriculum,
    };
  }

  const curriculum = resolveUniversityCurriculum(universityNameOrId);
  const yr = normalizeYearLevel(yearLevel) || 1;

  const sem1Date = nextOccurrenceIso(curriculum.schedule.semester1Final.defaultMonthDay, referenceDate);
  const sem2Date = nextOccurrenceIso(curriculum.schedule.semester2Final.defaultMonthDay, referenceDate);

  const sem1Option: SuggestedExamOption = {
    id: 'sem1',
    nameAr: `امتحانات الترم الأول (${curriculum.shortNameAr} — ${formatYearLevelLabel(yr, 'ar', true)})`,
    nameEn: `Semester 1 Finals (${curriculum.shortNameEn} — ${formatYearLevelLabel(yr, 'en', true)})`,
    date: sem1Date,
    badgeAr: 'يناير',
    badgeEn: 'January',
  };

  const sem2Option: SuggestedExamOption = {
    id: 'sem2',
    nameAr:
      yr >= 4 && yr <= 5
        ? `امتحانات نهاية العام والـ OSCE (${curriculum.shortNameAr} — ${formatYearLevelLabel(yr, 'ar', true)})`
        : `امتحانات الترم الثاني / نهاية العام (${curriculum.shortNameAr} — ${formatYearLevelLabel(yr, 'ar', true)})`,
    nameEn:
      yr >= 4 && yr <= 5
        ? `Final Clinical & OSCE Exams (${curriculum.shortNameEn} — ${formatYearLevelLabel(yr, 'en', true)})`
        : `Semester 2 Finals (${curriculum.shortNameEn} — ${formatYearLevelLabel(yr, 'en', true)})`,
    date: sem2Date,
    badgeAr: 'مايو / يونيو',
    badgeEn: 'May / June',
  };

  const emleOptions: SuggestedExamOption[] = EMLE_NATIONAL_CYCLES.map((cycle) => ({
    id: `emle-${cycle.id}`,
    nameAr: cycle.labelAr,
    nameEn: cycle.labelEn,
    date: nextOccurrenceIso(cycle.monthDay, referenceDate),
    badgeAr: cycle.id === 'feb' ? 'EMLE فبراير' : cycle.id === 'may' ? 'EMLE مايو' : 'EMLE نوفمبر',
    badgeEn: cycle.id === 'feb' ? 'EMLE Feb' : cycle.id === 'may' ? 'EMLE May' : 'EMLE Nov',
  })).sort((a, b) => a.date.localeCompare(b.date));

  if (yr === 6) {
    // Internship / EMLE student -> prioritize upcoming EMLE cycles
    const presets = [...emleOptions, sem2Option];
    return {
      recommended: emleOptions[0],
      presets,
      curriculum,
    };
  }

  // Academic years 1..5 -> sort Semester 1 vs Semester 2 chronologically so the nearest upcoming exam is #1
  const academicOptions = [sem1Option, sem2Option].sort((a, b) => a.date.localeCompare(b.date));
  // For Year 5 seniors, also surface the nearest EMLE cycle right alongside faculty finals
  const presets = yr === 5 ? [...academicOptions, emleOptions[0], emleOptions[1]] : [...academicOptions, emleOptions[0]];

  return {
    recommended: academicOptions[0],
    presets,
    curriculum,
  };
}
