import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const MAX_DOCUMENT_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100 MB

const ALLOWED_UPLOAD_TYPES: Record<
  string,
  { mime: string; allowedMimes: string[]; isVideo: boolean }
> = {
  '.pdf': {
    mime: 'application/pdf',
    allowedMimes: ['application/pdf'],
    isVideo: false,
  },
  '.png': {
    mime: 'image/png',
    allowedMimes: ['image/png'],
    isVideo: false,
  },
  '.jpg': {
    mime: 'image/jpeg',
    allowedMimes: ['image/jpeg', 'image/jpg'],
    isVideo: false,
  },
  '.jpeg': {
    mime: 'image/jpeg',
    allowedMimes: ['image/jpeg', 'image/jpg'],
    isVideo: false,
  },
  '.webp': {
    mime: 'image/webp',
    allowedMimes: ['image/webp'],
    isVideo: false,
  },
  '.mp4': {
    mime: 'video/mp4',
    allowedMimes: ['video/mp4'],
    isVideo: true,
  },
  '.webm': {
    mime: 'video/webm',
    allowedMimes: ['video/webm'],
    isVideo: true,
  },
};

function verifyFileMagicBytes(buffer: Buffer, ext: string): boolean {
  switch (ext) {
    case '.pdf':
      return buffer.length >= 5 && buffer.subarray(0, 5).toString('ascii') === '%PDF-';
    case '.png':
      return (
        buffer.length >= 8 &&
        buffer[0] === 0x89 &&
        buffer[1] === 0x50 &&
        buffer[2] === 0x4e &&
        buffer[3] === 0x47 &&
        buffer[4] === 0x0d &&
        buffer[5] === 0x0a &&
        buffer[6] === 0x1a &&
        buffer[7] === 0x0a
      );
    case '.jpg':
    case '.jpeg':
      return (
        buffer.length >= 3 &&
        buffer[0] === 0xff &&
        buffer[1] === 0xd8 &&
        buffer[2] === 0xff
      );
    case '.webp':
      return (
        buffer.length >= 12 &&
        buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buffer.subarray(8, 12).toString('ascii') === 'WEBP'
      );
    case '.mp4':
      return buffer.length >= 12 && buffer.subarray(4, 8).toString('ascii') === 'ftyp';
    case '.webm':
      return (
        buffer.length >= 4 &&
        buffer[0] === 0x1a &&
        buffer[1] === 0x45 &&
        buffer[2] === 0xdf &&
        buffer[3] === 0xa3
      );
    default:
      return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'صلاحيات غير كافية - يتطلب حساب الأدمن' }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'لم يتم تحديد أي ملف للرفع' }, { status: 400 });
    }

    const originalExt = path.extname(file.name || '').toLowerCase();
    const typeSpec = ALLOWED_UPLOAD_TYPES[originalExt];
    if (!originalExt || !typeSpec) {
      return NextResponse.json(
        {
          error: 'INVALID_FILE_TYPE',
          message: 'نوع الملف غير مسموح به. الأنواع المسموحة: pdf, png, jpg, jpeg, webp, mp4, webm',
        },
        { status: 400 }
      );
    }

    const declaredMime = (file.type || '').toLowerCase().trim();
    if (declaredMime && !typeSpec.allowedMimes.includes(declaredMime)) {
      return NextResponse.json(
        {
          error: 'INVALID_MIME_TYPE',
          message: 'نوع MIME المعلن لا يطابق امتداد الملف',
        },
        { status: 400 }
      );
    }

    const maxBytes = typeSpec.isVideo ? MAX_VIDEO_BYTES : MAX_DOCUMENT_IMAGE_BYTES;
    if (file.size <= 0) {
      return NextResponse.json(
        { error: 'EMPTY_FILE', message: 'الملف فارغ' },
        { status: 400 }
      );
    }
    if (file.size > maxBytes) {
      return NextResponse.json(
        {
          error: 'FILE_TOO_LARGE',
          message: `حجم الملف يتجاوز الحد الأقصى المسموح (${typeSpec.isVideo ? '100 MB' : '10 MB'})`,
        },
        { status: 413 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (buffer.length === 0 || buffer.length > maxBytes) {
      return NextResponse.json(
        { error: 'FILE_TOO_LARGE', message: 'حجم الملف غير صالح' },
        { status: 413 }
      );
    }

    if (!verifyFileMagicBytes(buffer, originalExt)) {
      return NextResponse.json(
        {
          error: 'INVALID_FILE_SIGNATURE',
          message: 'محتوى الملف لا يطابق الامتداد المعلن',
        },
        { status: 400 }
      );
    }

    const isVideo = typeSpec.isVideo;
    const subDir = isVideo ? 'videos' : 'attachments';
    const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads', subDir);

    // Sanitize filename strictly
    const safeBaseName =
      path
        .basename(file.name, originalExt)
        .replace(/[^a-zA-Z0-9_\-]/g, '_')
        .slice(0, 50) || 'file';

    const uniqueFileName = `${Date.now()}_${safeBaseName}${originalExt}`;
    const destinationPath = path.resolve(uploadsDir, uniqueFileName);
    if (!destinationPath.startsWith(uploadsDir + path.sep)) {
      return NextResponse.json({ error: 'INVALID_PATH' }, { status: 400 });
    }

    // 1. Write to local storage for instant streaming & fallback (safe on Vercel EROFS)
    try {
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }
      fs.writeFileSync(destinationPath, buffer);
    } catch (localWriteErr) {
      console.warn('Local disk upload write skipped (Serverless / Vercel EROFS):', localWriteErr);
    }
    const localDynamicUrl = `/uploads/${subDir}/${uniqueFileName}`;

    // 2. Upload to Supabase Storage Bucket ('videos' or 'attachments')
    let supabasePublicUrl: string | null = null;
    if (isSupabaseServerConfigured && supabaseAdmin) {
      try {
        const { error: sbErr } = await supabaseAdmin.storage
          .from(subDir)
          .upload(uniqueFileName, buffer, {
            contentType: typeSpec.mime,
            upsert: true,
          });

        if (!sbErr) {
          const { data: pubData } = supabaseAdmin.storage
            .from(subDir)
            .getPublicUrl(uniqueFileName);
          if (pubData?.publicUrl) {
            supabasePublicUrl = pubData.publicUrl;
          }
        } else {
          console.warn('Supabase storage upload notice:', sbErr.message);
        }
      } catch (sbEx: any) {
        console.warn('Supabase storage exception:', sbEx.message);
      }
    }

    // Format human-readable size
    const sizeInMB = (buffer.length / (1024 * 1024)).toFixed(2);
    const sizeFormatted = buffer.length > 1024 * 1024 ? `${sizeInMB} MB` : `${Math.ceil(buffer.length / 1024)} KB`;

    // Prioritize Supabase Public URL if uploaded, otherwise use local dynamic URL
    const finalUrl = supabasePublicUrl || localDynamicUrl;

    return NextResponse.json({
      success: true,
      message: 'تم رفع وتخزين الملف بنجاح!',
      url: finalUrl,
      localUrl: localDynamicUrl,
      supabaseUrl: supabasePublicUrl,
      fileName: file.name,
      storedName: uniqueFileName,
      size: sizeFormatted,
      type: typeSpec.mime,
      category: subDir,
      file: {
        url: finalUrl,
        size: sizeFormatted,
        name: file.name,
        storedName: uniqueFileName,
      },
    });
  } catch (error: any) {
    console.error('File upload error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء رفع الملف: ' + (error.message || 'خطأ غير معروف') },
      { status: 500 }
    );
  }
}
