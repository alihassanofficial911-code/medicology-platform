import { Video } from '../types';

/**
 * Development Placeholder Videos
 * Strictly non-working dummy 11-char IDs with isPlaceholder: true
 * NEVER loaded via YouTube IFrame (displays Arabic placeholder card instead)
 */
export const placeholderVideos: Video[] = [
  {
    id: 'vid_anat_01',
    subjectId: 'anatomy',
    chapterId: 'anat_upper_limb',
    titleAr: 'تشريح الطرف العلوي: الضفيرة العضدية (Brachial Plexus)',
    titleEn: 'Upper Limb Anatomy: Brachial Plexus Clinical Anatomy',
    descriptionAr: 'شرح سريري مبسط لتشعبات الضفيرة العضدية والأعصاب المحيطية مع التركيز على إصابات شلل إرب وشلل كلامبكي (Erb & Klumpke Palsies).',
    descriptionEn: 'Clinical lecture on brachial plexus roots, trunks, divisions, cords, and common nerve injuries.',
    provider: 'youtube',
    providerVideoId: 'plhAnat0001', // 11-char dummy non-working placeholder
    thumbnailUrl: '/images/video-placeholders/anatomy-brachial.svg',
    durationSeconds: 780,
    displayOrder: 1,
    isFreePreview: true, // Free trial students can access
    isPublished: false, // Placeholders must NEVER be published to students as real videos
    isPlaceholder: true,
    linkedQuestionIds: ['anat_001', 'anat_002'],
    transcriptAr: 'بسم الله الرحمن الرحيم. أهلاً بكم زملائي الأطباء في هذه المحاضرة التشريحية السريرية المركزة عن الضفيرة العضدية Brachial Plexus.\n\nتنشأ الضفيرة من الجذور البطنية للأعصاب الشوكية C5 إلى T1.',
    transcriptEn: 'Welcome colleagues. In this clinical anatomy session, we focus on the Brachial Plexus originating from spinal roots C5 to T1...',
    createdAt: '2026-10-01T10:00:00Z',
  },
  {
    id: 'vid_anat_02',
    subjectId: 'anatomy',
    chapterId: 'anat_thorax',
    titleAr: 'تشريح جدار الصدر والقلب (Thoracic Wall & Heart)',
    titleEn: 'Thoracic Wall & Cardiac Anatomy',
    descriptionAr: 'شرح تفصيلي لتشريح عضلة القلب وغشاء التامور والشرايين التاجية وعلاقتها بالحيز المنصف.',
    descriptionEn: 'Detailed anatomy of coronary circulation, pericardial reflections, and mediastinal relationships.',
    provider: 'youtube',
    providerVideoId: 'plhAnat0002', // 11-char dummy non-working placeholder
    thumbnailUrl: '/images/video-placeholders/anatomy-heart.svg',
    durationSeconds: 1140,
    displayOrder: 2,
    isFreePreview: false, // Paid subscription required
    isPublished: false,
    isPlaceholder: true,
    linkedQuestionIds: ['anat_003', 'anat_004'],
    transcriptAr: 'في هذه المحاضرة ندرس تشريح القلب والتروية الدموية التاجية Coronary Circulation.',
    transcriptEn: 'In this lecture we examine cardiac anatomy and coronary arterial dominance...',
    createdAt: '2026-10-02T11:00:00Z',
  },
  {
    id: 'vid_cardio_01',
    subjectId: 'cardiology',
    titleAr: 'أساسيات قراءة رسم القلب وتحديد الجلطات (ECG Interpretation & STEMI)',
    titleEn: 'ECG Interpretation: Rate, Rhythm, and Acute STEMI',
    descriptionAr: 'منهجية عملية سريعة لطلبة الامتياز لقراءة تخطيط كهربائية القلب والتعرف على تغيرات مقطع ST في جلطات الشرايين التاجية.',
    descriptionEn: 'Systematic approach to reading ECG strips, axis deviation, and acute myocardial infarction patterns.',
    provider: 'youtube',
    providerVideoId: 'plhCard0001', // 11-char dummy non-working placeholder
    thumbnailUrl: '/images/video-placeholders/ecg-basics.svg',
    durationSeconds: 1500,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: false,
    isPlaceholder: true,
    linkedQuestionIds: [],
    transcriptAr: 'خطوات قراءة رسم القلب تبدأ بالقاعدة الذهبية: Rate, Rhythm, Axis, Hypertrophy, Ischemia.',
    transcriptEn: 'Systematic ECG analysis: Rate, Rhythm, Axis, Hypertrophy, and Ischemia/Infarction patterns.',
    createdAt: '2026-10-05T09:00:00Z',
  },
  {
    id: 'vid_cardio_02',
    subjectId: 'cardiology',
    titleAr: 'بروتوكول علاج هبوط القلب وفق أحدث التوصيات (Heart Failure GDMT)',
    titleEn: 'Heart Failure Guideline-Directed Medical Therapy',
    descriptionAr: 'شرح الأدوية الأربعة الأساسية لمرضى هبوط القلب الانقباضي.',
    descriptionEn: 'The 4 pillars of modern pharmacotherapy for HFrEF according to ESC/AHA guidelines.',
    provider: 'youtube',
    providerVideoId: 'plhCard0002', // 11-char dummy non-working placeholder
    thumbnailUrl: '/images/video-placeholders/heart-failure.svg',
    durationSeconds: 1320,
    displayOrder: 2,
    isFreePreview: false,
    isPublished: false,
    isPlaceholder: true,
    linkedQuestionIds: [],
    transcriptAr: 'العلاج الدوائي الموجه بالإرشادات (GDMT) لقصور القلب يتكون من 4 أركان متزامنة.',
    transcriptEn: 'Guideline-directed medical therapy for HFrEF: 4 disease-modifying pillars...',
    createdAt: '2026-10-06T14:00:00Z',
  },
  {
    id: 'vid_peds_01',
    subjectId: 'pediatrics',
    titleAr: 'إنعاش حديثي الولادة ومقياس أبغار (Neonatal Resuscitation & APGAR)',
    titleEn: 'Neonatal Resuscitation & APGAR Score',
    descriptionAr: 'الدقيقة الذهبية بعد الولادة: خطوات التدخل السريع ومؤشرات تقييم أبغار في الدقيقة 1 و 5.',
    descriptionEn: 'Step-by-step neonatal resuscitation in delivery room and APGAR score criteria.',
    provider: 'youtube',
    providerVideoId: 'plhPeds0001', // 11-char dummy non-working placeholder
    thumbnailUrl: '/images/video-placeholders/pediatrics-apgar.svg',
    durationSeconds: 960,
    displayOrder: 1,
    isFreePreview: true,
    isPublished: false,
    isPlaceholder: true,
    linkedQuestionIds: [],
    transcriptAr: 'تقييم أبغار APGAR يفحص 5 علامات من 0 إلى 2.',
    transcriptEn: 'APGAR score evaluates Appearance, Pulse, Grimace, Activity, and Respiration.',
    createdAt: '2026-10-08T16:00:00Z',
  },
  {
    id: 'vid_unpub_01',
    subjectId: 'surgery',
    titleAr: 'محاضرة الجراحة العامة التجريبية (مسودة غير منشورة)',
    titleEn: 'General Surgery Draft Lecture (Unpublished)',
    descriptionAr: 'هذا الفيديو مسودة تجريبية غير منشورة لاختبار ضوابط الأمان وعدم ظهوره للطلاب نهائياً.',
    descriptionEn: 'Unpublished draft lecture used to test access control.',
    provider: 'youtube',
    providerVideoId: 'plhSurg0001', // 11-char dummy non-working placeholder
    durationSeconds: 600,
    displayOrder: 99,
    isFreePreview: false,
    isPublished: false,
    isPlaceholder: false, // Strict: Unpublished draft, not a placeholder
    linkedQuestionIds: [],
    createdAt: '2026-10-10T12:00:00Z',
  },
];
