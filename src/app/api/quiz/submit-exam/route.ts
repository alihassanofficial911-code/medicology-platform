import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';

interface SubmissionItem {
  questionId: string;
  selectedAnswer: number | null;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, subjectId, submissions, timeTakenSeconds } = body;

    if (!Array.isArray(submissions)) {
      return NextResponse.json({ error: 'Invalid submissions list' }, { status: 400 });
    }

    const auth = await authenticateRequest(request);
    const userId = auth?.user?.id;

    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    const questionResults = [];

    for (const sub of (submissions as SubmissionItem[])) {
      const q = await db.questions.findById(sub.questionId, true); // Get full question with answer on server
      if (!q) continue;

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
          timeSpentSeconds: Math.round((timeTakenSeconds || 60) / submissions.length),
        });
      }

      // Return answer & explanation only after exam submission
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

    return NextResponse.json({
      success: true,
      sessionId: sessionId || 'exam_' + Date.now().toString(36),
      totalQuestions: total,
      correctAnswers: correctCount,
      wrongAnswers: wrongCount,
      unanswered: unansweredCount,
      score,
      timeTaken: timeTakenSeconds || 0,
      questionResults,
    });
  } catch (err) {
    console.error('Submit exam error:', err);
    return NextResponse.json({ error: 'Failed to process exam results' }, { status: 500 });
  }
}
