import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';
import { Difficulty } from '@/lib/types';

export const dynamic = 'force-dynamic';

const MAX_BATCH_SIZE = 50;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const subjectId = searchParams.get('subjectId') || 'all';
    const chapterId = searchParams.get('chapterId') || 'all';
    const difficulty = (searchParams.get('difficulty') as Difficulty) || undefined;
    const rawCount = parseInt(searchParams.get('count') || '20', 10);
    // Strict batch limit protection: max 50 questions per batch to prevent bulk scraping
    const requestedCount = Math.min(Math.max(isNaN(rawCount) ? 20 : rawCount, 1), MAX_BATCH_SIZE);
    const mode = searchParams.get('mode') || 'practice';

    const auth = await authenticateRequest(request);
    const user = auth?.user;
    const isAdmin = user?.role === 'admin';

    // Check user subscription status on server
    let hasSubscription = false;
    if (isAdmin) {
      hasSubscription = true;
    } else if (user) {
      hasSubscription = await db.subscriptions.hasAccess(user.id, subjectId);
    }

    // Free trial limit on server (Max 5 questions per subject for non-subscribers)
    const siteSettings = await db.siteSettings.get();
    const freeTrialLimit = siteSettings.freeTrialQuestionsPerSubject || 5;

    let limit = requestedCount;
    let isFreeTrial = false;

    if (!hasSubscription) {
      isFreeTrial = true;
      limit = Math.min(requestedCount, freeTrialLimit);
    }

    // Fetch questions from DB WITHOUT correctAnswer or explanation (Content Protection)
    const { questions, total } = await db.questions.findMany({
      subjectId: subjectId !== 'all' ? subjectId : undefined,
      chapterId: chapterId !== 'all' ? chapterId : undefined,
      difficulty,
      limit,
      offset: 0,
      includeAnswers: false, // Strict content protection
      isAdmin,
    });

    const response = NextResponse.json({
      success: true,
      questions,
      total,
      isFreeTrial,
      hasSubscription,
      freeTrialLimit: isFreeTrial ? freeTrialLimit : null,
      mode,
    });

    return response;
  } catch (err: any) {
    console.error('Fetch questions error:', err);
    return NextResponse.json({ error: 'Failed to fetch questions' }, { status: 500 });
  }
}
