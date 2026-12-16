'use client';

import React, { useEffect } from 'react';
import { Keyboard, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: string;
}

interface ShortcutItem {
  keys: string[];
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
  category: 'answering' | 'navigation' | 'tools' | 'general';
}

const SHORTCUTS: ShortcutItem[] = [
  // Answering
  {
    keys: ['1', '2', '3', '4'],
    labelAr: 'اختيار وتأكيد الإجابة',
    labelEn: 'Select / Confirm Choice',
    descAr: 'اختيار الخيار A, B, C, D — والضغط ثانية على نفس المفتاح يؤكد الإجابة فوراً',
    descEn: 'Select choice A-D. Pressing the same key again immediately submits it',
    category: 'answering',
  },
  {
    keys: ['A', 'B', 'C', 'D'],
    labelAr: 'أحرف الخيارات البديلة',
    labelEn: 'Letter Keys A-D',
    descAr: 'تحديد الخيار بحرفه الأبجدي وتأكيده بالضغط المتكرر',
    descEn: 'Select choice by letter and double-press to confirm',
    category: 'answering',
  },
  {
    keys: ['Enter ↵'],
    labelAr: 'تأكيد الإجابة الحالية',
    labelEn: 'Submit Selected Answer',
    descAr: 'تثبيت الخيار المختار وعرض التفسير والشرح السريري',
    descEn: 'Lock in selected option and reveal instant rationale',
    category: 'answering',
  },

  // Navigation
  {
    keys: ['Space ␣', '→'],
    labelAr: 'السؤال التالي',
    labelEn: 'Next Question',
    descAr: 'الانتقال السريع للسؤال التالي بعد تأكيد الإجابة',
    descEn: 'Advance to the next question after answering',
    category: 'navigation',
  },
  {
    keys: ['←'],
    labelAr: 'السؤال السابق',
    labelEn: 'Previous Question',
    descAr: 'الرجوع ومراجعة السؤال السابق',
    descEn: 'Return to the previous question',
    category: 'navigation',
  },
  {
    keys: ['F'],
    labelAr: 'وضع التركيز الكامل (Focus Mode)',
    labelEn: 'Toggle Focus Mode',
    descAr: 'إخفاء الهيدر والعناصر المشتتة وتوسيع مساحة الحالة الإكلينيكية',
    descEn: 'Hide header and distractions to expand the clinical vignette area',
    category: 'general',
  },
  {
    keys: ['Shift+F', 'M'],
    labelAr: 'تعليم بعلم للمراجعة',
    labelEn: 'Flag for Review',
    descAr: 'وضع علامة تمييز على السؤال لمراجعته لاحقاً في قائمة الأسئلة',
    descEn: 'Bookmark or flag question to revisit before ending session',
    category: 'navigation',
  },

  // Tools
  {
    keys: ['H'],
    labelAr: 'تلميح سريري (Attending Tip)',
    labelEn: 'Attending Tip & Clues',
    descAr: 'إظهار تلميح الأستاذ وتظليل العلامات التشخيصية في الحالة (AMBOSS mode)',
    descEn: 'Highlight high-yield diagnostic clues and clinical pearls',
    category: 'tools',
  },
  {
    keys: ['L'],
    labelAr: 'القيم المعملية (Lab Values)',
    labelEn: 'Normal Lab Values',
    descAr: 'فتح وإغلاق مرجع التحاليل والمعايير المعملية المعتمدة',
    descEn: 'Toggle reference laboratory standard values and unit ranges',
    category: 'tools',
  },
  {
    keys: ['C'],
    labelAr: 'الحاسبة الطبية (Calculators)',
    labelEn: 'Clinical Calculators',
    descAr: 'فتح المعادلات الإكلينيكية (GFR, Wells, CHA₂DS₂-VASc, Anion Gap)',
    descEn: 'Toggle clinical medical calculators and risk scores',
    category: 'tools',
  },
  {
    keys: ['V'],
    labelAr: 'القراءة الصوتية الذكية (Voice)',
    labelEn: 'Voice Reader',
    descAr: 'تشغيل أو إيقاف قراءة الحالة السريرية بصوت طبيعي عالي النقاء',
    descEn: 'Start or stop natural human-like narration of clinical case',
    category: 'tools',
  },

  // General
  {
    keys: ['?', '/'],
    labelAr: 'دليل الاختصارات (HUD)',
    labelEn: 'Shortcuts HUD Cheat-Sheet',
    descAr: 'فتح هذه النافذة في أي وقت أثناء الاختبار',
    descEn: 'Open this cheat-sheet anytime during the quiz',
    category: 'general',
  },
  {
    keys: ['Esc'],
    labelAr: 'إغلاق النوافذ (Close)',
    labelEn: 'Dismiss Modals',
    descAr: 'إغلاق أي نافذة منبثقة أو تلميح مفتوح على الشاشة',
    descEn: 'Dismiss any open dialog, modal, or popover',
    category: 'general',
  },
];

export default function KeyboardShortcutsModal({
  isOpen,
  onClose,
  language = 'ar',
}: KeyboardShortcutsModalProps) {
  const isArabic = language === 'ar';

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-scale-up"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-500/10 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center border border-teal-500/20 shadow-xs">
              <Keyboard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                <span>{isArabic ? 'لوحة اختصارات الكيبورد السريعة' : 'Power-User Keyboard Shortcuts HUD'}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 font-mono font-bold">
                  PRO
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isArabic
                  ? 'حل وتصفح الأسئلة بسرعة خارقة بدون لمس الماوس مثل منصات UWorld و AMBOSS'
                  : 'Blazing-fast navigation and answering without lifting your hands from the keys'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shortcuts List Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SHORTCUTS.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-800/40 hover:border-teal-500/30 transition-all flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                    {isArabic ? item.labelAr : item.labelEn}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    {item.keys.map((k, kIdx) => (
                      <kbd
                        key={kIdx}
                        className="px-2 py-1 rounded-lg text-xs font-mono font-black bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 border border-slate-300 dark:border-slate-700 shadow-[0_2px_0_0_rgba(15,23,42,0.1)] dark:shadow-[0_2px_0_0_rgba(0,0,0,0.5)]"
                      >
                        {k}
                      </kbd>
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {isArabic ? item.descAr : item.descEn}
                </p>
              </div>
            ))}
          </div>

          {/* Pro Tip Callout */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/40 dark:to-emerald-950/30 border border-teal-200 dark:border-teal-800/60 text-xs text-teal-900 dark:text-teal-200 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <span className="font-bold">{isArabic ? '💡 نصيحة سريرية متقدمة: ' : '💡 High-Yield Tip: '}</span>
              {isArabic
                ? 'الضغط المزدوج على نفس رقم أو حرف الخيار (مثلاً الضغط على A ثم A مرة ثانية) يؤكد الإجابة ويفتح الشرح مباشرة دون الحاجة لضغط زر التأكيد!'
                : 'Double-tapping any option key (e.g. pressing A twice in a row) instantly submits your answer and reveals the rationale!'}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30 text-xs text-slate-500">
          <span>{isArabic ? 'اضغط Esc للإغلاق في أي وقت' : 'Press Esc to dismiss anytime'}</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition-all shadow-xs"
          >
            {isArabic ? 'فهمت، متابعة الاختبار' : 'Got it, Continue Quiz'}
          </button>
        </div>
      </div>
    </div>
  );
}
