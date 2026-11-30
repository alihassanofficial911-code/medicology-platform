import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { subjects as defaultSubjects } from '@/lib/sample-data';
import { sanitizeSafeUrl } from '@/lib/utils';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const DB_FILE = path.join(process.cwd(), '.data', 'database.json');

export async function GET(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'صلاحيات غير كافية - يتطلب حساب الأدمن' }, { status: 403 });
    }

    let subjectsList: any[] = [];
    let chaptersList: any[] = [];

    if (isSupabaseServerConfigured && supabaseAdmin) {
      try {
        const { data: subs, error: subErr } = await supabaseAdmin
          .from('subjects')
          .select('*')
          .order('display_order', { ascending: true });

        const { data: chaps, error: chapErr } = await supabaseAdmin
          .from('chapters')
          .select('*')
          .order('display_order', { ascending: true });

        if (!subErr && subs && subs.length > 0) {
          subjectsList = subs.map((s: any) => ({
            id: s.id,
            nameAr: s.name_ar,
            nameEn: s.name_en,
            yearLevel: s.year_level,
            icon: s.icon,
            descriptionAr: s.description_ar,
            descriptionEn: s.description_en,
            displayOrder: s.display_order,
            isActive: s.is_active,
            attachments: Array.isArray(s.attachments) ? s.attachments : [],
            chapters: (chaps || [])
              .filter((c: any) => c.subject_id === s.id)
              .map((c: any) => ({
                id: c.id,
                subjectId: c.subject_id,
                nameAr: c.name_ar,
                nameEn: c.name_en,
                displayOrder: c.display_order,
                attachments: Array.isArray(c.attachments) ? c.attachments : [],
              })),
          }));
          chaptersList = chaps || [];
        }
      } catch (e) {
        console.warn('Supabase subjects fetch fallback:', e);
      }
    }

    // Fallback to local
    if (subjectsList.length === 0) {
      if (fs.existsSync(DB_FILE)) {
        try {
          const raw = fs.readFileSync(DB_FILE, 'utf-8');
          const db = JSON.parse(raw);
          if (Array.isArray(db.subjects) && db.subjects.length > 0) {
            subjectsList = db.subjects;
          }
        } catch (e) {}
      }
      if (subjectsList.length === 0) {
        subjectsList = defaultSubjects;
      }
    }

    return NextResponse.json({
      success: true,
      subjects: subjectsList,
      totalSubjects: subjectsList.length,
      totalChapters: chaptersList.length,
    });
  } catch (error: any) {
    console.error('Error in GET /api/admin/subjects:', error);
    return NextResponse.json({ error: 'فشل جلب قائمة المواد والفصول' }, { status: 500 });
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

    // 1. Add / Update Subject
    if (action === 'save_subject') {
      const { id, nameAr, nameEn, yearLevel = 1, icon = 'BookOpen', descriptionAr = '', descriptionEn = '', displayOrder = 1, isActive = true } = body;
      if (!nameAr || !nameEn) {
        return NextResponse.json({ error: 'اسم المادة بالعربية والإنجليزية حقلان إلزاميان' }, { status: 400 });
      }

      const subjectId = id || nameEn.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');

      const subjectRow = {
        id: subjectId,
        name_ar: nameAr.trim(),
        name_en: nameEn.trim(),
        year_level: Number(yearLevel) || 1,
        icon: icon || 'BookOpen',
        description_ar: descriptionAr.trim(),
        description_en: descriptionEn.trim(),
        display_order: Number(displayOrder) || 1,
        is_active: Boolean(isActive),
      };

      if (isSupabaseServerConfigured && supabaseAdmin) {
        await supabaseAdmin.from('subjects').upsert(subjectRow);
      }

      // Local DB
      if (fs.existsSync(DB_FILE)) {
        try {
          const raw = fs.readFileSync(DB_FILE, 'utf-8');
          const db = JSON.parse(raw);
          if (!Array.isArray(db.subjects)) db.subjects = [];
          const idx = db.subjects.findIndex((s: any) => s.id === subjectId);
          const mapped = {
            id: subjectId,
            nameAr: nameAr.trim(),
            nameEn: nameEn.trim(),
            yearLevel: Number(yearLevel) || 1,
            icon,
            descriptionAr,
            descriptionEn,
            displayOrder: Number(displayOrder) || 1,
            isActive: Boolean(isActive),
            chapters: idx >= 0 ? db.subjects[idx].chapters || [] : [],
          };
          if (idx >= 0) db.subjects[idx] = mapped;
          else db.subjects.push(mapped);
          fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
        } catch (e) {}
      }

      return NextResponse.json({
        success: true,
        message: 'تم حفظ بيانات المادة بنجاح في Supabase!',
        subjectId,
      });
    }

    // 2. Delete Subject
    if (action === 'delete_subject') {
      const { id } = body;
      if (!id) return NextResponse.json({ error: 'معرف المادة مطلوب' }, { status: 400 });

      if (isSupabaseServerConfigured && supabaseAdmin) {
        await supabaseAdmin.from('subjects').delete().eq('id', id);
        await supabaseAdmin.from('chapters').delete().eq('subject_id', id);
      }

      if (fs.existsSync(DB_FILE)) {
        try {
          const raw = fs.readFileSync(DB_FILE, 'utf-8');
          const db = JSON.parse(raw);
          if (Array.isArray(db.subjects)) {
            db.subjects = db.subjects.filter((s: any) => s.id !== id);
            fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
          }
        } catch (e) {}
      }

      return NextResponse.json({
        success: true,
        message: 'تم حذف المادة وفصولها بنجاح!',
      });
    }

    // 3. Add / Update Chapter
    if (action === 'save_chapter') {
      const { id, subjectId, nameAr, nameEn, displayOrder = 1 } = body;
      if (!subjectId || !nameAr) {
        return NextResponse.json({ error: 'المادة واسم الفصل حقلان إلزاميان' }, { status: 400 });
      }

      const chapterId = id || `chap_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
      const chapRow = {
        id: chapterId,
        subject_id: subjectId,
        name_ar: nameAr.trim(),
        name_en: (nameEn || nameAr).trim(),
        display_order: Number(displayOrder) || 1,
      };

      if (isSupabaseServerConfigured && supabaseAdmin) {
        await supabaseAdmin.from('chapters').upsert(chapRow);
      }

      // Local DB
      if (fs.existsSync(DB_FILE)) {
        try {
          const raw = fs.readFileSync(DB_FILE, 'utf-8');
          const db = JSON.parse(raw);
          if (Array.isArray(db.subjects)) {
            const sub = db.subjects.find((s: any) => s.id === subjectId);
            if (sub) {
              if (!Array.isArray(sub.chapters)) sub.chapters = [];
              const cIdx = sub.chapters.findIndex((c: any) => c.id === chapterId);
              const mapped = {
                id: chapterId,
                nameAr: nameAr.trim(),
                nameEn: (nameEn || nameAr).trim(),
                questionsCount: 0,
              };
              if (cIdx >= 0) sub.chapters[cIdx] = mapped;
              else sub.chapters.push(mapped);
              fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
            }
          }
        } catch (e) {}
      }

      return NextResponse.json({
        success: true,
        message: 'تم حفظ الفصل بنجاح في Supabase!',
        chapterId,
      });
    }

    // 4. Delete Chapter
    if (action === 'delete_chapter') {
      const { id, subjectId } = body;
      if (!id) return NextResponse.json({ error: 'معرف الفصل مطلوب' }, { status: 400 });

      if (isSupabaseServerConfigured && supabaseAdmin) {
        await supabaseAdmin.from('chapters').delete().eq('id', id);
      }

      if (fs.existsSync(DB_FILE)) {
        try {
          const raw = fs.readFileSync(DB_FILE, 'utf-8');
          const db = JSON.parse(raw);
          if (Array.isArray(db.subjects) && subjectId) {
            const sub = db.subjects.find((s: any) => s.id === subjectId);
            if (sub && Array.isArray(sub.chapters)) {
              sub.chapters = sub.chapters.filter((c: any) => c.id !== id);
              fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
            }
          }
        } catch (e) {}
      }

      return NextResponse.json({
        success: true,
        message: 'تم حذف الفصل بنجاح!',
      });
    }

    // 5. Attach PDF / Study Material to Subject or Chapter
    if (action === 'attach_file') {
      const { targetType, targetId, attachment } = body; // targetType: 'subject' | 'chapter'
      if (!targetId || !attachment || !attachment.url) {
        return NextResponse.json({ error: 'بيانات المرفق ورابط الملف مطلوبة' }, { status: 400 });
      }
      const safeAttachmentUrl = sanitizeSafeUrl(attachment.url);
      if (!safeAttachmentUrl) {
        return NextResponse.json(
          { error: 'INVALID_ATTACHMENT_URL', message: 'رابط المرفق غير صالح أو غير آمن' },
          { status: 400 }
        );
      }
      attachment.url = safeAttachmentUrl;

      const table = targetType === 'subject' ? 'subjects' : 'chapters';

      if (isSupabaseServerConfigured && supabaseAdmin) {
        // Fetch current attachments
        const { data: row } = await supabaseAdmin
          .from(table)
          .select('attachments')
          .eq('id', targetId)
          .single();

        const currentAtts = Array.isArray(row?.attachments) ? row.attachments : [];
        currentAtts.push(attachment);

        await supabaseAdmin
          .from(table)
          .update({ attachments: currentAtts })
          .eq('id', targetId);
      }

      // Local DB
      if (fs.existsSync(DB_FILE)) {
        try {
          const raw = fs.readFileSync(DB_FILE, 'utf-8');
          const db = JSON.parse(raw);
          if (Array.isArray(db.subjects)) {
            if (targetType === 'subject') {
              const sub = db.subjects.find((s: any) => s.id === targetId);
              if (sub) {
                if (!Array.isArray(sub.attachments)) sub.attachments = [];
                sub.attachments.push(attachment);
              }
            } else {
              for (const sub of db.subjects) {
                if (Array.isArray(sub.chapters)) {
                  const chap = sub.chapters.find((c: any) => c.id === targetId);
                  if (chap) {
                    if (!Array.isArray(chap.attachments)) chap.attachments = [];
                    chap.attachments.push(attachment);
                  }
                }
              }
            }
            fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
          }
        } catch (e) {}
      }

      return NextResponse.json({
        success: true,
        message: 'تم ربط ملف الـ PDF بالمادة/الفصل بنجاح!',
        attachment,
      });
    }

    // 6. Delete attachment from Subject or Chapter
    if (action === 'delete_attachment') {
      const { targetType, targetId, attachmentId } = body;
      if (!targetId || !attachmentId) {
        return NextResponse.json({ error: 'معرف الهدف والمرفق مطلوبان' }, { status: 400 });
      }

      const table = targetType === 'subject' ? 'subjects' : 'chapters';

      if (isSupabaseServerConfigured && supabaseAdmin) {
        const { data: row } = await supabaseAdmin
          .from(table)
          .select('attachments')
          .eq('id', targetId)
          .single();

        const currentAtts = Array.isArray(row?.attachments) ? row.attachments : [];
        const filtered = currentAtts.filter((a: any) => a.id !== attachmentId && a.url !== attachmentId);

        await supabaseAdmin
          .from(table)
          .update({ attachments: filtered })
          .eq('id', targetId);
      }

      // Local DB
      if (fs.existsSync(DB_FILE)) {
        try {
          const raw = fs.readFileSync(DB_FILE, 'utf-8');
          const db = JSON.parse(raw);
          if (Array.isArray(db.subjects)) {
            if (targetType === 'subject') {
              const sub = db.subjects.find((s: any) => s.id === targetId);
              if (sub && Array.isArray(sub.attachments)) {
                sub.attachments = sub.attachments.filter((a: any) => a.id !== attachmentId && a.url !== attachmentId);
              }
            } else {
              for (const sub of db.subjects) {
                if (Array.isArray(sub.chapters)) {
                  const chap = sub.chapters.find((c: any) => c.id === targetId);
                  if (chap && Array.isArray(chap.attachments)) {
                    chap.attachments = chap.attachments.filter((a: any) => a.id !== attachmentId && a.url !== attachmentId);
                  }
                }
              }
            }
            fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
          }
        } catch (e) {}
      }

      return NextResponse.json({
        success: true,
        message: 'تم حذف المرفق بنجاح!',
      });
    }

    return NextResponse.json({ error: 'إجراء غير معروف' }, { status: 400 });
  } catch (error: any) {
    console.error('Error in POST /api/admin/subjects:', error);
    return NextResponse.json({ error: 'حدث خطأ أثناء معالجة بيانات المادة' }, { status: 500 });
  }
}
