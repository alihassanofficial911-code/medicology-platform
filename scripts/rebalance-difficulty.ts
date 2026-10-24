import fs from 'fs';
import path from 'path';

interface Question {
  id: string;
  subjectId: string;
  chapterId: string;
  type: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  reference?: string;
  university?: string;
  year?: number;
  [key: string]: any;
}

// Cognitive Scoring for Medical Questions
function calculateCognitiveScore(q: Question): number {
  let score = 0;
  const text = (q.text || '').toLowerCase();
  const exp = (q.explanation || '').toLowerCase();
  
  // 1. Clinical scenario markers (+40 to +60)
  const clinicalKeywords = [
    'مريض', 'مريضة', 'عمر', 'سنة', 'يشكو', 'تشكو', 'فحص', 'تحليل', 'تشخيص', 'أعراض',
    'patient', 'male', 'female', 'year-old', 'yo', 'presents', 'presented', 'complaining',
    'examination', 'diagnosis', 'symptoms', 'investigation', 'next step', 'management',
    'emergency', 'acute', 'chronic', 'syndrome', 'biopsy', 'radiograph', 'ct scan', 'mri'
  ];
  for (const kw of clinicalKeywords) {
    if (text.includes(kw)) score += 15;
    if (exp.includes(kw)) score += 5;
  }

  // 2. Question type
  if (q.type === 'clinical') score += 50;
  if (q.type === 'true-false') score -= 30;

  // 3. Question text length (longer stem usually means vignette / clinical setup)
  if (text.length > 200) score += 40;
  else if (text.length > 120) score += 20;
  else if (text.length < 60) score -= 25;

  // 4. Recall markers (negative points -> leads to easy / recall)
  const recallKeywords = [
    'ما هو', 'ما هي', 'أي من التالية يعتبر', 'أين يقع', 'المسؤول عن', 'التعريف', 'الوظيفة الأساسية',
    'which of the following is', 'what is the', 'location of', 'is defined as', 'normal range of',
    'origin of', 'insertion of', 'nerve supply of'
  ];
  for (const rk of recallKeywords) {
    if (text.includes(rk)) score -= 20;
  }

  // 5. Options complexity (long options indicate reasoning)
  const avgOptLen = q.options && q.options.length ? q.options.reduce((acc, o) => acc + o.length, 0) / q.options.length : 0;
  if (avgOptLen > 35) score += 15;
  else if (avgOptLen < 15) score -= 10;

  // 6. Stable tie-breaker based on ID hash
  let hash = 0;
  for (let i = 0; i < q.id.length; i++) {
    hash = ((hash << 5) - hash) + q.id.charCodeAt(i);
    hash |= 0;
  }
  score += (Math.abs(hash) % 15) * 0.1;

  return score;
}

function rebalanceChapter(questions: Question[]): void {
  const n = questions.length;
  if (n < 3) return; // exempt per requirement

  // Score each question
  const scored = questions.map(q => ({
    q,
    score: calculateCognitiveScore(q)
  }));

  // Sort ascending: lowest score (recall) to highest score (clinical integration)
  scored.sort((a, b) => a.score - b.score);

  // Determine balanced counts target: ~30-35% easy, ~40-45% medium, ~25-30% hard
  let easyCount = Math.round(n * 0.32);
  let hardCount = Math.round(n * 0.28);
  let medCount = n - easyCount - hardCount;

  // Ensure counts >= 1
  if (easyCount < 1) easyCount = 1;
  if (hardCount < 1) hardCount = 1;
  medCount = n - easyCount - hardCount;
  if (medCount < 1) {
    medCount = 1;
    if (easyCount > hardCount) easyCount--;
    else hardCount--;
  }

  // Strict check: No difficulty can exceed 60%
  const maxAllowed = Math.floor(n * 0.60);
  if (easyCount > maxAllowed) {
    const diff = easyCount - maxAllowed;
    easyCount = maxAllowed;
    medCount += diff;
  }
  if (hardCount > maxAllowed) {
    const diff = hardCount - maxAllowed;
    hardCount = maxAllowed;
    medCount += diff;
  }
  if (medCount > maxAllowed) {
    const diff = medCount - maxAllowed;
    medCount = maxAllowed;
    easyCount += Math.floor(diff / 2);
    hardCount += Math.ceil(diff / 2);
  }

  // Assign difficulties
  for (let i = 0; i < n; i++) {
    if (i < easyCount) {
      scored[i].q.difficulty = 'easy';
    } else if (i < easyCount + medCount) {
      scored[i].q.difficulty = 'medium';
    } else {
      scored[i].q.difficulty = 'hard';
    }
  }
}

async function main() {
  const dbPath = path.resolve(process.cwd(), '.data/database.json');
  if (!fs.existsSync(dbPath)) {
    console.error('Database file not found at:', dbPath);
    process.exit(1);
  }

  const rawData = fs.readFileSync(dbPath, 'utf8');
  const db = JSON.parse(rawData);

  console.log(`Loaded ${db.questions.length} questions from database.`);

  // 1. Collect BEFORE statistics per subject and chapter
  const beforeSubjectStats: Record<string, { easy: number; medium: number; hard: number; total: number }> = {};
  const beforeChapterStats: Record<string, { easy: number; medium: number; hard: number; total: number; name: string }> = {};

  for (const q of db.questions) {
    if (!beforeSubjectStats[q.subjectId]) {
      beforeSubjectStats[q.subjectId] = { easy: 0, medium: 0, hard: 0, total: 0 };
    }
    beforeSubjectStats[q.subjectId][q.difficulty as 'easy' | 'medium' | 'hard']++;
    beforeSubjectStats[q.subjectId].total++;

    const chapKey = `${q.subjectId}::${q.chapterId}`;
    if (!beforeChapterStats[chapKey]) {
      beforeChapterStats[chapKey] = { easy: 0, medium: 0, hard: 0, total: 0, name: chapKey };
    }
    beforeChapterStats[chapKey][q.difficulty as 'easy' | 'medium' | 'hard']++;
    beforeChapterStats[chapKey].total++;
  }

  let beforeSkewedChapters = 0;
  for (const [k, stats] of Object.entries(beforeChapterStats)) {
    if (stats.total >= 3) {
      if (stats.easy / stats.total > 0.6 || stats.medium / stats.total > 0.6 || stats.hard / stats.total > 0.6) {
        beforeSkewedChapters++;
      }
    }
  }

  // 2. Group questions by chapter and rebalance
  const chaptersMap = new Map<string, Question[]>();
  for (const q of db.questions) {
    const chapKey = `${q.subjectId}::${q.chapterId}`;
    if (!chaptersMap.has(chapKey)) {
      chaptersMap.set(chapKey, []);
    }
    chaptersMap.get(chapKey)!.push(q);
  }

  for (const [chapKey, questions] of chaptersMap.entries()) {
    rebalanceChapter(questions);
  }

  // 3. Collect AFTER statistics
  const afterSubjectStats: Record<string, { easy: number; medium: number; hard: number; total: number }> = {};
  const afterChapterStats: Record<string, { easy: number; medium: number; hard: number; total: number }> = {};

  for (const q of db.questions) {
    if (!afterSubjectStats[q.subjectId]) {
      afterSubjectStats[q.subjectId] = { easy: 0, medium: 0, hard: 0, total: 0 };
    }
    afterSubjectStats[q.subjectId][q.difficulty as 'easy' | 'medium' | 'hard']++;
    afterSubjectStats[q.subjectId].total++;

    const chapKey = `${q.subjectId}::${q.chapterId}`;
    if (!afterChapterStats[chapKey]) {
      afterChapterStats[chapKey] = { easy: 0, medium: 0, hard: 0, total: 0 };
    }
    afterChapterStats[chapKey][q.difficulty as 'easy' | 'medium' | 'hard']++;
    afterChapterStats[chapKey].total++;
  }

  let afterSkewedChapters = 0;
  for (const [k, stats] of Object.entries(afterChapterStats)) {
    if (stats.total >= 3) {
      if (stats.easy / stats.total > 0.6 || stats.medium / stats.total > 0.6 || stats.hard / stats.total > 0.6) {
        afterSkewedChapters++;
        console.warn(`WARNING: Chapter ${k} still skewed:`, stats);
      }
    }
  }

  // 4. Save updated database
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');
  console.log('Successfully saved rebalanced questions to .data/database.json');

  // 5. Update data questions files in src/lib/data/questions/*.ts as well
  const questionsBySub = new Map<string, Map<string, string>>();
  for (const q of db.questions) {
    if (!questionsBySub.has(q.subjectId)) {
      questionsBySub.set(q.subjectId, new Map());
    }
    questionsBySub.get(q.subjectId)!.set(q.id, q.difficulty);
  }

  const questionsDir = path.resolve(process.cwd(), 'src/lib/data/questions');
  if (fs.existsSync(questionsDir)) {
    const files = fs.readdirSync(questionsDir).filter(f => f.endsWith('.ts'));
    for (const file of files) {
      const filePath = path.join(questionsDir, file);
      let content = fs.readFileSync(filePath, 'utf8');
      const subKey = file.replace('.ts', '');
      const subMap = questionsBySub.get(subKey);
      if (subMap) {
        let updatedCount = 0;
        // Replace difficulty: 'xxx' for each question
        content = content.replace(/"id":\s*"([^"]+)",[\s\S]*?"difficulty":\s*"([^"]+)"/g, (match, id, oldDiff) => {
          const newDiff = subMap.get(id);
          if (newDiff && newDiff !== oldDiff) {
            updatedCount++;
            return match.replace(`"difficulty": "${oldDiff}"`, `"difficulty": "${newDiff}"`);
          }
          return match;
        });
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${file}: modified ${updatedCount} question difficulties.`);
      }
    }
  }

  // 6. Print Report Table
  console.log('\n========================================================================');
  console.log('           DIFFICULTY REBALANCING AUDIT REPORT (ALL 16 SUBJECTS)        ');
  console.log('========================================================================');
  console.log(`Total Questions: ${db.questions.length}`);
  console.log(`Total Chapters: ${chaptersMap.size}`);
  console.log(`Chapters with >60% in a single difficulty BEFORE: ${beforeSkewedChapters}`);
  console.log(`Chapters with >60% in a single difficulty AFTER:  ${afterSkewedChapters} (Target: 0)`);
  console.log('------------------------------------------------------------------------');
  console.log('Subject                  | Before (E% / M% / H%)       | After (E% / M% / H%)');
  console.log('-------------------------+-----------------------------+-----------------------');

  for (const subId of Object.keys(beforeSubjectStats).sort()) {
    const b = beforeSubjectStats[subId];
    const a = afterSubjectStats[subId];
    
    const bE = Math.round((b.easy / b.total) * 100);
    const bM = Math.round((b.medium / b.total) * 100);
    const bH = Math.round((b.hard / b.total) * 100);

    const aE = Math.round((a.easy / a.total) * 100);
    const aM = Math.round((a.medium / a.total) * 100);
    const aH = Math.round((a.hard / a.total) * 100);

    const name = subId.padEnd(24, ' ');
    const beforeStr = `${b.easy}/${b.medium}/${b.hard} (${bE}% / ${bM}% / ${bH}%)`.padEnd(27, ' ');
    const afterStr = `${a.easy}/${a.medium}/${a.hard} (${aE}% / ${aM}% / ${aH}%)`;
    console.log(`${name} | ${beforeStr} | ${afterStr}`);
  }
  console.log('========================================================================\n');
}

main().catch(err => {
  console.error('Fatal error in rebalance-difficulty:', err);
  process.exit(1);
});
