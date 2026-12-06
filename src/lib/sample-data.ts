import { Question, Subject } from './types';
import { universities, years, subjects, doesYearPassCoverSubject, getSubjectShortLabel } from './data/subjects';
import {
  LOTUS_CURRICULUM_SUBJECTS,
  LOTUS_DEPARTMENTS,
  ACTIVE_LOTUS_DEPARTMENTS,
  ACTIVE_LOTUS_DEPARTMENT_IDS,
  DEFAULT_LOTUS_DEPARTMENT_ID,
  LOTUS_YEAR_SUMMARIES,
  LOTUS_UNIVERSITY_ID,
  LOTUS_UNIVERSITY_NAME_AR,
  LOTUS_UNIVERSITY_NAME_EN,
  LOTUS_SHORT_NAME_AR,
  LOTUS_SHORT_NAME_EN,
  LOTUS_BADGE_AR,
  LOTUS_BADGE_EN,
  LOTUS_BYLAW_AR,
  LOTUS_BYLAW_EN,
  LOTUS_VALID_YEARS,
  LOTUS_YEARS,
  getLotusSubjectsFor,
  getLotusDepartmentById,
  isLotusUniversity,
  isLotusSubjectId,
  isLotusDepartmentId,
  isActiveLotusDepartment,
  formatLotusYearLabel,
} from './data/lotusAppliedHealth';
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

export const allSubjectsCatalog: Subject[] = [...subjects, ...LOTUS_CURRICULUM_SUBJECTS];

export {
  universities,
  years,
  subjects,
  doesYearPassCoverSubject,
  getSubjectShortLabel,
  LOTUS_CURRICULUM_SUBJECTS,
  LOTUS_DEPARTMENTS,
  ACTIVE_LOTUS_DEPARTMENTS,
  ACTIVE_LOTUS_DEPARTMENT_IDS,
  DEFAULT_LOTUS_DEPARTMENT_ID,
  LOTUS_YEAR_SUMMARIES,
  LOTUS_UNIVERSITY_ID,
  LOTUS_UNIVERSITY_NAME_AR,
  LOTUS_UNIVERSITY_NAME_EN,
  LOTUS_SHORT_NAME_AR,
  LOTUS_SHORT_NAME_EN,
  LOTUS_BADGE_AR,
  LOTUS_BADGE_EN,
  LOTUS_BYLAW_AR,
  LOTUS_BYLAW_EN,
  LOTUS_VALID_YEARS,
  LOTUS_YEARS,
  getLotusSubjectsFor,
  getLotusSubjectsFor as getLotusSubjectsForStudent,
  getLotusDepartmentById,
  isLotusUniversity,
  isLotusSubjectId,
  isLotusDepartmentId,
  isActiveLotusDepartment,
  formatLotusYearLabel,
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
  return allSubjectsCatalog.find((s) => s.id === id);
}

export function getChapterQuestionCount(subjectId: string, chapterId: string): number {
  return allQuestions.filter((q) => q.subjectId === subjectId && q.chapterId === chapterId).length;
}
