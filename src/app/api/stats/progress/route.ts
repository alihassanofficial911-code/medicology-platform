import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = auth.user.id;
    const stats = await db.attempts.getUserStats(userId);
    const mistakes = await db.mistakes.getUserMistakes(userId);
    const notes = await db.notes.getAll(userId);

    return NextResponse.json({
      success: true,
      stats,
      mistakes,
      notes,
      user: {
        streak: auth.user.streak,
        targetExamDate: auth.user.lastLoginDate,
      },
    });
  } catch (err) {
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
    const { streak, targetExamDate, mistakes, notes } = body;

    // Update user profile fields
    const updates: any = {};
    if (typeof streak === 'number') updates.streak = streak;
    if (targetExamDate) updates.targetExamDate = targetExamDate;
    if (Object.keys(updates).length > 0) {
      await db.profiles.update(userId, updates);
    }

    // Sync mistakes if array provided
    if (Array.isArray(mistakes)) {
      for (const m of mistakes) {
        if (m.questionId) {
          await db.attempts.record({
            userId,
            questionId: m.questionId,
            selectedAnswer: -1,
            isCorrect: m.box > 1,
            mode: 'sync',
          });
        }
      }
    }

    // Sync notes if object provided
    if (notes && typeof notes === 'object') {
      for (const [qId, noteText] of Object.entries(notes)) {
        if (typeof noteText === 'string') {
          await db.notes.save(userId, qId, noteText);
        }
      }
    }

    return NextResponse.json({ success: true, message: 'تمت مزامنة تقدمك بنجاح مع السيرفر' });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to sync progress' }, { status: 500 });
  }
}
