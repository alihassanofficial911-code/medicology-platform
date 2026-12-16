import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';
import { PublicVideoInfo } from '@/lib/types';
import { isLotusSubjectId } from '@/lib/sample-data';

export const dynamic = 'force-dynamic';

/**
 * GET /api/videos/[videoId]
 * Returns full metadata for a single video lecture.
 * Strictly sanitizes providerVideoId if user has not subscribed and it is not free preview.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { videoId: string } }
) {
  try {
    const { videoId } = params;
    const video = await db.videos.findById(videoId);

    if (!video) {
      return NextResponse.json(
        { success: false, error: 'المحاضرة غير موجودة' },
        { status: 404 }
      );
    }

    const auth = await authenticateRequest(request);
    const isAdmin = auth?.user?.role === 'admin';
    const userId = auth?.user?.id;

    // Reject unpublished draft videos for regular students / guests (placeholders remain visible as "قريباً")
    if (!video.isPublished && !video.isPlaceholder && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'المحاضرة غير متاحة حالياً' },
        { status: 404 }
      );
    }

    const isVerifiedLotus =
      auth?.user?.facultyType === 'applied_health_lotus' &&
      auth.user.verificationStatus === 'verified';
    const isUnverifiedLotus =
      auth?.user?.facultyType === 'applied_health_lotus' &&
      auth.user.verificationStatus !== 'verified';

    if (isLotusSubjectId(video.subjectId) && !isAdmin && !isVerifiedLotus) {
      return NextResponse.json(
        {
          success: false,
          code: 'LOTUS_VERIFICATION_REQUIRED',
          error: 'يتطلب الوصول لمحاضرات برنامج جامعة اللوتس اعتماد توثيق الهوية الجامعية أولاً',
        },
        { status: 403 }
      );
    }

    let hasAccess = Boolean(video.isFreePreview || isAdmin);

    if (userId && !hasAccess && !isUnverifiedLotus) {
      const activeSubs = await db.subscriptions.getActive(userId);
      for (const sub of activeSubs) {
        if (sub.planType === 'monthly_all') {
          hasAccess = true;
          break;
        }
        if (sub.planType === 'single_subject' && sub.subjectId === video.subjectId) {
          hasAccess = true;
          break;
        }
        if (sub.planType === 'yearly_year' && sub.yearLevel) {
          const { doesYearPassCoverSubject } = await import('@/lib/data/subjects');
          const subject = await db.subjects.findById(video.subjectId);
          if (
            subject &&
            doesYearPassCoverSubject(
              sub.yearLevel,
              subject.id,
              subject.yearLevel,
              auth?.user?.facultyType || 'medicine'
            )
          ) {
            hasAccess = true;
            break;
          }
        }
      }
    }

    // Get user progress if logged in
    let userProgress = undefined;
    if (userId) {
      const progress = await db.videoProgress.get(userId, videoId);
      if (progress) {
        userProgress = {
          lastPositionSeconds: progress.lastPositionSeconds,
          completed: progress.completed,
          totalWatchSeconds: progress.totalWatchSeconds,
        };
      }
    }

    // Fetch linked questions only if user has access to this video
    let linkedQuestions: any[] = [];
    if (hasAccess && video.linkedQuestionIds && video.linkedQuestionIds.length > 0) {
      for (const qId of video.linkedQuestionIds) {
        const q = await db.questions.findById(qId);
        if (q) {
          linkedQuestions.push({
            id: q.id,
            text: q.text,
            difficulty: q.difficulty,
            type: q.type,
          });
        }
      }
    }

    const responseData: PublicVideoInfo & {
      transcriptAr?: string;
      transcriptEn?: string;
      linkedQuestions?: any[];
      userEmailWatermark?: string;
    } = {
      id: video.id,
      subjectId: video.subjectId,
      chapterId: video.chapterId,
      titleAr: video.titleAr,
      titleEn: video.titleEn,
      descriptionAr: video.descriptionAr,
      descriptionEn: video.descriptionEn,
      provider: video.provider,
      thumbnailUrl: video.thumbnailUrl,
      durationSeconds: video.durationSeconds,
      displayOrder: video.displayOrder,
      isFreePreview: video.isFreePreview,
      isPublished: video.isPublished,
      isPlaceholder: Boolean(video.isPlaceholder),
      showVideo: Boolean(video.showVideo ?? false),
      linkedQuestionIds: video.linkedQuestionIds,
      linkedQuestions,
      // STRICT SECURITY: Non-subscribers MUST NOT receive providerVideoId or paid lecture materials
      providerVideoId: hasAccess ? video.providerVideoId : null,
      hasAccess,
      userProgress,
      transcriptAr: hasAccess ? video.transcriptAr : undefined,
      transcriptEn: hasAccess ? video.transcriptEn : undefined,
      lectureNotes: hasAccess ? video.lectureNotes : undefined,
      timestamps: hasAccess ? video.timestamps : [],
      attachments: hasAccess ? video.attachments : [],
      quickQuestions: hasAccess ? video.quickQuestions : [],
      // Partial email watermark for authenticated students
      userEmailWatermark: auth?.user?.email
        ? `${auth.user.email.slice(0, 3)}***@${auth.user.email.split('@')[1] || 'medbank.eg'}`
        : undefined,
    };

    return NextResponse.json({
      success: true,
      video: responseData,
    });
  } catch (error: any) {
    console.error('Error fetching video detail:', error);
    return NextResponse.json(
      { success: false, error: 'حدث خطأ أثناء جلب تفاصيل المحاضرة' },
      { status: 500 }
    );
  }
}
