import { OG_SIZE, renderMedicologyOgCard } from '@/lib/og-card';

export const runtime = 'edge';

export const alt = 'Medicology Pricing & Subscriptions | باقات الاشتراك';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function PricingOpenGraphImage() {
  return renderMedicologyOgCard({
    eyebrow: 'Student-Friendly Plans',
    title: 'Flexible Study Subscriptions',
    subtitleEn:
      'Unlock full clinical explanations, timed exam simulators, adaptive weak-areas drills, and unlimited practice.',
    subtitleAr:
      'باقات مرنة بالمادة أو بالفرقة أو بالوصول الشامل مصممة خصيصاً لطلاب الطب في مصر',
    badges: [
      { label: 'Single Subject', accent: 'teal' },
      { label: 'Full Year Pass', accent: 'slate' },
      { label: 'Instant Activation', accent: 'amber' },
    ],
    routeLabel: 'Medicology / Pricing',
  });
}
