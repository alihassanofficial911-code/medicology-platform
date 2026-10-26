import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';

async function handleAdminVerification(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);

    if (!adminAuth || adminAuth.user.role !== 'admin') {
      return NextResponse.json(
        { 
          authorized: false,
          error: 'FORBIDDEN',
          message: 'غير مصرح: هذه العملية مخصصة لمدير المنصة فقط (Role 403 Forbidden)' 
        },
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
        role: adminAuth.user.role,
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

export async function GET(request: NextRequest) {
  return handleAdminVerification(request);
}

export async function POST(request: NextRequest) {
  return handleAdminVerification(request);
}
