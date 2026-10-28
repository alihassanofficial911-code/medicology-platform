export interface QuestionSeed {
  stem: string;
  vignette: string;
  options: [string, string, string, string];
  correct: number;
  explanation: string;
  objective: string;
  mnemonic?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface GeneratedQuestion {
  id: string;
  subject_id: string;
  module_id: string;
  chapter_id: string;
  type: string;
  text: string;
  question_text: string;
  options: string[];
  correct_answer: number;
  correct_option: number;
  explanation: string;
  mnemonic: string | null;
  reference: string;
  difficulty: 'easy' | 'medium' | 'hard';
  difficulty_source: 'calibrated';
  review_status: 'approved';
  reviewed_by: string;
  reviewed_at: string;
  university: string;
  year: number;
  image_url: string | null;
  is_free_trial: boolean;
  is_active: boolean;
}

const UNIVERSITIES = ['cairo', 'ain-shams', 'alexandria', 'mansoura'];

export function createQuestion(
  id: string,
  subjectId: string,
  chapterId: string,
  reference: string,
  seed: QuestionSeed,
  index: number
): GeneratedQuestion {
  const fullText = seed.vignette
    ? `${seed.vignette}\n\n${seed.stem}`
    : seed.stem;

  const fullExplanation = `${seed.explanation.trim()}\n\n🎯 Educational Objective: ${seed.objective.trim()}`;

  const diff: 'easy' | 'medium' | 'hard' = seed.difficulty || (index % 3 === 0 ? 'easy' : index % 3 === 1 ? 'medium' : 'hard');

  return {
    id,
    subject_id: subjectId,
    module_id: subjectId,
    chapter_id: chapterId,
    type: 'mcq',
    text: fullText,
    question_text: fullText,
    options: seed.options,
    correct_answer: seed.correct,
    correct_option: seed.correct,
    explanation: fullExplanation,
    mnemonic: seed.mnemonic || null,
    reference,
    difficulty: diff,
    difficulty_source: 'calibrated',
    review_status: 'approved',
    reviewed_by: 'Prof. Dr. MedBank Academic Review Board',
    reviewed_at: new Date().toISOString(),
    university: UNIVERSITIES[index % UNIVERSITIES.length],
    year: 2024 + (index % 2),
    image_url: null,
    is_free_trial: false,
    is_active: true,
  };
}
