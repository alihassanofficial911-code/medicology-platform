import { NextRequest, NextResponse } from 'next/server';
import { requireAdminRequest } from '@/lib/server/auth';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const adminAuth = await requireAdminRequest(request);
    if (!adminAuth) {
      return NextResponse.json({ error: 'صلاحيات غير كافية - يتطلب حساب الأدمن' }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const category = (formData.get('category') as string) || (formData.get('type') as string) || 'attachment';

    if (!file) {
      return NextResponse.json({ error: 'لم يتم تحديد أي ملف للرفع' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const isVideo = category === 'video' || file.type.startsWith('video/');
    const subDir = isVideo ? 'videos' : 'attachments';

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads', subDir);

    // Sanitize filename
    const originalExt = path.extname(file.name).toLowerCase() || (isVideo ? '.mp4' : '.pdf');
    const safeBaseName = path
      .basename(file.name, originalExt)
      .replace(/[^a-zA-Z0-9_\-\u0600-\u06FF]/g, '_')
      .slice(0, 50);

    const uniqueFileName = `${Date.now()}_${safeBaseName}${originalExt}`;
    const destinationPath = path.join(uploadsDir, uniqueFileName);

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
        const contentType = file.type || (isVideo ? 'video/mp4' : 'application/pdf');
        const { error: sbErr } = await supabaseAdmin.storage
          .from(subDir)
          .upload(uniqueFileName, buffer, {
            contentType,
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
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
    const sizeFormatted = file.size > 1024 * 1024 ? `${sizeInMB} MB` : `${Math.ceil(file.size / 1024)} KB`;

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
      type: file.type,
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
