import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';
import { getVideoProvider } from '@/lib/video/providers';
import { VideoProvider } from '@/lib/types';

export const dynamic = 'force-dynamic';

/**
 * Admin Video Update & Delete
 * PUT /api/admin/videos/[videoId]
 * DELETE /api/admin/videos/[videoId]
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { videoId: string } }
) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بتعديل الفيديوهات' }, { status: 403 });
    }

    const { videoId } = params;
    const body = await request.json();

    const existing = await db.videos.findById(videoId);
    if (!existing) {
      return NextResponse.json({ error: 'المحاضرة غير موجودة' }, { status: 404 });
    }

    const updates: any = {};

    if (body.titleAr !== undefined) updates.titleAr = body.titleAr.trim();
    if (body.titleEn !== undefined) updates.titleEn = body.titleEn.trim();
    if (body.subjectId !== undefined) updates.subjectId = body.subjectId;
    if (body.chapterId !== undefined) updates.chapterId = body.chapterId || undefined;
    if (body.descriptionAr !== undefined) updates.descriptionAr = body.descriptionAr?.trim() || undefined;
    if (body.descriptionEn !== undefined) updates.descriptionEn = body.descriptionEn?.trim() || undefined;
    if (body.durationSeconds !== undefined) updates.durationSeconds = Number(body.durationSeconds) || 0;
    if (body.displayOrder !== undefined) updates.displayOrder = Number(body.displayOrder) || 0;
    if (body.isFreePreview !== undefined) updates.isFreePreview = Boolean(body.isFreePreview);
    if (body.isPublished !== undefined) updates.isPublished = Boolean(body.isPublished);
    if (body.linkedQuestionIds !== undefined) updates.linkedQuestionIds = body.linkedQuestionIds;
    if (body.transcriptAr !== undefined) updates.transcriptAr = body.transcriptAr?.trim() || undefined;
    if (body.transcriptEn !== undefined) updates.transcriptEn = body.transcriptEn?.trim() || undefined;
    if (body.thumbnailUrl !== undefined) updates.thumbnailUrl = body.thumbnailUrl?.trim() || undefined;

    // If new url or ID provided, extract and validate
    if (body.urlOrId) {
      const provider = (body.provider || existing.provider) as VideoProvider;
      const adapter = getVideoProvider(provider);
      const extractedId = adapter.extractVideoId(body.urlOrId);

      if (!extractedId || !adapter.isValidVideoId(extractedId)) {
        return NextResponse.json(
          { error: 'صيغة رابط أو معرّف الفيديو غير صالحة' },
          { status: 400 }
        );
      }

      updates.provider = provider;
      updates.providerVideoId = extractedId; // Store clean ID only
    }

    const updated = await db.videos.update(videoId, updates);

    return NextResponse.json({
      success: true,
      message: 'تم تحديث المحاضرة بنجاح!',
      video: updated,
    });
  } catch (error: any) {
    console.error('Error updating video:', error);
    return NextResponse.json({ error: 'فشل تحديث المحاضرة' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { videoId: string } }
) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بحذف الفيديوهات' }, { status: 403 });
    }

    const { videoId } = params;
    const deleted = await db.videos.delete(videoId);

    if (!deleted) {
      return NextResponse.json({ error: 'المحاضرة غير موجودة أو تم حذفها مسبقاً' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'تم حذف المحاضرة بنجاح!',
    });
  } catch (error: any) {
    console.error('Error deleting video:', error);
    return NextResponse.json({ error: 'فشل حذف المحاضرة' }, { status: 500 });
  }
}
