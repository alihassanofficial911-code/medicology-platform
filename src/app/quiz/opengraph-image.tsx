import { OG_SIZE, renderMedicologyOgCard } from '@/lib/og-card';

export const runtime = 'edge';

export const alt = 'Medicology Quiz Engine & Adaptive Practice | الاختبارات الذكية';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function QuizOpenGraphImage() {
  return renderMedicologyOgCard({
    eyebrow: 'Adaptive Clinical Engine',
    title: 'Custom Quiz & Board Simulator',
    subtitleEn:
      'Practice by chapter, target weak areas automatically, or take timed EMLE & USMLE exam blocks with full rationales.',
    subtitleAr:
      'اختبارات مخصصة، تدريب ذكي لنقاط الضعف، ومحاكاة امتحانات EMLE & USMLE بوقت فعلي',
    badges: [
      { label: 'Practice & Exam Modes', accent: 'teal' },
      { label: 'Smart Weak-Areas', accent: 'slate' },
      { label: 'EMLE & USMLE Mocks', accent: 'amber' },
    ],
    routeLabel: 'Medicology / Quiz',
  });
}
