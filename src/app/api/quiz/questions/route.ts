import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';
import { getSubjectById, isLotusSubjectId } from '@/lib/sample-data';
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
    const isVerifiedLotus =
      Boolean(user?.facultyType === 'applied_health_lotus' && user.verificationStatus === 'verified');
    const isUnverifiedLotus =
      Boolean(user?.facultyType === 'applied_health_lotus' && user.verificationStatus !== 'verified');

    const requestedSubjectTokens = subjectId
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const isLotusSubject =
      requestedSubjectTokens.some((token) => isLotusSubjectId(token)) ||
      (chapterId !== 'all' && chapterId.startsWith('lum-'));

    // Strict verification gate for Lotus Applied Health track & subjects
    if (!isAdmin && (isUnverifiedLotus || (isLotusSubject && !isVerifiedLotus))) {
      return NextResponse.json(
        {
          success: false,
          code: 'LOTUS_VERIFICATION_REQUIRED',
          error: 'يتطلب الوصول لمحتوى برنامج جامعة اللوتس اعتماد توثيق الهوية الجامعية أولاً',
          questions: [],
          total: 0,
        },
        { status: 403 }
      );
    }

    const siteSettings = await db.siteSettings.get();
    const freeTrialLimit = siteSettings.freeTrialQuestionsPerSubject || 5;

    const accessCache = new Map<string, boolean>();
    const hasSubjectAccess = async (targetSubjectId?: string): Promise<boolean> => {
      if (isAdmin) return true;
      if (!user) return false;
      const cacheKey = targetSubjectId || 'all';
      if (accessCache.has(cacheKey)) {
        return accessCache.get(cacheKey)!;
      }
      const yearLevel =
        targetSubjectId && targetSubjectId !== 'all'
          ? getSubjectById(targetSubjectId)?.yearLevel
          : undefined;
      const allowed = await db.subscriptions.hasAccess(user.id, targetSubjectId, yearLevel);
      accessCache.set(cacheKey, allowed);
      return allowed;
    };

    // Handle Challenge or Specific IDs request (strictly capped at freeTrialLimit for non-subscribers)
    if (idsParam) {
      const idArray = Array.from(
        new Set(idsParam.split(',').map((s) => s.trim()).filter(Boolean))
      ).slice(0, MAX_BATCH_SIZE);
      const found: Question[] = [];
      let unpaidCount = 0;
      let allEntitled = true;

      for (const qId of idArray) {
        const q = await db.questions.findById(qId, false);
        if (!q) continue;

        if (isLotusSubjectId(q.subjectId) && !isAdmin && !isVerifiedLotus) {
          return NextResponse.json(
            {
              success: false,
              code: 'LOTUS_VERIFICATION_REQUIRED',
              error: 'يتطلب الوصول لمحتوى برنامج جامعة اللوتس اعتماد توثيق الهوية الجامعية أولاً',
              questions: [],
              total: 0,
            },
            { status: 403 }
          );
        }

        const entitled = await hasSubjectAccess(q.subjectId);
        if (!entitled) {
          allEntitled = false;
          unpaidCount += 1;
          if (unpaidCount > freeTrialLimit) {
            continue;
          }
        }

        const sanitized = { ...q, correctAnswer: -1 };
        delete (sanitized as any).explanation;
        found.push(sanitized);
      }

      return NextResponse.json({
        success: true,
        questions: found,
        total: found.length,
        isFreeTrial: !allEntitled,
        hasSubscription: allEntitled,
        freeTrialLimit: !allEntitled ? freeTrialLimit : null,
        mode,
      });
    }

    const isClinicalMock = subjectId === 'all-clinical';
    const isBasicMock = subjectId === 'all-basic';
    const isMockBlock = isClinicalMock || isBasicMock;
    const targetSubjects = isClinicalMock ? CLINICAL_SUBJECTS : isBasicMock ? BASIC_SUBJECTS : null;

    // Check user subscription status on server (never grant free full access to mock blocks)
    let hasSubscription = false;
    if (isAdmin) {
      hasSubscription = true;
    } else if (user) {
      if (isMockBlock) {
        const hasGlobal = await db.subscriptions.hasAccess(user.id);
        if (hasGlobal) {
          hasSubscription = true;
        } else {
          const activeSubs = await db.subscriptions.getActive(user.id);
          hasSubscription = activeSubs.some((sub) => {
            if (sub.planType !== 'yearly_year' || !sub.yearLevel) return false;
            return isClinicalMock ? sub.yearLevel >= 3 && sub.yearLevel <= 6 : sub.yearLevel >= 1 && sub.yearLevel <= 3;
          });
        }
      } else {
        hasSubscription = await hasSubjectAccess(subjectId);
      }
    }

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
      const perSubject = Math.max(1, Math.ceil(limit / targetSubjects.length));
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
        excludeLotus: !isAdmin && !isVerifiedLotus,
      });
      questions = res.questions;
      total = res.total;
    }

    return NextResponse.json(
      {
        success: true,
        questions,
        total,
        isFreeTrial,
        hasSubscription,
        freeTrialLimit: isFreeTrial ? freeTrialLimit : null,
        mode,
      },
      { headers: { 'Cache-Control': 'private, no-store' } }
    );
  } catch (err: any) {
    console.error('Fetch questions error:', err);
    return NextResponse.json({ error: 'Failed to fetch questions' }, { status: 500 });
  }
}
