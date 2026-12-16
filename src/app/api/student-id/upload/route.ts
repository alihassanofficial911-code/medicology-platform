import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import {
  checkRateLimitDistributed,
  extractClientIp,
} from '@/lib/server/rate-limit';
import {
  validateStudentIdImage,
  storeStudentIdCard,
  getSignedStudentIdUrl,
  deleteStoredStudentIdCard,
  STUDENT_ID_MAX_BYTES,
} from '@/lib/server/student-id';
import { db } from '@/lib/db';
import { isActiveLotusDepartment } from '@/lib/data/lotusAppliedHealth';

export async function GET(request: NextRequest) {
  const auth = await authenticateRequest(request);
  if (!auth) {
    return NextResponse.json({ error: 'يجب تسجيل الدخول أولاً' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const requestedUserId = searchParams.get('userId')?.trim();

  if (requestedUserId && requestedUserId !== auth.user.id && auth.user.role !== 'admin') {
    return NextResponse.json({ error: 'غير مصرح بالوصول إلى هذه البطاقة الجامعية' }, { status: 403 });
  }

  const targetUserId = requestedUserId || auth.user.id;
  const targetUser = await db.profiles.findById(targetUserId);
  if (!targetUser) {
    return NextResponse.json({ error: 'الحساب غير موجود' }, { status: 404 });
  }

  const signedUrl = await getSignedStudentIdUrl(
    targetUser.studentIdCardPath,
    { id: auth.user.id, role: auth.user.role || 'student' },
    900
  );

  return NextResponse.json({
    userId: targetUser.id,
    facultyType: targetUser.facultyType || 'medicine',
    departmentId: targetUser.departmentId || null,
    studentIdNumber: targetUser.studentIdNumber || null,
    studentIdCardPath: targetUser.studentIdCardPath || null,
    verificationStatus: targetUser.verificationStatus || 'unverified',
    verificationRejectionReason: targetUser.verificationRejectionReason || null,
    verifiedAt: targetUser.verifiedAt || null,
    signedUrl,
  });
}

export async function POST(request: NextRequest) {
  const auth = await authenticateRequest(request);
  if (!auth) {
    return NextResponse.json({ error: 'يجب تسجيل الدخول أولاً' }, { status: 401 });
  }

  const clientIp = extractClientIp(request);
  const rl = await checkRateLimitDistributed(
    `upload:student-id:${auth.user.id}:${clientIp}`,
    10,
    10 * 60 * 1000
  );
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `تم تجاوز الحد المسموح. يرجى الانتظار ${rl.retryAfterSeconds} ثانية` },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } }
    );
  }

  if (auth.user.verificationStatus === 'verified' && auth.user.role !== 'admin') {
    return NextResponse.json(
      { error: 'حسابك موثّق بالفعل ولا يمكن تعديل البطاقة الجامعية بعد الاعتماد', code: 'ALREADY_VERIFIED' },
      { status: 403 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: 'صيغة الطلب يجب أن تكون multipart/form-data', code: 'INVALID_FORM_DATA' },
      { status: 400 }
    );
  }

  const fileEntry = formData.get('file') || formData.get('studentIdCard');
  if (!fileEntry || !(fileEntry instanceof File)) {
    return NextResponse.json(
      { error: 'يرجى إرفاق صورة البطاقة الجامعية', code: 'ID_CARD_REQUIRED' },
      { status: 400 }
    );
  }

  if (fileEntry.size <= 0) {
    return NextResponse.json(
      { error: 'ملف صورة البطاقة الجامعية فارغ', code: 'ID_CARD_EMPTY' },
      { status: 400 }
    );
  }
  if (fileEntry.size > STUDENT_ID_MAX_BYTES) {
    return NextResponse.json(
      { error: 'الحد الأقصى لحجم صورة البطاقة الجامعية هو 5 ميجابايت', code: 'ID_CARD_TOO_LARGE' },
      { status: 413 }
    );
  }

  const studentIdNumberRaw = String(formData.get('studentIdNumber') || '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim();
  const departmentIdRaw = String(formData.get('departmentId') || '').trim();
  const yearLevelRaw = formData.get('yearLevel');
  const submitForReview = String(formData.get('submitForReview') || 'true') !== 'false';

  if (departmentIdRaw && !isActiveLotusDepartment(departmentIdRaw) && auth.user.role !== 'admin') {
    return NextResponse.json(
      {
        error: 'هذا القسم غير مفعّل للتسجيل حالياً. القسم المتاح هو تكنولوجيا علوم الأشعة والتصوير الطبي بجامعة اللوتس.',
        code: 'DEPARTMENT_REQUIRED',
      },
      { status: 400 }
    );
  }

  const effectiveStudentIdNumber = studentIdNumberRaw || auth.user.studentIdNumber || '';
  if (submitForReview && !effectiveStudentIdNumber) {
    return NextResponse.json(
      {
        error: 'يرجى إدخال الرقم الجامعي الصحيح بجامعة اللوتس قبل إرسال طلب التوثيق',
        code: 'ID_CARD_REQUIRED',
      },
      { status: 400 }
    );
  }

  const arrayBuffer = await fileEntry.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const validation = validateStudentIdImage(buffer, fileEntry.type, fileEntry.name);
  if (!validation.valid) {
    return NextResponse.json(
      { error: validation.error, code: validation.code },
      { status: validation.status }
    );
  }

  const oldPath = auth.user.studentIdCardPath;
  const stored = await storeStudentIdCard(
    auth.user.id,
    buffer,
    validation.ext,
    validation.mimeType
  );

  if (oldPath && oldPath !== stored.path) {
    await deleteStoredStudentIdCard(oldPath);
  }

  const profileUpdates: Record<string, any> = {
    studentIdCardPath: stored.path,
  };
  if (studentIdNumberRaw) {
    profileUpdates.studentIdNumber = studentIdNumberRaw.slice(0, 64);
  }
  if (isActiveLotusDepartment(departmentIdRaw) || (auth.user.role === 'admin' && departmentIdRaw)) {
    profileUpdates.departmentId = departmentIdRaw;
  }
  if (yearLevelRaw !== null && yearLevelRaw !== '') {
    const parsedYear = Number(yearLevelRaw);
    if (Number.isInteger(parsedYear) && parsedYear >= 1 && parsedYear <= 4) {
      profileUpdates.yearLevel = parsedYear;
    }
  }
  if (submitForReview) {
    profileUpdates.facultyType = 'applied_health_lotus';
    profileUpdates.university = 'جامعة اللوتس بالمنيا — العلوم الصحية التطبيقية (LUM)';
    profileUpdates.verificationStatus = 'pending';
    profileUpdates.verificationRejectionReason = null;
  }

  const updated = await db.profiles.update(auth.user.id, profileUpdates);
  const signedUrl = await getSignedStudentIdUrl(
    stored.path,
    { id: auth.user.id, role: auth.user.role || 'student' },
    900
  );

  return NextResponse.json({
    success: true,
    studentIdCardPath: stored.path,
    verificationStatus: updated?.verificationStatus || (submitForReview ? 'pending' : auth.user.verificationStatus || 'unverified'),
    signedUrl,
    message: 'تم رفع صورة البطاقة الجامعية بنجاح وبشكل آمن',
  });
}
