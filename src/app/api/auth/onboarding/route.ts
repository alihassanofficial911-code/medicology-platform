import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { normalizeYearLevel } from '@/lib/data/universityCurricula';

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

    const body = await request.json();
    const { university, yearLevel, phone, studyGoal } = body;

    const cleanUniversity = typeof university === 'string' ? university.trim() : '';
    const validYearLevel = normalizeYearLevel(yearLevel) || 1;
    const cleanPhone = typeof phone === 'string' ? phone.trim() : '';
    const cleanStudyGoal = typeof studyGoal === 'string' ? studyGoal.trim() : '';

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

    // 1. Update in Supabase PostgreSQL
    if (isSupabaseServerConfigured && supabaseAdmin) {
      try {
        const { error: sbErr } = await supabaseAdmin
          .from('profiles')
          .update({
            university: cleanUniversity,
            year_level: validYearLevel,
            academic_year: validYearLevel,
            phone: cleanPhone || null,
            study_goal: cleanStudyGoal || null,
            onboarding_completed: true,
            updated_at: new Date().toISOString(),
          })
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
      university: cleanUniversity,
      yearLevel: validYearLevel as any,
      phone: cleanPhone || undefined,
      studyGoal: cleanStudyGoal || undefined,
      onboardingCompleted: true,
    });

    const updatedUser = {
      ...auth.user,
      university: cleanUniversity,
      yearLevel: validYearLevel as any,
      phone: cleanPhone || undefined,
      studyGoal: cleanStudyGoal || undefined,
      onboardingCompleted: true,
    };

    return NextResponse.json({
      success: true,
      message: 'تم حفظ بياناتك الأكاديمية بنجاح!',
      messageEn: 'Academic profile completed successfully!',
      user: updatedUser,
      redirectTo: `/subjects?year=${validYearLevel}`,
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
