import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { authenticateRequest } from '@/lib/server/auth';
import { checkRateLimitDistributed, extractClientIp } from '@/lib/server/rate-limit';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import { STUDENT_ID_MAX_BYTES, validateStudentIdImage } from '@/lib/server/student-id';

export const dynamic = 'force-dynamic';

const PAYMENT_PROOFS_BUCKET = 'payment-proofs';
const LOCAL_PROOFS_DIR = path.join(process.cwd(), '.private-payment-proofs');

let bucketChecked = false;
async function ensurePrivateProofsBucket(): Promise<boolean> {
  if (!isSupabaseServerConfigured || !supabaseAdmin) return false;
  if (bucketChecked) return true;
  try {
    const { data: existing } = await supabaseAdmin.storage.getBucket(PAYMENT_PROOFS_BUCKET);
    if (!existing) {
      await supabaseAdmin.storage.createBucket(PAYMENT_PROOFS_BUCKET, {
        public: false,
        fileSizeLimit: STUDENT_ID_MAX_BYTES,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
      });
    }
    bucketChecked = true;
    return true;
  } catch {
    return false;
  }
}

function sanitizeProofPath(raw: string): string | null {
  const cleaned = String(raw || '').replace(/\\/g, '/').trim();
  if (!cleaned || cleaned.includes('..') || cleaned.startsWith('/')) return null;
  if (!/^[a-zA-Z0-9_-]{3,80}\/[a-zA-Z0-9._-]{3,120}\.(jpg|png|webp)$/i.test(cleaned)) {
    return null;
  }
  return cleaned;
}

/**
 * GET /api/payments/proof?path=<userId>/<filename>
 * Strictly gated to the payment owner or an authenticated admin (zero IDOR).
 */
export async function GET(request: NextRequest) {
  const auth = await authenticateRequest(request);
  if (!auth) {
    return NextResponse.json(
      { error: 'يرجى تسجيل الدخول أولاً' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const rawPath = new URL(request.url).searchParams.get('path') || '';
  const cleanPath = sanitizeProofPath(rawPath);
  if (!cleanPath) {
    return NextResponse.json(
      { error: 'مسار إيصال الدفع غير صالح' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const ownerId = cleanPath.split('/')[0];
  if (auth.user.role !== 'admin' && auth.user.id !== ownerId) {
    return NextResponse.json(
      { error: 'غير مصرح بعرض إيصال الدفع هذا' },
      { status: 403, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const ext = path.extname(cleanPath).toLowerCase();
  const contentType =
    ext === '.webp' ? 'image/webp' : ext === '.png' ? 'image/png' : 'image/jpeg';

  // 1. Try Supabase private bucket first
  if (isSupabaseServerConfigured && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin.storage
        .from(PAYMENT_PROOFS_BUCKET)
        .download(cleanPath);
      if (!error && data) {
        const buffer = Buffer.from(await data.arrayBuffer());
        return new NextResponse(new Uint8Array(buffer), {
          status: 200,
          headers: {
            'Content-Type': contentType,
            'Cache-Control': 'private, no-store',
            'X-Content-Type-Options': 'nosniff',
            'Content-Disposition': 'inline',
          },
        });
      }
    } catch {
      // Fallback to local private directory
    }
  }

  // 2. Local private storage fallback with strict path confinement
  const root = path.resolve(LOCAL_PROOFS_DIR);
  const fullPath = path.resolve(LOCAL_PROOFS_DIR, cleanPath);
  if (!fullPath.startsWith(root + path.sep) || !fs.existsSync(fullPath)) {
    return NextResponse.json(
      { error: 'صورة إيصال الدفع غير موجودة' },
      { status: 404, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const buffer = fs.readFileSync(fullPath);
  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'Content-Disposition': 'inline',
    },
  });
}

/**
 * POST /api/payments/proof
 * Authenticated student upload for manual payment receipt screenshot.
 * Enforces 5 MB max + strict Magic Bytes + MIME + extension validation + rate limiting.
 */
export async function POST(request: NextRequest) {
  const auth = await authenticateRequest(request);
  if (!auth) {
    return NextResponse.json(
      { error: 'يرجى تسجيل الدخول أولاً لرفع إيصال الدفع' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const clientIp = extractClientIp(request);
  const rl = await checkRateLimitDistributed(
    `upload:payment-proof:${auth.user.id}:${clientIp}`,
    10,
    15 * 60 * 1000
  );
  if (!rl.allowed) {
    return NextResponse.json(
      {
        error: 'تم تجاوز الحد المسموح لرفع الإيصالات مؤقتاً. يرجى المحاولة بعد قليل.',
        code: 'RATE_LIMITED',
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(rl.retryAfterSeconds),
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: 'صيغة الطلب غير صالحة', code: 'INVALID_FORM_DATA' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const fileEntry = formData.get('file') || formData.get('proof');
  if (!fileEntry || !(fileEntry instanceof File)) {
    return NextResponse.json(
      { error: 'يرجى إرفاق صورة إيصال الدفع', code: 'PROOF_REQUIRED' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (fileEntry.size <= 0) {
    return NextResponse.json(
      { error: 'ملف صورة الإيصال فارغ', code: 'PROOF_EMPTY' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (fileEntry.size > STUDENT_ID_MAX_BYTES) {
    return NextResponse.json(
      { error: 'الحد الأقصى لحجم صورة الإيصال هو 5 ميجابايت', code: 'PROOF_TOO_LARGE' },
      { status: 413, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const buffer = Buffer.from(await fileEntry.arrayBuffer());
  const validation = validateStudentIdImage(buffer, fileEntry.type, fileEntry.name);
  if (!validation.valid) {
    return NextResponse.json(
      { error: validation.error, code: validation.code },
      { status: validation.status, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const safeUserDir = auth.user.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || 'user';
  const uniqueName = `receipt_${Date.now()}_${crypto.randomBytes(6).toString('hex')}.${validation.ext}`;
  const relPath = `${safeUserDir}/${uniqueName}`;

  let storedRemotely = false;
  if (await ensurePrivateProofsBucket()) {
    try {
      const { error } = await supabaseAdmin!.storage
        .from(PAYMENT_PROOFS_BUCKET)
        .upload(relPath, buffer, {
          contentType: validation.mimeType,
          upsert: false,
        });
      if (!error) storedRemotely = true;
    } catch {
      // fallback to local private dir
    }
  }

  if (!storedRemotely) {
    const userDir = path.join(LOCAL_PROOFS_DIR, safeUserDir);
    fs.mkdirSync(userDir, { recursive: true });
    const fullPath = path.resolve(userDir, uniqueName);
    const root = path.resolve(LOCAL_PROOFS_DIR);
    if (!fullPath.startsWith(root + path.sep)) {
      return NextResponse.json(
        { error: 'مسار حفظ غير صالح' },
        { status: 400, headers: { 'Cache-Control': 'no-store' } }
      );
    }
    fs.writeFileSync(fullPath, buffer);
  }

  const proofUrl = `/api/payments/proof?path=${encodeURIComponent(relPath)}`;

  return NextResponse.json(
    {
      success: true,
      url: proofUrl,
      size: buffer.length,
      mimeType: validation.mimeType,
    },
    { status: 201, headers: { 'Cache-Control': 'no-store' } }
  );
}
