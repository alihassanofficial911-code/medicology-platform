'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Bookmark, Trash2, ChevronDown, ChevronUp, Play } from 'lucide-react';
import { getFromStorage, saveToStorage, getDifficultyLabel, getDifficultyColor } from '@/lib/utils';
import { getQuestionById, subjects } from '@/lib/sample-data';
import { Question } from '@/lib/types';
import { useLanguage } from '@/context/LanguageContext';

export default function FavoritesPage() {
  const { language } = useLanguage();
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => getFromStorage<string[]>('favorites', []));
  const [filterSubject, setFilterSubject] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const favoriteQuestions = useMemo(() => {
    let questions = favoriteIds
      .map((id) => getQuestionById(id))
      .filter((q): q is Question => q !== undefined);

    if (filterSubject !== 'all') {
      questions = questions.filter((q) => q.subjectId === filterSubject);
    }
    return questions;
  }, [favoriteIds, filterSubject]);

  const removeFromFavorites = (questionId: string) => {
    const updated = favoriteIds.filter((id) => id !== questionId);
    setFavoriteIds(updated);
    saveToStorage('favorites', updated);
  };

  const letterMap = language === 'ar' ? ['أ', 'ب', 'ج', 'د', 'هـ', 'و'] : ['A', 'B', 'C', 'D', 'E', 'F'];

  if (favoriteIds.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🔖</div>
        <h1 className="text-2xl font-bold mb-2">
          {language === 'ar' ? 'لسه ما ضفتش أسئلة للمفضلة' : 'No Bookmarked Questions Yet'}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          {language === 'ar'
            ? 'اضغط على علامة 🔖 أثناء حل الأسئلة أو في صفحة النتائج عشان تحفظها هنا'
            : 'Click the 🔖 icon during practice or on the results page to save questions here for review'}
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
        <h1 className="text-3xl font-bold mb-2">
          {language === 'ar' ? '⭐ المفضلة' : '⭐ Bookmarked Favorites'}
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          {language === 'ar'
            ? `الأسئلة اللي حفظتها للمراجعة (${favoriteIds.length} سؤال)`
            : `Important high-yield questions saved for quick revision (${favoriteIds.length} questions)`}
        </p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">{language === 'ar' ? 'كل المواد' : 'All Subjects'}</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.icon} {language === 'ar' ? s.nameAr : s.nameEn}
            </option>
          ))}
        </select>
      </div>

      {/* Practice All */}
      {favoriteQuestions.length > 0 && (
        <Link
          href={`/quiz?subject=${favoriteQuestions[0].subjectId}&mode=practice`}
          className="btn-primary w-full text-center py-3 mb-6 flex items-center justify-center gap-2 block"
        >
          <Play className="w-5 h-5" />
          {language === 'ar'
            ? `تدريب على المفضلة (${favoriteQuestions.length} سؤال)`
            : `Practice Favorites (${favoriteQuestions.length} Qs)`}
        </Link>
      )}

      {/* Questions */}
      <div className="space-y-3">
        {favoriteQuestions.map((q) => {
          const isExpanded = expandedId === q.id;
          const sub = subjects.find((s) => s.id === q.subjectId);

          return (
            <div key={q.id} className="card p-4 border-r-4 border-r-yellow-400">
              <button
                onClick={() => setExpandedId(isExpanded ? null : q.id)}
                className="w-full text-start"
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl">{sub?.icon || '📖'}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold leading-relaxed line-clamp-2">{q.text}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-500">
                        {language === 'ar' ? sub?.nameAr : sub?.nameEn}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getDifficultyColor(q.difficulty)}`}>
                        {getDifficultyLabel(q.difficulty, language)}
                      </span>
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 animate-fade-in-up">
                  <div className="space-y-2 mb-4">
                    {q.options.map((opt, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-lg text-sm flex items-center gap-2 ${
                          idx === q.correctAnswer
                            ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200'
                            : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <span className="font-bold text-xs">{letterMap[idx]}</span>
                        <span className="flex-1">{opt}</span>
                        {idx === q.correctAnswer && <span className="text-green-500">✓</span>}
                      </div>
                    ))}
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 text-sm text-blue-800 dark:text-blue-200 mb-3">
                    <strong>{language === 'ar' ? 'الشرح:' : 'Explanation:'}</strong> {q.explanation}
                  </div>

                  <button
                    onClick={() => removeFromFavorites(q.id)}
                    className="text-xs text-red-500 hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    {language === 'ar' ? 'إزالة من المفضلة' : 'Remove from Favorites'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
