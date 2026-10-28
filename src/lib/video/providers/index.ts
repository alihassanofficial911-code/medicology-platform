import { SupportedVideoProvider, VideoProviderAdapter } from '../types';
import { youtubeProvider, YouTubeProviderAdapter } from './youtube';

export * from '../types';
export { youtubeProvider, YouTubeProviderAdapter };

/**
 * Bunny.net Stream Video Adapter Stub
 * Demonstrates architectural readiness to swap out YouTube with Bunny Stream
 */
class BunnyStreamProviderAdapter implements VideoProviderAdapter {
  readonly provider = 'bunny' as const;
  readonly nameAr = 'باني ستريم (Bunny Stream)';
  readonly nameEn = 'Bunny Stream';

  extractVideoId(input: string): string | null {
    if (!input) return null;
    const clean = input.trim();
    // Bunny Stream video IDs are UUIDs
    const uuidMatch = clean.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
    return uuidMatch ? uuidMatch[0] : null;
  }

  isValidVideoId(id: string): boolean {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id?.trim() || '');
  }

  getEmbedUrl(videoId: string): string {
    const libraryId = process.env.BUNNY_LIBRARY_ID || '12345';
    return `https://iframe.mediadelivery.net/embed/${libraryId}/${videoId}`;
  }
}

/**
 * Cloudflare Stream Video Adapter Stub
 * Demonstrates architectural readiness to swap out YouTube with Cloudflare Stream
 */
class CloudflareStreamProviderAdapter implements VideoProviderAdapter {
  readonly provider = 'cloudflare' as const;
  readonly nameAr = 'كلاودفلير ستريم (Cloudflare Stream)';
  readonly nameEn = 'Cloudflare Stream';

  extractVideoId(input: string): string | null {
    if (!input) return null;
    const clean = input.trim();
    // Cloudflare Stream IDs are 32 hex chars
    const cfMatch = clean.match(/[0-9a-f]{32}/i);
    return cfMatch ? cfMatch[0] : null;
  }

  isValidVideoId(id: string): boolean {
    return /^[0-9a-f]{32}$/i.test(id?.trim() || '');
  }

  getEmbedUrl(videoId: string): string {
    return `https://iframe.videodelivery.net/${videoId}`;
  }
}

class DirectFileProviderAdapter implements VideoProviderAdapter {
  readonly provider = 'file' as const;
  readonly nameAr = 'ملف فيديو مرفوع (MP4/WebM)';
  readonly nameEn = 'Uploaded Video File';

  extractVideoId(input: string): string | null {
    if (!input) return null;
    return input.trim();
  }

  isValidVideoId(id: string): boolean {
    return Boolean(id && id.trim().length > 0);
  }

  getEmbedUrl(videoId: string): string {
    return videoId;
  }
}

class DirectUrlProviderAdapter implements VideoProviderAdapter {
  readonly provider = 'url' as const;
  readonly nameAr = 'رابط فيديو مباشر';
  readonly nameEn = 'Direct Video URL';

  extractVideoId(input: string): string | null {
    if (!input) return null;
    return input.trim();
  }

  isValidVideoId(id: string): boolean {
    return Boolean(id && id.trim().length > 0);
  }

  getEmbedUrl(videoId: string): string {
    return videoId;
  }
}

class InteractiveProviderAdapter implements VideoProviderAdapter {
  readonly provider = 'interactive' as const;
  readonly nameAr = 'المشغل التفاعلي المدمج (الشرائح السريرية)';
  readonly nameEn = 'Interactive Clinical Slides';

  extractVideoId(input: string): string | null {
    return input ? input.trim() : 'interactive_slides';
  }

  isValidVideoId(id: string): boolean {
    return true;
  }

  getEmbedUrl(videoId: string): string {
    return '#interactive';
  }
}

const fileAdapter = new DirectFileProviderAdapter();
const urlAdapter = new DirectUrlProviderAdapter();
const interactiveAdapter = new InteractiveProviderAdapter();

const providers: Record<SupportedVideoProvider, VideoProviderAdapter> = {
  youtube: youtubeProvider,
  bunny: new BunnyStreamProviderAdapter(),
  cloudflare: new CloudflareStreamProviderAdapter(),
  file: fileAdapter,
  url: urlAdapter,
  interactive: interactiveAdapter,
  html5: fileAdapter,
};

/**
 * Get provider adapter by name
 */
export function getVideoProvider(provider: SupportedVideoProvider = 'youtube'): VideoProviderAdapter {
  const adapter = providers[provider];
  if (!adapter) {
    return interactiveAdapter;
  }
  return adapter;
}

export const supportedProviders: { id: SupportedVideoProvider; labelAr: string; labelEn: string }[] = [
  { id: 'interactive', labelAr: '📑 المشغل التفاعلي المدمج (الشرائح السريرية)', labelEn: 'Interactive Clinical Slides' },
  { id: 'file', labelAr: '📁 ملف فيديو مرفوع من الجهاز (MP4/WebM)', labelEn: 'Uploaded Local Video' },
  { id: 'url', labelAr: '🔗 رابط فيديو مباشر أو خارجي', labelEn: 'Direct Video URL' },
  { id: 'youtube', labelAr: '📺 YouTube (فيديوهات غير مدرجة)', labelEn: 'YouTube (Unlisted)' },
  { id: 'bunny', labelAr: 'Bunny Stream (تخزين سحابي)', labelEn: 'Bunny Stream' },
  { id: 'cloudflare', labelAr: 'Cloudflare Stream (بث محمي)', labelEn: 'Cloudflare Stream' },
];
