import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Plans & Pricing | الباقات والاشتراكات — Medicology',
  description:
    'Flexible student-friendly single-subject, academic year, and all-access plans on Medicology with instant promo code redemption. باقات اشتراك مرنة لطلاب الطب على Medicology.',
  openGraph: {
    title: 'Medicology Pricing & Student Plans | باقات الاشتراك',
    description:
      'Affordable single-subject, yearly, and all-access subscriptions designed for medical students in Egypt.',
    url: '/pricing',
    type: 'website',
    siteName: 'Medicology',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medicology Pricing & Student Plans | باقات الاشتراك',
    description:
      'Affordable single-subject, yearly, and all-access subscriptions designed for medical students in Egypt.',
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
