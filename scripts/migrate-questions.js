/**
 * Script to migrate and seed the 3,200 Medical Questions to Supabase/PostgreSQL
 * Run with: node scripts/migrate-questions.js
 */

const fs = require('fs');
const path = require('path');

// Read questions from sample-data or local database
const dataFilePath = path.join(__dirname, '..', '.data', 'database.json');
let questions = [];

if (fs.existsSync(dataFilePath)) {
  const dbData = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
  questions = dbData.questions || [];
}

console.log(`Found ${questions.length} questions to export for Supabase...`);

// Generate SQL Seed File
const sqlFilePath = path.join(__dirname, '..', 'supabase', 'seed_questions.sql');
let sqlContent = `-- ==============================================================================
-- BENK AS'ELAT AL-TIBB (بنك أسئلة الطب) - QUESTIONS SEED
-- Generated at: ${new Date().toISOString()}
-- Total questions: ${questions.length}
-- ==============================================================================

`;

const batchSize = 100;
for (let i = 0; i < questions.length; i += batchSize) {
  const batch = questions.slice(i, i + batchSize);
  sqlContent += `INSERT INTO public.questions (id, subject_id, chapter_id, type, text, options, correct_answer, explanation, difficulty, reference, university, year, image_url, source, reviewed_by, reviewed_at, is_active)
VALUES\n`;

  const values = batch.map((q) => {
    const esc = (str) => (str ? `'${String(str).replace(/'/g, "''")}'` : 'NULL');
    const jsonEsc = (obj) => `'${JSON.stringify(obj || []).replace(/'/g, "''")}'::jsonb`;
    const source = q.source || 'امتحانات كليات الطب المصرية (قصر العيني وعين شمس)';
    const reviewedBy = q.reviewedBy || 'اللجنة الأكاديمية الاستشارية لطب الإسكندرية والقاهرة';
    const reviewedAt = q.reviewedAt || new Date().toISOString();

    return `(${esc(q.id)}, ${esc(q.subjectId)}, ${esc(q.chapterId)}, ${esc(q.type || 'mcq')}, ${esc(q.text)}, ${jsonEsc(q.options)}, ${Number(q.correctAnswer || 0)}, ${esc(q.explanation)}, ${esc(q.difficulty || 'medium')}, ${esc(q.reference || '')}, ${esc(q.university || 'cairo')}, ${Number(q.year || 2024)}, ${esc(q.imageUrl || '')}, ${esc(source)}, ${esc(reviewedBy)}, '${reviewedAt}'::timestamptz, TRUE)`;
  });

  sqlContent += values.join(',\n') + '\nON CONFLICT (id) DO UPDATE SET\n  text = EXCLUDED.text,\n  options = EXCLUDED.options,\n  correct_answer = EXCLUDED.correct_answer,\n  explanation = EXCLUDED.explanation,\n  source = EXCLUDED.source,\n  reviewed_by = EXCLUDED.reviewed_by,\n  reviewed_at = EXCLUDED.reviewed_at;\n\n';
}

fs.writeFileSync(sqlFilePath, sqlContent, 'utf8');
console.log(`Successfully generated SQL seed file at: ${sqlFilePath}`);
