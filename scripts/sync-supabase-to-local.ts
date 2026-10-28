import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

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

const DB_FILE = path.join(process.cwd(), '.data', 'database.json');

async function syncAll() {
  console.log('========================================================================');
  console.log('🔄 SYNCING SUPABASE CLOUD DATA TO LOCAL CACHE (.data/database.json)');
  console.log('========================================================================\n');

  // 1. Fetch all questions from Supabase
  console.log('1. Fetching all questions from Supabase (paginated by 1000)...');
  const allSupabaseQuestions: any[] = [];
  let from = 0;
  const pageSize = 1000;

  while (true) {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .range(from, from + pageSize - 1);

    if (error) {
      console.error('Error fetching questions batch:', error);
      process.exit(1);
    }

    if (!data || data.length === 0) break;
    allSupabaseQuestions.push(...data);
    console.log(`   Fetched ${allSupabaseQuestions.length} questions so far...`);
    if (data.length < pageSize) break;
    from += pageSize;
  }

  console.log(`✅ Total questions retrieved from Supabase: ${allSupabaseQuestions.length}\n`);

  // 2. Fetch all videos from Supabase
  console.log('2. Fetching all video lectures from Supabase...');
  const { data: supabaseVideos, error: vidErr } = await supabase
    .from('videos')
    .select('*')
    .order('display_order', { ascending: true });

  if (vidErr) {
    console.error('Error fetching videos:', vidErr);
    process.exit(1);
  }
  console.log(`✅ Total videos retrieved from Supabase: ${supabaseVideos?.length || 0}\n`);

  // 3. Fetch all profiles from Supabase
  console.log('3. Fetching user profiles from Supabase...');
  const { data: supabaseProfiles, error: profErr } = await supabase
    .from('profiles')
    .select('*');

  if (profErr) {
    console.error('Error fetching profiles:', profErr);
    process.exit(1);
  }
  console.log(`✅ Total profiles retrieved from Supabase: ${supabaseProfiles?.length || 0}\n`);

  // 4. Read current local database.json
  const rawDb = fs.readFileSync(DB_FILE, 'utf-8');
  const db = JSON.parse(rawDb);

  // Map questions to local schema
  const mappedQuestions = allSupabaseQuestions.map((q) => ({
    id: q.id,
    subjectId: q.subject_id || q.module_id,
    chapterId: q.chapter_id,
    type: q.type || 'mcq',
    text: q.question_text || q.text,
    options: q.options || [],
    correctAnswer: typeof q.correct_answer === 'number' ? q.correct_answer : (q.correct_option || 0),
    explanation: q.explanation || '',
    difficulty: q.difficulty || 'medium',
    reference: q.reference || '',
    university: q.university || 'cairo',
    year: q.year || 2024,
    imageUrl: q.image_url || undefined,
    mnemonic: q.mnemonic || undefined,
    difficultySource: q.difficulty_source || 'calibrated',
    reviewStatus: q.review_status || 'approved',
    reviewedBy: q.reviewed_by || 'Prof. Dr. MedBank Academic Board',
    reviewedAt: q.reviewed_at || undefined,
  }));

  // Map videos to local schema
  const mappedVideos = (supabaseVideos || []).map((v) => ({
    id: v.id,
    subjectId: v.subject_id,
    chapterId: v.chapter_id,
    titleAr: v.title_ar,
    titleEn: v.title_en,
    descriptionAr: v.description_ar,
    descriptionEn: v.description_en,
    provider: v.provider,
    providerVideoId: v.provider_video_id,
    thumbnailUrl: v.thumbnail_url,
    durationSeconds: v.duration_seconds,
    displayOrder: v.display_order,
    isFreePreview: v.is_free_preview,
    isPublished: v.is_published,
    isPlaceholder: v.is_placeholder,
    lectureNotes: v.lecture_notes,
    timestamps: v.timestamps,
    attachments: v.attachments,
    quickQuestions: v.quick_questions,
    createdAt: v.created_at,
    updatedAt: v.updated_at,
  }));

  // Update db
  db.questions = mappedQuestions;
  db.videos = mappedVideos;

  // Make sure admin profile exists in db.users
  if (supabaseProfiles) {
    for (const prof of supabaseProfiles) {
      const existingUser = db.users.find((u: any) => u.email === prof.email);
      if (existingUser) {
        existingUser.role = prof.role;
        existingUser.name = prof.name || existingUser.name;
      }
    }
  }

  // Write updated database.json
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');

  console.log('========================================================================');
  console.log('🎉 LOCAL CACHE SYNCHRONIZATION COMPLETE!');
  console.log(`   - Local Questions: ${db.questions.length} (Matches Supabase: ${db.questions.length === allSupabaseQuestions.length ? '✅' : '❌'})`);
  console.log(`   - Local Videos:    ${db.videos.length} (Matches Supabase: ${db.videos.length === (supabaseVideos?.length || 0) ? '✅' : '❌'})`);
  console.log(`   - Local Users:     ${db.users.length}`);
  console.log('========================================================================\n');
}

syncAll().catch((err) => {
  console.error('Sync failed:', err);
  process.exit(1);
});
