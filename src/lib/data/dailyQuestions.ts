export interface DailyClinicalQuestion {
  id: string;
  subjectAr: string;
  subjectEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  vignetteAr: string;
  vignetteEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  peerPercentages: number[];
  objectiveAr: string;
  objectiveEn: string;
  mnemonicAr: string;
  mnemonicEn: string;
}

/**
 * Proprietary daily clinical vignettes are served from Supabase in production.
 * Public portfolio repository uses an empty fallback array.
 */
export const DAILY_CLINICAL_QUESTIONS: DailyClinicalQuestion[] = [];
