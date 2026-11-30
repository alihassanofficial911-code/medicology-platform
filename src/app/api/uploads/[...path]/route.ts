import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const UPLOADS_ROOT = path.resolve(process.cwd(), 'public', 'uploads');

const ALLOWED_MIME_TYPES: Record<string, string> = {
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.ogg': 'video/ogg',
  '.mov': 'video/quicktime',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

export async function GET(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  try {
    const pathSegments = params.path || [];
    if (!Array.isArray(pathSegments) || pathSegments.length === 0) {
      return new NextResponse('File not found', { status: 404 });
    }

    const cleanSegments: string[] = [];
    for (const rawSeg of pathSegments) {
      if (typeof rawSeg !== 'string') {
        return new NextResponse('Invalid path', { status: 400 });
      }
      let decodedSeg: string;
      try {
        decodedSeg = decodeURIComponent(rawSeg);
      } catch {
        return new NextResponse('Invalid path encoding', { status: 400 });
      }
      for (const candidate of [rawSeg, decodedSeg]) {
        if (
          !candidate ||
          candidate === '.' ||
          candidate === '..' ||
          candidate.includes('..') ||
          candidate.includes('/') ||
          candidate.includes('\\') ||
          candidate.includes('\0')
        ) {
          return new NextResponse('Invalid path', { status: 400 });
        }
      }
      cleanSegments.push(decodedSeg);
    }

    const resolvedPath = path.resolve(UPLOADS_ROOT, ...cleanSegments);
    const rel = path.relative(UPLOADS_ROOT, resolvedPath);
    if (
      !resolvedPath.startsWith(UPLOADS_ROOT + path.sep) ||
      !rel ||
      rel.startsWith('..') ||
      path.isAbsolute(rel)
    ) {
      return new NextResponse('Forbidden', { status: 403 });
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = ALLOWED_MIME_TYPES[ext];
    if (!contentType) {
      return new NextResponse('Forbidden file type', {
        status: 403,
        headers: { 'X-Content-Type-Options': 'nosniff' },
      });
    }

    if (!fs.existsSync(resolvedPath)) {
      return new NextResponse('File not found', { status: 404 });
    }

    if (fs.existsSync(UPLOADS_ROOT)) {
      const realRoot = fs.realpathSync(UPLOADS_ROOT);
      const realFile = fs.realpathSync(resolvedPath);
      if (!realFile.startsWith(realRoot + path.sep)) {
        return new NextResponse('Forbidden', { status: 403 });
      }
    }

    const stat = fs.statSync(resolvedPath);
    if (!stat.isFile()) {
      return new NextResponse('File not found', { status: 404 });
    }

    const fileSize = stat.size;
    const isMediaOrImage = contentType.startsWith('image/') || contentType.startsWith('video/');
    const safeFilename = path.basename(resolvedPath).replace(/[^a-zA-Z0-9._-]/g, '_');
    const securityHeaders: Record<string, string> = {
      'X-Content-Type-Options': 'nosniff',
      ...(isMediaOrImage
        ? {}
        : {
            'Content-Disposition': `attachment; filename="${safeFilename}"`,
            'Content-Security-Policy': "default-src 'none'; sandbox",
          }),
    };

    const rangeHeader = request.headers.get('range');

    // Handle HTTP Range Requests (Essential for HTML5 Video playback, seeking & streaming)
    if (rangeHeader && rangeHeader.startsWith('bytes=')) {
      const parts = rangeHeader.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

      if (
        !Number.isInteger(start) ||
        !Number.isInteger(end) ||
        start < 0 ||
        start >= fileSize ||
        end >= fileSize ||
        start > end
      ) {
        return new NextResponse('Requested range not satisfiable', {
          status: 416,
          headers: {
            'Content-Range': `bytes */${fileSize}`,
            'X-Content-Type-Options': 'nosniff',
          },
        });
      }

      const chunkSize = end - start + 1;
      const fileStream = fs.createReadStream(resolvedPath, { start, end });

      const stream = new ReadableStream({
        start(controller) {
          fileStream.on('data', (chunk) => controller.enqueue(chunk));
          fileStream.on('end', () => controller.close());
          fileStream.on('error', (err) => controller.error(err));
        },
      });

      return new NextResponse(stream as any, {
        status: 206,
        headers: {
          'Content-Range': `bytes ${start}-${end}/${fileSize}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': chunkSize.toString(),
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=31536000, immutable',
          ...securityHeaders,
        },
      });
    }

    const fileStream = fs.createReadStream(resolvedPath);
    const stream = new ReadableStream({
      start(controller) {
        fileStream.on('data', (chunk) => controller.enqueue(chunk));
        fileStream.on('end', () => controller.close());
        fileStream.on('error', (err) => controller.error(err));
      },
    });

    return new NextResponse(stream as any, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': fileSize.toString(),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=31536000, immutable',
        ...securityHeaders,
      },
    });
  } catch (error: any) {
    console.error('Error streaming uploaded file:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
