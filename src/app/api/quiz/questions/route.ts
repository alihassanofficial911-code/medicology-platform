import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';
import { Difficulty, Question } from '@/lib/types';

export const dynamic = 'force-dynamic';

const MAX_BATCH_SIZE = 50;

const CLINICAL_SUBJECTS = ['internal-medicine', 'general-surgery', 'pediatrics', 'obgyn', 'ophthalmology', 'ent'];
const BASIC_SUBJECTS = ['anatomy', 'physiology', 'pathology', 'pharmacology', 'microbiology', 'biochemistry'];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const idsParam = searchParams.get('ids');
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

    // Handle Challenge or Specific IDs request
    if (idsParam) {
      const idArray = idsParam.split(',').map((s) => s.trim()).filter(Boolean).slice(0, MAX_BATCH_SIZE);
      const found: Question[] = [];
      for (const qId of idArray) {
        const q = await db.questions.findById(qId);
        if (q) {
          const sanitized = { ...q };
          delete (sanitized as any).correctAnswer;
          delete (sanitized as any).explanation;
          found.push(sanitized);
        }
      }
      return NextResponse.json({
        success: true,
        questions: found,
        total: found.length,
        isFreeTrial: false,
        hasSubscription: true,
        freeTrialLimit: null,
        mode,
      });
    }

    const isClinicalMock = subjectId === 'all-clinical';
    const isBasicMock = subjectId === 'all-basic';
    const isMockBlock = isClinicalMock || isBasicMock;
    const targetSubjects = isClinicalMock ? CLINICAL_SUBJECTS : isBasicMock ? BASIC_SUBJECTS : null;

    // Check user subscription status on server
    let hasSubscription = false;
    if (isAdmin || isMockBlock) {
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

    let questions: Question[] = [];
    let total = 0;

    // Multi-subject balanced fetch for EMLE & USMLE Mock Blocks
    if (targetSubjects && targetSubjects.length > 0) {
      const perSubject = Math.ceil(limit / targetSubjects.length);
      const collected: Question[] = [];

      for (const sId of targetSubjects) {
        const res = await db.questions.findMany({
          subjectId: sId,
          difficulty,
          limit: perSubject,
          offset: 0,
          includeAnswers: false, // Strict content protection
          isAdmin,
        });
        if (res.questions && res.questions.length > 0) {
          collected.push(...res.questions);
        }
      }

      // Shuffle and slice to exact limit
      questions = collected.sort(() => Math.random() - 0.5).slice(0, limit);
      total = questions.length;
    } else {
      // Standard single subject query
      const res = await db.questions.findMany({
        subjectId: subjectId !== 'all' ? subjectId : undefined,
        chapterId: chapterId !== 'all' ? chapterId : undefined,
        difficulty,
        limit,
        offset: 0,
        includeAnswers: false, // Strict content protection
        isAdmin,
      });
      questions = res.questions;
      total = res.total;
    }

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
