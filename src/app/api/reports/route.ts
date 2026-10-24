import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest, requireAdminRequest } from '@/lib/server/auth';

export async function GET(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const reports = await db.reports.getAll();
    return NextResponse.json({ success: true, reports });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch reports' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    const body = await request.json();
    const { questionId, subjectId, reason, details, userEmail, userName } = body;

    if (!questionId || !reason || !details) {
      return NextResponse.json({ error: 'Missing report fields' }, { status: 400 });
    }

    const report = await db.reports.create({
      questionId,
      subjectId: subjectId || 'general',
      reason,
      details,
      userEmail: auth?.user?.email || userEmail || 'student@medbank.eg',
      userName: auth?.user?.name || userName || 'طالب منصة بنك أسئلة الطب',
    });

    return NextResponse.json({
      success: true,
      message: 'تم استلام ملاحظتك الطبية بنجاح وسيقوم الفريق الأكاديمي بمراجعتها.',
      report,
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to submit report' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await request.json();
    const { id, status, adminNote } = body;

    if (!id || !['reviewed', 'resolved'].includes(status)) {
      return NextResponse.json({ error: 'Invalid parameters' }, { status: 400 });
    }

    const updated = await db.reports.updateStatus(id, status, adminNote);
    return NextResponse.json({ success: updated });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update report' }, { status: 500 });
  }
}
