import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Custom Quiz & Adaptive Practice | منشئ الاختبارات والتدريب الذكي — Medicology',
  description:
    'Build custom clinical quizzes, launch Smart Weak-Areas adaptive drills, or simulate timed EMLE & USMLE board blocks. أنشئ اختبارك المخصص أو تدريب نقاط الضعف الذكي على Medicology.',
  openGraph: {
    title: 'Medicology Quiz Engine | الاختبارات والتدريب التكيفي الذكي',
    description:
      'Custom chapter quizzes, Smart Weak-Areas adaptive drills, and timed EMLE & USMLE board mock blocks.',
    url: '/quiz',
    type: 'website',
    siteName: 'Medicology',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medicology Quiz Engine | الاختبارات والتدريب التكيفي الذكي',
    description:
      'Custom chapter quizzes, Smart Weak-Areas adaptive drills, and timed EMLE & USMLE board mock blocks.',
  },
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}
