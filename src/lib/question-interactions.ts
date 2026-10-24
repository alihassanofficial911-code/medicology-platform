import { QuestionNote, QuestionReport } from '@/lib/types';
import { getFromStorage, saveToStorage } from '@/lib/utils';

const NOTES_KEY = 'med_question_notes';
const REPORTS_KEY = 'med_question_reports';

export function getQuestionNote(questionId: string): string {
  const notes = getFromStorage<Record<string, QuestionNote>>(NOTES_KEY, {});
  return notes[questionId]?.note || '';
}

export function saveQuestionNote(questionId: string, note: string) {
  const notes = getFromStorage<Record<string, QuestionNote>>(NOTES_KEY, {});
  if (!note.trim()) {
    delete notes[questionId];
  } else {
    notes[questionId] = {
      questionId,
      note: note.trim(),
      updatedAt: new Date().toISOString(),
    };
  }
  saveToStorage(NOTES_KEY, notes);
}

export function getAllQuestionNotes(): Record<string, QuestionNote> {
  return getFromStorage<Record<string, QuestionNote>>(NOTES_KEY, {});
}

export function submitQuestionReport(data: Omit<QuestionReport, 'id' | 'createdAt' | 'status'>): QuestionReport {
  const reports = getFromStorage<QuestionReport[]>(REPORTS_KEY, []);
  const newReport: QuestionReport = {
    ...data,
    id: 'rep_' + Date.now().toString(36),
    createdAt: new Date().toISOString(),
    status: 'pending',
  };
  reports.unshift(newReport);
  saveToStorage(REPORTS_KEY, reports);
  return newReport;
}

export function getAllQuestionReports(): QuestionReport[] {
  return getFromStorage<QuestionReport[]>(REPORTS_KEY, []);
}

export function updateReportStatus(reportId: string, status: 'reviewed' | 'resolved', adminNote?: string) {
  const reports = getAllQuestionReports();
  const idx = reports.findIndex((r) => r.id === reportId);
  if (idx !== -1) {
    reports[idx].status = status;
    if (adminNote) reports[idx].adminNote = adminNote;
    if (status === 'resolved') reports[idx].resolvedAt = new Date().toISOString();
    saveToStorage(REPORTS_KEY, reports);
  }
}
