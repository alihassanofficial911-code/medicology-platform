import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { checkRateLimit } from '@/lib/server/rate-limit';
import { normalizeYearLevel } from '@/lib/data/universityCurricula';

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
    const body = await request.json();
    const { name, email, password, yearLevel, university } = body;

    // Rate limiting: max 10 registrations per hour per IP
    const rateCheck = checkRateLimit(`register:${ip}`, 10, 60 * 60 * 1000);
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

    // Input Validation
    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.toLowerCase().trim() : '';
    const cleanUniversity = typeof university === 'string' && university.trim() ? university.trim() : 'جامعة القاهرة — طب قصر العيني';
    const validYearLevel = normalizeYearLevel(yearLevel) || 1;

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

    if (!password || typeof password !== 'string' || password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          error: 'كلمة المرور يجب أن تكون 6 أحرف أو أرقام على الأقل',
          errorEn: 'Password must be at least 6 characters',
        },
        { status: 400 }
      );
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
      // First check if profile already exists in Supabase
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

        // Upsert profile in Supabase PostgreSQL
        const { error: profileError } = await supabaseAdmin.from('profiles').upsert({
          id: authData.user.id,
          email: cleanEmail,
          name: cleanName,
          full_name: cleanName,
          role: 'student',
          university: cleanUniversity,
          year_level: validYearLevel,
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
    }

    // Also register in local JSON DB store
    await db.profiles.create({
      id: createdUserId,
      name: cleanName,
      email: cleanEmail,
      role: 'student',
      yearLevel: validYearLevel as any,
      university: cleanUniversity,
      password,
      streak: 0,
      createdAt: new Date().toISOString(),
      lastLoginDate: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'تم إنشاء الحساب بنجاح. يمكنك الآن تسجيل الدخول.',
        messageEn: 'Account created successfully. You can now log in.',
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
