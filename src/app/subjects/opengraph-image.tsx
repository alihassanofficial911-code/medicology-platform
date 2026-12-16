import { OG_SIZE, renderMedicologyOgCard } from '@/lib/og-card';

export const runtime = 'edge';

export const alt = 'Medicology Subjects — Medical & Applied Health Courses | المواد الدراسية';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function SubjectsOpenGraphImage() {
  return renderMedicologyOgCard({
    eyebrow: 'Structured Curriculum',
    title: 'Medical Courses & Chapters',
    subtitleEn:
      'Browse basic sciences, clinical rotations, and Lotus Applied Health courses organized by your university curriculum.',
    subtitleAr:
      'تصفح المقررات والأبواب الدراسية للطب البشري وكلية تكنولوجيا العلوم الصحية التطبيقية',
    badges: [
      { label: '16 Medicine Modules', accent: 'teal' },
      { label: 'University Curricula', accent: 'slate' },
      { label: 'Progress Tracking', accent: 'amber' },
    ],
    routeLabel: 'Medicology / Subjects',
  });
}
