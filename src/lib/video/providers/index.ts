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

const providers: Record<SupportedVideoProvider, VideoProviderAdapter> = {
  youtube: youtubeProvider,
  bunny: new BunnyStreamProviderAdapter(),
  cloudflare: new CloudflareStreamProviderAdapter(),
};

/**
 * Get provider adapter by name
 */
export function getVideoProvider(provider: SupportedVideoProvider = 'youtube'): VideoProviderAdapter {
  const adapter = providers[provider];
  if (!adapter) {
    return youtubeProvider;
  }
  return adapter;
}

export const supportedProviders: { id: SupportedVideoProvider; labelAr: string; labelEn: string }[] = [
  { id: 'youtube', labelAr: 'YouTube (فيديوهات غير مدرجة)', labelEn: 'YouTube (Unlisted)' },
  { id: 'bunny', labelAr: 'Bunny Stream (تخزين سحابي محمي)', labelEn: 'Bunny Stream' },
  { id: 'cloudflare', labelAr: 'Cloudflare Stream (بث مباشر ومحمي)', labelEn: 'Cloudflare Stream' },
];
