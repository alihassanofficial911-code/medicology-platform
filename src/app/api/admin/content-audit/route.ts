import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بالوصول لتقرير تدقيق المحتوى' }, { status: 403 });
    }

    const [difficultyReport, duplicateQuestions] = await Promise.all([
      db.questions.getDifficultyDistributionReport(),
      db.questions.findDuplicateQuestions(),
    ]);

    const imbalancedChaptersCount = difficultyReport.filter((r) => r.hasImbalance).length;

    return NextResponse.json({
      success: true,
      difficultyReport,
      imbalancedChaptersCount,
      duplicateQuestions,
      duplicateCount: duplicateQuestions.length,
    });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to generate content audit' }, { status: 500 });
  }
}
