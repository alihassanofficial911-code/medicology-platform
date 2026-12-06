import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';
import { getSignedStudentIdUrl } from '@/lib/server/student-id';
import { getLotusDepartmentById } from '@/lib/data/lotusAppliedHealth';
import { VerificationStatus } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const adminAuth = await requireAdminRequest(request);
  if (!adminAuth) {
    return NextResponse.json(
      { error: 'صلاحيات غير كافية — يتطلب حساب الأدمن', code: 'ADMIN_REQUIRED' },
      { status: 403 }
    );
  }

  const { searchParams } = new URL(request.url);
  const statusParam = (searchParams.get('status') || 'all') as VerificationStatus | 'all';
  const validStatus: VerificationStatus | 'all' =
    statusParam === 'pending' ||
    statusParam === 'verified' ||
    statusParam === 'rejected' ||
    statusParam === 'unverified'
      ? statusParam
      : 'all';

  const { requests, counts } = await db.profiles.getLotusVerifications(validStatus);

  const enriched = await Promise.all(
    requests.map(async (student) => {
      const signedUrl = await getSignedStudentIdUrl(
        student.studentIdCardPath,
        { id: adminAuth.user.id, role: 'admin' },
        900
      );
      const dept = getLotusDepartmentById(student.departmentId);
      return {
        id: student.id,
        name: student.name,
        email: student.email,
        facultyType: student.facultyType || 'applied_health_lotus',
        departmentId: student.departmentId || null,
        departmentNameAr: dept?.nameAr || 'غير محدد',
        departmentNameEn: dept?.nameEn || 'Unspecified',
        yearLevel: student.yearLevel,
        university: student.university,
        studentIdNumber: student.studentIdNumber || '',
        studentIdCardPath: student.studentIdCardPath || null,
        signedIdCardUrl: signedUrl,
        verificationStatus: student.verificationStatus || 'pending',
        verificationRejectionReason: student.verificationRejectionReason || null,
        verifiedAt: student.verifiedAt || null,
        verifiedBy: student.verifiedBy || null,
        createdAt: student.createdAt,
        phone: student.phone || null,
      };
    })
  );

  return NextResponse.json({
    success: true,
    requests: enriched,
    counts,
  });
}

export async function POST(request: NextRequest) {
  const adminAuth = await requireAdminRequest(request);
  if (!adminAuth) {
    return NextResponse.json(
      { error: 'صلاحيات غير كافية — يتطلب حساب الأدمن', code: 'ADMIN_REQUIRED' },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const userId = typeof body.userId === 'string' ? body.userId.trim() : '';
  const action = body.action === 'approve' ? 'approve' : body.action === 'reject' ? 'reject' : null;
  const rejectionReason =
    typeof body.rejectionReason === 'string' ? body.rejectionReason.trim() : '';

  if (!userId || !action) {
    return NextResponse.json(
      { error: 'معرف الطالب ونوع القرار مطلوبان', code: 'INVALID_REQUEST' },
      { status: 400 }
    );
  }

  const targetUser = await db.profiles.findById(userId);
  if (!targetUser) {
    return NextResponse.json(
      { error: 'حساب الطالب غير موجود', code: 'USER_NOT_FOUND' },
      { status: 404 }
    );
  }

  if (action === 'reject' && rejectionReason.length < 3) {
    return NextResponse.json(
      {
        error: 'يرجى كتابة سبب واضح للرفض (3 أحرف على الأقل) ليتمكن الطالب من تصحيح الكارنيه',
        code: 'REJECTION_REASON_REQUIRED',
      },
      { status: 400 }
    );
  }

  const nowIso = new Date().toISOString();
  const updates =
    action === 'approve'
      ? {
          verificationStatus: 'verified' as const,
          verificationRejectionReason: undefined,
          verifiedAt: nowIso,
          verifiedBy: adminAuth.user.id,
          onboardingCompleted: true,
        }
      : {
          verificationStatus: 'rejected' as const,
          verificationRejectionReason: rejectionReason,
          verifiedAt: undefined,
          verifiedBy: adminAuth.user.id,
        };

  const updated = await db.profiles.update(userId, updates);

  return NextResponse.json({
    success: true,
    action,
    message:
      action === 'approve'
        ? 'تم اعتماد الكارنيه وتفعيل حساب الطالب بنجاح ✅'
        : 'تم رفض الكارنيه مع إرسال السبب للطالب ❌',
    user: updated,
  });
}
