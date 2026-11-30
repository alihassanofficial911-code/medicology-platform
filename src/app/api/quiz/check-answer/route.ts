import { NextRequest, NextResponse } from 'next/server';
import { db, isUuid } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';
import { checkRateLimit } from '@/lib/server/rate-limit';
import { getVisitorIdentity, attachVisitorCookie } from '@/lib/server/visitor';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';

// Track rapid answer checks to detect suspicious question scraping (e.g. >20 requests in 10 seconds)
const suspiciousVelocityTracker = new Map<string, number[]>();

function checkSuspiciousScraping(key: string): boolean {
  const now = Date.now();
  const timestamps = suspiciousVelocityTracker.get(key) || [];
  const recent = timestamps.filter((t) => now - t < 10000); // 10 seconds window
  recent.push(now);
  suspiciousVelocityTracker.set(key, recent);

  if (recent.length > 20) {
    console.warn(`[SECURITY WARNING] Suspicious high velocity question scraping detected from: ${key} (${recent.length} checks in 10s)`);
    return true;
  }
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
    const auth = await authenticateRequest(request);
    const userId = auth?.user?.id;
    const visitor = getVisitorIdentity(request);

    // If guest visitor rate limit hit (e.g. wiped cookies >15 times from same IP)
    if (!userId && visitor.rateLimitBlocked) {
      return NextResponse.json(
        {
          error: 'GUEST_LIMIT_EXCEEDED',
          message: 'تم تجاوز الحد الأقصى للجلسات التجريبية اليومية من هذه الشبكة لمنع تصفير التجربة. يرجى تسجيل حساب للمتابعة.',
        },
        { status: 429 }
      );
    }

    const trackerKey = userId || visitor.visitorId || ip;
    const rateLimitKey = `check-answer:${trackerKey}`;

    // 1. Rate Limiting (Phase D1) - Max 60 checks per minute per user/IP
    const rate = checkRateLimit(rateLimitKey, 60, 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: 'RATE_LIMIT_EXCEEDED',
          message: 'تم تجاوز معدل فحص الإجابات المسموح به. يرجى التمهل قليلاً.',
          retryAfterSeconds: rate.retryAfterSeconds,
        },
        { status: 429 }
      );
    }

    // Check suspicious velocity (>20 requests in 10s)
    const isSuspicious = checkSuspiciousScraping(trackerKey);
    if (isSuspicious && userId) {
      // Auto-suspend user account and notify admin
      await db.profiles.suspendUser(
        userId,
        'سحب آلي مشبوه لبنك الأسئلة (>20 سؤال خلال 10 ثوان)'
      );
      return NextResponse.json(
        {
          error: 'ACCOUNT_SUSPENDED',
          message: 'تم إيقاف حسابك مؤقتاً لاكتشاف نشاط وتيرة غير بشرية لسحب الأسئلة. تواصل مع الدعم أو انتظر مراجعة الإدارة.',
        },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { questionId, selectedAnswer, timeSpentSeconds, sessionId, mode } = body;

    if (!questionId || typeof selectedAnswer !== 'number') {
      return NextResponse.json(
        { error: 'INVALID_INPUT', message: 'questionId and selectedAnswer are required' },
        { status: 400 }
      );
    }

    // 2. Check Answer with Server-Side Subscription, Quotas, and Free Trial Verification
    const result = await db.questions.checkAnswer(questionId, selectedAnswer, {
      userId,
      sessionId: sessionId || visitor.visitorId,
      ipAddress: ip,
      mode: mode || 'practice',
    });

    if (!result.allowed) {
      return NextResponse.json(
        {
          error: result.errorCode || 'SUBSCRIPTION_REQUIRED',
          message:
            result.message ||
            'الاشتراك مطلوب للوصول إلى هذا المحتوى بعد انتهاء التجربة المجانية.',
        },
        { status: 403 }
      );
    }

    // 3. Record Student / Guest Attempt in Database only if it wasn't already locked
    if (!result.isAlreadySolved) {
      const attemptUserId = userId || `guest_${visitor.visitorId}`;
      await db.attempts.record({
        userId: attemptUserId,
        questionId,
        selectedAnswer,
        isCorrect: Boolean(result.isCorrect),
        mode: mode || 'practice',
        sessionId: sessionId || visitor.visitorId,
        timeSpentSeconds: timeSpentSeconds || 0,
      });

      // 4. Update Spaced Repetition (Leitner 4-box system) in Supabase user_mistakes
      if (userId && isSupabaseServerConfigured && supabaseAdmin && isUuid(userId)) {
        try {
          const { data: existing } = await supabaseAdmin
            .from('user_mistakes')
            .select('leitner_level')
            .eq('user_id', userId)
            .eq('question_id', questionId)
            .maybeSingle();

          let nextLevel = 1;
          if (result.isCorrect) {
            nextLevel = existing ? Math.min(4, (existing.leitner_level || 1) + 1) : 2;
          } else {
            nextLevel = 1; // Incorrect resets to daily review
          }

          const intervals: Record<number, number> = { 1: 1, 2: 3, 3: 7, 4: 14 };
          const daysToAdd = intervals[nextLevel] || 1;
          const nextDate = new Date(Date.now() + daysToAdd * 24 * 60 * 60 * 1000).toISOString();

          await supabaseAdmin.from('user_mistakes').upsert({
            user_id: userId,
            question_id: questionId,
            leitner_level: nextLevel,
            next_review_date: nextDate,
            last_reviewed_at: new Date().toISOString(),
          }, { onConflict: 'user_id,question_id' });
        } catch (leitnerErr) {
          console.warn('Leitner sync warning:', leitnerErr);
        }
      }
    }

    const response = NextResponse.json({
      success: true,
      allowed: true,
      isCorrect: result.isCorrect,
      correctAnswer: result.correctAnswer,
      explanation: result.explanation,
      explanationEn: (result as any).explanationEn,
      explanationAr: (result as any).explanationAr,
      educationalObjectiveEn: (result as any).educationalObjectiveEn,
      educationalObjectiveAr: (result as any).educationalObjectiveAr,
      reference: result.reference,
      mnemonic: result.mnemonic,
      source: result.source,
      isAlreadySolved: result.isAlreadySolved,
      suspiciousActivityFlag: isSuspicious,
    });

    // Attach signed visitor cookie if newly assigned
    if (visitor.rawCookieToSet) {
      attachVisitorCookie(response, visitor.rawCookieToSet);
    }

    return response;
  } catch (err) {
    console.error('Check answer error:', err);
    return NextResponse.json({ error: 'SERVER_ERROR', message: 'فشل فحص الإجابة' }, { status: 500 });
  }
}
