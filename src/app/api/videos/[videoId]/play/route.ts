import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { authenticateRequest } from '@/lib/server/auth';
import { checkRateLimit } from '@/lib/server/rate-limit';
import { isLotusSubjectId } from '@/lib/sample-data';

export const dynamic = 'force-dynamic';

/**
 * GET /api/videos/[videoId]/play
 * Cryptographically & structurally protected video streaming authorization endpoint.
 *
 * Enforces:
 * 1. Rate Limiting: Max 30 playback tokens per 10 minutes.
 * 2. Bot & Rapid Scraping Detection: Max 10 requests per 10 seconds.
 * 3. Free Preview vs. Paid Access Authorization:
 *    - If isFreePreview: true -> Accessible to guests & trial users.
 *    - If isFreePreview: false -> Strictly requires active subscription for that subject or all subjects.
 * 4. Device Session Verification.
 * 5. Strictly withholds providerVideoId on any failure or authorization denial.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { videoId: string } }
) {
  try {
    const { videoId } = params;
    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';

    // 1. Bot & Rapid Burst Protection (10 requests per 10 seconds)
    const burstKey = `video_burst:${ip}`;
    const burstCheck = checkRateLimit(burstKey, 10, 10 * 1000);
    if (!burstCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'تم رصد نشاط آلي غير معتاد. يُرجى الانتظار بضع ثوانٍ قبل المحاولة مجدداً.',
          retryAfter: burstCheck.retryAfterSeconds,
        },
        { status: 429 }
      );
    }

    // 2. Playback Rate Limiting (30 requests per 10 minutes)
    const rateKey = `video_play:${ip}`;
    const rateCheck = checkRateLimit(rateKey, 30, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'تم تجاوز الحد الأقصى لطلبات تشغيل الفيديو المؤقتة. يُرجى المحاولة لاحقاً.',
          retryAfter: rateCheck.retryAfterSeconds,
        },
        { status: 429 }
      );
    }

    // 3. Find video
    const video = await db.videos.findById(videoId);
    if (!video) {
      return NextResponse.json(
        { success: false, error: 'المحاضرة غير موجودة' },
        { status: 404 }
      );
    }

    // Optional auth
    const auth = await authenticateRequest(request);
    const isAdmin = auth?.user?.role === 'admin';
    const user = auth?.user;

    // Reject unpublished draft videos for students / public (placeholders remain accessible for card display)
    if (!video.isPublished && !video.isPlaceholder && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'المحاضرة غير متاحة حالياً' },
        { status: 404 }
      );
    }

    // Check account suspension
    if (user && user.isSuspended && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'تم إيقاف حسابك مؤقتاً لمخالفة سياسات الاستخدام' },
        { status: 403 }
      );
    }

    // Strict Lotus Verification Gate (applies to all Lotus lectures, even previews/placeholders)
    const isVerifiedLotus =
      user?.facultyType === 'applied_health_lotus' && user.verificationStatus === 'verified';
    if (isLotusSubjectId(video.subjectId) && !isAdmin && !isVerifiedLotus) {
      return NextResponse.json(
        {
          success: false,
          error: 'LOTUS_VERIFICATION_REQUIRED',
          message: 'يتطلب تشغيل محاضرات برنامج جامعة اللوتس اعتماد توثيق الهوية الجامعية أولاً.',
        },
        { status: 403 }
      );
    }

    // 4. If video is NOT free preview -> Authentication & subscription are mandatory
    if (!video.isFreePreview) {
      if (!auth || !user) {
        return NextResponse.json(
          {
            success: false,
            error: 'subscription_required',
            message: 'يجب تسجيل الدخول والاشتراك في المادة لمشاهدة هذه المحاضرة الكاملة.',
          },
          { status: 401 }
        );
      }

      if (!isAdmin) {
        if (
          user.facultyType === 'applied_health_lotus' &&
          user.verificationStatus !== 'verified'
        ) {
          return NextResponse.json(
            {
              success: false,
              error: 'LOTUS_VERIFICATION_REQUIRED',
              message: 'يتطلب تشغيل محاضرات برنامج جامعة اللوتس اعتماد توثيق الهوية الجامعية أولاً.',
            },
            { status: 403 }
          );
        }
        // Subscription Verification (supports monthly_all, single_subject, and yearly_year)
        const activeSubs = await db.subscriptions.getActive(user.id);
        let hasAccess = false;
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
                user.facultyType || 'medicine'
              )
            ) {
              hasAccess = true;
              break;
            }
          }
        }

        if (!hasAccess) {
          return NextResponse.json(
            {
              success: false,
              error: 'subscription_required',
              message: 'هذه المحاضرة تتطلب اشتراكاً سارياً في هذه المادة.',
            },
            { status: 403 }
          );
        }
      }
    }

    // 5. Placeholder Video Handling (Displays placeholder card, never streams from YouTube)
    if (video.isPlaceholder) {
      return NextResponse.json({
        success: true,
        isPlaceholder: true,
        provider: video.provider,
        providerVideoId: 'placeholder',
        initialPosition: 0,
        isFreePreview: Boolean(video.isFreePreview),
      });
    }

    // 4. Free Preview Check
    if (video.isFreePreview) {
      let initialPos = 0;
      if (user) {
        const progress = await db.videoProgress.get(user.id, videoId);
        if (progress) initialPos = progress.lastPositionSeconds;
      }

      return NextResponse.json({
        success: true,
        provider: video.provider,
        providerVideoId: video.providerVideoId,
        initialPosition: initialPos,
        isFreePreview: true,
      });
    }

    // 5. Paid Video -> Authentication is mandatory
    if (!auth || !user) {
      return NextResponse.json(
        {
          success: false,
          error: 'subscription_required',
          message: 'يجب تسجيل الدخول والاشتراك في المادة لمشاهدة هذه المحاضرة الكاملة.',
        },
        { status: 401 }
      );
    }

    if (isAdmin) {
      const progress = await db.videoProgress.get(user.id, videoId);
      return NextResponse.json({
        success: true,
        provider: video.provider,
        providerVideoId: video.providerVideoId,
        initialPosition: progress?.lastPositionSeconds || 0,
        isAdminAccess: true,
      });
    }

    // 6. Subscription Verification
    const activeSubs = await db.subscriptions.getActive(user.id);
    let hasValidSub = false;

    for (const sub of activeSubs) {
      if (sub.planType === 'monthly_all') {
        hasValidSub = true;
        break;
      }
      if (sub.planType === 'single_subject' && sub.subjectId === video.subjectId) {
        hasValidSub = true;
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
            user.facultyType || 'medicine'
          )
        ) {
          hasValidSub = true;
          break;
        }
      }
    }

    if (!hasValidSub) {
      return NextResponse.json(
        {
          success: false,
          error: 'subscription_required',
          message: 'هذه المحاضرة تتطلب اشتراكاً نشطاً في المادة أو الباقة الشاملة.',
        },
        { status: 403 }
      );
    }

    // 7. Active Device Check
    if (auth.session.deviceId) {
      const activeDevices = await db.devices.findByUserId(user.id);
      const isDeviceRegistered = activeDevices.some((d) => d.deviceId === auth.session.deviceId);
      if (activeDevices.length > 0 && !isDeviceRegistered) {
        return NextResponse.json(
          {
            success: false,
            error: 'device_limit_exceeded',
            message: 'تم تسجيل الدخول من جهاز آخر. يُرجى استخدام جهازك المسجل أو تحديث الأجهزة من حسابك.',
          },
          { status: 403 }
        );
      }
    }

    // 8. Authorized! Return secret providerVideoId and last position
    const progress = await db.videoProgress.get(user.id, videoId);

    return NextResponse.json({
      success: true,
      provider: video.provider,
      providerVideoId: video.providerVideoId,
      initialPosition: progress?.lastPositionSeconds || 0,
      completed: Boolean(progress?.completed),
    });
  } catch (error: any) {
    console.error('Error authorizing video play:', error);
    return NextResponse.json(
      { success: false, error: 'حدث خطأ في تشغيل المحاضرة' },
      { status: 500 }
    );
  }
}
