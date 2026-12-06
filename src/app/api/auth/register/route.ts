import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { checkRateLimitDistributed, extractClientIp } from '@/lib/server/rate-limit';
import { normalizeYearLevel } from '@/lib/data/universityCurricula';
import {
  isActiveLotusDepartment,
  LOTUS_UNIVERSITY_NAME_AR,
  normalizeLotusYearLevel,
} from '@/lib/data/lotusAppliedHealth';
import {
  validateStudentIdImage,
  storeStudentIdCard,
  STUDENT_ID_MAX_BYTES,
} from '@/lib/server/student-id';
import { FacultyType } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const ip = extractClientIp(request);

    // Rate limiting: max 10 registrations per hour per IP
    const rateCheck = await checkRateLimitDistributed(
      `register:${ip}`,
      10,
      60 * 60 * 1000
    );
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `تم تجاوز الحد المسموح للتسجيل من هذا الجهاز. يرجى الانتظار ${Math.ceil(
            rateCheck.retryAfterSeconds / 60
          )} دقيقة.`,
          errorEn: `Too many registration attempts. Please wait ${Math.ceil(
            rateCheck.retryAfterSeconds / 60
          )} minutes.`,
        },
        { status: 429 }
      );
    }

    const contentType = request.headers.get('content-type') || '';
    let name = '';
    let email = '';
    let password = '';
    let yearLevel: any = 1;
    let university = '';
    let facultyTypeRaw = 'medicine';
    let departmentIdRaw = '';
    let studentIdNumberRaw = '';
    let idCardFile: File | null = null;

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      name = String(formData.get('name') || '');
      email = String(formData.get('email') || '');
      password = String(formData.get('password') || '');
      yearLevel = formData.get('yearLevel');
      university = String(formData.get('university') || '');
      facultyTypeRaw = String(formData.get('facultyType') || 'medicine');
      departmentIdRaw = String(formData.get('departmentId') || '');
      studentIdNumberRaw = String(formData.get('studentIdNumber') || '');
      const f = formData.get('studentIdCard') || formData.get('file');
      if (f instanceof File && f.size > 0) {
        idCardFile = f;
      }
    } else {
      const body = await request.json().catch(() => ({}));
      name = typeof body.name === 'string' ? body.name : '';
      email = typeof body.email === 'string' ? body.email : '';
      password = typeof body.password === 'string' ? body.password : '';
      yearLevel = body.yearLevel;
      university = typeof body.university === 'string' ? body.university : '';
      facultyTypeRaw = typeof body.facultyType === 'string' ? body.facultyType : 'medicine';
      departmentIdRaw = typeof body.departmentId === 'string' ? body.departmentId : '';
      studentIdNumberRaw = typeof body.studentIdNumber === 'string' ? body.studentIdNumber : '';
    }

    // Input Validation
    const cleanName = name.trim();
    const cleanEmail = email.toLowerCase().trim();
    const facultyType: FacultyType =
      facultyTypeRaw === 'applied_health_lotus' ? 'applied_health_lotus' : 'medicine';

    if (!cleanName || cleanName.length < 2) {
      return NextResponse.json(
        {
          success: false,
          error: 'الاسم مطلوب ويجب أن يحتوي على حرفين على الأقل',
          errorEn: 'Name is required and must be at least 2 characters',
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        {
          success: false,
          error: 'يرجى إدخال عنوان بريد إلكتروني صالح',
          errorEn: 'Please enter a valid email address',
        },
        { status: 400 }
      );
    }

    if (!password || password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          error: 'كلمة المرور يجب أن تكون 6 أحرف أو أرقام على الأقل',
          errorEn: 'Password must be at least 6 characters',
        },
        { status: 400 }
      );
    }

    let cleanUniversity =
      university.trim() || 'جامعة القاهرة — طب قصر العيني';
    let validYearLevel = normalizeYearLevel(yearLevel) || 1;
    let cleanDepartmentId: string | undefined = undefined;
    let cleanStudentIdNumber: string | undefined = undefined;
    let validatedImage:
      | { buffer: Buffer; ext: 'jpg' | 'png' | 'webp'; mimeType: 'image/jpeg' | 'image/png' | 'image/webp' }
      | null = null;

    if (facultyType === 'applied_health_lotus') {
      // Lock university exclusively to Lotus University in Minya
      cleanUniversity = LOTUS_UNIVERSITY_NAME_AR;

      if (!isActiveLotusDepartment(departmentIdRaw)) {
        return NextResponse.json(
          {
            success: false,
            code: 'DEPARTMENT_REQUIRED',
            error: 'هذا القسم غير مفعّل للتسجيل حالياً. القسم المتاح هو تكنولوجيا علوم الأشعة والتصوير الطبي بجامعة اللوتس.',
            errorEn: 'This department is currently disabled. Only Radiology & Medical Imaging Technology is active.',
          },
          { status: 400 }
        );
      }
      cleanDepartmentId = departmentIdRaw;

      const parsedLotusYear = Number(yearLevel);
      if (!Number.isInteger(parsedLotusYear) || parsedLotusYear < 1 || parsedLotusYear > 4) {
        validYearLevel = normalizeLotusYearLevel(yearLevel) || 1;
        if (Number(yearLevel) > 4 || Number(yearLevel) < 1) {
          return NextResponse.json(
            {
              success: false,
              code: 'INVALID_YEAR_LEVEL',
              error: 'كلية العلوم الصحية التطبيقية تشمل 4 فرق دراسية فقط (الفرقة 1 إلى الفرقة 4)',
              errorEn: 'Lotus Applied Health Sciences supports Academic Years 1 to 4 only',
            },
            { status: 400 }
          );
        }
      } else {
        validYearLevel = parsedLotusYear as any;
      }

      cleanStudentIdNumber = studentIdNumberRaw
        .replace(/[\u0000-\u001F\u007F]/g, '')
        .trim()
        .slice(0, 64);
      if (!cleanStudentIdNumber || !idCardFile) {
        return NextResponse.json(
          {
            success: false,
            code: 'ID_CARD_REQUIRED',
            error: 'التسجيل لطلاب كلية تكنولوجيا العلوم الصحية — جامعة اللوتس يتطلب إدخال الرقم الجامعي ورفع صورة الكارنيه الجامعي',
            errorEn: 'University ID number and student ID card image are mandatory for Lotus Applied Health students',
          },
          { status: 400 }
        );
      }

      if (idCardFile.size > STUDENT_ID_MAX_BYTES) {
        return NextResponse.json(
          {
            success: false,
            code: 'ID_CARD_TOO_LARGE',
            error: 'الحد الأقصى لحجم صورة الكارنيه هو 5 ميجابايت',
          },
          { status: 413 }
        );
      }

      const fileBuf = Buffer.from(await idCardFile.arrayBuffer());
      const validation = validateStudentIdImage(fileBuf, idCardFile.type, idCardFile.name);
      if (!validation.valid) {
        return NextResponse.json(
          {
            success: false,
            code: validation.code,
            error: validation.error,
          },
          { status: validation.status }
        );
      }
      validatedImage = {
        buffer: fileBuf,
        ext: validation.ext,
        mimeType: validation.mimeType,
      };
    }

    // Check if user already exists in database
    const existingLocalUser = await db.profiles.findByEmail(cleanEmail);
    if (existingLocalUser) {
      return NextResponse.json(
        {
          success: false,
          error: 'البريد الإلكتروني مسجل بالفعل. يرجى تسجيل الدخول بدلاً من ذلك.',
          errorEn: 'This email is already registered. Please log in instead.',
        },
        { status: 409 }
      );
    }

    let createdUserId: string | undefined;

    // Create user in Supabase Auth if configured
    if (isSupabaseServerConfigured && supabaseAdmin) {
      const { data: existingSbProfile } = await supabaseAdmin
        .from('profiles')
        .select('id')
        .ilike('email', cleanEmail)
        .maybeSingle();

      if (existingSbProfile) {
        return NextResponse.json(
          {
            success: false,
            error: 'البريد الإلكتروني مسجل بالفعل. يرجى تسجيل الدخول بدلاً من ذلك.',
            errorEn: 'This email is already registered. Please log in instead.',
          },
          { status: 409 }
        );
      }

      const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email: cleanEmail,
        password,
        email_confirm: true,
        user_metadata: {
          full_name: cleanName,
          name: cleanName,
          role: 'student',
          faculty_type: facultyType,
          department_id: cleanDepartmentId || null,
          year_level: validYearLevel,
          university: cleanUniversity,
        },
      });

      if (authError) {
        if (
          authError.message?.toLowerCase().includes('already') ||
          authError.message?.toLowerCase().includes('registered') ||
          (authError as any).status === 422
        ) {
          return NextResponse.json(
            {
              success: false,
              error: 'البريد الإلكتروني مسجل بالفعل. يرجى تسجيل الدخول بدلاً من ذلك.',
              errorEn: 'This email is already registered. Please log in instead.',
            },
            { status: 409 }
          );
        }

        console.error('Supabase createUser error:', authError);
        return NextResponse.json(
          {
            success: false,
            error: `فشل إنشاء الحساب: ${authError.message}`,
            errorEn: `Failed to create user: ${authError.message}`,
          },
          { status: 400 }
        );
      }

      if (authData?.user) {
        createdUserId = authData.user.id;
      }
    }

    const finalUserId = createdUserId || crypto.randomUUID();

    // Store private ID card if Lotus student
    let storedCardPath: string | undefined;
    if (facultyType === 'applied_health_lotus' && validatedImage) {
      const stored = await storeStudentIdCard(
        finalUserId,
        validatedImage.buffer,
        validatedImage.ext,
        validatedImage.mimeType
      );
      storedCardPath = stored.path;
    }

    const initialVerificationStatus =
      facultyType === 'applied_health_lotus' ? 'pending' : 'unverified';

    if (isSupabaseServerConfigured && supabaseAdmin && createdUserId) {
      const { error: profileError } = await supabaseAdmin.from('profiles').upsert({
        id: createdUserId,
        email: cleanEmail,
        name: cleanName,
        full_name: cleanName,
        role: 'student',
        faculty_type: facultyType,
        department_id: cleanDepartmentId || null,
        university: cleanUniversity,
        year_level: validYearLevel,
        academic_year: validYearLevel,
        student_id_number: cleanStudentIdNumber || null,
        student_id_card_path: storedCardPath || null,
        verification_status: initialVerificationStatus,
        onboarding_completed: facultyType === 'applied_health_lotus' ? true : false,
        daily_streak: 0,
        streak_count: 0,
        status: 'active',
        is_suspended: false,
        subscription_tier: 'free',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      if (profileError) {
        console.warn('Supabase profile insertion error:', profileError);
      }
    }

    // Also register in local JSON DB store
    await db.profiles.create({
      id: finalUserId,
      name: cleanName,
      email: cleanEmail,
      role: 'student',
      facultyType,
      departmentId: cleanDepartmentId as any,
      yearLevel: validYearLevel as any,
      university: cleanUniversity,
      studentIdNumber: cleanStudentIdNumber,
      studentIdCardPath: storedCardPath,
      verificationStatus: initialVerificationStatus,
      onboardingCompleted: facultyType === 'applied_health_lotus',
      password,
      streak: 0,
      createdAt: new Date().toISOString(),
      lastLoginDate: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        facultyType,
        verificationStatus: initialVerificationStatus,
        message:
          facultyType === 'applied_health_lotus'
            ? 'تم استلام طلب تسجيلك وكارنيه جامعة اللوتس بنجاح! حسابك الآن قيد المراجعة وسيتم تفعيله فور اعتماد الكارنيه من إدارة المنصة.'
            : 'تم إنشاء الحساب بنجاح. يمكنك الآن تسجيل الدخول.',
        messageEn:
          facultyType === 'applied_health_lotus'
            ? 'Registration received! Your Lotus University ID card is under review and will be activated once approved.'
            : 'Account created successfully. You can now log in.',
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Registration route unhandled error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'حدث خطأ غير متوقع أثناء معالجة طلبك.',
        errorEn: 'An unexpected error occurred while processing your request.',
      },
      { status: 500 }
    );
  }
}
