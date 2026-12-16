import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { isSupabaseServerConfigured, supabaseAdmin } from '@/lib/supabase/server';

export const STUDENT_ID_BUCKET = 'student-ids';
export const STUDENT_ID_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_STUDENT_ID_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const ALLOWED_STUDENT_ID_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp']);

const PRIVATE_STUDENT_IDS_ROOT = path.resolve(
  process.cwd(),
  '.data',
  'private-student-ids'
);

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface ValidatedStudentIdImage {
  valid: true;
  ext: 'jpg' | 'png' | 'webp';
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
}

export interface InvalidStudentIdImage {
  valid: false;
  code: string;
  status: number;
  error: string;
}

const globalForStudentId = globalThis as unknown as { __devStudentIdSecret?: string };

function getSigningSecret(): string {
  const secret =
    process.env.AUTH_SECRET?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.JWT_SECRET?.trim();
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      'CRITICAL SECURITY ERROR: Signing secret environment variable must be configured in production.'
    );
  }
  if (!globalForStudentId.__devStudentIdSecret) {
    globalForStudentId.__devStudentIdSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalForStudentId.__devStudentIdSecret;
}

function detectImageTypeFromMagicBytes(
  buf: Buffer
): { ext: 'jpg' | 'png' | 'webp'; mimeType: 'image/jpeg' | 'image/png' | 'image/webp' } | null {
  if (buf.length < 12) return null;

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: 'jpg', mimeType: 'image/jpeg' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { ext: 'png', mimeType: 'image/png' };
  }

  // WEBP: "RIFF" .... "WEBP"
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return { ext: 'webp', mimeType: 'image/webp' };
  }

  return null;
}

/**
 * Validates an uploaded university ID card image using strict MIME, extension,
 * max 5MB size limit, and binary Magic Bytes verification.
 */
export function validateStudentIdImage(
  buffer: Buffer,
  claimedMimeType?: string | null,
  originalFilename?: string | null
): ValidatedStudentIdImage | InvalidStudentIdImage {
  if (!buffer || buffer.length === 0) {
    return {
      valid: false,
      code: 'ID_CARD_EMPTY',
      status: 400,
      error: 'ملف صورة البطاقة الجامعية فارغ',
    };
  }

  if (buffer.length > STUDENT_ID_MAX_BYTES) {
    return {
      valid: false,
      code: 'ID_CARD_TOO_LARGE',
      status: 413,
      error: 'الحد الأقصى لحجم صورة البطاقة الجامعية هو 5 ميجابايت',
    };
  }

  const normalizedMime = String(claimedMimeType || '').toLowerCase().trim();
  if (normalizedMime && !ALLOWED_STUDENT_ID_MIME_TYPES.has(normalizedMime)) {
    return {
      valid: false,
      code: 'INVALID_ID_CARD_MIME',
      status: 400,
      error: 'نوع الملف غير مدعوم. المسموح فقط: JPG أو PNG أو WEBP',
    };
  }

  const rawName = String(originalFilename || '').trim();
  if (rawName) {
    const ext = path.extname(rawName).toLowerCase().replace(/^\./, '');
    if (ext && !ALLOWED_STUDENT_ID_EXTENSIONS.has(ext)) {
      return {
        valid: false,
        code: 'INVALID_ID_CARD_EXTENSION',
        status: 400,
        error: 'امتداد الملف غير مسموح. استخدم صورة JPG أو PNG أو WEBP',
      };
    }
  }

  const detected = detectImageTypeFromMagicBytes(buffer);
  if (!detected) {
    return {
      valid: false,
      code: 'INVALID_ID_CARD_MAGIC_BYTES',
      status: 400,
      error: 'فشل التحقق الأمني: الملف المرفوع ليس صورة صالحة (JPG / PNG / WEBP)',
    };
  }

  // Reject mismatch if client declared a conflicting MIME type (e.g., claimed png with jpeg bytes is tolerated? better strict!)
  if (normalizedMime && normalizedMime !== detected.mimeType) {
    return {
      valid: false,
      code: 'ID_CARD_MIME_MISMATCH',
      status: 400,
      error: 'نوع الصورة المعلن لا يطابق محتوى الملف الفعلي',
    };
  }

  return {
    valid: true,
    ext: detected.ext,
    mimeType: detected.mimeType,
  };
}

export function sanitizeStudentIdRelPath(relPath: string | null | undefined): string | null {
  if (!relPath || typeof relPath !== 'string') return null;
  const cleaned = relPath.trim().replace(/^\/+/, '');
  if (!cleaned || cleaned.includes('\\') || cleaned.includes('..') || cleaned.includes('\0')) {
    return null;
  }
  const segments = cleaned.split('/');
  if (segments.length !== 2) return null;
  if (!/^[a-zA-Z0-9_-]{3,100}$/.test(segments[0])) return null;
  if (!/^[a-zA-Z0-9._-]{3,120}\.(jpg|jpeg|png|webp)$/i.test(segments[1])) return null;
  return `${segments[0]}/${segments[1]}`;
}

/**
 * Stores the validated student ID image into the private `student-ids` bucket on Supabase
 * (when configured & user has UUID) or the private non-public `.data/private-student-ids` store.
 */
export async function storeStudentIdCard(
  userId: string,
  buffer: Buffer,
  ext: 'jpg' | 'png' | 'webp',
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp'
): Promise<{ path: string; storage: 'supabase' | 'local' }> {
  const safeUserId = String(userId || '').trim();
  if (!/^[a-zA-Z0-9_-]{3,100}$/.test(safeUserId)) {
    throw new Error('INVALID_USER_ID_FOR_STORAGE');
  }

  const fileName = `id-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
  const objectPath = `${safeUserId}/${fileName}`;

  if (isSupabaseServerConfigured && supabaseAdmin && UUID_REGEX.test(safeUserId)) {
    const { error } = await supabaseAdmin.storage
      .from(STUDENT_ID_BUCKET)
      .upload(objectPath, buffer, {
        contentType: mimeType,
        upsert: false,
      });

    if (!error) {
      return { path: objectPath, storage: 'supabase' };
    }
    console.warn('[student-id] Supabase upload failed, falling back to private local store:', error.message);
  }

  const resolved = path.resolve(PRIVATE_STUDENT_IDS_ROOT, objectPath);
  if (!resolved.startsWith(PRIVATE_STUDENT_IDS_ROOT + path.sep)) {
    throw new Error('PATH_TRAVERSAL_BLOCKED');
  }

  fs.mkdirSync(path.dirname(resolved), { recursive: true });
  fs.writeFileSync(resolved, buffer);
  return { path: objectPath, storage: 'local' };
}

function signLocalStudentIdUrl(relPath: string, expiresAtUnixSec: number): string {
  const payload = `${relPath}:${expiresAtUnixSec}`;
  return crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('hex');
}

export function verifySignedLocalStudentIdToken(
  relPath: string,
  expStr: string | null,
  sigStr: string | null
): boolean {
  const cleanPath = sanitizeStudentIdRelPath(relPath);
  if (!cleanPath || !expStr || !sigStr) return false;

  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expectedSig = signLocalStudentIdUrl(cleanPath, exp);
  const sigBuf = Buffer.from(sigStr, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export function readLocalPrivateStudentId(
  relPath: string
): { buffer: Buffer; mimeType: string } | null {
  const cleanPath = sanitizeStudentIdRelPath(relPath);
  if (!cleanPath) return null;

  const resolved = path.resolve(PRIVATE_STUDENT_IDS_ROOT, cleanPath);
  if (!resolved.startsWith(PRIVATE_STUDENT_IDS_ROOT + path.sep)) return null;
  if (!fs.existsSync(resolved)) return null;

  const ext = path.extname(resolved).toLowerCase();
  const mimeType =
    ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';

  return { buffer: fs.readFileSync(resolved), mimeType };
}

/**
 * Generates a short-lived signed URL for either the card owner or an admin.
 */
export async function getSignedStudentIdUrl(
  rawCardPath: string | null | undefined,
  requester: { id: string; role: string },
  expiresInSeconds = 900
): Promise<string | null> {
  const cleanPath = sanitizeStudentIdRelPath(rawCardPath);
  if (!cleanPath) return null;

  const ownerId = cleanPath.split('/')[0];
  const isAdmin = requester.role === 'admin';
  if (!isAdmin && requester.id !== ownerId) {
    return null;
  }

  // Check local private file first (used for local/test or fallback uploads)
  const localResolved = path.resolve(PRIVATE_STUDENT_IDS_ROOT, cleanPath);
  if (
    localResolved.startsWith(PRIVATE_STUDENT_IDS_ROOT + path.sep) &&
    fs.existsSync(localResolved)
  ) {
    const exp = Math.floor(Date.now() / 1000) + Math.max(60, expiresInSeconds);
    const sig = signLocalStudentIdUrl(cleanPath, exp);
    return `/api/student-id/file?path=${encodeURIComponent(cleanPath)}&exp=${exp}&sig=${sig}`;
  }

  if (isSupabaseServerConfigured && supabaseAdmin) {
    const { data, error } = await supabaseAdmin.storage
      .from(STUDENT_ID_BUCKET)
      .createSignedUrl(cleanPath, Math.max(60, expiresInSeconds));
    if (!error && data?.signedUrl) {
      return data.signedUrl;
    }
  }

  return null;
}

/**
 * Deletes a previously stored student ID file (used during re-upload or cleanup).
 */
export async function deleteStoredStudentIdCard(
  rawCardPath: string | null | undefined
): Promise<void> {
  const cleanPath = sanitizeStudentIdRelPath(rawCardPath);
  if (!cleanPath) return;

  const localResolved = path.resolve(PRIVATE_STUDENT_IDS_ROOT, cleanPath);
  if (
    localResolved.startsWith(PRIVATE_STUDENT_IDS_ROOT + path.sep) &&
    fs.existsSync(localResolved)
  ) {
    try {
      fs.unlinkSync(localResolved);
    } catch {
      // ignore
    }
  }

  if (isSupabaseServerConfigured && supabaseAdmin) {
    try {
      await supabaseAdmin.storage.from(STUDENT_ID_BUCKET).remove([cleanPath]);
    } catch {
      // ignore
    }
  }
}
