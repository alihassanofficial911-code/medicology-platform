'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Trash2, BookOpen, ChevronDown, ChevronUp, Filter, Play, Clock, Sparkles, Brain, CheckCircle2 } from 'lucide-react';
import { getFromStorage, saveToStorage, getDifficultyLabel, getDifficultyColor } from '@/lib/utils';
import { getQuestionById, subjects } from '@/lib/sample-data';
import { Question } from '@/lib/types';
import { useLanguage } from '@/context/LanguageContext';
import { getSpacedRepetitionItems, isItemDue } from '@/lib/spaced-repetition';
import ImageLightbox from '@/components/ui/ImageLightbox';
import QuestionNoteWidget from '@/components/quiz/QuestionNoteWidget';

export default function MistakesPage() {
  const { language } = useLanguage();
  const [mistakeIds, setMistakeIds] = useState<string[]>(() => getFromStorage<string[]>('mistakes', []));
  const [filterSubject, setFilterSubject] = useState('all');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [filterBox, setFilterBox] = useState<'all' | 'due' | '1' | '2' | '3' | '4'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Sync with live Supabase database for authenticated students
  React.useEffect(() => {
    fetch('/api/stats/progress')
      .then((r) => r.json())
      .then((data) => {
        if (data?.mistakes && Array.isArray(data.mistakes) && data.mistakes.length > 0) {
          setMistakeIds((prev) => Array.from(new Set([...prev, ...data.mistakes])));
        }
      })
      .catch(() => {});
  }, []);

  const spacedItems = useMemo(() => getSpacedRepetitionItems(), [mistakeIds]);

  const dueCount = useMemo(() => {
    return mistakeIds.filter((id) => {
      const item = spacedItems[id];
      return !item || isItemDue(item);
    }).length;
  }, [mistakeIds, spacedItems]);

  const box1Count = useMemo(() => mistakeIds.filter((id) => (spacedItems[id]?.box || 1) === 1).length, [mistakeIds, spacedItems]);
  const box2Count = useMemo(() => mistakeIds.filter((id) => spacedItems[id]?.box === 2).length, [mistakeIds, spacedItems]);
  const box3Count = useMemo(() => mistakeIds.filter((id) => spacedItems[id]?.box === 3).length, [mistakeIds, spacedItems]);
  const box4Count = useMemo(() => mistakeIds.filter((id) => spacedItems[id]?.box === 4).length, [mistakeIds, spacedItems]);

  const mistakeQuestions = useMemo(() => {
    let questions = mistakeIds
      .map((id) => getQuestionById(id))
      .filter((q): q is Question => q !== undefined);

    if (filterSubject !== 'all') {
      questions = questions.filter((q) => q.subjectId === filterSubject);
    }
    if (filterDifficulty !== 'all') {
      questions = questions.filter((q) => q.difficulty === filterDifficulty);
    }
    if (filterBox === 'due') {
      questions = questions.filter((q) => {
        const item = spacedItems[q.id];
        return !item || isItemDue(item);
      });
    } else if (filterBox !== 'all') {
      const targetBox = parseInt(filterBox);
      questions = questions.filter((q) => (spacedItems[q.id]?.box || 1) === targetBox);
    }
    return questions;
  }, [mistakeIds, filterSubject, filterDifficulty, filterBox, spacedItems]);

  const removeFromMistakes = (questionId: string) => {
    const updated = mistakeIds.filter((id) => id !== questionId);
    setMistakeIds(updated);
    saveToStorage('mistakes', updated);
  };

  const letterMap = language === 'ar' ? ['أ', 'ب', 'ج', 'د', 'هـ', 'و'] : ['A', 'B', 'C', 'D', 'E', 'F'];

  if (mistakeIds.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-2xl font-bold mb-2">
          {language === 'ar' ? 'ما عندكش أخطاء!' : 'No Mistakes Recorded!'}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          {language === 'ar'
            ? 'استمر كده! أي سؤال تغلط فيه هيظهر هنا بنظام المراجعة المتباعدة عشان تثبته في الذاكرة'
            : 'Great job! Missed questions will automatically appear here with Spaced Repetition for long-term retention'}
        </p>
        <Link href="/subjects" className="btn-primary inline-block">
          {language === 'ar' ? 'ابدأ التدريب' : 'Start Practice'}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
          <span>❌</span>
          <span>{language === 'ar' ? 'سجل الأخطاء والمراجعة المتباعدة' : 'Mistakes & Spaced Repetition'}</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
          {language === 'ar'
            ? `نظام لايتنر (Leitner System): الأسئلة الصعبة تتكرر يومياً، ثم بعد 3 و7 أيام حتى تصل لمرحلة الإتقان.`
            : `Leitner Spaced Repetition: Tricky questions repeat daily, then 3 & 7 days until permanently mastered.`}
        </p>
      </div>

      {/* Leitner Box Status Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <button
          onClick={() => setFilterBox(filterBox === '1' ? 'all' : '1')}
          className={`p-3 rounded-2xl border text-center transition-all ${
            filterBox === '1'
              ? 'border-red-500 bg-red-50 dark:bg-red-950/40 ring-2 ring-red-400'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
          }`}
        >
          <div className="text-xs text-slate-500 font-bold mb-1">
            {language === 'ar' ? '📦 الصندوق 1 (يومي)' : 'Box 1 (Daily)'}
          </div>
          <div className="text-2xl font-black text-red-600">{box1Count}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">{language === 'ar' ? 'تكرار بعد 24 ساعة' : 'Interval: 1 Day'}</div>
        </button>

        <button
          onClick={() => setFilterBox(filterBox === '2' ? 'all' : '2')}
          className={`p-3 rounded-2xl border text-center transition-all ${
            filterBox === '2'
              ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 ring-2 ring-amber-400'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
          }`}
        >
          <div className="text-xs text-slate-500 font-bold mb-1">
            {language === 'ar' ? '📦 الصندوق 2 (3 أيام)' : 'Box 2 (3 Days)'}
          </div>
          <div className="text-2xl font-black text-amber-600">{box2Count}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">{language === 'ar' ? 'صح مرة واحدة' : '1 Correct streak'}</div>
        </button>

        <button
          onClick={() => setFilterBox(filterBox === '3' ? 'all' : '3')}
          className={`p-3 rounded-2xl border text-center transition-all ${
            filterBox === '3'
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 ring-2 ring-blue-400'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
          }`}
        >
          <div className="text-xs text-slate-500 font-bold mb-1">
            {language === 'ar' ? '📦 الصندوق 3 (أسبوع)' : 'Box 3 (Weekly)'}
          </div>
          <div className="text-2xl font-black text-blue-600">{box3Count}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">{language === 'ar' ? 'صح مرتين' : '2 Correct streak'}</div>
        </button>

        <button
          onClick={() => setFilterBox(filterBox === '4' ? 'all' : '4')}
          className={`p-3 rounded-2xl border text-center transition-all ${
            filterBox === '4'
              ? 'border-green-500 bg-green-50 dark:bg-green-950/40 ring-2 ring-green-400'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
          }`}
        >
          <div className="text-xs text-slate-500 font-bold mb-1 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-green-500" />
            <span>{language === 'ar' ? 'تم الإتقان ✨' : 'Mastered ✨'}</span>
          </div>
          <div className="text-2xl font-black text-green-600">{box4Count}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">{language === 'ar' ? 'صح 3 مرات متتالية' : '3+ Correct streak'}</div>
        </button>
      </div>

      {/* Due Today Quick Practice Banner */}
      {dueCount > 0 && (
        <div className="card p-4 mb-6 bg-gradient-to-r from-red-500 to-amber-500 text-white flex items-center justify-between gap-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3">
            <Brain className="w-8 h-8 text-white flex-shrink-0 animate-bounce" />
            <div>
              <h3 className="font-bold text-sm">
                {language === 'ar'
                  ? `جلسة مراجعة متباعدة لليوم: ${dueCount} سؤال مستحق المراجعة`
                  : `Due for Review Today: ${dueCount} questions ready`}
              </h3>
              <p className="text-[11px] text-white/90">
                {language === 'ar'
                  ? 'حل الأسئلة المستحقة اليوم ينقلها إلى الصندوق التالي ويثبتها في الذاكرة طويلة الأمد.'
                  : 'Solving due questions advances them to higher retention boxes.'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setFilterBox('due')}
            className="px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-xs whitespace-nowrap shadow hover:bg-slate-100 transition-colors"
          >
            {language === 'ar' ? 'عرض المستحق ⚡' : 'View Due ⚡'}
          </button>
        </div>
      )}

      {/* Filters Bar */}
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
        <select
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">{language === 'ar' ? 'كل المواد' : 'All Subjects'}</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.icon} {language === 'ar' ? s.nameAr : s.nameEn}
            </option>
          ))}
        </select>

        <select
          value={filterDifficulty}
          onChange={(e) => setFilterDifficulty(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">{language === 'ar' ? 'كل الصعوبات' : 'All Difficulties'}</option>
          <option value="easy">{language === 'ar' ? 'سهل' : 'Easy'}</option>
          <option value="medium">{language === 'ar' ? 'متوسط' : 'Medium'}</option>
          <option value="hard">{language === 'ar' ? 'صعب' : 'Hard'}</option>
        </select>

        <select
          value={filterBox}
          onChange={(e) => setFilterBox(e.target.value as any)}
          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">{language === 'ar' ? 'كل الصناديق' : 'All Retention Boxes'}</option>
          <option value="due">{language === 'ar' ? 'مستحق المراجعة الآن' : 'Due for Review Today'}</option>
          <option value="1">{language === 'ar' ? 'الصندوق 1 (يومي)' : 'Box 1 (Daily)'}</option>
          <option value="2">{language === 'ar' ? 'الصندوق 2 (3 أيام)' : 'Box 2 (3 Days)'}</option>
          <option value="3">{language === 'ar' ? 'الصندوق 3 (أسبوع)' : 'Box 3 (Weekly)'}</option>
          <option value="4">{language === 'ar' ? 'تم الإتقان (14 يوم)' : 'Mastered (14 Days)'}</option>
        </select>
      </div>

      {/* Practice Filtered Button */}
      {mistakeQuestions.length > 0 && (
        <Link
          href={`/quiz?subject=${mistakeQuestions[0].subjectId}&mode=practice`}
          className="btn-primary w-full text-center py-3 mb-6 flex items-center justify-center gap-2 block shadow-md font-bold"
        >
          <Play className="w-5 h-5" />
          {language === 'ar'
            ? `بدء جلسة تدريب على الأسئلة المعروضة (${mistakeQuestions.length} سؤال)`
            : `Practice Filtered Questions (${mistakeQuestions.length} Qs)`}
        </Link>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {mistakeQuestions.map((q) => {
          const isExpanded = expandedId === q.id;
          const sub = subjects.find((s) => s.id === q.subjectId);
          const item = spacedItems[q.id];
          const currentBox = item?.box || 1;
          const isDue = isItemDue(item || { questionId: q.id, subjectId: q.subjectId, box: 1, lastReviewedAt: '', nextReviewAt: '', consecutiveCorrect: 0 });

          return (
            <div key={q.id} className="card p-4 sm:p-5 border-r-4 border-r-red-500 transition-all">
              <button
                onClick={() => setExpandedId(isExpanded ? null : q.id)}
                className="w-full text-start"
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl">{sub?.icon || '📖'}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold leading-relaxed line-clamp-2">{q.text}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="text-xs text-slate-500">
                        {language === 'ar' ? sub?.nameAr : sub?.nameEn}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getDifficultyColor(q.difficulty)}`}>
                        {getDifficultyLabel(q.difficulty, language)}
                      </span>

                      {/* Box Badge */}
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        currentBox === 4
                          ? 'bg-green-100 dark:bg-green-950/60 text-green-700'
                          : currentBox === 3
                            ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-700'
                            : currentBox === 2
                              ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700'
                              : 'bg-red-100 dark:bg-red-950/60 text-red-700'
                      }`}>
                        {language === 'ar' ? `صندوق ${currentBox}` : `Box ${currentBox}`}
                      </span>

                      {isDue && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500 text-white font-bold">
                          {language === 'ar' ? 'مستحق اليوم' : 'Due Today'}
                        </span>
                      )}
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </div>
              </button>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 animate-fade-in-up space-y-4">
                  {/* Image Lightbox if question has an image */}
                  {q.imageUrl && (
                    <div className="my-2">
                      <ImageLightbox src={q.imageUrl} alt={q.text} />
                    </div>
                  )}

                  {/* Options */}
                  <div className="space-y-2">
                    {q.options.map((opt, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                          idx === q.correctAnswer
                            ? 'bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 font-semibold'
                            : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="font-bold text-xs">{letterMap[idx]}</span>
                        <span className="flex-1">{opt}</span>
                        {idx === q.correctAnswer && <span className="text-green-500 font-bold">✓ {language === 'ar' ? 'الإجابة الصحيحة' : 'Correct'}</span>}
                      </div>
                    ))}
                  </div>

                  {/* Explanation */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3.5 text-xs text-blue-900 dark:text-blue-200 leading-relaxed">
                    <strong>{language === 'ar' ? '💡 الشرح الطبي المعتمد:' : '💡 Medical Rationale:'}</strong> {q.explanation}
                    {q.reference && (
                      <p className="text-[11px] text-blue-700 dark:text-blue-300 mt-2">
                        {language === 'ar' ? '📚 المرجع: ' : '📚 Reference: '} {q.reference}
                      </p>
                    )}
                  </div>

                  {/* Personal Note Widget */}
                  <QuestionNoteWidget questionId={q.id} />

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] text-slate-400">
                      {language === 'ar' ? `مرات الحل الصحيح المتتالية: ${item?.consecutiveCorrect || 0}` : `Consecutive correct: ${item?.consecutiveCorrect || 0}`}
                    </span>
                    <button
                      onClick={() => removeFromMistakes(q.id)}
                      className="text-xs text-red-500 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {language === 'ar' ? 'حذف من سجل الأخطاء' : 'Remove from Log'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {mistakeQuestions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-500 text-sm">
            {language === 'ar' ? 'لا توجد أسئلة تطابق الفلتر المحدد.' : 'No questions match the selected filter.'}
          </p>
        </div>
      )}
    </div>
  );
}
