// ============================================================================
// Medicology — Zero-Dependency Client-Side Automatic Image Compression
// Uses browser-native createImageBitmap (with HTMLImageElement fallback) + Canvas
// Compresses camera photos (6-12 MB) into crisp WebP (or JPEG fallback) ~150-350 KB
// while preserving text/number legibility for IDs, receipts, and clinical slides.
// ============================================================================

export interface CompressImageOptions {
  /** Max width or height in pixels (default: 1600) */
  maxDimension?: number;
  /** Output encoding quality 0..1 (default: 0.82) */
  quality?: number;
  /** Skip re-encoding if file is already below this size and within maxDimension (default: 200 KB) */
  skipBelowBytes?: number;
  /** Maximum raw input file size accepted before compression (default: 15 MB) */
  maxInputBytes?: number;
  /** Maximum output file size allowed after compression (default: 5 MB) */
  maxOutputBytes?: number;
}

export interface CompressImageResult {
  file: File;
  originalSize: number;
  compressedSize: number;
  width: number;
  height: number;
  wasCompressed: boolean;
  mimeType: string;
}

export class ImageCompressionError extends Error {
  code: 'INVALID_TYPE' | 'INPUT_TOO_LARGE' | 'OUTPUT_TOO_LARGE' | 'DECODE_FAILED';
  messageAr: string;
  messageEn: string;

  constructor(
    code: 'INVALID_TYPE' | 'INPUT_TOO_LARGE' | 'OUTPUT_TOO_LARGE' | 'DECODE_FAILED',
    messageAr: string,
    messageEn: string
  ) {
    super(messageEn);
    this.name = 'ImageCompressionError';
    this.code = code;
    this.messageAr = messageAr;
    this.messageEn = messageEn;
  }
}

const DEFAULT_MAX_DIMENSION = 1600;
const DEFAULT_QUALITY = 0.82;
const DEFAULT_SKIP_BELOW_BYTES = 200 * 1024; // 200 KB
export const MAX_RAW_IMAGE_INPUT_BYTES = 15 * 1024 * 1024; // 15 MB raw camera input
export const MAX_UPLOAD_IMAGE_OUTPUT_BYTES = 5 * 1024 * 1024; // 5 MB server limit

const SAFE_SERVER_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const BLOCKED_IMAGE_MIMES = new Set(['image/svg+xml', 'image/gif', 'image/x-icon']);

export function isCompressibleImage(file: File): boolean {
  const mime = (file.type || '').toLowerCase();
  if (BLOCKED_IMAGE_MIMES.has(mime)) return false;
  if (mime.startsWith('image/')) return true;
  const ext = file.name.toLowerCase().split('.').pop() || '';
  return ['jpg', 'jpeg', 'png', 'webp', 'bmp', 'avif'].includes(ext);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

interface DecodedImage {
  source: CanvasImageSource;
  width: number;
  height: number;
  cleanup: () => void;
}

async function decodeImageSource(file: File): Promise<DecodedImage> {
  // Prefer createImageBitmap (respects EXIF orientation on modern browsers & Android Chrome)
  if (typeof window !== 'undefined' && typeof window.createImageBitmap === 'function') {
    try {
      const bitmap = await window.createImageBitmap(file);
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => {
          try {
            bitmap.close();
          } catch {
            // ignore
          }
        },
      };
    } catch {
      // Fall through to HTMLImageElement fallback
    }
  }

  // Fallback: HTMLImageElement via ObjectURL
  return new Promise<DecodedImage>((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      resolve({
        source: img,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        cleanup: () => URL.revokeObjectURL(objectUrl),
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(
        new ImageCompressionError(
          'DECODE_FAILED',
          'تعذّر قراءة الصورة. يرجى اختيار صورة صالحة بصيغة JPG أو PNG أو WEBP.',
          'Unable to decode image. Please select a valid JPG, PNG, or WEBP photo.'
        )
      );
    };
    img.src = objectUrl;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: 'image/webp' | 'image/jpeg',
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    try {
      canvas.toBlob((blob) => resolve(blob), mimeType, quality);
    } catch {
      resolve(null);
    }
  });
}

function replaceExtension(filename: string, ext: string): string {
  const cleaned = filename.replace(/\.[^/.]+$/, '').trim() || 'image';
  return `${cleaned}.${ext}`;
}

async function renderAndEncode(
  decoded: DecodedImage,
  maxDimension: number,
  quality: number
): Promise<{ blob: Blob; width: number; height: number; mimeType: 'image/webp' | 'image/jpeg' }> {
  let targetW = decoded.width;
  let targetH = decoded.height;

  if (targetW > maxDimension || targetH > maxDimension) {
    const ratio = Math.min(maxDimension / targetW, maxDimension / targetH);
    targetW = Math.max(1, Math.round(targetW * ratio));
    targetH = Math.max(1, Math.round(targetH * ratio));
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new ImageCompressionError(
      'DECODE_FAILED',
      'تعذّر تهيئة معالج ضغط الصور في المتصفح.',
      'Unable to initialize canvas image compressor.'
    );
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(decoded.source, 0, 0, targetW, targetH);

  // 1. Try WebP first (best quality-to-size ratio for text/numbers & clinical photos)
  const webpBlob = await canvasToBlob(canvas, 'image/webp', quality);
  if (webpBlob && webpBlob.type === 'image/webp' && webpBlob.size > 0) {
    return { blob: webpBlob, width: targetW, height: targetH, mimeType: 'image/webp' };
  }

  // 2. Fallback to JPEG if browser cannot encode WebP (fill white background for transparent PNGs)
  ctx.globalCompositeOperation = 'destination-over';
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, targetW, targetH);

  const jpegBlob = await canvasToBlob(canvas, 'image/jpeg', quality);
  if (jpegBlob && jpegBlob.size > 0) {
    return { blob: jpegBlob, width: targetW, height: targetH, mimeType: 'image/jpeg' };
  }

  throw new ImageCompressionError(
    'DECODE_FAILED',
    'تعذّر ضغط الصورة. يرجى المحاولة بصورة أخرى.',
    'Failed to compress image. Please try another photo.'
  );
}

/**
 * Automatically compresses a browser File image to WebP (with JPEG fallback)
 * up to 1600x1600px at quality 0.82. Skips unnecessary recompression if already
 * under 200 KB and within target dimensions.
 */
export async function compressImage(
  file: File,
  options: CompressImageOptions = {}
): Promise<CompressImageResult> {
  const maxDimension = options.maxDimension ?? DEFAULT_MAX_DIMENSION;
  const quality = options.quality ?? DEFAULT_QUALITY;
  const skipBelowBytes = options.skipBelowBytes ?? DEFAULT_SKIP_BELOW_BYTES;
  const maxInputBytes = options.maxInputBytes ?? MAX_RAW_IMAGE_INPUT_BYTES;
  const maxOutputBytes = options.maxOutputBytes ?? MAX_UPLOAD_IMAGE_OUTPUT_BYTES;

  const lowerMime = (file.type || '').toLowerCase();
  if (!isCompressibleImage(file)) {
    throw new ImageCompressionError(
      'INVALID_TYPE',
      'يرجى اختيار صورة صالحة بصيغة JPG أو PNG أو WEBP فقط.',
      'Please choose a valid JPG, PNG, or WEBP image.'
    );
  }

  if (file.size > maxInputBytes) {
    const maxMb = Math.round(maxInputBytes / (1024 * 1024));
    throw new ImageCompressionError(
      'INPUT_TOO_LARGE',
      `حجم الصورة كبير جداً (الحد الأقصى قبل الضغط هو ${maxMb} ميجابايت).`,
      `Image file is too large (maximum raw size before compression is ${maxMb} MB).`
    );
  }

  // SSR / non-browser safety fallback
  if (typeof document === 'undefined') {
    return {
      file,
      originalSize: file.size,
      compressedSize: file.size,
      width: 0,
      height: 0,
      wasCompressed: false,
      mimeType: lowerMime || 'image/jpeg',
    };
  }

  const decoded = await decodeImageSource(file);
  try {
    const { width, height } = decoded;
    const isAlreadySafeMime = SAFE_SERVER_IMAGE_MIMES.has(lowerMime);

    // Skip re-compression if already small (< 200 KB), within bounds, and server-compatible MIME
    if (
      isAlreadySafeMime &&
      file.size <= skipBelowBytes &&
      width <= maxDimension &&
      height <= maxDimension
    ) {
      return {
        file,
        originalSize: file.size,
        compressedSize: file.size,
        width,
        height,
        wasCompressed: false,
        mimeType: lowerMime,
      };
    }

    let encoded = await renderAndEncode(decoded, maxDimension, quality);

    // Adaptive second pass if output still exceeds server cap (rare ultra-dense PNG/noise images)
    if (encoded.blob.size > maxOutputBytes) {
      encoded = await renderAndEncode(
        decoded,
        Math.min(maxDimension, 1280),
        Math.min(quality, 0.68)
      );
    }

    if (encoded.blob.size > maxOutputBytes) {
      const maxOutMb = Math.round(maxOutputBytes / (1024 * 1024));
      throw new ImageCompressionError(
        'OUTPUT_TOO_LARGE',
        `تعذّر تقليل حجم الصورة لأقل من ${maxOutMb} ميجابايت. يرجى اختيار صورة أخرى.`,
        `Compressed image still exceeds ${maxOutMb} MB. Please choose a smaller photo.`
      );
    }

    // If re-encoding didn't save bytes and original is already compatible & under cap, keep original
    if (
      isAlreadySafeMime &&
      file.size <= maxOutputBytes &&
      width <= maxDimension &&
      height <= maxDimension &&
      encoded.blob.size >= file.size
    ) {
      return {
        file,
        originalSize: file.size,
        compressedSize: file.size,
        width,
        height,
        wasCompressed: false,
        mimeType: lowerMime,
      };
    }

    const ext = encoded.mimeType === 'image/webp' ? 'webp' : 'jpg';
    const compressedFile = new File(
      [encoded.blob],
      replaceExtension(file.name, ext),
      {
        type: encoded.mimeType,
        lastModified: Date.now(),
      }
    );

    return {
      file: compressedFile,
      originalSize: file.size,
      compressedSize: compressedFile.size,
      width: encoded.width,
      height: encoded.height,
      wasCompressed: true,
      mimeType: encoded.mimeType,
    };
  } finally {
    decoded.cleanup();
  }
}
