import { Question, Subject } from './types';
import { universities, years, subjects, doesYearPassCoverSubject, getSubjectShortLabel } from './data/subjects';
import {
  UNIVERSITY_CURRICULA,
  EMLE_NATIONAL_CYCLES,
  formatYearLevelLabel,
  normalizeYearLevel,
  resolveUniversityCurriculum,
  getSubjectYearForUniversity,
  getSubjectYearsForUniversity,
  getSmartExamSuggestions,
} from './data/universityCurricula';

export {
  universities,
  years,
  subjects,
  doesYearPassCoverSubject,
  getSubjectShortLabel,
  UNIVERSITY_CURRICULA,
  EMLE_NATIONAL_CYCLES,
  formatYearLevelLabel,
  normalizeYearLevel,
  resolveUniversityCurriculum,
  getSubjectYearForUniversity,
  getSubjectYearsForUniversity,
  getSmartExamSuggestions,
};

/**
 * Proprietary question banks are stored exclusively in Supabase PostgreSQL.
 * This public portfolio repository ships with an empty fallback array (`[]`)
 * while preserving subject/chapter metadata and typed query helpers.
 */
export const allQuestions: Question[] = [];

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
