import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import {
  sanitizeStudentIdRelPath,
  verifySignedLocalStudentIdToken,
  readLocalPrivateStudentId,
} from '@/lib/server/student-id';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawPath = searchParams.get('path');
  const exp = searchParams.get('exp');
  const sig = searchParams.get('sig');

  const cleanPath = sanitizeStudentIdRelPath(rawPath);
  if (!cleanPath || !verifySignedLocalStudentIdToken(cleanPath, exp, sig)) {
    return NextResponse.json(
      { error: 'رابط غير صالح أو منتهي الصلاحية' },
      { status: 403 }
    );
  }

  const auth = await authenticateRequest(request);
  if (!auth) {
    return NextResponse.json({ error: 'يجب تسجيل الدخول أولاً' }, { status: 401 });
  }

  const ownerId = cleanPath.split('/')[0];
  if (auth.user.role !== 'admin' && auth.user.id !== ownerId) {
    return NextResponse.json(
      { error: 'غير مصرح بعرض هذه البطاقة الجامعية' },
      { status: 403 }
    );
  }

  const file = readLocalPrivateStudentId(cleanPath);
  if (!file) {
    return NextResponse.json({ error: 'الصورة غير موجودة' }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(file.buffer), {
    status: 200,
    headers: {
      'Content-Type': file.mimeType,
      'Content-Disposition': 'inline',
      'Cache-Control': 'private, no-store, max-age=0',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; sandbox",
    },
  });
}
