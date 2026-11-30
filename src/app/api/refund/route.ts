import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth?.user) {
      return NextResponse.json({ error: 'يرجى تسجيل الدخول' }, { status: 401 });
    }

    const allRefunds = await db.refunds.getAll();
    const userRefunds = allRefunds.filter((r) => r.userId === auth.user.id);

    return NextResponse.json({ success: true, refunds: userRefunds });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to fetch refunds' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth?.user) {
      return NextResponse.json({ error: 'يرجى تسجيل الدخول أولاً لتقديم طلب الاسترجاع' }, { status: 401 });
    }

    const body = await request.json();
    const { reason } = body;

    if (!reason || reason.trim().length < 10) {
      return NextResponse.json(
        { error: 'يرجى كتابة سبب طلب الاسترجاع بوضوح (10 أحرف على الأقل)' },
        { status: 400 }
      );
    }

    // Get user active or recent subscription
    const userSub = await db.subscriptions.findByUserId(auth.user.id);
    if (!userSub) {
      return NextResponse.json(
        { error: 'لم يتم العثور على اشتراك نشط أو سابق مسجل لهذا الحساب' },
        { status: 404 }
      );
    }

    // Check if subscription was created within the last 14 days
    const subDate = new Date(userSub.startDate);
    const daysSinceSub = (Date.now() - subDate.getTime()) / (1000 * 60 * 60 * 24);
    if (daysSinceSub > 14) {
      return NextResponse.json(
        { error: 'انتهت المهلة المحددة لضمان الاسترجاع (14 يوماً من تاريخ بدء الاشتراك)' },
        { status: 400 }
      );
    }

    const result = await db.refunds.create({
      userId: auth.user.id,
      userName: auth.user.name,
      userEmail: auth.user.email,
      subscriptionId: userSub.id,
      planType: userSub.planType,
      pricePaid: userSub.pricePaid || 0,
      reason: reason.trim(),
    });

    if (!result.success) {
      return NextResponse.json({ error: result.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, refund: result.refund, message: result.message });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to submit refund request' }, { status: 500 });
  }
}
