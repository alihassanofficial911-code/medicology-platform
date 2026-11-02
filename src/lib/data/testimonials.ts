import { StudentTestimonial } from '@/lib/types';

// Zero Fake Data: Strictly real student testimonials approved by admin from database
export const initialTestimonials: StudentTestimonial[] = [];
export const studentTestimonials: StudentTestimonial[] = [];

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
