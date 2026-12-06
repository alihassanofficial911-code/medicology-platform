import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';
import { PublicVideoInfo, Video } from '@/lib/types';
import { isLotusSubjectId } from '@/lib/sample-data';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const fetchCache = 'force-no-store';

/**
 * GET /api/videos
 * Returns list of educational videos for subjects/chapters.
 * Strict privacy: providerVideoId is completely sanitized/withheld for non-subscribers
 * unless the video is marked as an open free preview (isFreePreview = true).
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const subjectId = searchParams.get('subjectId') || undefined;
    const chapterId = searchParams.get('chapterId') || undefined;

    // Optional authentication check
    const auth = await authenticateRequest(request);
    const isAdmin = auth?.user?.role === 'admin';
    const userId = auth?.user?.id;

    // Fetch videos (published or placeholder videos for students, drafts hidden)
    const rawVideos = await db.videos.getAll({
      subjectId,
      chapterId,
      publishedOnly: false,
    });
    const videos = rawVideos.filter((v) => isAdmin || v.isPublished || v.isPlaceholder);

    const isVerifiedLotus =
      auth?.user?.facultyType === 'applied_health_lotus' &&
      auth.user.verificationStatus === 'verified';
    const isUnverifiedLotus =
      auth?.user?.facultyType === 'applied_health_lotus' &&
      auth.user.verificationStatus !== 'verified';

    // Check user subscriptions if logged in
    let hasAllAccess = isAdmin;
    const userSubscribedSubjectIds = new Set<string>();

    if (userId && !isAdmin && !isUnverifiedLotus) {
      const activeSubs = await db.subscriptions.getActive(userId);
      for (const sub of activeSubs) {
        if (sub.planType === 'monthly_all') {
          hasAllAccess = true;
        } else if (sub.planType === 'single_subject' && sub.subjectId) {
          userSubscribedSubjectIds.add(sub.subjectId);
        } else if (sub.planType === 'yearly_year' && sub.yearLevel) {
          // If yearly plan matches student's year and track, unlock covered subjects
          const { doesYearPassCoverSubject } = await import('@/lib/data/subjects');
          const allSubjects = await db.subjects.getAll();
          allSubjects
            .filter((s) =>
              doesYearPassCoverSubject(
                sub.yearLevel,
                s.id,
                s.yearLevel,
                auth?.user?.facultyType || 'medicine'
              )
            )
            .forEach((s) => userSubscribedSubjectIds.add(s.id));
        }
      }
    }

    // Fetch user progress if logged in
    const userProgressMap = new Map<string, { lastPositionSeconds: number; completed: boolean }>();
    if (userId) {
      const allProgress = await db.videoProgress.getAllByUser(userId);
      for (const p of allProgress) {
        userProgressMap.set(p.videoId, {
          lastPositionSeconds: p.lastPositionSeconds,
          completed: p.completed,
        });
      }
    }

    // Sanitize output: Non-subscribers MUST NOT receive providerVideoId on locked videos
    const sanitizedList: PublicVideoInfo[] = videos
      .filter((v) => !isLotusSubjectId(v.subjectId) || isAdmin || isVerifiedLotus)
      .map((v) => {
        const isLotus = isLotusSubjectId(v.subjectId);
        const lotusBlocked = isLotus && !isAdmin && !isVerifiedLotus;
        const isSubscribedToThis =
          !lotusBlocked && (hasAllAccess || userSubscribedSubjectIds.has(v.subjectId));
        const isAccessible = !lotusBlocked && (v.isFreePreview || isSubscribedToThis);

      const progress = userProgressMap.get(v.id);

      return {
        id: v.id,
        subjectId: v.subjectId,
        chapterId: v.chapterId,
        titleAr: v.titleAr,
        titleEn: v.titleEn,
        descriptionAr: v.descriptionAr,
        descriptionEn: v.descriptionEn,
        provider: v.provider,
        thumbnailUrl: v.thumbnailUrl,
        durationSeconds: v.durationSeconds,
        displayOrder: v.displayOrder,
        isFreePreview: v.isFreePreview,
        isPublished: v.isPublished,
        isPlaceholder: Boolean(v.isPlaceholder),
        showVideo: Boolean(v.showVideo ?? false),
        linkedQuestionIds: v.linkedQuestionIds,
        // STRICT SECURITY: Omit secret provider ID and paid materials unless entitled or free preview
        providerVideoId: isAccessible ? v.providerVideoId : null,
        hasAccess: isAccessible,
        userProgress: progress,
        lectureNotes: isAccessible ? v.lectureNotes : undefined,
        timestamps: isAccessible ? v.timestamps : [],
        attachments: isAccessible ? v.attachments : [],
        quickQuestions: isAccessible ? v.quickQuestions : [],
      };
    });

    return NextResponse.json({
      success: true,
      videos: sanitizedList,
      total: sanitizedList.length,
    });
  } catch (error: any) {
    console.error('Error fetching videos:', error);
    return NextResponse.json(
      { success: false, error: 'حدث خطأ أثناء جلب قائمة الفيديوهات' },
      { status: 500 }
    );
  }
}
