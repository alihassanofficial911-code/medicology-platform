// ============================================
// Utility Functions
// ============================================

/**
 * Sanitize user-supplied URLs to prevent Stored XSS (javascript:, data:, vbscript:, //).
 * Allows only relative paths starting with a single `/` or `https://` URLs.
 */
export function sanitizeSafeUrl(rawUrl?: string | null): string | null {
  if (typeof rawUrl !== 'string') return null;
  const cleaned = rawUrl.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!cleaned) return null;

  if (cleaned.startsWith('/')) {
    if (cleaned.startsWith('//') || cleaned.startsWith('/\\') || cleaned.includes('\\')) {
      return null;
    }
    return cleaned;
  }

  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol === 'https:') {
      return cleaned;
    }
    return null;
  } catch {
    return null;
  }
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function formatDate(dateString: string, lang: 'ar' | 'en' = 'ar'): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-500';
  if (score >= 60) return 'text-yellow-500';
  if (score >= 40) return 'text-orange-500';
  return 'text-red-500';
}

export function getScoreBgColor(score: number): string {
  if (score >= 80) return 'bg-green-500';
  if (score >= 60) return 'bg-yellow-500';
  if (score >= 40) return 'bg-orange-500';
  return 'bg-red-500';
}

export function getScoreLabel(score: number, lang: 'ar' | 'en' = 'ar'): string {
  if (lang === 'en') {
    if (score >= 90) return 'Excellent! 🌟';
    if (score >= 80) return 'Very Good 👏';
    if (score >= 70) return 'Good 👍';
    if (score >= 60) return 'Passing';
    if (score >= 50) return 'Needs Revision';
    return 'Needs More Study 📚';
  }
  if (score >= 90) return 'ممتاز! 🌟';
  if (score >= 80) return 'جيد جداً 👏';
  if (score >= 70) return 'جيد 👍';
  if (score >= 60) return 'مقبول';
  if (score >= 50) return 'محتاج تراجع أكتر';
  return 'محتاج مذاكرة 📚';
}

export function getDifficultyLabel(
  difficulty: string,
  lang: 'ar' | 'en' = 'ar',
  difficultySource: 'heuristic' | 'calibrated' = 'heuristic'
): string {
  const isEstimated = difficultySource === 'heuristic';
  if (lang === 'en') {
    let base = difficulty;
    switch (difficulty) {
      case 'easy': base = 'Easy'; break;
      case 'medium': base = 'Medium'; break;
      case 'hard': base = 'Hard'; break;
    }
    return isEstimated ? `${base} (Estimated)` : base;
  }
  let base = difficulty;
  switch (difficulty) {
    case 'easy': base = 'سهل'; break;
    case 'medium': base = 'متوسط'; break;
    case 'hard': base = 'صعب'; break;
  }
  return isEstimated ? `${base} (تقديري)` : base;
}

export function getDifficultySourceLabel(
  source: 'heuristic' | 'calibrated' = 'heuristic',
  lang: 'ar' | 'en' = 'ar'
): string {
  if (lang === 'en') {
    return source === 'calibrated' ? 'Calibrated by Student Attempts' : 'Estimated (Pending Student Calibration)';
  }
  return source === 'calibrated' ? 'معاير من أداء الطلاب' : 'تقديري (قيد المعايرة من إجابات الطلاب)';
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case 'easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    case 'hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    default: return 'bg-gray-100 text-gray-800';
  }
}

export function getQuestionTypeLabel(type: string, lang: 'ar' | 'en' = 'ar'): string {
  if (lang === 'en') {
    switch (type) {
      case 'mcq': return 'Single Choice MCQ';
      case 'true-false': return 'True / False';
      case 'image-based': return 'Image-based Question';
      case 'clinical': return 'Clinical Scenario';
      default: return type;
    }
  }
  switch (type) {
    case 'mcq': return 'اختيار من متعدد';
    case 'true-false': return 'صح / خطأ';
    case 'image-based': return 'سؤال بصورة';
    case 'clinical': return 'حالة إكلينيكية';
    default: return type;
  }
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Local storage helpers
export function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function cleanQuestionText(text: string): string {
  if (!text) return '';
  return text
    .replace(/^\s*(?:\[[^\]]*\]\s*)+/, '')
    .replace(/^\[.*?\]\s*/, '')
    .trim();
}

export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}
