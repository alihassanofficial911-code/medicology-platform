import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { verifyTotp, encryptTotpSecret } from '@/lib/server/totp';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بتأكيد التحقق الثنائي' }, { status: 403 });
    }

    const body = await request.json();
    const { token, secret, recoveryHashes } = body;

    if (!token || !secret) {
      return NextResponse.json({ error: 'يرجى تقديم الرمز والمفتاح السري' }, { status: 400 });
    }

    const isValid = verifyTotp(token, secret);
    if (!isValid) {
      return NextResponse.json({ error: 'رمز التحقق غير صحيح، يرجى المحاولة مرة أخرى' }, { status: 400 });
    }

    // Encrypt TOTP Secret at rest with AES-256-GCM before saving to database
    const encryptedSecret = encryptTotpSecret(secret);

    await db.profiles.update(adminAuth.user.id, {
      totpSecret: encryptedSecret,
      totpEnabled: true,
      totpVerifiedAt: new Date().toISOString(),
      recoveryCodeHashes: recoveryHashes || [],
    } as any);

    return NextResponse.json({
      success: true,
      message: 'تم تفعيل التحقق الثنائي (TOTP) وتخزين المفتاح مشفراً بنجاح!',
    });
  } catch (err: any) {
    return NextResponse.json({ error: 'فشل تأكيد التحقق الثنائي' }, { status: 500 });
  }
}
