'use client';

import React from 'react';
import { Sparkles, Lightbulb, AlertCircle, Bookmark, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface MarkdownNotesViewerProps {
  content: string;
  className?: string;
}

export default function MarkdownNotesViewer({ content, className = '' }: MarkdownNotesViewerProps) {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  if (!content || !content.trim()) {
    return (
      <div className="text-center py-8 text-slate-400 text-xs">
        {isAr
          ? 'الملخص المكتوب لهذه المحاضرة قيد التجهيز من قبل الفريق الأكاديمي.'
          : 'The written summary for this lecture is currently being prepared by the academic team.'}
      </div>
    );
  }

  // Parse lines into structured blocks
  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let currentList: { type: 'ul' | 'ol'; items: string[] } | null = null;

  const flushList = () => {
    if (currentList) {
      if (currentList.type === 'ul') {
        blocks.push(
          <ul key={`ul-${blocks.length}`} className="space-y-1.5 my-3 pr-4 list-disc text-slate-700 dark:text-slate-300">
            {currentList.items.map((item, idx) => (
              <li key={idx} className="text-xs sm:text-sm leading-relaxed">
                {renderInlineFormatted(item)}
              </li>
            ))}
          </ul>
        );
      } else {
        blocks.push(
          <ol key={`ol-${blocks.length}`} className="space-y-1.5 my-3 pr-4 list-decimal text-slate-700 dark:text-slate-300">
            {currentList.items.map((item, idx) => (
              <li key={idx} className="text-xs sm:text-sm leading-relaxed">
                {renderInlineFormatted(item)}
              </li>
            ))}
          </ol>
        );
      }
      currentList = null;
    }
  };

  const renderInlineFormatted = (text: string) => {
    // Process bold (**text**), code (`text`), and highlights
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-bold text-slate-900 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={i} className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-primary-600 dark:text-primary-400 font-mono text-xs">
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      flushList();
      continue;
    }

    // Callout: Exam Pearl (starts with 🎯 or High-Yield Pearl)
    if (line.startsWith('🎯') || line.includes('Exam Pearl') || line.includes('درة الامتحان')) {
      flushList();
      const pearlText = line.replace(/^[🎯#*\s]+/, '');
      blocks.push(
        <div
          key={`pearl-${i}`}
          className={`my-4 p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-transparent ${isAr ? 'border-r-4' : 'border-l-4'} border-amber-500 text-amber-900 dark:text-amber-200 text-xs sm:text-sm shadow-sm`}
        >
          <div className="flex items-center gap-2 font-bold mb-1 text-amber-800 dark:text-amber-300">
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>{isAr ? '🎯 درة الامتحان السريرية (High-Yield Exam Pearl):' : '🎯 High-Yield Exam Pearl:'}</span>
          </div>
          <div className={`leading-relaxed ${isAr ? 'pr-6' : 'pl-6'}`}>{renderInlineFormatted(pearlText)}</div>
        </div>
      );
      continue;
    }

    // Callout: Tip or Important Note
    if (line.startsWith('💡') || line.startsWith('⚠️') || line.startsWith('> [!NOTE]') || line.startsWith('> [!TIP]')) {
      flushList();
      const noteText = line.replace(/^[💡⚠️>\[\]!NOTETIP\s]+/, '');
      blocks.push(
        <div
          key={`tip-${i}`}
          className={`my-3 p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 ${isAr ? 'border-r-4' : 'border-l-4'} border-blue-500 text-blue-900 dark:text-blue-200 text-xs sm:text-sm shadow-sm flex items-start gap-2.5`}
        >
          <Lightbulb className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
          <div className="leading-relaxed flex-1">{renderInlineFormatted(noteText)}</div>
        </div>
      );
      continue;
    }

    // Headers
    if (line.startsWith('# ')) {
      flushList();
      blocks.push(
        <h1
          key={`h1-${i}`}
          className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white mt-6 mb-3 pb-2 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2"
        >
          <Bookmark className="w-5 h-5 text-primary-600" />
          <span>{line.substring(2)}</span>
        </h1>
      );
      continue;
    }

    if (line.startsWith('## ')) {
      flushList();
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="text-base sm:text-xl font-bold text-slate-900 dark:text-white mt-5 mb-2.5 flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-primary-500 inline-block" />
          <span>{line.substring(3)}</span>
        </h2>
      );
      continue;
    }

    if (line.startsWith('### ')) {
      flushList();
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200 mt-4 mb-2 text-primary-700 dark:text-primary-300"
        >
          {line.substring(4)}
        </h3>
      );
      continue;
    }

    // Unordered List Items: - or *
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const itemText = line.substring(2);
      if (!currentList || currentList.type !== 'ul') {
        flushList();
        currentList = { type: 'ul', items: [itemText] };
      } else {
        currentList.items.push(itemText);
      }
      continue;
    }

    // Ordered List Items: 1. 2. etc
    const numMatch = line.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      const itemText = numMatch[2];
      if (!currentList || currentList.type !== 'ol') {
        flushList();
        currentList = { type: 'ol', items: [itemText] };
      } else {
        currentList.items.push(itemText);
      }
      continue;
    }

    // Blockquote
    if (line.startsWith('> ')) {
      flushList();
      blocks.push(
        <blockquote
          key={`quote-${i}`}
          className="my-3 pr-4 border-r-4 border-slate-300 dark:border-slate-700 text-xs sm:text-sm italic text-slate-600 dark:text-slate-400"
        >
          {renderInlineFormatted(line.substring(2))}
        </blockquote>
      );
      continue;
    }

    // Regular paragraph
    flushList();
    blocks.push(
      <p key={`p-${i}`} className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 my-2">
        {renderInlineFormatted(line)}
      </p>
    );
  }

  flushList();

  return (
    <div className={`space-y-1 font-sans ${className}`} dir={isAr ? 'rtl' : 'ltr'}>
      {blocks}
    </div>
  );
}
