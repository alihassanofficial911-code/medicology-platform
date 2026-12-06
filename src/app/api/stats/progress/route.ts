import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db, isUuid } from '@/lib/db';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = auth.user.id;
    let stats: any = await db.attempts.getUserStats(userId);
    let mistakes = await db.mistakes.getUserMistakes(userId);
    const notes = await db.notes.getAll(userId);
    let sessions: any[] = [];

    if (isSupabaseServerConfigured && supabaseAdmin && isUuid(userId)) {
      try {
        const [statsRes, sessRes, mistRes] = await Promise.all([
          supabaseAdmin.from('user_stats').select('*').eq('user_id', userId).maybeSingle(),
          supabaseAdmin.from('quiz_sessions').select('*').eq('user_id', userId).order('started_at', { ascending: false }).limit(20),
          supabaseAdmin.from('user_mistakes').select('*').eq('user_id', userId),
        ]);

        if (statsRes.data) {
          stats = {
            ...stats,
            totalSolved: statsRes.data.total_questions_solved ?? stats.totalSolved,
            totalQuestionsSolved: statsRes.data.total_questions_solved ?? stats.totalSolved,
            totalCorrect: statsRes.data.total_correct ?? stats.totalCorrect,
            totalWrong: statsRes.data.total_wrong ?? stats.totalWrong,
            streak: statsRes.data.streak ?? auth.user.streak ?? 0,
            longestStreak: statsRes.data.longest_streak ?? auth.user.streak ?? 0,
          };
        }

        if (sessRes.data) {
          sessions = sessRes.data.map((s: any) => ({
            id: s.id,
            subjectId: s.subject_id || s.module_id,
            totalQuestions: s.total_questions,
            correctAnswers: s.correct_answers,
            wrongAnswers: s.wrong_answers,
            score: Number(s.score),
            date: s.started_at,
          }));
        }

        if (mistRes.data && mistRes.data.length > 0) {
          mistakes = mistRes.data.map((m: any) => m.question_id);
        }
      } catch (err) {
        console.warn('Could not read user_stats from Supabase:', err);
      }
    }

    return NextResponse.json({
      success: true,
      stats,
      mistakes,
      notes,
      sessions,
      user: {
        streak: stats.streak || auth.user.streak,
        targetExamDate: auth.user.targetExamDate || null,
        targetExamName: auth.user.targetExamName || null,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch progress' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = auth.user.id;
    const body = await request.json();
    const { targetExamDate, targetExamName, mistakes, notes } = body;

    // Never trust client-supplied streak; only allow validated targetExamDate & targetExamName
    const updates: any = {};
    if (typeof targetExamDate === 'string' && targetExamDate.trim()) {
      const parsedDate = Date.parse(targetExamDate);
      if (!Number.isNaN(parsedDate)) {
        updates.targetExamDate = new Date(parsedDate).toISOString().slice(0, 10);
      }
    }
    if (typeof targetExamName === 'string' && targetExamName.trim()) {
      updates.targetExamName = targetExamName.trim().slice(0, 120);
    }
    if (Object.keys(updates).length > 0) {
      await db.profiles.update(userId, updates);
    }

    // Sync mistakes if array provided (capped at 100)
    if (Array.isArray(mistakes)) {
      for (const m of mistakes.slice(0, 100)) {
        if (m && typeof m.questionId === 'string' && m.questionId.trim()) {
          await db.attempts.record({
            userId,
            questionId: m.questionId.trim(),
            selectedAnswer: -1,
            isCorrect: m.box > 1,
            mode: 'sync',
          });
        }
      }
    }

    // Sync notes if object provided (capped at 100 entries, <= 5000 chars each)
    if (notes && typeof notes === 'object') {
      for (const [qId, noteText] of Object.entries(notes).slice(0, 100)) {
        if (typeof noteText === 'string' && noteText.length <= 5000) {
          await db.notes.save(userId, qId, noteText);
        }
      }
    }

    return NextResponse.json({ success: true, message: 'تمت مزامنة تقدمك بنجاح مع السيرفر' });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to sync progress' }, { status: 500 });
  }
}
