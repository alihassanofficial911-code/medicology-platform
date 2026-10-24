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
  difficultySource?: 'heuristic' | 'calibrated';
  reference?: string;
  university?: string;
  year?: number;
  [key: string]: any;
}

/**
 * Bloom's Taxonomy Medical MCQ Heuristic Classifier (Purely Feature-Based, No Quotas)
 * 
 * Level 1: Recall / Direct Recognition -> 'easy'
 * Level 2: Understanding / Mechanism / Interpretation -> 'medium'
 * Level 3: Clinical Vignette / Multistep Case-Based Decision -> 'hard'
 */
function evaluateHeuristicDifficulty(q: Question): 'easy' | 'medium' | 'hard' {
  const text = (q.text || '').toLowerCase();

  // Clinical Case / Multi-Step Scenario Markers (High Cognitive Level)
  const clinicalVignetteMarkers = [
    'مريض', 'مريضة', 'شاب', 'طفل', 'سيدة', 'رجل', 'عمر', 'سنة', 'يشكو', 'تشكو',
    'patient', 'male', 'female', 'year-old', 'yo', 'presents', 'complaining',
    'فحص سريري', 'طوارئ', 'العناية المركزة', 'التشخيص الأرجح', 'الخطوة التالية الأنسب',
    'most appropriate next step', 'most likely diagnosis', 'best initial management'
  ];

  let clinicalVignetteScore = 0;
  for (const m of clinicalVignetteMarkers) {
    if (text.includes(m)) clinicalVignetteScore++;
  }

  // Recall / Direct Fact Markers (Low Cognitive Level)
  const recallMarkers = [
    'ما هو', 'ما هي', 'أي من التالية يعتبر', 'أي من الآتي', 'أين يقع', 'المسؤول عن',
    'التعريف', 'الوظيفة الأساسية', 'من فروع', 'يغذي', 'تفرز', 'ينشأ من', 'ينتهي في',
    'which of the following is', 'what is the', 'location of', 'is defined as',
    'origin of', 'insertion of', 'nerve supply of', 'arterial supply of', 'most common cause'
  ];

  let recallScore = 0;
  for (const r of recallMarkers) {
    if (text.includes(r)) recallScore++;
  }

  // 1. Clinical Vignette Scenario (Complex Multi-step Case) -> 'hard'
  if (q.type === 'clinical' || clinicalVignetteScore >= 2 || (text.length > 250 && clinicalVignetteScore >= 1)) {
    return 'hard';
  }

  // 2. Direct Recall / Short Definition / Direct Recognition -> 'easy'
  if (q.type === 'true-false' || (recallScore >= 1 && text.length < 130) || (clinicalVignetteScore === 0 && text.length < 90)) {
    return 'easy';
  }

  // 3. Extended Clinical or Multi-finding Scenario -> 'hard'
  if (text.length > 220 && clinicalVignetteScore >= 1) {
    return 'hard';
  }

  // 4. Default conceptual understanding / mechanism / standard MCQ -> 'medium'
  return 'medium';
}

async function run() {
  const dbPath = path.resolve(process.cwd(), '.data/database.json');
  if (!fs.existsSync(dbPath)) {
    console.error('Database file not found at:', dbPath);
    process.exit(1);
  }

  const raw = fs.readFileSync(dbPath, 'utf8');
  const db = JSON.parse(raw);

  console.log('========================================================================');
  console.log('🔬 PURE HEURISTIC DIFFICULTY RE-CLASSIFICATION (UNFORCED / NO QUOTAS)');
  console.log('========================================================================\n');

  const stats: Record<string, { easy: number; medium: number; hard: number; total: number }> = {};

  for (const q of db.questions) {
    const naturalDifficulty = evaluateHeuristicDifficulty(q);
    q.difficulty = naturalDifficulty;
    q.difficultySource = 'heuristic';

    if (!stats[q.subjectId]) {
      stats[q.subjectId] = { easy: 0, medium: 0, hard: 0, total: 0 };
    }
    stats[q.subjectId][naturalDifficulty]++;
    stats[q.subjectId].total++;
  }

  // Save database
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');
  console.log('✓ Successfully updated all questions with difficultySource="heuristic" in .data/database.json\n');

  // Also update src/lib/data/questions/*.ts
  const questionsBySub = new Map<string, Map<string, { diff: string; source: string }>>();
  for (const q of db.questions) {
    if (!questionsBySub.has(q.subjectId)) {
      questionsBySub.set(q.subjectId, new Map());
    }
    questionsBySub.get(q.subjectId)!.set(q.id, { diff: q.difficulty, source: q.difficultySource });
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
        content = content.replace(/"id":\s*"([^"]+)",[\s\S]*?"difficulty":\s*"([^"]+)"/g, (match, id, oldDiff) => {
          const entry = subMap.get(id);
          if (entry) {
            let res = match.replace(`"difficulty": "${oldDiff}"`, `"difficulty": "${entry.diff}"`);
            if (!res.includes('"difficultySource"')) {
              res = res.replace(`"difficulty": "${entry.diff}"`, `"difficulty": "${entry.diff}",\n    "difficultySource": "heuristic"`);
            }
            return res;
          }
          return match;
        });
        fs.writeFileSync(filePath, content, 'utf8');
      }
    }
    console.log('✓ Updated static question files in src/lib/data/questions/*.ts');
  }

  // Print Natural Distribution Table
  console.log('\n------------------------------------------------------------------------');
  console.log('Subject                  | Easy | Medium | Hard | Total | Natural % (E / M / H)');
  console.log('-------------------------+------+--------+------+-------+----------------------');

  let totalE = 0, totalM = 0, totalH = 0, grandTotal = 0;

  for (const subId of Object.keys(stats).sort()) {
    const s = stats[subId];
    totalE += s.easy;
    totalM += s.medium;
    totalH += s.hard;
    grandTotal += s.total;

    const pE = Math.round((s.easy / s.total) * 100);
    const pM = Math.round((s.medium / s.total) * 100);
    const pH = Math.round((s.hard / s.total) * 100);

    const name = subId.padEnd(24, ' ');
    const e = String(s.easy).padStart(4, ' ');
    const m = String(s.medium).padStart(6, ' ');
    const h = String(s.hard).padStart(4, ' ');
    const tot = String(s.total).padStart(5, ' ');
    const pct = `${pE}% / ${pM}% / ${pH}%`;

    console.log(`${name} | ${e} | ${m} | ${h} | ${tot} | ${pct}`);
  }

  console.log('-------------------------+------+--------+------+-------+----------------------');
  const gpE = Math.round((totalE / grandTotal) * 100);
  const gpM = Math.round((totalM / grandTotal) * 100);
  const gpH = Math.round((totalH / grandTotal) * 100);
  console.log(`TOTAL (${grandTotal} Qs)`.padEnd(25, ' ') + `| ${String(totalE).padStart(4, ' ')} | ${String(totalM).padStart(6, ' ')} | ${String(totalH).padStart(4, ' ')} | ${String(grandTotal).padStart(5, ' ')} | ${gpE}% / ${gpM}% / ${gpH}%`);
  console.log('========================================================================\n');
}

run().catch(console.error);
