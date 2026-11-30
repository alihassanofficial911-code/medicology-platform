'use client';

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, X, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { submitQuestionReport } from '@/lib/question-interactions';

interface ReportQuestionModalProps {
  questionId: string;
  subjectId: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ReportQuestionModal({
  questionId,
  subjectId,
  isOpen,
  onClose,
}: ReportQuestionModalProps) {
  const { language } = useLanguage();
  const { user } = useAuth();

  const [reason, setReason] = useState<'incorrect_answer' | 'scientific_typo' | 'outdated_reference' | 'missing_explanation' | 'other'>('incorrect_answer');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim()) return;

    submitQuestionReport({
      questionId,
      subjectId,
      userEmail: user?.email || 'guest@medbank.eg',
      userName: user?.name || (language === 'ar' ? 'طالب' : 'Student'),
      reason,
      details: details.trim(),
    });

    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('med_token') : null;
      fetch('/api/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify({
          questionId,
          subjectId,
          userEmail: user?.email || 'guest@medbank.eg',
          userName: user?.name || (language === 'ar' ? 'طالب' : 'Student'),
          reason,
          details: details.trim(),
        }),
      }).catch(() => {});
    } catch {}

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setDetails('');
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl relative">
        <button
          onClick={onClose}
          className={`absolute top-4 ${language === 'ar' ? 'left-4' : 'right-4'} text-slate-400 hover:text-slate-600 dark:hover:text-slate-200`}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-9 h-9 rounded-xl bg-red-100 dark:bg-red-950/60 text-red-600 flex items-center justify-center">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {language === 'ar' ? 'الإبلاغ عن خطأ في السؤال' : 'Report Question Error'}
            </h3>
            <p className="text-[11px] text-slate-500">
              {language === 'ar' ? `رقم السؤال: ${questionId}` : `Question ID: ${questionId}`}
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="py-8 text-center animate-fade-in">
            <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <p className="font-bold text-sm text-slate-900 dark:text-white">
              {language === 'ar' ? 'شكراً لمساهمتك! تم إرسال البلاغ للأدمن' : 'Report Submitted to Admin'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'ar'
                ? 'سيقوم الفريق الطبي بمراجعة السؤال وتصحيحه فوراً.'
                : 'Our clinical board will review and update the item immediately.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {language === 'ar' ? 'نوع المشكلة:' : 'Issue Type:'}
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value as any)}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:ring-2 focus:ring-primary-500"
              >
                <option value="incorrect_answer">
                  {language === 'ar' ? 'الإجابة الصحيحة المحددة غير دقيقة' : 'Incorrect marked answer'}
                </option>
                <option value="scientific_typo">
                  {language === 'ar' ? 'خطأ إملائي أو علمي في نص السؤال أو الخيارات' : 'Scientific or typo in stem/options'}
                </option>
                <option value="outdated_reference">
                  {language === 'ar' ? 'المرجع أو المعلومة قديمة ومحدثة في اللائحة الجديدة' : 'Outdated guideline/reference'}
                </option>
                <option value="missing_explanation">
                  {language === 'ar' ? 'الشرح الطبي غير كافٍ أو غير واضح' : 'Incomplete or unclear rationale'}
                </option>
                <option value="other">
                  {language === 'ar' ? 'ملاحظة أخرى' : 'Other feedback'}
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {language === 'ar' ? 'تفاصيل الملاحظة والتصحيح المقترح:' : 'Details & Suggested Correction:'}
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={
                  language === 'ar'
                    ? 'اكتب توضيحك أو المرجع الصحيح هنا لمساعدة الفريق الطبي...'
                    : 'Describe the issue or reference book page...'
                }
                rows={4}
                required
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs leading-relaxed focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="btn-primary flex-1 py-2.5 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'إرسال البلاغ' : 'Submit Report'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-ghost py-2.5 px-4 text-xs text-slate-500"
              >
                {language === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
