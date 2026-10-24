import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);

    if (!adminAuth) {
      return NextResponse.json(
        { error: 'غير مصرح: هذه العملية مخصصة لمدير المنصة فقط (Role 403 Forbidden)' },
        { status: 403 }
      );
    }

    return NextResponse.json({
      authorized: true,
      role: 'admin',
      adminUser: {
        id: adminAuth.user.id,
        name: adminAuth.user.name,
        email: adminAuth.user.email,
      },
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: 'حدث خطأ في الخادم' },
      { status: 500 }
    );
  }
}
