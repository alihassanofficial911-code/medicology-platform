import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const DB_FILE = path.join(process.cwd(), '.data', 'database.json');

const DEFAULT_CERTIFICATE_CONFIG = {
  title: 'شهادة إتمام وتفوق سريري',
  titleEn: 'Certificate of Clinical Excellence',
  issuerName: 'د. علي حسن',
  issuerTitle: 'المدير العام ورئيس المجلس الأكاديمي',
  platformName: 'بنك أسئلة الطب المصري - Med Question Bank Egypt',
  completionThreshold: 80,
  templateUrl: '',
  logoUrl: '',
  customText: 'يشهد بنك أسئلة الطب والشروحات السريرية بأن الطالب قد أتم بنجاح كافة المتطلبات التدريبية والاختبارات التقييمية المقررة بكفاءة واقتدار سريري متميز.',
  customTextEn: 'Med Question Bank Egypt hereby certifies that the student has successfully fulfilled all clinical requirements and evaluation standards with high distinction.',
};

export async function GET(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'صلاحيات غير كافية - يتطلب حساب الأدمن' }, { status: 403 });
    }

    let config = { ...DEFAULT_CERTIFICATE_CONFIG };
    let certificates: any[] = [];

    // 1. Fetch from Supabase if configured
    if (isSupabaseServerConfigured && supabaseAdmin) {
      try {
        const { data: settingRow } = await supabaseAdmin
          .from('site_settings')
          .select('value')
          .eq('key', 'certificate_config')
          .maybeSingle();

        if (settingRow?.value) {
          config = { ...config, ...settingRow.value };
        }

        const { data: certs, error: certErr } = await supabaseAdmin
          .from('certificates')
          .select('*')
          .order('created_at', { ascending: false });

        if (!certErr && certs) {
          certificates = certs;
        }
      } catch (sbErr) {
        console.warn('Supabase fetch certificates fallback:', sbErr);
      }
    }

    // 2. Local fallback if Supabase returned empty
    if (certificates.length === 0 && fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        const db = JSON.parse(raw);
        if (db.siteSettings?.certificateConfig) {
          config = { ...config, ...db.siteSettings.certificateConfig };
        }
        if (Array.isArray(db.certificates)) {
          certificates = db.certificates;
        }
      } catch (e) {}
    }

    return NextResponse.json({
      success: true,
      config,
      certificates,
      total: certificates.length,
    });
  } catch (error: any) {
    console.error('Error in GET /api/admin/certificates:', error);
    return NextResponse.json({ error: 'فشل جلب بيانات الشهادات' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'صلاحيات غير كافية - يتطلب حساب الأدمن' }, { status: 403 });
    }

    const body = await request.json().catch(() => ({}));
    const action = body.action;

    // Action 1: Save Template & Config
    if (action === 'save_config') {
      const newConfig = {
        title: body.title || DEFAULT_CERTIFICATE_CONFIG.title,
        titleEn: body.titleEn || DEFAULT_CERTIFICATE_CONFIG.titleEn,
        issuerName: body.issuerName || DEFAULT_CERTIFICATE_CONFIG.issuerName,
        issuerTitle: body.issuerTitle || DEFAULT_CERTIFICATE_CONFIG.issuerTitle,
        platformName: body.platformName || DEFAULT_CERTIFICATE_CONFIG.platformName,
        completionThreshold: Number(body.completionThreshold) || 80,
        templateUrl: body.templateUrl || '',
        logoUrl: body.logoUrl || '',
        customText: body.customText || DEFAULT_CERTIFICATE_CONFIG.customText,
        customTextEn: body.customTextEn || DEFAULT_CERTIFICATE_CONFIG.customTextEn,
      };

      // Save to Supabase
      if (isSupabaseServerConfigured && supabaseAdmin) {
        await supabaseAdmin.from('site_settings').upsert({
          key: 'certificate_config',
          value: newConfig,
          updated_at: new Date().toISOString(),
        });
      }

      // Save to local cache
      if (fs.existsSync(DB_FILE)) {
        try {
          const raw = fs.readFileSync(DB_FILE, 'utf-8');
          const db = JSON.parse(raw);
          if (!db.siteSettings) db.siteSettings = {};
          db.siteSettings.certificateConfig = newConfig;
          fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
        } catch (e) {}
      }

      return NextResponse.json({
        success: true,
        message: 'تم حفظ إعدادات وقالب الشهادة بنجاح في Supabase!',
        config: newConfig,
      });
    }

    // Action 2: Issue Certificate
    if (action === 'issue') {
      const { studentName, studentEmail, subjectId, subjectName, scorePercentage = 100 } = body;
      if (!studentName || !studentEmail || !subjectName) {
        return NextResponse.json({ error: 'اسم الطالب والبريد الإلكتروني والمادة حقول مطلوبة' }, { status: 400 });
      }

      const year = new Date().getFullYear();
      const randomCode = crypto.randomBytes(6).toString('hex').toUpperCase();
      const verificationCode = `MED-EG-${year}-${randomCode}`;
      const rawScore = Number(scorePercentage);
      const safeScore = Number.isFinite(rawScore) ? Math.min(100, Math.max(0, rawScore)) : 100;

      const newCert = {
        student_name: studentName.trim(),
        student_email: studentEmail.trim().toLowerCase(),
        subject_id: subjectId || 'general',
        subject_name: subjectName.trim(),
        score_percentage: safeScore,
        verification_code: verificationCode,
        status: 'active',
        issue_date: new Date().toISOString(),
        created_at: new Date().toISOString(),
      };

      let insertedId = `cert_${Date.now()}`;

      if (isSupabaseServerConfigured && supabaseAdmin) {
        const { data: sbData, error: sbErr } = await supabaseAdmin
          .from('certificates')
          .insert([newCert])
          .select()
          .single();

        if (!sbErr && sbData) {
          insertedId = sbData.id;
        } else if (sbErr) {
          console.warn('Supabase insert certificate error:', sbErr);
        }
      }

      // Also persist to local database.json
      if (fs.existsSync(DB_FILE)) {
        try {
          const raw = fs.readFileSync(DB_FILE, 'utf-8');
          const db = JSON.parse(raw);
          if (!Array.isArray(db.certificates)) db.certificates = [];
          db.certificates.unshift({ id: insertedId, ...newCert });
          fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
        } catch (e) {}
      }

      return NextResponse.json({
        success: true,
        message: 'تم إصدار الشهادة واعتمادها بنجاح!',
        certificate: { id: insertedId, ...newCert },
      });
    }

    // Action 3: Revoke Certificate
    if (action === 'revoke') {
      const { id } = body;
      if (!id) {
        return NextResponse.json({ error: 'معرف الشهادة مطلوب' }, { status: 400 });
      }

      if (isSupabaseServerConfigured && supabaseAdmin) {
        await supabaseAdmin
          .from('certificates')
          .update({ status: 'revoked' })
          .eq('id', id);
      }

      if (fs.existsSync(DB_FILE)) {
        try {
          const raw = fs.readFileSync(DB_FILE, 'utf-8');
          const db = JSON.parse(raw);
          if (Array.isArray(db.certificates)) {
            const found = db.certificates.find((c: any) => c.id === id);
            if (found) found.status = 'revoked';
            fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
          }
        } catch (e) {}
      }

      return NextResponse.json({
        success: true,
        message: 'تم إلغاء وسحب الشهادة بنجاح!',
      });
    }

    return NextResponse.json({ error: 'إجراء غير معروف' }, { status: 400 });
  } catch (error: any) {
    console.error('Error in POST /api/admin/certificates:', error);
    return NextResponse.json({ error: 'حدث خطأ أثناء معالجة طلب الشهادات' }, { status: 500 });
  }
}
