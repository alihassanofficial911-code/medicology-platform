import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';

export const dynamic = 'force-dynamic';

/**
 * POST /api/videos/[videoId]/progress
 * Saves student watch progress (last position, watch time, 90% completion)
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { videoId: string } }
) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth || !auth.user) {
      return NextResponse.json(
        { success: false, error: 'يجب تسجيل الدخول لحفظ تقدم المشاهدة' },
        { status: 401 }
      );
    }

    const { videoId } = params;
    const body = await request.json();

    // Security check: strictly reject any attempt to pass a conflicting user_id in request body
    const forgedUserId = body.user_id || body.userId;
    if (forgedUserId && forgedUserId !== auth.user.id) {
      return NextResponse.json(
        {
          success: false,
          error: 'محاولة تعديل تقدم مستخدم آخر مرفوضة. يتم ربط التقدم تلقائياً بهوية المستخدم الموثق فقط.',
        },
        { status: 403 }
      );
    }

    const { position, completed, watchDelta } = body;

    if (typeof position !== 'number' || !Number.isFinite(position) || position < 0) {
      return NextResponse.json(
        { success: false, error: 'موضع المشاهدة غير صالح' },
        { status: 400 }
      );
    }

    const video = await db.videos.findById(videoId);
    if (!video) {
      return NextResponse.json(
        { success: false, error: 'المحاضرة غير موجودة' },
        { status: 404 }
      );
    }

    const maxPosition = Math.max(video.durationSeconds || 86400, 86400);
    const safePosition = Math.min(Math.floor(position), maxPosition);
    const safeWatchDelta =
      typeof watchDelta === 'number' && Number.isFinite(watchDelta)
        ? Math.min(Math.max(0, Math.floor(watchDelta)), 300)
        : 0;

    const progress = await db.videoProgress.save(
      auth.user.id,
      videoId,
      safePosition,
      Boolean(completed),
      safeWatchDelta
    );

    return NextResponse.json({
      success: true,
      progress: {
        lastPositionSeconds: progress.lastPositionSeconds,
        completed: progress.completed,
        completedAt: progress.completedAt,
        totalWatchSeconds: progress.totalWatchSeconds,
      },
    });
  } catch (error: any) {
    console.error('Error saving video progress:', error);
    return NextResponse.json(
      { success: false, error: 'حدث خطأ أثناء حفظ تقدم المشاهدة' },
      { status: 500 }
    );
  }
}
