import { OG_SIZE, renderMedicologyOgCard } from '@/lib/og-card';

export const runtime = 'edge';

export const alt = 'Medicology — Smart Medical Platform & Clinical Question Bank | المنصة الطبية الذكية';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  return renderMedicologyOgCard({
    eyebrow: 'Egypt Medical & Applied Health',
    title: 'Smart Clinical Question Bank',
    subtitleEn:
      '4,800+ USMLE & EMLE clinical vignettes, adaptive weak-areas training, and interactive 3D flashcards.',
    subtitleAr:
      'المنصة الطبية الذكية لطلاب الطب والعلوم الصحية — شروحات إكلينيكية وتدريب تكيفي متكامل',
    badges: [
      { label: '4,800+ Clinical Cases', accent: 'teal' },
      { label: '16 Medical Courses', accent: 'slate' },
      { label: 'USMLE & EMLE Ready', accent: 'amber' },
    ],
    routeLabel: 'med-question-bank.vercel.app',
  });
}
