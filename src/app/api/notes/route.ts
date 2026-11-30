import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ notes: {} });
    }

    const { searchParams } = new URL(request.url);
    const questionId = searchParams.get('questionId');

    if (questionId) {
      const note = await db.notes.get(auth.user.id, questionId);
      return NextResponse.json({ note });
    }

    const allNotes = await db.notes.getAll(auth.user.id);
    return NextResponse.json({ notes: allNotes });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch notes' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { questionId, note } = body;

    if (!questionId) {
      return NextResponse.json({ error: 'Missing questionId' }, { status: 400 });
    }

    await db.notes.save(auth.user.id, questionId, note || '');
    return NextResponse.json({ success: true, message: 'تم حفظ الملاحظة بنجاح' });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to save note' }, { status: 500 });
  }
}
