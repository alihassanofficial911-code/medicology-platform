import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بالوصول لبنك الأسئلة الإداري' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const subjectId = searchParams.get('subjectId') || undefined;
    const chapterId = searchParams.get('chapterId') || undefined;

    const { questions, total } = await db.questions.findMany({
      subjectId,
      chapterId,
      includeAnswers: true, // Admin can see answers & rationales
      isAdmin: true,
    });

    return NextResponse.json({ success: true, questions, total });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch admin questions' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بإضافة أسئلة' }, { status: 403 });
    }

    const body = await request.json();

    // Check if bulk import
    if (Array.isArray(body.questions)) {
      const count = await db.questions.bulkImport(body.questions);
      return NextResponse.json({ success: true, message: `تم استيراد ${count} سؤال بنجاح!`, count });
    }

    // Check if review action
    if (body.action === 'review' && body.questionId) {
      const reviewed = await db.questions.recordReview(body.questionId, {
        reviewerName: body.reviewerName,
        reviewerTitle: body.reviewerTitle,
        allowPublicReviewerName: Boolean(body.allowPublicReviewerName),
        status: body.status || 'approved',
        reviewedAt: body.reviewedAt,
        source: body.source,
      });
      if (!reviewed) {
        return NextResponse.json({ error: 'السؤال غير موجود' }, { status: 404 });
      }
      return NextResponse.json({ success: true, question: reviewed });
    }

    // Single question creation: do NOT fabricate review fields unless explicitly provided
    const newQuestion = await db.questions.create({
      ...body,
      source: body.source || undefined,
      reviewedBy: body.reviewedBy || undefined,
      reviewedAt: body.reviewedBy ? new Date().toISOString() : undefined,
      reviewStatus: body.reviewedBy ? 'approved' : 'unreviewed',
    });

    return NextResponse.json({ success: true, question: newQuestion });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create question' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بتعديل الأسئلة' }, { status: 403 });
    }

    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: 'Missing question id' }, { status: 400 });
    }

    const updated = await db.questions.update(id, updates);

    if (!updated) {
      return NextResponse.json({ error: 'Question not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, question: updated });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update question' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بحذف الأسئلة' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing question id' }, { status: 400 });
    }

    const deleted = await db.questions.delete(id);
    return NextResponse.json({ success: deleted });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete question' }, { status: 500 });
  }
}
