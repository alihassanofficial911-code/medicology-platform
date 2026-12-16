import { NextRequest, NextResponse } from 'next/server';
import { db, isUuid } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';
import { checkRateLimitDistributed, extractClientIp } from '@/lib/server/rate-limit';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { getSubjectById, isLotusSubjectId } from '@/lib/sample-data';
import { isActiveLotusDepartment } from '@/lib/data/lotusAppliedHealth';
import { Question, Subject } from '@/lib/types';

export const dynamic = 'force-dynamic';

const MAX_WEAK_QUIZ_COUNT = 15;

interface WeakAreaSummary {
  subjectId: string;
  subjectNameAr: string;
  subjectNameEn: string;
  chapterId?: string;
  chapterNameAr?: string;
  chapterNameEn?: string;
  attempts: number;
  correct: number;
  wrong: number;
  accuracy: number;
}

interface RawAttempt {
  questionId: string;
  isCorrect: boolean;
  createdAt?: string;
}

interface RawMistake {
  questionId: string;
  box: number;
  lastReviewedAt?: string;
}

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    const user = auth?.user;
    const ip = extractClientIp(request);

    // Rate limiting consistent with protected quiz endpoints
    const rlKey = `weak-areas:${user?.id || ip}`;
    const rl = await checkRateLimitDistributed(rlKey, 45, 15 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          success: false,
          code: 'RATE_LIMITED',
          error: 'تم تجاوز الحد المسموح من الطلبات مؤقتاً، يرجى المحاولة بعد قليل.',
          questions: [],
          total: 0,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(Math.max(1, rl.retryAfterSeconds)) },
        }
      );
    }

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          code: 'AUTH_REQUIRED',
          error: 'يرجى تسجيل الدخول لتحليل نقاط الضعف وبناء اختبار تكيفي.',
          questions: [],
          total: 0,
        },
        { status: 401 }
      );
    }

    const isAdmin = user.role === 'admin';
    const isLotusUser = user.facultyType === 'applied_health_lotus';
    const isVerifiedLotus = Boolean(isLotusUser && user.verificationStatus === 'verified');
    const isUnverifiedLotus = Boolean(isLotusUser && user.verificationStatus !== 'verified');

    // Strict verification gate for Lotus Applied Health track
    if (!isAdmin && isUnverifiedLotus) {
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

    const { searchParams } = new URL(request.url);
    const isPreview = searchParams.get('preview') === '1' || searchParams.get('preview') === 'true';
    const rawCount = parseInt(searchParams.get('count') || String(MAX_WEAK_QUIZ_COUNT), 10);
    const requestedCount = Math.min(
      Math.max(Number.isNaN(rawCount) ? MAX_WEAK_QUIZ_COUNT : rawCount, 1),
      MAX_WEAK_QUIZ_COUNT
    );

    // 1. Resolve subjects strictly isolated to the user's current track & department
    const [allSubjects, rawCounts] = await Promise.all([
      db.subjects.getAll(),
      db.questions.getCounts(),
    ]);

    const trackSubjects: Subject[] = allSubjects.filter((s) => {
      if (isAdmin) return true;
      if (isLotusUser) {
        if (s.facultyType !== 'applied_health_lotus') return false;
        if (!s.departmentId || s.departmentId === 'shared') return true;
        if (isActiveLotusDepartment(s.departmentId)) return true;
        return Boolean(isVerifiedLotus && user.departmentId === s.departmentId);
      }
      return (s.facultyType || 'medicine') === 'medicine';
    });

    const allowedSubjectIds = new Set(trackSubjects.map((s) => s.id));
    const subjectById = new Map(trackSubjects.map((s) => [s.id, s]));

    // Check if the user's current track actually has any uploaded questions
    const trackTotalQuestions = trackSubjects.reduce(
      (sum, s) => sum + (rawCounts[s.id] ?? 0),
      0
    );

    if (trackTotalQuestions === 0) {
      return NextResponse.json({
        success: true,
        questions: [],
        total: 0,
        emptyReason: 'no_track_questions',
        weakChapters: [],
        weakSubjects: [],
        mistakeCount: 0,
        totalAttempts: 0,
        track: isLotusUser ? 'applied_health_lotus' : 'medicine',
      });
    }

    // 2. Gather real user attempts & mistakes (Supabase + local JSON fallback)
    const attempts: RawAttempt[] = [];
    const mistakesMap = new Map<string, RawMistake>();

    const [localAttempts, localMistakes] = await Promise.all([
      db.attempts.getUserHistory(user.id),
      db.mistakes.getUserMistakes(user.id),
    ]);

    for (const a of localAttempts) {
      attempts.push({
        questionId: a.questionId,
        isCorrect: Boolean(a.isCorrect),
        createdAt: a.createdAt,
      });
    }
    for (const m of localMistakes) {
      mistakesMap.set(m.questionId, {
        questionId: m.questionId,
        box: m.box ?? 1,
        lastReviewedAt: m.lastReviewedAt,
      });
    }

    // Supplement with Supabase records if configured and userId is a valid UUID
    const sessionSubjectFallback: Array<{ subjectId: string; total: number; correct: number }> = [];
    if (isSupabaseServerConfigured && supabaseAdmin && isUuid(user.id)) {
      try {
        const [sbAttempts, sbMistakes, sbSessions] = await Promise.all([
          supabaseAdmin
            .from('attempts')
            .select('question_id, is_correct, created_at')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
            .limit(400),
          supabaseAdmin
            .from('mistakes')
            .select('question_id, box, last_reviewed_at')
            .eq('user_id', user.id)
            .order('box', { ascending: true })
            .limit(200),
          supabaseAdmin
            .from('quiz_sessions')
            .select('subject_id, module_id, total_questions, correct_answers')
            .eq('user_id', user.id)
            .order('started_at', { ascending: false })
            .limit(30),
        ]);

        if (sbAttempts.data && sbAttempts.data.length > 0) {
          for (const row of sbAttempts.data as any[]) {
            if (row.question_id) {
              attempts.push({
                questionId: String(row.question_id),
                isCorrect: Boolean(row.is_correct),
                createdAt: row.created_at,
              });
            }
          }
        }

        if (sbMistakes.data && sbMistakes.data.length > 0) {
          for (const row of sbMistakes.data as any[]) {
            if (row.question_id) {
              mistakesMap.set(String(row.question_id), {
                questionId: String(row.question_id),
                box: typeof row.box === 'number' ? row.box : 1,
                lastReviewedAt: row.last_reviewed_at,
              });
            }
          }
        }

        if (sbSessions.data && sbSessions.data.length > 0) {
          for (const s of sbSessions.data as any[]) {
            const sid = String(s.subject_id || s.module_id || '').trim();
            if (sid && allowedSubjectIds.has(sid) && Number(s.total_questions) > 0) {
              sessionSubjectFallback.push({
                subjectId: sid,
                total: Number(s.total_questions) || 0,
                correct: Number(s.correct_answers) || 0,
              });
            }
          }
        }
      } catch (sbErr) {
        console.warn('[weak-areas] Supabase read fallback:', sbErr);
      }
    }

    // 3. Resolve referenced question metadata strictly within the user's track
    const uniqueRefIds = Array.from(
      new Set([
        ...Array.from(mistakesMap.keys()),
        ...attempts.map((a) => a.questionId),
      ])
    ).slice(0, 250);

    const questionMetaMap = new Map<string, Question>();
    for (const qId of uniqueRefIds) {
      const q = await db.questions.findById(qId, false);
      if (!q) continue;
      if (!allowedSubjectIds.has(q.subjectId)) continue;
      if (!isAdmin && !isVerifiedLotus && isLotusSubjectId(q.subjectId)) continue;
      if (!isAdmin && isLotusUser && !isLotusSubjectId(q.subjectId)) continue;
      questionMetaMap.set(q.id, q);
    }

    // 4. Compute per-chapter & per-subject accuracy + missed question priority list
    const chapterAgg = new Map<
      string,
      { subjectId: string; chapterId: string; attempts: number; correct: number; wrong: number }
    >();
    const subjectAgg = new Map<
      string,
      { subjectId: string; attempts: number; correct: number; wrong: number }
    >();
    const wrongCountByQuestion = new Map<string, number>();

    let trackAttemptsCount = 0;

    for (const att of attempts) {
      const q = questionMetaMap.get(att.questionId);
      if (!q) continue;
      trackAttemptsCount += 1;

      const sStat = subjectAgg.get(q.subjectId) || {
        subjectId: q.subjectId,
        attempts: 0,
        correct: 0,
        wrong: 0,
      };
      sStat.attempts += 1;
      if (att.isCorrect) sStat.correct += 1;
      else {
        sStat.wrong += 1;
        wrongCountByQuestion.set(q.id, (wrongCountByQuestion.get(q.id) || 0) + 1);
      }
      subjectAgg.set(q.subjectId, sStat);

      if (q.chapterId) {
        const key = `${q.subjectId}::${q.chapterId}`;
        const cStat = chapterAgg.get(key) || {
          subjectId: q.subjectId,
          chapterId: q.chapterId,
          attempts: 0,
          correct: 0,
          wrong: 0,
        };
        cStat.attempts += 1;
        if (att.isCorrect) cStat.correct += 1;
        else cStat.wrong += 1;
        chapterAgg.set(key, cStat);
      }
    }

    // Include mistakes that weren't in the attempts slice (e.g., synced mistakes)
    const trackMistakes: RawMistake[] = [];
    for (const m of Array.from(mistakesMap.values())) {
      const q = questionMetaMap.get(m.questionId);
      if (!q) continue;
      trackMistakes.push(m);
      if (!wrongCountByQuestion.has(q.id)) {
        wrongCountByQuestion.set(q.id, 1);
        const sStat = subjectAgg.get(q.subjectId) || {
          subjectId: q.subjectId,
          attempts: 0,
          correct: 0,
          wrong: 0,
        };
        sStat.attempts += 1;
        sStat.wrong += 1;
        subjectAgg.set(q.subjectId, sStat);

        if (q.chapterId) {
          const key = `${q.subjectId}::${q.chapterId}`;
          const cStat = chapterAgg.get(key) || {
            subjectId: q.subjectId,
            chapterId: q.chapterId,
            attempts: 0,
            correct: 0,
            wrong: 0,
          };
          cStat.attempts += 1;
          cStat.wrong += 1;
          chapterAgg.set(key, cStat);
        }
      }
    }

    // Supplement subjectAgg with quiz_sessions if granular attempts were sparse
    if (trackAttemptsCount === 0 && sessionSubjectFallback.length > 0) {
      for (const s of sessionSubjectFallback) {
        trackAttemptsCount += s.total;
        const sStat = subjectAgg.get(s.subjectId) || {
          subjectId: s.subjectId,
          attempts: 0,
          correct: 0,
          wrong: 0,
        };
        sStat.attempts += s.total;
        sStat.correct += s.correct;
        sStat.wrong += Math.max(0, s.total - s.correct);
        subjectAgg.set(s.subjectId, sStat);
      }
    }

    const hasHistory =
      trackMistakes.length > 0 || trackAttemptsCount > 0 || subjectAgg.size > 0;

    if (!hasHistory) {
      return NextResponse.json({
        success: true,
        questions: [],
        total: 0,
        emptyReason: 'insufficient_history',
        weakChapters: [],
        weakSubjects: [],
        mistakeCount: 0,
        totalAttempts: 0,
        track: isLotusUser ? 'applied_health_lotus' : 'medicine',
      });
    }

    const weakChapters: WeakAreaSummary[] = Array.from(chapterAgg.values())
      .map((c) => {
        const sub = subjectById.get(c.subjectId);
        const ch = sub?.chapters?.find((item) => item.id === c.chapterId);
        const accuracy = c.attempts > 0 ? Math.round((c.correct / c.attempts) * 100) : 0;
        return {
          subjectId: c.subjectId,
          subjectNameAr: sub?.nameAr || c.subjectId,
          subjectNameEn: sub?.nameEn || c.subjectId,
          chapterId: c.chapterId,
          chapterNameAr: ch?.nameAr || c.chapterId,
          chapterNameEn: ch?.nameEn || c.chapterId,
          attempts: c.attempts,
          correct: c.correct,
          wrong: c.wrong,
          accuracy,
        };
      })
      .sort((a, b) => a.accuracy - b.accuracy || b.wrong - a.wrong)
      .slice(0, 6);

    const weakSubjects: WeakAreaSummary[] = Array.from(subjectAgg.values())
      .map((s) => {
        const sub = subjectById.get(s.subjectId);
        const accuracy = s.attempts > 0 ? Math.round((s.correct / s.attempts) * 100) : 0;
        return {
          subjectId: s.subjectId,
          subjectNameAr: sub?.nameAr || s.subjectId,
          subjectNameEn: sub?.nameEn || s.subjectId,
          attempts: s.attempts,
          correct: s.correct,
          wrong: s.wrong,
          accuracy,
        };
      })
      .sort((a, b) => a.accuracy - b.accuracy || b.wrong - a.wrong)
      .slice(0, 6);

    // Lightweight preview response for UI cards (no question payloads leaked)
    if (isPreview) {
      return NextResponse.json({
        success: true,
        emptyReason: null,
        weakChapters,
        weakSubjects,
        mistakeCount: wrongCountByQuestion.size,
        totalAttempts: Math.max(trackAttemptsCount, trackMistakes.length),
        recommendedCount: Math.min(MAX_WEAK_QUIZ_COUNT, trackTotalQuestions),
        track: isLotusUser ? 'applied_health_lotus' : 'medicine',
      });
    }

    // 5. Enforce Paywall & Free Trial Limit identically to /api/quiz/questions
    const siteSettings = await db.siteSettings.get();
    const freeTrialLimit = siteSettings.freeTrialQuestionsPerSubject || 5;

    const accessCache = new Map<string, boolean>();
    const hasSubjectAccess = async (targetSubjectId: string): Promise<boolean> => {
      if (isAdmin) return true;
      if (accessCache.has(targetSubjectId)) {
        return accessCache.get(targetSubjectId)!;
      }
      const yearLevel = getSubjectById(targetSubjectId)?.yearLevel;
      const allowed = await db.subscriptions.hasAccess(user.id, targetSubjectId, yearLevel);
      accessCache.set(targetSubjectId, allowed);
      return allowed;
    };

    const selected: Question[] = [];
    const selectedIds = new Set<string>();
    let unpaidCount = 0;
    let allEntitled = true;

    const tryPushQuestion = async (q: Question): Promise<boolean> => {
      if (selected.length >= requestedCount) return false;
      if (selectedIds.has(q.id)) return false;
      if (!allowedSubjectIds.has(q.subjectId)) return false;
      if (!isAdmin && !isVerifiedLotus && isLotusSubjectId(q.subjectId)) return false;
      if (!isAdmin && isLotusUser && !isLotusSubjectId(q.subjectId)) return false;

      const entitled = await hasSubjectAccess(q.subjectId);
      if (!entitled) {
        allEntitled = false;
        if (unpaidCount >= freeTrialLimit) {
          return false;
        }
        unpaidCount += 1;
      }

      const sanitized: Question = { ...q, correctAnswer: -1 };
      delete (sanitized as any).explanation;
      selectedIds.add(q.id);
      selected.push(sanitized);
      return true;
    };

    // Priority 1: Previously missed questions (lowest Leitner box & highest error count first)
    const prioritizedMissedIds = Array.from(wrongCountByQuestion.keys()).sort((idA, idB) => {
      const boxA = mistakesMap.get(idA)?.box ?? 2;
      const boxB = mistakesMap.get(idB)?.box ?? 2;
      if (boxA !== boxB) return boxA - boxB;
      return (wrongCountByQuestion.get(idB) || 0) - (wrongCountByQuestion.get(idA) || 0);
    });

    for (const qId of prioritizedMissedIds) {
      if (selected.length >= requestedCount) break;
      const q = questionMetaMap.get(qId);
      if (q) {
        await tryPushQuestion(q);
      }
    }

    // Priority 2: Questions from weakest chapters
    for (const wc of weakChapters) {
      if (selected.length >= requestedCount) break;
      const needed = requestedCount - selected.length;
      const res = await db.questions.findMany({
        subjectId: wc.subjectId,
        chapterId: wc.chapterId,
        limit: Math.min(needed + 5, 20),
        offset: 0,
        includeAnswers: false,
        isAdmin,
        excludeLotus: !isAdmin && !isVerifiedLotus,
      });
      for (const q of res.questions || []) {
        if (selected.length >= requestedCount) break;
        await tryPushQuestion(q);
      }
    }

    // Priority 3: Questions from weakest subjects
    for (const ws of weakSubjects) {
      if (selected.length >= requestedCount) break;
      const needed = requestedCount - selected.length;
      const res = await db.questions.findMany({
        subjectId: ws.subjectId,
        limit: Math.min(needed + 5, 20),
        offset: 0,
        includeAnswers: false,
        isAdmin,
        excludeLotus: !isAdmin && !isVerifiedLotus,
      });
      for (const q of res.questions || []) {
        if (selected.length >= requestedCount) break;
        await tryPushQuestion(q);
      }
    }

    return NextResponse.json(
      {
        success: true,
        questions: selected,
        total: selected.length,
        isFreeTrial: !allEntitled,
        hasSubscription: allEntitled,
        freeTrialLimit: !allEntitled ? freeTrialLimit : null,
        weakChapters,
        weakSubjects,
        mistakeCount: wrongCountByQuestion.size,
        totalAttempts: Math.max(trackAttemptsCount, trackMistakes.length),
        emptyReason: selected.length === 0 ? 'insufficient_history' : null,
        mode: 'practice',
      },
      { headers: { 'Cache-Control': 'private, no-store' } }
    );
  } catch (err) {
    console.error('[weak-areas] Error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to generate weak-areas quiz' },
      { status: 500 }
    );
  }
}
