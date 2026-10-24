import { Question, Subject, YearInfo, University } from './types';
import { universities, years, subjects } from './data/subjects';

// Import questions from all 16 subjects
import { anatomyQuestions } from './data/questions/anatomy';
import { physiologyQuestions } from './data/questions/physiology';
import { biochemistryQuestions } from './data/questions/biochemistry';
import { histologyQuestions } from './data/questions/histology';
import { pathologyQuestions } from './data/questions/pathology';
import { pharmacologyQuestions } from './data/questions/pharmacology';
import { microbiologyQuestions } from './data/questions/microbiology';
import { parasitologyQuestions } from './data/questions/parasitology';
import { communityQuestions } from './data/questions/community';
import { forensicQuestions } from './data/questions/forensic';
import { ophthalmologyQuestions } from './data/questions/ophthalmology';
import { entQuestions } from './data/questions/ent';
import { pediatricsQuestions } from './data/questions/pediatrics';
import { obgynQuestions } from './data/questions/obgyn';
import { internalMedicineQuestions } from './data/questions/internal-medicine';
import { generalSurgeryQuestions } from './data/questions/general-surgery';

export { universities, years, subjects };

// ============================================
// بنك الأسئلة الشامل لجميع المواد الطبية
// ============================================
export const allQuestions: Question[] = [
  ...anatomyQuestions,
  ...physiologyQuestions,
  ...biochemistryQuestions,
  ...histologyQuestions,
  ...pathologyQuestions,
  ...pharmacologyQuestions,
  ...microbiologyQuestions,
  ...parasitologyQuestions,
  ...communityQuestions,
  ...forensicQuestions,
  ...ophthalmologyQuestions,
  ...entQuestions,
  ...pediatricsQuestions,
  ...obgynQuestions,
  ...internalMedicineQuestions,
  ...generalSurgeryQuestions,
];

// ============================================
// دوال الاستعلام المساعدة (Query Helpers)
// ============================================

export function getQuestionsBySubject(subjectId: string): Question[] {
  return allQuestions.filter((q) => q.subjectId === subjectId);
}

export function getQuestionsByChapter(subjectId: string, chapterId: string): Question[] {
  return allQuestions.filter((q) => q.subjectId === subjectId && q.chapterId === chapterId);
}

export function getQuestionById(id: string): Question | undefined {
  return allQuestions.find((q) => q.id === id);
}

export function getQuestionsByDifficulty(subjectId: string, difficulty: string): Question[] {
  return allQuestions.filter((q) => q.subjectId === subjectId && q.difficulty === difficulty);
}

export function getSubjectById(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

export function getChapterQuestionCount(subjectId: string, chapterId: string): number {
  return allQuestions.filter((q) => q.subjectId === subjectId && q.chapterId === chapterId).length;
}
