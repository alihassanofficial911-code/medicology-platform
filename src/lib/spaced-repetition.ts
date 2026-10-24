import { SpacedRepetitionItem } from '@/lib/types';
import { getFromStorage, saveToStorage } from '@/lib/utils';

const STORAGE_KEY = 'med_spaced_repetition';

export const INTERVALS_DAYS: Record<number, number> = {
  1: 1,  // Daily review
  2: 3,  // 3-day interval
  3: 7,  // Weekly interval
  4: 14, // Mastered / 14-day retention check
};

export function getSpacedRepetitionItems(): Record<string, SpacedRepetitionItem> {
  return getFromStorage<Record<string, SpacedRepetitionItem>>(STORAGE_KEY, {});
}

export function saveSpacedRepetitionItems(items: Record<string, SpacedRepetitionItem>) {
  saveToStorage(STORAGE_KEY, items);
}

export function recordQuestionAttempt(questionId: string, subjectId: string, isCorrect: boolean): SpacedRepetitionItem {
  const all = getSpacedRepetitionItems();
  const now = new Date();
  const existing = all[questionId];

  let nextBox = 1;
  let consecutive = 0;

  if (existing) {
    if (isCorrect) {
      consecutive = existing.consecutiveCorrect + 1;
      nextBox = Math.min(4, existing.box + 1);
    } else {
      consecutive = 0;
      nextBox = 1; // Drop back to daily box on error
    }
  } else {
    if (isCorrect) {
      nextBox = 2;
      consecutive = 1;
    } else {
      nextBox = 1;
      consecutive = 0;
    }
  }

  const daysToAdd = INTERVALS_DAYS[nextBox] || 1;
  const nextDate = new Date(now.getTime() + daysToAdd * 24 * 60 * 60 * 1000);

  const updated: SpacedRepetitionItem = {
    questionId,
    subjectId,
    box: nextBox,
    lastReviewedAt: now.toISOString(),
    nextReviewAt: nextDate.toISOString(),
    consecutiveCorrect: consecutive,
  };

  all[questionId] = updated;
  saveSpacedRepetitionItems(all);
  return updated;
}

export function isItemDue(item: SpacedRepetitionItem): boolean {
  if (!item.nextReviewAt) return true;
  return new Date(item.nextReviewAt).getTime() <= Date.now();
}
