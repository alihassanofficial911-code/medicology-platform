import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/server/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ subscriptions: [], hasActive: false });
    }

    const subscriptions = await db.subscriptions.getActive(auth.user.id);
    return NextResponse.json({
      subscriptions,
      hasActive: subscriptions.length > 0,
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch subscriptions' }, { status: 500 });
  }
}
