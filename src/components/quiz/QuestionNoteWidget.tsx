'use client';

import React, { useState, useEffect } from 'react';
import { StickyNote, Check, Edit3, Trash2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { getQuestionNote, saveQuestionNote } from '@/lib/question-interactions';

interface QuestionNoteWidgetProps {
  questionId: string;
}

export default function QuestionNoteWidget({ questionId }: QuestionNoteWidgetProps) {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = getQuestionNote(questionId);
    setNote(existing);
    if (existing) {
      setIsOpen(true);
    }
  }, [questionId]);

  const handleSave = () => {
    saveQuestionNote(questionId, note);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);

    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('med_token') : null;
      fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify({ questionId, note }),
      }).catch(() => {});
    } catch {}
  };

  const handleDelete = () => {
    saveQuestionNote(questionId, '');
    setNote('');
    setIsOpen(false);

    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('med_token') : null;
      fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify({ questionId, note: '' }),
      }).catch(() => {});
    } catch {}
  };

  return (
    <div className="mt-3">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="text-xs text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 flex items-center gap-1.5 transition-colors"
        >
          <StickyNote className="w-3.5 h-3.5" />
          <span>{language === 'ar' ? '➕ أضف ملاحظة شخصية / تجميعة' : '➕ Add Personal Mnemonic/Note'}</span>
        </button>
      ) : (
        <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 animate-fade-in text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <StickyNote className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'ملاحظتك الشخصية على هذا السؤال:' : 'Your Personal Note:'}</span>
            </span>
            <div className="flex items-center gap-2">
              {note && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="text-red-500 hover:underline flex items-center gap-1 text-[11px]"
                  title="Delete Note"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{language === 'ar' ? 'حذف' : 'Delete'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-[11px]"
              >
                {language === 'ar' ? 'إخفاء' : 'Hide'}
              </button>
            </div>
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={
              language === 'ar'
                ? 'اكتب تلخيصك، كلمة سر، أو ربط سريري لهذا السؤال لحفظه في ذاكرتك...'
                : 'Write your clinical mnemonic or key concept summary...'
            }
            rows={2}
            className="w-full p-2 rounded-lg bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800 text-xs text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:ring-1 focus:ring-amber-500"
          />

          <div className="flex justify-end mt-2">
            <button
              type="button"
              onClick={handleSave}
              className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold flex items-center gap-1 text-xs shadow-sm transition-colors"
            >
              {saved ? (
                <>
                  <Check className="w-3 h-3" />
                  <span>{language === 'ar' ? 'تم الحفظ!' : 'Saved!'}</span>
                </>
              ) : (
                <>
                  <Edit3 className="w-3 h-3" />
                  <span>{language === 'ar' ? 'حفظ الملاحظة' : 'Save Note'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
