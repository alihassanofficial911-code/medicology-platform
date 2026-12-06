'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { Question, Subject, Chapter } from '@/lib/types';
import { allSubjectsCatalog } from '@/lib/sample-data';

interface ContentContextType {
  questions: Question[];
  subjects: Subject[];
  countsBySubject: Record<string, number>;
  refreshSubjects: () => Promise<void>;
  addQuestion: (question: Omit<Question, 'id'>) => Question;
  updateQuestion: (questionId: string, data: Partial<Question>) => void;
  deleteQuestion: (questionId: string) => void;
  addChapter: (subjectId: string, chapter: { nameAr: string; nameEn: string }) => Chapter;
  deleteChapter: (subjectId: string, chapterId: string) => void;
  getQuestionsBySubject: (subjectId: string) => Question[];
  getQuestionsByChapter: (subjectId: string, chapterId: string) => Question[];
  getQuestionById: (id: string) => Question | undefined;
  getSubjectById: (id: string) => Subject | undefined;
  resetToOriginalQuestions: () => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  // Store changes relative to base 4,800 questions to maintain high performance and low storage
  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);
  const [editedQuestions, setEditedQuestions] = useState<Record<string, Partial<Question>>>({});
  const [deletedIds, setDeletedIds] = useState<string[]>([]);
  const [customChapters, setCustomChapters] = useState<Record<string, Chapter[]>>({});
  const [serverSubjects, setServerSubjects] = useState<Subject[] | null>(null);
  const [countsBySubject, setCountsBySubject] = useState<Record<string, number>>({});

  const refreshSubjects = useCallback(async () => {
    try {
      const res = await fetch('/api/subjects', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.subjects)) {
        setServerSubjects(data.subjects);
      }
      if (data.countsBySubject && typeof data.countsBySubject === 'object') {
        setCountsBySubject(data.countsBySubject);
      }
    } catch {}
  }, []);

  // Load from localStorage and server on mount
  useEffect(() => {
    try {
      const storedCustom = localStorage.getItem('med_custom_questions');
      if (storedCustom) setCustomQuestions(JSON.parse(storedCustom));

      const storedEdits = localStorage.getItem('med_edited_questions');
      if (storedEdits) setEditedQuestions(JSON.parse(storedEdits));

      const storedDeletions = localStorage.getItem('med_deleted_question_ids');
      if (storedDeletions) setDeletedIds(JSON.parse(storedDeletions));

      const storedChapters = localStorage.getItem('med_custom_chapters');
      if (storedChapters) setCustomChapters(JSON.parse(storedChapters));
    } catch (e) {
      console.error('Error loading content modifications from localStorage', e);
    }
    setMounted(true);
    refreshSubjects();
  }, [refreshSubjects]);

  // Save changes to localStorage
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem('med_custom_questions', JSON.stringify(customQuestions));
      localStorage.setItem('med_edited_questions', JSON.stringify(editedQuestions));
      localStorage.setItem('med_deleted_question_ids', JSON.stringify(deletedIds));
      localStorage.setItem('med_custom_chapters', JSON.stringify(customChapters));
    } catch (e) {
      console.error('Error saving content modifications to localStorage', e);
    }
  }, [customQuestions, editedQuestions, deletedIds, customChapters, mounted]);

  // Merge subjects with server catalog and custom chapters
  const subjects = useMemo(() => {
    const baseList = serverSubjects && serverSubjects.length > 0 ? serverSubjects : allSubjectsCatalog;
    return baseList.map((sub) => {
      const extraChapters = customChapters[sub.id] || [];
      if (extraChapters.length === 0) return sub;
      const existingIds = new Set((sub.chapters || []).map((c) => c.id));
      const newExtra = extraChapters.filter((c) => !existingIds.has(c.id));
      if (newExtra.length === 0) return sub;
      return {
        ...sub,
        chapters: [...(sub.chapters || []), ...newExtra],
      };
    });
  }, [serverSubjects, customChapters]);

  // Active custom/edited questions only (Base 4,800 questions are queried on-demand from server/API)
  const questions = useMemo(() => {
    const deletedSet = new Set(deletedIds);
    return customQuestions
      .filter((q) => !deletedSet.has(q.id))
      .map((q) => {
        if (editedQuestions[q.id]) {
          return { ...q, ...editedQuestions[q.id] } as Question;
        }
        return q;
      });
  }, [customQuestions, editedQuestions, deletedIds]);

  // Add question
  const addQuestion = useCallback((qData: Omit<Question, 'id'>): Question => {
    const newId = `${qData.subjectId.slice(0, 4)}-admin-${Date.now().toString().slice(-6)}`;
    const newQuestion: Question = {
      ...qData,
      id: newId,
    };
    setCustomQuestions((prev) => [newQuestion, ...prev]);
    return newQuestion;
  }, []);

  // Update question
  const updateQuestion = useCallback((questionId: string, data: Partial<Question>) => {
    setEditedQuestions((prev) => ({
      ...prev,
      [questionId]: {
        ...(prev[questionId] || {}),
        ...data,
      },
    }));
  }, []);

  // Delete question
  const deleteQuestion = useCallback((questionId: string) => {
    setDeletedIds((prev) => (prev.includes(questionId) ? prev : [...prev, questionId]));
  }, []);

  // Add Chapter to a subject
  const addChapter = useCallback(
    (subjectId: string, chapterData: { nameAr: string; nameEn: string }): Chapter => {
      const chapterId = `${subjectId}-ch-${Date.now().toString().slice(-5)}`;
      const newChapter: Chapter = {
        id: chapterId,
        subjectId,
        nameAr: chapterData.nameAr,
        nameEn: chapterData.nameEn,
        order: 99,
      };

      setCustomChapters((prev) => ({
        ...prev,
        [subjectId]: [...(prev[subjectId] || []), newChapter],
      }));

      return newChapter;
    },
    []
  );

  // Delete Chapter
  const deleteChapter = useCallback((subjectId: string, chapterId: string) => {
    setCustomChapters((prev) => ({
      ...prev,
      [subjectId]: (prev[subjectId] || []).filter((ch) => ch.id !== chapterId),
    }));
  }, []);

  // Query helpers
  const getQuestionsBySubject = useCallback(
    (subjectId: string): Question[] => {
      return questions.filter((q) => q.subjectId === subjectId);
    },
    [questions]
  );

  const getQuestionsByChapter = useCallback(
    (subjectId: string, chapterId: string): Question[] => {
      return questions.filter((q) => q.subjectId === subjectId && q.chapterId === chapterId);
    },
    [questions]
  );

  const getQuestionById = useCallback(
    (id: string): Question | undefined => {
      return questions.find((q) => q.id === id);
    },
    [questions]
  );

  const getSubjectById = useCallback(
    (id: string): Subject | undefined => {
      return subjects.find((s) => s.id === id);
    },
    [subjects]
  );

  // Reset all questions and chapters back to the default original 4,800
  const resetToOriginalQuestions = useCallback(() => {
    setCustomQuestions([]);
    setEditedQuestions({});
    setDeletedIds([]);
    setCustomChapters({});
    localStorage.removeItem('med_custom_questions');
    localStorage.removeItem('med_edited_questions');
    localStorage.removeItem('med_deleted_question_ids');
    localStorage.removeItem('med_custom_chapters');
  }, []);

  return (
    <ContentContext.Provider
      value={{
        questions,
        subjects,
        countsBySubject,
        refreshSubjects,
        addQuestion,
        updateQuestion,
        deleteQuestion,
        addChapter,
        deleteChapter,
        getQuestionsBySubject,
        getQuestionsByChapter,
        getQuestionById,
        getSubjectById,
        resetToOriginalQuestions,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
}
