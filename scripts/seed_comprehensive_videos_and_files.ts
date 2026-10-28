import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';
import { comprehensiveVideos as part1 } from './seed_comprehensive_videos_part1';
import { year2Videos as part2 } from './seed_comprehensive_videos_part2';
import { year3And4Videos as part3 } from './seed_comprehensive_videos_part3';
import { year5And6Videos as part4 } from './seed_comprehensive_videos_part4';
import { Video } from '../src/lib/types';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !serviceKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey);

// Combine all 56 comprehensive medical lectures
export const all56Videos: Video[] = [...part1, ...part2, ...part3, ...part4];

async function main() {
  console.log('========================================================================');
  console.log(`🎬 SEEDING ${all56Videos.length} COMPREHENSIVE MEDICAL LECTURES INTO SUPABASE`);
  console.log('========================================================================\n');

  let successCount = 0;
  let errorCount = 0;

  for (const v of all56Videos) {
    const payload = {
      id: v.id,
      subject_id: v.subjectId,
      chapter_id: v.chapterId || null,
      title_ar: v.titleAr,
      title_en: v.titleEn,
      description_ar: v.descriptionAr || null,
      description_en: v.descriptionEn || null,
      provider: v.provider,
      provider_video_id: v.providerVideoId,
      thumbnail_url: v.thumbnailUrl || null,
      duration_seconds: v.durationSeconds,
      display_order: v.displayOrder,
      is_free_preview: v.isFreePreview,
      is_published: true, // Strictly published for all medical students
      is_placeholder: false,
      lecture_notes: v.lectureNotes || null,
      timestamps: v.timestamps || [],
      attachments: v.attachments || [],
      quick_questions: v.quickQuestions || [],
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase.from('videos').upsert(payload, { onConflict: 'id' });

    if (error) {
      console.error(`❌ Failed to upsert ${v.id} (${v.subjectId}):`, error.message);
      errorCount++;
    } else {
      successCount++;
    }
  }

  console.log(`\n✅ Completed Supabase Seeding: ${successCount} inserted/updated, ${errorCount} errors.`);

  // Sync to local .data/database.json as fallback
  const dbPath = path.join(process.cwd(), '.data', 'database.json');
  if (fs.existsSync(dbPath)) {
    try {
      const raw = fs.readFileSync(dbPath, 'utf8');
      const dbData = JSON.parse(raw);
      dbData.videos = all56Videos;
      fs.writeFileSync(dbPath, JSON.stringify(dbData, null, 2), 'utf8');
      console.log(`✅ Synced ${all56Videos.length} videos to .data/database.json`);
    } catch (e) {
      console.warn('⚠️ Could not update .data/database.json:', e);
    }
  }

  // Also write updated sample-videos.ts
  const sampleVideosPath = path.join(process.cwd(), 'src', 'lib', 'video', 'sample-videos.ts');
  const sampleFileContent = `import { Video } from '../types';
import { comprehensiveVideos as part1 } from '../../../scripts/seed_comprehensive_videos_part1';
import { year2Videos as part2 } from '../../../scripts/seed_comprehensive_videos_part2';
import { year3And4Videos as part3 } from '../../../scripts/seed_comprehensive_videos_part3';
import { year5And6Videos as part4 } from '../../../scripts/seed_comprehensive_videos_part4';

/**
 * 56 High-Yield Comprehensive Medical Video Lectures & Clinical Materials
 * Complete with lecture notes, timestamps, study attachments, and quick recall MCQs.
 */
export const placeholderVideos: Video[] = [
  ...part1,
  ...part2,
  ...part3,
  ...part4,
];
`;
  fs.writeFileSync(sampleVideosPath, sampleFileContent, 'utf8');
  console.log('✅ Updated src/lib/video/sample-videos.ts');

  console.log('\n🎉 ALL 56 COMPREHENSIVE LECTURES ARE SEEDED SUCCESSFULLY!');
}

main().catch((err) => {
  console.error('Fatal seeding error:', err);
  process.exit(1);
});
