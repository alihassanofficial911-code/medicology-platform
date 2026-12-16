import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { normalizeYearLevel } from '@/lib/data/universityCurricula';
import {
  isActiveLotusDepartment,
  LOTUS_UNIVERSITY_NAME_AR,
  normalizeLotusYearLevel,
} from '@/lib/data/lotusAppliedHealth';
import {
  validateStudentIdImage,
  storeStudentIdCard,
  sanitizeStudentIdRelPath,
  deleteStoredStudentIdCard,
  STUDENT_ID_MAX_BYTES,
} from '@/lib/server/student-id';
import { FacultyType, VerificationStatus } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json(
        {
          success: false,
          error: 'يجب تسجيل الدخول أولاً لإكمال بيانات الحساب.',
          errorEn: 'You must be logged in to complete your profile.',
        },
        { status: 401 }
      );
    }

    const contentType = request.headers.get('content-type') || '';
    let university = '';
    let yearLevel: any = 1;
    let phone = '';
    let studyGoal = '';
    let facultyTypeRaw = 'medicine';
    let departmentIdRaw = '';
    let studentIdNumberRaw = '';
    let submittedCardPathRaw = '';
    let idCardFile: File | null = null;

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      university = String(formData.get('university') || '');
      yearLevel = formData.get('yearLevel');
      phone = String(formData.get('phone') || '');
      studyGoal = String(formData.get('studyGoal') || '');
      facultyTypeRaw = String(formData.get('facultyType') || 'medicine');
      departmentIdRaw = String(formData.get('departmentId') || '');
      studentIdNumberRaw = String(formData.get('studentIdNumber') || '');
      submittedCardPathRaw = String(formData.get('studentIdCardPath') || '');
      const f = formData.get('studentIdCard') || formData.get('file');
      if (f instanceof File && f.size > 0) {
        idCardFile = f;
      }
    } else {
      const body = await request.json().catch(() => ({}));
      university = typeof body.university === 'string' ? body.university : '';
      yearLevel = body.yearLevel;
      phone = typeof body.phone === 'string' ? body.phone : '';
      studyGoal = typeof body.studyGoal === 'string' ? body.studyGoal : '';
      facultyTypeRaw = typeof body.facultyType === 'string' ? body.facultyType : 'medicine';
      departmentIdRaw = typeof body.departmentId === 'string' ? body.departmentId : '';
      studentIdNumberRaw = typeof body.studentIdNumber === 'string' ? body.studentIdNumber : '';
      submittedCardPathRaw = typeof body.studentIdCardPath === 'string' ? body.studentIdCardPath : '';
    }

    const facultyType: FacultyType =
      facultyTypeRaw === 'applied_health_lotus' ? 'applied_health_lotus' : 'medicine';
    const cleanPhone = phone.trim();
    const cleanStudyGoal = studyGoal.trim();
    const isVerifiedLotusLocked =
      auth.user.facultyType === 'applied_health_lotus' &&
      auth.user.verificationStatus === 'verified' &&
      auth.user.role !== 'admin';

    if (isVerifiedLotusLocked && facultyType !== 'applied_health_lotus') {
      return NextResponse.json(
        {
          success: false,
          code: 'VERIFIED_IDENTITY_LOCKED',
          error: 'بيانات الهوية الجامعية والكلية الموثّقة مقفلة بعد الاعتماد ولا يمكن تغييرها يدوياً',
        },
        { status: 403 }
      );
    }

    let cleanUniversity = university.trim();
    let validYearLevel = normalizeYearLevel(yearLevel) || 1;
    let cleanDepartmentId: string | undefined = undefined;
    let cleanStudentIdNumber: string | undefined = auth.user.studentIdNumber;
    let finalCardPath: string | undefined = auth.user.studentIdCardPath;
    let nextVerificationStatus: VerificationStatus =
      auth.user.verificationStatus || 'unverified';
    let clearRejectionReason = false;

    if (facultyType === 'applied_health_lotus') {
      cleanUniversity = LOTUS_UNIVERSITY_NAME_AR;

      const isAlreadyVerifiedExistingDept =
        auth.user.verificationStatus === 'verified' &&
        auth.user.departmentId === departmentIdRaw;
      if (!isActiveLotusDepartment(departmentIdRaw) && !isAlreadyVerifiedExistingDept) {
        return NextResponse.json(
          {
            success: false,
            code: 'DEPARTMENT_REQUIRED',
            error: 'هذا القسم غير مفعّل حالياً. القسم المتاح هو تكنولوجيا علوم الأشعة والتصوير الطبي بجامعة اللوتس.',
          },
          { status: 400 }
        );
      }
      cleanDepartmentId = departmentIdRaw;

      const parsedLotusYear = Number(yearLevel);
      if (!Number.isInteger(parsedLotusYear) || parsedLotusYear < 1 || parsedLotusYear > 4) {
        return NextResponse.json(
          {
            success: false,
            code: 'INVALID_YEAR_LEVEL',
            error: 'كلية العلوم الصحية التطبيقية تشمل 4 فرق دراسية فقط (الفرقة 1 إلى الفرقة 4)',
          },
          { status: 400 }
        );
      }
      validYearLevel = normalizeLotusYearLevel(parsedLotusYear) as any;

      if (isVerifiedLotusLocked && departmentIdRaw && departmentIdRaw !== auth.user.departmentId) {
        return NextResponse.json(
          {
            success: false,
            code: 'VERIFIED_IDENTITY_LOCKED',
            error: 'تم توثيق التخصص بالبطاقة الجامعية ولا يمكن تغييره بعد الاعتماد',
          },
          { status: 403 }
        );
      }
      const trimmedIdNum = studentIdNumberRaw
        .replace(/[\u0000-\u001F\u007F]/g, '')
        .trim();
      if (
        isVerifiedLotusLocked &&
        trimmedIdNum &&
        auth.user.studentIdNumber &&
        trimmedIdNum !== auth.user.studentIdNumber
      ) {
        return NextResponse.json(
          {
            success: false,
            code: 'VERIFIED_IDENTITY_LOCKED',
            error: 'تم توثيق الرقم الجامعي ولا يمكن تعديله بعد الاعتماد',
          },
          { status: 403 }
        );
      }
      const effectiveIdNum = trimmedIdNum || auth.user.studentIdNumber || '';
      if (!effectiveIdNum) {
        return NextResponse.json(
          {
            success: false,
            code: 'ID_CARD_REQUIRED',
            error: 'يرجى إدخال الرقم الجامعي الخاص بك بجامعة اللوتس',
          },
          { status: 400 }
        );
      }
      cleanStudentIdNumber = effectiveIdNum.slice(0, 64);

      if (idCardFile) {
        if (auth.user.verificationStatus === 'verified' && auth.user.role !== 'admin') {
          return NextResponse.json(
            { error: 'تم توثيق الهوية الجامعية بالفعل ولا يمكن تعديلها', code: 'ALREADY_VERIFIED' },
            { status: 403 }
          );
        }
        if (idCardFile.size > STUDENT_ID_MAX_BYTES) {
          return NextResponse.json(
            {
              success: false,
              code: 'ID_CARD_TOO_LARGE',
              error: 'الحد الأقصى لحجم صورة البطاقة الجامعية هو 5 ميجابايت',
            },
            { status: 413 }
          );
        }
        const buf = Buffer.from(await idCardFile.arrayBuffer());
        const validation = validateStudentIdImage(buf, idCardFile.type, idCardFile.name);
        if (!validation.valid) {
          return NextResponse.json(
            { success: false, code: validation.code, error: validation.error },
            { status: validation.status }
          );
        }
        const stored = await storeStudentIdCard(
          auth.user.id,
          buf,
          validation.ext,
          validation.mimeType
        );
        if (auth.user.studentIdCardPath && auth.user.studentIdCardPath !== stored.path) {
          await deleteStoredStudentIdCard(auth.user.studentIdCardPath);
        }
        finalCardPath = stored.path;
      } else if (submittedCardPathRaw) {
        const sanitized = sanitizeStudentIdRelPath(submittedCardPathRaw);
        if (!sanitized || !sanitized.startsWith(`${auth.user.id}/`)) {
          return NextResponse.json(
            {
              success: false,
              code: 'INVALID_ID_CARD_PATH',
              error: 'مسار صورة البطاقة الجامعية غير صالح',
            },
            { status: 403 }
          );
        }
        finalCardPath = sanitized;
      }

      if (!finalCardPath) {
        return NextResponse.json(
          {
            success: false,
            code: 'ID_CARD_REQUIRED',
            error: 'يتطلب إتمام الإعداد لطلاب جامعة اللوتس رفع صورة البطاقة الجامعية',
          },
          { status: 400 }
        );
      }

      if (auth.user.verificationStatus !== 'verified') {
        nextVerificationStatus = 'pending';
        clearRejectionReason = true;
      }
    } else {
      if (!cleanUniversity) {
        return NextResponse.json(
          {
            success: false,
            error: 'يرجى اختيار كليتك / جامعتك الطبية',
            errorEn: 'Please select your medical university',
          },
          { status: 400 }
        );
      }
    }

    // 1. Update in Supabase PostgreSQL
    if (isSupabaseServerConfigured && supabaseAdmin) {
      try {
        const sbPayload: Record<string, any> = {
          faculty_type: facultyType,
          department_id: cleanDepartmentId || null,
          university: cleanUniversity,
          year_level: validYearLevel,
          academic_year: validYearLevel,
          phone: cleanPhone || null,
          study_goal: cleanStudyGoal || null,
          onboarding_completed: true,
          updated_at: new Date().toISOString(),
        };
        if (facultyType === 'applied_health_lotus') {
          sbPayload.student_id_number = cleanStudentIdNumber || null;
          sbPayload.student_id_card_path = finalCardPath || null;
          sbPayload.verification_status = nextVerificationStatus;
          if (clearRejectionReason) {
            sbPayload.verification_rejection_reason = null;
          }
        }
        const { error: sbErr } = await supabaseAdmin
          .from('profiles')
          .update(sbPayload)
          .eq('id', auth.user.id);

        if (sbErr) {
          console.warn('Supabase onboarding update warning:', sbErr);
        }
      } catch (err) {
        console.warn('Supabase onboarding update error:', err);
      }
    }

    // 2. Update in local persistent database
    await db.profiles.update(auth.user.id, {
      facultyType,
      departmentId: cleanDepartmentId as any,
      university: cleanUniversity,
      yearLevel: validYearLevel as any,
      phone: cleanPhone || undefined,
      studyGoal: cleanStudyGoal || undefined,
      studentIdNumber: facultyType === 'applied_health_lotus' ? cleanStudentIdNumber : undefined,
      studentIdCardPath: facultyType === 'applied_health_lotus' ? finalCardPath : undefined,
      verificationStatus:
        facultyType === 'applied_health_lotus'
          ? nextVerificationStatus
          : auth.user.verificationStatus,
      verificationRejectionReason: clearRejectionReason
        ? undefined
        : auth.user.verificationRejectionReason,
      onboardingCompleted: true,
    });

    const updatedUser = {
      id: auth.user.id,
      name: auth.user.name,
      email: auth.user.email,
      role: auth.user.role,
      isAdmin: auth.user.role === 'admin',
      avatar: auth.user.avatar,
      streak: auth.user.streak,
      createdAt: auth.user.createdAt,
      lastLoginDate: auth.user.lastLoginDate,
      facultyType,
      departmentId: cleanDepartmentId,
      university: cleanUniversity,
      yearLevel: validYearLevel as any,
      phone: cleanPhone || undefined,
      studyGoal: cleanStudyGoal || undefined,
      studentIdNumber: facultyType === 'applied_health_lotus' ? cleanStudentIdNumber : undefined,
      studentIdCardPath: facultyType === 'applied_health_lotus' ? finalCardPath : undefined,
      verificationStatus:
        facultyType === 'applied_health_lotus'
          ? nextVerificationStatus
          : auth.user.verificationStatus,
      verificationRejectionReason: clearRejectionReason
        ? undefined
        : auth.user.verificationRejectionReason,
      verifiedAt: auth.user.verifiedAt,
      onboardingCompleted: true,
    };

    const redirectTo =
      facultyType === 'applied_health_lotus' && nextVerificationStatus !== 'verified'
        ? '/verification-pending'
        : `/subjects?year=${validYearLevel}`;

    return NextResponse.json({
      success: true,
      message:
        facultyType === 'applied_health_lotus' && nextVerificationStatus !== 'verified'
          ? 'تم استلام بياناتك وصورة البطاقة الجامعية بنجاح — طلبك الآن قيد المراجعة.'
          : 'تم حفظ بياناتك الأكاديمية بنجاح!',
      messageEn:
        facultyType === 'applied_health_lotus' && nextVerificationStatus !== 'verified'
          ? 'University ID submitted! Your verification request is under review.'
          : 'Academic profile completed successfully!',
      user: updatedUser,
      redirectTo,
    });
  } catch (error: any) {
    console.error('Onboarding API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'حدث خطأ غير متوقع أثناء حفظ البيانات.',
        errorEn: 'An unexpected error occurred while saving profile.',
      },
      { status: 500 }
    );
  }
}
