import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';
import { getVideoProvider } from '@/lib/video/providers';
import { BANNED_TEST_VIDEO_IDS } from '@/lib/video/providers/youtube';
import { VideoProvider } from '@/lib/types';
import { sanitizeSafeUrl } from '@/lib/utils';

export const dynamic = 'force-dynamic';

/**
 * Admin Videos API
 * GET /api/admin/videos - List all videos including drafts
 * POST /api/admin/videos - Create new video or reset defaults
 * DELETE /api/admin/videos?action=clear_all - Clear all videos
 */
export async function GET(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بالوصول لإدارة الفيديوهات' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const subjectId = searchParams.get('subjectId') || undefined;
    const chapterId = searchParams.get('chapterId') || undefined;

    const videos = await db.videos.getAll({
      subjectId,
      chapterId,
      publishedOnly: false, // Admin sees everything
    });

    return NextResponse.json({
      success: true,
      videos,
      total: videos.length,
    });
  } catch (error: any) {
    console.error('Error fetching admin videos:', error);
    return NextResponse.json({ error: 'فشل جلب قائمة الفيديوهات الإدارية' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بإضافة فيديوهات' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const body = await request.json().catch(() => ({}));

    // Action: reset_defaults
    if (searchParams.get('action') === 'reset_defaults' || body.action === 'reset_defaults') {
      await db.videos.resetDefaults();
      const all = await db.videos.getAll();
      return NextResponse.json({
        success: true,
        message: 'تم استعادة المحاضرات الافتراضية بنجاح!',
        videos: all,
      });
    }

    const {
      urlOrId: rawUrlOrId,
      provider = 'interactive',
      titleAr,
      titleEn,
      subjectId,
      chapterId,
      descriptionAr,
      descriptionEn,
      durationSeconds = 0,
      isFreePreview = false,
      isPublished = true,
      linkedQuestionIds = [],
      transcriptAr,
      transcriptEn,
      thumbnailUrl,
      displayOrder = 0,
      timestamps = [],
      lectureNotes = '',
      attachments = [],
      quickQuestions = [],
    } = body;

    if (!titleAr || !titleEn || !subjectId) {
      return NextResponse.json(
        { error: 'العنوان بالعربية والإنجليزية والمادة حقول إلزامية' },
        { status: 400 }
      );
    }

    const urlOrId = rawUrlOrId || (provider === 'interactive' ? 'interactive_slides' : '');
    if (!urlOrId && provider !== 'interactive') {
      return NextResponse.json(
        { error: 'رابط الفيديو أو مسار الملف المرفوع مطلوب' },
        { status: 400 }
      );
    }

    const adapter = getVideoProvider(provider as VideoProvider);
    const extractedId = adapter.extractVideoId(urlOrId);

    if (!extractedId || !adapter.isValidVideoId(extractedId)) {
      return NextResponse.json(
        {
          error:
            provider === 'youtube'
              ? 'صيغة رابط أو معرّف يوتيوب غير صالحة. يجب أن يتكون المعرّف من 11 خانة صالحة.'
              : 'معرّف الفيديو أو الرابط غير صالح للمزوّد المختار.',
        },
        { status: 400 }
      );
    }

    // Reject banned public test IDs for youtube
    if (provider === 'youtube' && BANNED_TEST_VIDEO_IDS.has(extractedId)) {
      return NextResponse.json(
        {
          error: 'لا يمكن استخدام معرّفات الفيديوهات التجريبية الشهيرة. يرجى إدخال معرّف فيديو حقيقي خاص بالمنصة.',
        },
        { status: 400 }
      );
    }

    const sanitizedAttachments = Array.isArray(attachments) ? attachments : [];
    for (const att of sanitizedAttachments) {
      if (att?.url && !sanitizeSafeUrl(att.url)) {
        return NextResponse.json(
          { error: 'INVALID_ATTACHMENT_URL', message: 'رابط المرفق غير صالح أو غير آمن' },
          { status: 400 }
        );
      }
    }

    const placeholder = Boolean(isFreePreview && isPublished ? false : body.isPlaceholder);
    const published = Boolean(isPublished);

    const newVideo = await db.videos.create({
      subjectId,
      chapterId: chapterId || undefined,
      titleAr: titleAr.trim(),
      titleEn: titleEn.trim(),
      descriptionAr: descriptionAr?.trim() || undefined,
      descriptionEn: descriptionEn?.trim() || undefined,
      provider: provider as VideoProvider,
      providerVideoId: extractedId,
      thumbnailUrl: thumbnailUrl?.trim() || undefined,
      durationSeconds: Number(durationSeconds) || 0,
      displayOrder: Number(displayOrder) || 0,
      isFreePreview: Boolean(isFreePreview),
      isPublished: published,
      isPlaceholder: placeholder,
      linkedQuestionIds: Array.isArray(linkedQuestionIds) ? linkedQuestionIds : [],
      transcriptAr: transcriptAr?.trim() || undefined,
      transcriptEn: transcriptEn?.trim() || undefined,
      timestamps: Array.isArray(timestamps) ? timestamps : [],
      lectureNotes: typeof lectureNotes === 'string' ? lectureNotes : '',
      attachments: Array.isArray(attachments) ? attachments : [],
      quickQuestions: Array.isArray(quickQuestions) ? quickQuestions : [],
    });

    return NextResponse.json({
      success: true,
      message: 'تم إضافة المحاضرة بنجاح!',
      video: newVideo,
    });
  } catch (error: any) {
    console.error('Error creating video:', error);
    return NextResponse.json({ error: 'فشل حفظ المحاضرة الجديدة' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بحذف المحاضرات' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    if (searchParams.get('action') === 'clear_all') {
      await db.videos.clearAll();
      return NextResponse.json({
        success: true,
        message: 'تم مسح وتفريغ جميع المحاضرات بنجاح!',
      });
    }

    return NextResponse.json({ error: 'إجراء غير معروف' }, { status: 400 });
  } catch (error: any) {
    console.error('Error in DELETE /api/admin/videos:', error);
    return NextResponse.json({ error: 'فشل تنفيذ عملية الحذف' }, { status: 500 });
  }
}
