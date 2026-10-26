import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import { allQuestions } from '../src/lib/sample-data';

// Load .env.local
const envConfig = dotenv.parse(fs.readFileSync(path.join(process.cwd(), '.env.local')));
const supabaseUrl = envConfig.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = envConfig.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
  console.log(`Starting migration of ${allQuestions.length} medical questions to Supabase...`);

  const batchSize = 100;
  const total = allQuestions.length;
  let successCount = 0;

  for (let i = 0; i < total; i += batchSize) {
    const rawBatch = allQuestions.slice(i, i + batchSize);
    const dbBatch = rawBatch.map((q) => ({
      id: q.id,
      subject_id: q.subjectId,
      module_id: q.subjectId,
      chapter_id: q.chapterId,
      type: q.type || 'mcq',
      text: q.text,
      question_text: q.text,
      options: q.options || [],
      correct_answer: typeof q.correctAnswer === 'number' ? q.correctAnswer : 0,
      correct_option: typeof q.correctAnswer === 'number' ? q.correctAnswer : 0,
      explanation: q.explanation || '',
      difficulty: q.difficulty || 'medium',
      reference: q.reference || null,
      university: q.university || 'cairo',
      year: q.year || 2024,
      image_url: q.imageUrl || null,
      mnemonic: null,
      is_free_trial: false,
      source: null,
      reviewed_by: null,
      reviewed_at: null,
      is_active: true,
    }));

    const { error } = await supabase.from('questions').upsert(dbBatch, { onConflict: 'id' });
    if (error) {
      console.error(`Error uploading batch ${i} - ${i + batchSize}:`, error.message);
      process.exit(1);
    } else {
      successCount += dbBatch.length;
      console.log(`✓ Uploaded batch ${i + 1} - ${Math.min(i + batchSize, total)} (${successCount}/${total})`);
    }
  }

  // Verify final count
  const { count, error: countErr } = await supabase
    .from('questions')
    .select('*', { count: 'exact', head: true });

  if (countErr) {
    console.error('Count verification error:', countErr.message);
  } else {
    console.log(`\n🎉 SUCCESS! Total questions in Supabase: ${count}`);
  }
}

main().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
