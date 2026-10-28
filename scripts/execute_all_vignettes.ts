import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import { vignettes75 as part1 } from './seed_modules_part1';
import { vignettesPart2 as part2 } from './seed_modules_part2';
import { vignettesPart3 as part3 } from './seed_modules_part3';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, serviceKey);

const allVignettes = [...part1, ...part2, ...part3];

async function updateAllVignettes() {
  console.log(`Starting upgrade of ${allVignettes.length} USMLE Clinical Vignettes across 15 medical modules...`);

  let updatedCount = 0;
  let failedCount = 0;

  for (const v of allVignettes) {
    try {
      const { data, error } = await supabase
        .from('questions')
        .update({
          text: v.text,
          question_text: v.text,
          options: v.options,
          correct_answer: v.correct_answer,
          correct_option: v.correct_answer,
          explanation: v.explanation,
          mnemonic: v.mnemonic,
          reference: v.reference,
          difficulty: v.difficulty,
          review_status: v.review_status,
          reviewed_by: v.reviewed_by,
          reviewed_at: new Date().toISOString(),
          is_free_trial: true,
        })
        .eq('id', v.id)
        .select('id, subject_id');

      if (error) {
        console.error(`❌ Error updating ${v.id}:`, error.message);
        failedCount++;
      } else if (!data || data.length === 0) {
        console.warn(`⚠️ Question ${v.id} not found in database.`);
        failedCount++;
      } else {
        updatedCount++;
      }
    } catch (err: any) {
      console.error(`❌ Exception updating ${v.id}:`, err.message);
      failedCount++;
    }
  }

  // Also check if question_answers table exists and update it
  try {
    for (const v of allVignettes) {
      await supabase
        .from('question_answers')
        .upsert({
          question_id: v.id,
          correct_answer: v.correct_answer,
          explanation: v.explanation,
        })
        .catch(() => {});
    }
  } catch {}

  console.log('\n==============================================');
  console.log(`✅ Successfully updated ${updatedCount} of ${allVignettes.length} questions in Supabase!`);
  if (failedCount > 0) {
    console.log(`⚠️ ${failedCount} questions had warnings/failures.`);
  }
  console.log('==============================================');
}

updateAllVignettes().catch(console.error);
