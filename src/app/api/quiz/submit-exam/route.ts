import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { db } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';
import { allSubjectsCatalog, getSubjectById, isLotusSubjectId } from '@/lib/sample-data';
import { subjects as canonicalMedicineSubjects } from '@/lib/data/subjects';
import { getVisitorIdentity, attachVisitorCookie } from '@/lib/server/visitor';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { Question } from '@/lib/types';

interface SubmissionItem {
  questionId: string;
  selectedAnswer: number | null;
}

const MAX_EXAM_SUBMISSIONS = 100;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, subjectId, submissions, timeTakenSeconds } = body;

    if (!Array.isArray(submissions) || submissions.length === 0) {
      return NextResponse.json(
        { error: 'INVALID_SUBMISSIONS', message: 'Invalid submissions list' },
        { status: 400 }
      );
    }

    if (submissions.length > MAX_EXAM_SUBMISSIONS) {
      return NextResponse.json(
        {
          error: 'TOO_MANY_SUBMISSIONS',
          message: `Maximum ${MAX_EXAM_SUBMISSIONS} submissions per exam`,
        },
        { status: 400 }
      );
    }

    const seenIds = new Set<string>();
    for (const item of submissions as SubmissionItem[]) {
      if (!item || typeof item.questionId !== 'string' || !item.questionId.trim()) {
        return NextResponse.json(
          { error: 'INVALID_QUESTION_ID', message: 'Invalid questionId in submissions' },
          { status: 400 }
        );
      }
      const cleanId = item.questionId.trim();
      if (seenIds.has(cleanId)) {
        return NextResponse.json(
          { error: 'DUPLICATE_QUESTION_IDS', message: 'Duplicate questionId in submissions' },
          { status: 400 }
        );
      }
      seenIds.add(cleanId);
    }

    const safeTimeTaken =
      typeof timeTakenSeconds === 'number' && Number.isFinite(timeTakenSeconds)
        ? Math.min(Math.max(Math.round(timeTakenSeconds), 0), 86400)
        : 0;

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
    const auth = await authenticateRequest(request);
    const userId = auth?.user?.id;
    const isAdmin = auth?.user?.role === 'admin';
    const isVerifiedLotus =
      auth?.user?.facultyType === 'applied_health_lotus' &&
      auth.user.verificationStatus === 'verified';
    const isUnverifiedLotus =
      auth?.user?.facultyType === 'applied_health_lotus' &&
      auth.user.verificationStatus !== 'verified';
    const visitor = getVisitorIdentity(request);

    if (!isAdmin && (isUnverifiedLotus || (typeof subjectId === 'string' && isLotusSubjectId(subjectId) && !isVerifiedLotus))) {
      return NextResponse.json(
        {
          error: 'LOTUS_VERIFICATION_REQUIRED',
          message: 'يتطلب الوصول لأسئلة وامتحانات برنامج جامعة اللوتس اعتماد توثيق الهوية الجامعية أولاً.',
        },
        { status: 403 }
      );
    }

    if (!userId && visitor.rateLimitBlocked) {
      return NextResponse.json(
        {
          error: 'GUEST_LIMIT_EXCEEDED',
          message: 'تم تجاوز الحد الأقصى للجلسات التجريبية اليومية. يرجى تسجيل حساب للمتابعة.',
        },
        { status: 429 }
      );
    }

    const siteSettings = await db.siteSettings.get();
    const freeTrialLimit = siteSettings.freeTrialQuestionsPerSubject || 5;

    const accessCache = new Map<string, boolean>();
    const hasSubjectAccess = async (qSubjectId: string): Promise<boolean> => {
      if (isAdmin) return true;
      if (!userId) return false;
      if (accessCache.has(qSubjectId)) return accessCache.get(qSubjectId)!;
      const yearLevel = getSubjectById(qSubjectId)?.yearLevel;
      const allowed = await db.subscriptions.hasAccess(userId, qSubjectId, yearLevel);
      accessCache.set(qSubjectId, allowed);
      return allowed;
    };

    // Pre-check entitlement for ALL submitted questions before grading or revealing any answers
    const loadedQuestions: Array<{ sub: SubmissionItem; q: Question }> = [];
    let unpaidCount = 0;

    for (const sub of submissions as SubmissionItem[]) {
      const q = await db.questions.findById(sub.questionId.trim(), true);
      if (!q) continue;

      if (!isAdmin && isLotusSubjectId(q.subjectId) && !isVerifiedLotus) {
        return NextResponse.json(
          {
            error: 'LOTUS_VERIFICATION_REQUIRED',
            message: 'يتطلب تصحيح أسئلة برنامج جامعة اللوتس اعتماد توثيق الهوية الجامعية أولاً.',
          },
          { status: 403 }
        );
      }

      const entitled = await hasSubjectAccess(q.subjectId);
      if (!entitled) {
        unpaidCount += 1;
        if (unpaidCount > freeTrialLimit) {
          return NextResponse.json(
            {
              error: 'SUBSCRIPTION_REQUIRED',
              message: 'الحد الأقصى للتجربة المجانية هو 5 أسئلة فقط. يرجى الاشتراك للمتابعة.',
            },
            { status: 403 }
          );
        }

        const trialCheck = await db.questions.checkAnswer(
          q.id,
          typeof sub.selectedAnswer === 'number' ? sub.selectedAnswer : -1,
          {
            userId,
            sessionId: sessionId || visitor.visitorId,
            ipAddress: ip,
            mode: 'exam',
          }
        );

        if (!trialCheck.allowed) {
          return NextResponse.json(
            {
              error: trialCheck.errorCode || 'SUBSCRIPTION_REQUIRED',
              message: trialCheck.message || 'الاشتراك مطلوب للمتابعة.',
            },
            { status: 403 }
          );
        }
      }

      loadedQuestions.push({ sub, q });
    }

    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    const questionResults = [];

    for (const { sub, q } of loadedQuestions) {
      const isUnanswered = sub.selectedAnswer === null || sub.selectedAnswer === undefined;
      const isCorrect = !isUnanswered && sub.selectedAnswer === q.correctAnswer;

      if (isUnanswered) {
        unansweredCount += 1;
      } else if (isCorrect) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }

      // Record attempt and spaced repetition if user is authenticated
      if (userId && !isUnanswered) {
        await db.attempts.record({
          userId,
          questionId: sub.questionId,
          selectedAnswer: sub.selectedAnswer!,
          isCorrect,
          mode: 'exam',
          sessionId,
          timeSpentSeconds: Math.round((safeTimeTaken || 60) / loadedQuestions.length),
        });
      }

      // Return answer & explanation only after exam submission & entitlement verification
      questionResults.push({
        questionId: q.id,
        userAnswer: sub.selectedAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation,
        reference: q.reference,
      });
    }

    const total = submissions.length;
    const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const isUUID = (str?: string) => Boolean(str && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str));
    const finalSessionId = isUUID(sessionId) ? sessionId : crypto.randomUUID();

    // Sync to Supabase quiz_sessions & user_stats for authenticated students
    if (userId && isSupabaseServerConfigured && supabaseAdmin && isUUID(userId)) {
      try {
        const { error: sessErr } = await supabaseAdmin.from('quiz_sessions').insert({
          id: finalSessionId,
          user_id: userId,
          mode: 'exam',
          module_id: canonicalMedicineSubjects.some((s) => s.id === subjectId) ? subjectId : null,
          question_ids: submissions.map((s: SubmissionItem) => s.questionId),
          total_questions: total,
          score: score,
          correct_answers: correctCount,
          wrong_answers: wrongCount,
          time_spent_seconds: safeTimeTaken,
          answers: submissions,
          completed: true,
          completed_at: new Date().toISOString(),
        });

        if (sessErr) {
          console.warn('Error inserting quiz session:', sessErr.message);
        }

        // Update user_stats
        const { data: curStats } = await supabaseAdmin
          .from('user_stats')
          .select('*')
          .eq('user_id', userId)
          .maybeSingle();

        const solved = (curStats?.total_questions_solved || 0) + (correctCount + wrongCount);
        const correct = (curStats?.total_correct || 0) + correctCount;
        const wrong = (curStats?.total_wrong || 0) + wrongCount;
        const acc = solved > 0 ? Number(((correct / solved) * 100).toFixed(2)) : 0;
        const streak = (curStats?.streak || 0) + 1;
        const longest = Math.max(streak, curStats?.longest_streak || 0);

        await supabaseAdmin.from('user_stats').upsert({
          user_id: userId,
          total_questions_solved: solved,
          total_correct: correct,
          total_wrong: wrong,
          accuracy_rate: acc,
          streak: streak,
          longest_streak: longest,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'user_id' });

        // Update profile streak
        await supabaseAdmin
          .from('profiles')
          .update({ streak_count: streak, daily_streak: streak, last_active_at: new Date().toISOString() })
          .eq('id', userId);
      } catch (syncErr) {
        console.warn('Error syncing quiz session to Supabase:', syncErr);
      }
    }

    const response = NextResponse.json({
      success: true,
      sessionId: finalSessionId,
      totalQuestions: total,
      correctAnswers: correctCount,
      wrongAnswers: wrongCount,
      unanswered: unansweredCount,
      score,
      timeTaken: safeTimeTaken,
      questionResults,
    });

    if (visitor.rawCookieToSet) {
      attachVisitorCookie(response, visitor.rawCookieToSet);
    }

    return response;
  } catch (err) {
    console.error('Submit exam error:', err);
    return NextResponse.json({ error: 'Failed to process exam results' }, { status: 500 });
  }
}
