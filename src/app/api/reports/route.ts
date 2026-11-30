import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest, requireAdminRequest } from '@/lib/server/auth';
import { extractClientIp, checkRateLimitDistributed } from '@/lib/server/rate-limit';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    if (isSupabaseServerConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('question_reports')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        const mappedReports = data.map((r: any) => ({
          id: r.id,
          questionId: r.question_id,
          subjectId: 'general',
          userEmail: r.user_email || 'student@medbank.eg',
          userName: r.user_name || 'طالب',
          reason: r.reason,
          details: r.details,
          status: r.status,
          adminNote: r.admin_note,
          createdAt: r.created_at,
          resolvedAt: r.resolved_at,
        }));
        return NextResponse.json({ success: true, reports: mappedReports });
      }
    }

    const reports = await db.reports.getAll();
    return NextResponse.json({ success: true, reports });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch reports' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    const clientIp = extractClientIp(request);
    const rateKey = auth?.user?.id ? `reports:user:${auth.user.id}` : `reports:ip:${clientIp}`;
    const rate = await checkRateLimitDistributed(rateKey, 10, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'RATE_LIMITED', message: 'تم تجاوز الحد المسموح لإرسال البلاغات مؤقتاً.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
      );
    }

    const body = await request.json();
    const { questionId, subjectId, reason, details } = body;

    if (
      typeof questionId !== 'string' ||
      !questionId.trim() ||
      typeof reason !== 'string' ||
      !reason.trim() ||
      typeof details !== 'string' ||
      !details.trim()
    ) {
      return NextResponse.json({ error: 'Missing report fields' }, { status: 400 });
    }

    if (reason.trim().length > 200 || details.trim().length > 2000) {
      return NextResponse.json({ error: 'Report text exceeds maximum allowed length' }, { status: 400 });
    }

    const finalEmail = auth?.user?.email || 'guest@medicology.eg';
    const finalName = auth?.user?.name || 'زائر';

    let savedReport = null;

    if (isSupabaseServerConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('question_reports')
        .insert({
          question_id: questionId,
          user_id: auth?.user?.id || null,
          user_email: finalEmail,
          user_name: finalName,
          reason,
          details,
          status: 'pending',
        })
        .select()
        .single();

      if (!error && data) {
        savedReport = {
          id: data.id,
          questionId: data.question_id,
          subjectId: subjectId || 'general',
          userEmail: data.user_email,
          userName: data.user_name,
          reason: data.reason,
          details: data.details,
          status: data.status,
          createdAt: data.created_at,
        };
      }
    }

    if (!savedReport) {
      savedReport = await db.reports.create({
        questionId,
        subjectId: subjectId || 'general',
        reason: reason.trim() as any,
        details: details.trim(),
        userEmail: finalEmail,
        userName: finalName,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'تم استلام ملاحظتك الطبية بنجاح وسيقوم الفريق الأكاديمي بمراجعتها.',
      report: savedReport,
    });
  } catch {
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

    if (isSupabaseServerConfigured && supabaseAdmin) {
      await supabaseAdmin
        .from('question_reports')
        .update({
          status,
          admin_note: adminNote || null,
          resolved_at: status === 'resolved' ? new Date().toISOString() : null,
        })
        .eq('id', id);
    }

    const updated = await db.reports.updateStatus(id, status, adminNote);
    return NextResponse.json({ success: true, updated });
  } catch {
    return NextResponse.json({ error: 'Failed to update report' }, { status: 500 });
  }
}
