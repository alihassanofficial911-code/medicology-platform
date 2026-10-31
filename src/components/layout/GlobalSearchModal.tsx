'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import {
  Search,
  BookOpen,
  Video,
  Layers,
  Brain,
  Sparkles,
  ArrowRight,
  ChevronRight,
  X,
  Clock,
  Compass,
  FileText,
  Tag,
} from 'lucide-react';
import { subjects } from '@/lib/sample-data';
import { placeholderVideos } from '@/lib/video/sample-videos';
import { useLanguage } from '@/context/LanguageContext';

interface SearchResultItem {
  id: string;
  type: 'subject' | 'chapter' | 'video' | 'tool';
  titleAr: string;
  titleEn: string;
  subtitleAr?: string;
  subtitleEn?: string;
  href: string;
  badgeAr: string;
  badgeEn: string;
  icon: string | React.ReactNode;
}

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const router = useRouter();
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Focus input whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Global Ctrl+K / Cmd+K and Esc listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled by parent or by listening here if mounted
        }
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Build master searchable list
  const allSearchItems = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];

    // 1. Subjects (16)
    subjects.forEach((s) => {
      items.push({
        id: `subject-${s.id}`,
        type: 'subject',
        titleAr: s.nameAr,
        titleEn: s.nameEn,
        subtitleAr: `الفرقة ${s.yearLevel} · ${s.chapters.length} أبواب · 300+ سؤال`,
        subtitleEn: `Year ${s.yearLevel} · ${s.chapters.length} Chapters · 300+ Qs`,
        href: `/subjects/${s.id}`,
        badgeAr: 'مادة دراسية',
        badgeEn: 'Course',
        icon: s.icon || '📖',
      });

      // 2. Chapters (~94)
      s.chapters.forEach((ch) => {
        items.push({
          id: `chapter-${s.id}-${ch.id}`,
          type: 'chapter',
          titleAr: ch.nameAr,
          titleEn: ch.nameEn,
          subtitleAr: `باب ضمن مادة ${s.nameAr}`,
          subtitleEn: `Module under ${s.nameEn}`,
          href: `/quiz?subject=${s.id}&chapter=${ch.id}&mode=practice`,
          badgeAr: 'باب دراسي',
          badgeEn: 'Chapter',
          icon: '📑',
        });
      });
    });

    // 3. Clinical Video Lectures (56)
    placeholderVideos.forEach((v) => {
      const sub = subjects.find((s) => s.id === v.subjectId);
      items.push({
        id: `video-${v.id}`,
        type: 'video',
        titleAr: v.titleAr,
        titleEn: v.titleEn,
        subtitleAr: `شرح سريري تفاعلي · ${sub?.nameAr || v.subjectId}`,
        subtitleEn: `Interactive clinical lecture · ${sub?.nameEn || v.subjectId}`,
        href: `/videos/${v.id}`,
        badgeAr: 'محاضرة تفاعلية',
        badgeEn: 'Lecture',
        icon: '🎬',
      });
    });

    // 4. Quick Tools
    items.push(
      {
        id: 'tool-flashcards',
        type: 'tool',
        titleAr: 'البطاقات الذكية 3D وحفظ اللآلئ السريرية',
        titleEn: '3D Flashcards & High-Yield Clinical Pearls',
        subtitleAr: 'مراجعة نشطة وتكرار متباعد',
        subtitleEn: 'Active recall & spaced repetition',
        href: '/flashcards',
        badgeAr: 'أداة ذكية',
        badgeEn: 'Tool',
        icon: '🃏',
      },
      {
        id: 'tool-quiz',
        type: 'tool',
        titleAr: 'إنشاء اختبار مخصص وشامل بعداد وقت',
        titleEn: 'Custom Quiz & Timed Mock Exam Engine',
        subtitleAr: 'تدريب مخصص حسب الفصول والجامعة',
        subtitleEn: 'Custom filtered quiz by chapters & university',
        href: '/quiz',
        badgeAr: 'أداة ذكية',
        badgeEn: 'Tool',
        icon: '⚡',
      },
      {
        id: 'tool-mistakes',
        type: 'tool',
        titleAr: 'سجل الأخطاء ونقاط الضعف السريرية',
        titleEn: 'Mistakes Log & Weakness Diagnostic',
        subtitleAr: 'إعادة اختبار الأسئلة التي أخطأت فيها',
        subtitleEn: 'Re-test missed questions',
        href: '/mistakes',
        badgeAr: 'أداة ذكية',
        badgeEn: 'Tool',
        icon: '❌',
      },
      {
        id: 'tool-pricing',
        type: 'tool',
        titleAr: 'باقات الاشتراك وأكواد التفعيل المجانية',
        titleEn: 'Subscription Plans & Promo Activation Codes',
        subtitleAr: 'باقات شهرية وسنوية مع كود WELCOME100',
        subtitleEn: 'Monthly & yearly passes with WELCOME100 promo',
        href: '/pricing',
        badgeAr: 'اشتراكات',
        badgeEn: 'Pricing',
        icon: '🎟️',
      }
    );

    return items;
  }, []);

  // Filtered Results
  const filteredResults = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Default recommended quick items
      return allSearchItems.filter(
        (it) => it.type === 'tool' || (it.type === 'subject' && ['anatomy', 'pharmacology', 'pathology', 'internal_medicine'].includes(it.id.replace('subject-', '')))
      ).slice(0, 8);
    }

    return allSearchItems
      .filter((it) => {
        const ar = it.titleAr.toLowerCase();
        const en = it.titleEn.toLowerCase();
        const subAr = (it.subtitleAr || '').toLowerCase();
        const subEn = (it.subtitleEn || '').toLowerCase();
        return (
          ar.includes(q) ||
          en.includes(q) ||
          subAr.includes(q) ||
          subEn.includes(q)
        );
      })
      .slice(0, 15);
  }, [allSearchItems, query]);

  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredResults]);

  // Navigate with keyboard
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredResults.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredResults.length) % Math.max(1, filteredResults.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredResults[selectedIndex]) {
        handleSelectItem(filteredResults[selectedIndex]);
      }
    }
  };

  const handleSelectItem = (item: SearchResultItem) => {
    onClose();
    router.push(item.href);
  };

  if (!isOpen || !mounted || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-start justify-center pt-14 sm:pt-20 px-4 bg-slate-950/70 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-sleek-in"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        dir={isAr ? 'rtl' : 'ltr'}
      >
        {/* Top Search Input Box */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 gap-3">
          <Search className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr
                ? 'ابحث في المواد، الفصول، الشروحات، والأدوات... (مثال: Brachial Plexus, Heart Failure, فارما)'
                : 'Search courses, chapters, clinical lectures, or tools (e.g. Heart Failure, Anatomy)...'
            }
            className="flex-1 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-sm sm:text-base outline-none font-medium"
          />
          {query && (
            <button
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md">
            ESC
          </kbd>
        </div>

        {/* Quick Suggestion Pills */}
        {!query && (
          <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-850/60 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto text-xs text-slate-500">
            <span className="font-bold flex items-center gap-1 text-slate-400 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{isAr ? 'شائع:' : 'Popular:'}</span>
            </span>
            {['Brachial Plexus', 'Heart Failure', 'Warfarin', 'Appendicitis', 'DKA', 'التشريح', 'علم الأدوية'].map(
              (tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    setQuery(tag);
                    inputRef.current?.focus();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-slate-700 dark:text-slate-300 font-medium whitespace-nowrap transition-colors"
                >
                  {tag}
                </button>
              )
            )}
          </div>
        )}

        {/* Results List */}
        <div ref={listRef} className="overflow-y-auto p-2 space-y-1 flex-1 max-h-[55vh]">
          {filteredResults.length === 0 ? (
            <div className="py-12 px-4 text-center">
              <div className="text-3xl mb-2">🔍</div>
              <p className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-1">
                {isAr ? `لم نجد نتائج مطابقة لـ "${query}"` : `No matches found for "${query}"`}
              </p>
              <p className="text-xs text-slate-400">
                {isAr
                  ? 'جرب البحث باسم المرض أو العضو أو الدواء بالإنجليزية أو العربية'
                  : 'Try searching by organ, medication, or clinical syndrome in Arabic or English'}
              </p>
            </div>
          ) : (
            filteredResults.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelectItem(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800/80 shadow-xs'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-teal-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {item.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-bold text-sm text-slate-900 dark:text-white truncate">
                          {isAr ? item.titleAr : item.titleEn}
                        </span>
                        {item.titleEn && item.titleAr !== item.titleEn && (
                          <span className="text-[11px] text-slate-400 truncate hidden sm:inline">
                            ({isAr ? item.titleEn : item.titleAr})
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {isAr ? item.subtitleAr : item.subtitleEn}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0 mr-2 rtl:mr-0 rtl:ml-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.type === 'subject'
                          ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                          : item.type === 'video'
                            ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                            : item.type === 'chapter'
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                              : 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
                      }`}
                    >
                      {isAr ? item.badgeAr : item.badgeEn}
                    </span>
                    <ArrowRight className={`w-3.5 h-3.5 text-slate-400 rtl:rotate-180 ${isSelected ? 'text-teal-600' : ''}`} />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer Keyboard Guide */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 font-mono text-[9px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded">
                ↑↓
              </kbd>
              <span>{isAr ? 'للتنقل' : 'Navigate'}</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 font-mono text-[9px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded">
                Enter ↵
              </kbd>
              <span>{isAr ? 'للاختيار والفتح' : 'Select'}</span>
            </span>
          </div>

          <span className="hidden sm:inline text-slate-400">
            {isAr ? 'بحث سريع فوري (AMBOSS & Linear Style)' : 'Instant Medical Search'}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}
