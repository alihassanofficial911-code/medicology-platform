import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { generateTotpSecret, generateRecoveryCodes } from '@/lib/server/totp';

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'غير مصرح لك بإعداد التحقق الثنائي' }, { status: 403 });
    }

    const { secret, uri } = generateTotpSecret(adminAuth.user.email);
    const { codes: recoveryCodes, hashes: recoveryHashes } = generateRecoveryCodes(8);

    return NextResponse.json({
      success: true,
      secret,
      uri,
      recoveryCodes,
      recoveryHashes,
      message: 'تم توليد مفتاح التحقق الثنائي ورموز الاسترداد بنجاح. يرجى تأكيد الرمز لإتمام التفعيل.',
    });
  } catch (err: any) {
    return NextResponse.json({ error: 'فشل في إعداد التحقق الثنائي' }, { status: 500 });
  }
}
