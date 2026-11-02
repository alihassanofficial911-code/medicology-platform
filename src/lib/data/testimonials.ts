import { StudentTestimonial } from '@/lib/types';

export const initialTestimonials: StudentTestimonial[] = [
  {
    id: 'test-1',
    name: 'د. أحمد السيد',
    nameEn: 'Dr. Ahmed El-Sayed',
    university: 'طب قصر العيني - جامعة القاهرة',
    universityEn: 'Kasr Al-Ainy Faculty of Medicine - Cairo University',
    yearLevel: 6,
    rating: 5,
    scoreHighlight: 'امتياز في الباطنة والجراحة (94%)',
    scoreHighlightEn: 'Honors in Medicine & Surgery (94%)',
    quoteAr:
      'المنصة كانت الركيزة الأساسية لمذاكرتي لفاينال الباطنة والجراحة. الأسئلة مطابقة تماماً لنمط امتحانات قصر العيني، والشرح الطبي لكل سؤال وفر عليّ ساعات من البحث في المراجع.',
    quoteEn:
      'This platform was the backbone of my Internal Medicine and Surgery prep. Questions strictly follow Kasr Al-Ainy exam format, and rationales saved me countless hours.',
    isApproved: true,
    createdAt: '2026-09-15T12:00:00Z',
  },
  {
    id: 'test-2',
    name: 'د. سارة خليل',
    nameEn: 'Dr. Sarah Khalil',
    university: 'طب عين شمس',
    universityEn: 'Ain Shams Faculty of Medicine',
    yearLevel: 5,
    rating: 5,
    scoreHighlight: 'الترتيب الخامس على الدفعة في الأطفال',
    scoreHighlightEn: 'Ranked 5th in Cohort - Pediatrics',
    quoteAr:
      'تقسيم الأبواب والأسئلة وحالات الـ Clinical Scenario ساعدتني جداً في فهم أطفال ونساء وتوليد. ميزة سجل الأخطاء خلتني أركز على نقط ضعفي قبل الامتحان بأسبوع.',
    quoteEn:
      'The chapter breakdown and clinical scenarios made Pediatrics and OB/GYN crystal clear. The mistakes log helped me target my weak spots right before finals.',
    isApproved: true,
    createdAt: '2026-09-20T14:30:00Z',
  },
  {
    id: 'test-3',
    name: 'د. عمر محمود',
    nameEn: 'Dr. Omar Mahmoud',
    university: 'كلية الطب - جامعة الإسكندرية',
    universityEn: 'Alexandria Faculty of Medicine',
    yearLevel: 4,
    rating: 5,
    scoreHighlight: 'درجة A+ في الفارما والباثولوجي',
    scoreHighlightEn: 'Grade A+ in Pharma & Pathology',
    quoteAr:
      'المصطلحات الطبية بالإنجليزية مع الشرح العربي بتعمل توازن ممتاز. وضع الامتحان المؤقت علمني إزاي أدير وقتي في لجان الامتحانات الفعلية.',
    quoteEn:
      'English terminology paired with clear Arabic explanations is the ideal balance. The timed exam mode trained me to manage my exam time effectively.',
    isApproved: true,
    createdAt: '2026-10-01T09:15:00Z',
  },
  {
    id: 'test-4',
    name: 'د. مريم يوسف',
    nameEn: 'Dr. Mariam Youssef',
    university: 'كلية الطب - جامعة المنصورة',
    universityEn: 'Mansoura Faculty of Medicine',
    yearLevel: 3,
    rating: 5,
    scoreHighlight: 'تقدير امتياز في الكيوبانك',
    scoreHighlightEn: 'Highest Distinction in Q-Bank Scores',
    quoteAr:
      'اشتراك الباقة الشاملة يستحق كل جنيه، أسئلة التشريح والفسيولوجي مع الصور والرسومات التوضيحية رفعت مستواي بشكل ملحوظ في الموديولات المتكاملة.',
    quoteEn:
      'The All-Access Pass is worth every penny. Anatomy and Physiology questions with visual diagrams boosted my performance in integrated modules.',
    isApproved: true,
    createdAt: '2026-10-05T18:00:00Z',
  },
];

export function getStoredTestimonials(): StudentTestimonial[] {
  if (typeof window === 'undefined') return initialTestimonials;
  try {
    const stored = localStorage.getItem('med_testimonials');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {}
  return initialTestimonials;
}

export function saveTestimonials(testimonials: StudentTestimonial[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('med_testimonials', JSON.stringify(testimonials));
  } catch {}
}
