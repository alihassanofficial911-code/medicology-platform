import fs from 'fs';
import path from 'path';
import { allQuestions } from '../src/lib/sample-data';
import { createClient } from '@supabase/supabase-js';

async function migrate() {
  console.log(`Starting migration for ${allQuestions.length} medical questions...`);

  // 1. Existing questions have no verified reviewer until checked by real human reviewers
  const rawQuestions = allQuestions.map((q) => ({
    ...q,
    source: null,
    reviewedBy: null,
    reviewedAt: null,
  }));

  // 2. Generate Supabase SQL Seed Script
  const sqlFilePath = path.join(process.cwd(), 'supabase', 'seed_questions.sql');
  let sqlContent = `-- ==============================================================================
-- BENK AS'ELAT AL-TIBB (بنك أسئلة الطب) - QUESTIONS SEED
-- Generated at: ${new Date().toISOString()}
-- Total questions: ${rawQuestions.length}
-- ==============================================================================

`;

  const batchSize = 100;
  for (let i = 0; i < rawQuestions.length; i += batchSize) {
    const batch = rawQuestions.slice(i, i + batchSize);
    sqlContent += `INSERT INTO public.questions (id, subject_id, chapter_id, type, text, options, correct_answer, explanation, difficulty, reference, university, year, image_url, source, reviewed_by, reviewed_at, is_active)
VALUES\n`;

    const values = batch.map((q) => {
      const esc = (str?: string | null) => (str ? `'${String(str).replace(/'/g, "''")}'` : 'NULL');
      const jsonEsc = (obj: any) => `'${JSON.stringify(obj || []).replace(/'/g, "''")}'::jsonb`;

      return `(${esc(q.id)}, ${esc(q.subjectId)}, ${esc(q.chapterId)}, ${esc(q.type || 'mcq')}, ${esc(q.text)}, ${jsonEsc(q.options)}, ${Number(q.correctAnswer || 0)}, ${esc(q.explanation)}, ${esc(q.difficulty || 'medium')}, ${esc(q.reference || '')}, ${esc(q.university || 'cairo')}, ${Number(q.year || 2024)}, ${esc(q.imageUrl || '')}, NULL, NULL, NULL, TRUE)`;
    });

    sqlContent += values.join(',\n') + '\nON CONFLICT (id) DO UPDATE SET\n  text = EXCLUDED.text,\n  options = EXCLUDED.options,\n  correct_answer = EXCLUDED.correct_answer,\n  explanation = EXCLUDED.explanation;\n\n';
  }

  fs.writeFileSync(sqlFilePath, sqlContent, 'utf-8');
  console.log(`[SUCCESS] Generated Supabase SQL seed at: ${sqlFilePath}`);

  // 3. Connect to Supabase directly if credentials exist
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && serviceKey) {
    console.log(`Connecting to Supabase instance at ${supabaseUrl}...`);
    const supabase = createClient(supabaseUrl, serviceKey);

    const sbBatchSize = 100;
    for (let i = 0; i < rawQuestions.length; i += sbBatchSize) {
      const batch = rawQuestions.slice(i, i + sbBatchSize).map((q) => ({
        id: q.id,
        subject_id: q.subjectId,
        chapter_id: q.chapterId,
        type: q.type || 'mcq',
        text: q.text,
        options: q.options,
        correct_answer: q.correctAnswer,
        explanation: q.explanation,
        difficulty: q.difficulty || 'medium',
        reference: q.reference || '',
        university: q.university || 'cairo',
        year: q.year || 2024,
        image_url: q.imageUrl || null,
        source: null,
        reviewed_by: null,
        reviewed_at: null,
        is_active: true,
      }));

      const { error } = await supabase.from('questions').upsert(batch);
      if (error) {
        console.error(`Error uploading batch ${i}-${i + sbBatchSize}:`, error.message);
      } else {
        console.log(`Uploaded batch ${i + 1} to ${Math.min(i + sbBatchSize, rawQuestions.length)}`);
      }
    }
    console.log('[SUCCESS] All questions migrated to Supabase PostgreSQL database.');
  } else {
    console.log('[NOTE] NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY not configured. Seed SQL generated for direct deployment.');
  }
}

migrate().catch(console.error);
