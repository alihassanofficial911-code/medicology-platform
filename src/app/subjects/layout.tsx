import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Subjects & Medical Courses | المواد والمقررات — Medicology',
  description:
    'Explore 16 Human Medicine modules across Years 1–5 & Internship and Lotus University Applied Health Sciences courses with structured chapters and progress tracking. استعرض المواد والشباتر الدراسية على Medicology.',
  openGraph: {
    title: 'Medicology Subjects | المواد والمقررات الطبية',
    description:
      '16 comprehensive Human Medicine courses + Lotus University Applied Health Sciences curriculum organized by academic year.',
    url: '/subjects',
    type: 'website',
    siteName: 'Medicology',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medicology Subjects | المواد والمقررات الطبية',
    description:
      '16 comprehensive Human Medicine courses + Lotus University Applied Health Sciences curriculum organized by academic year.',
  },
};

export default function SubjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
