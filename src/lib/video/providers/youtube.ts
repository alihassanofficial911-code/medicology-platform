import { VideoProviderAdapter, EmbedOptions } from '../types';

/**
 * Known famous / test YouTube video IDs strictly forbidden in admin & production
 */
export const BANNED_TEST_VIDEO_IDS = new Set([
  'dQw4w9WgXcQ',
  'M7lc1UVf-VE',
  'jNQXAC9IVRw',
  '9bZkp7q19f0',
  'kJQP7kiw5Fk',
  'L_LUpnjgPso',
  'ZXsQAXx_ao0',
  'oHg5SJYRHA0',
  'y6120QOlsfU',
]);

/**
 * YouTube Provider Adapter
 * Strict 11-character video ID extractor, validator, and privacy-first embed URL builder
 * using youtube-nocookie.com
 */
export class YouTubeProviderAdapter implements VideoProviderAdapter {
  readonly provider = 'youtube' as const;
  readonly nameAr = 'يوتيوب (فيديوهات غير مدرجة)';
  readonly nameEn = 'YouTube (Unlisted Videos)';

  /**
   * Check if an ID belongs to a known public test or placeholder video
   */
  isBannedTestId(id: string): boolean {
    if (!id) return false;
    return BANNED_TEST_VIDEO_IDS.has(id.trim());
  }

  /**
   * Regex matching all known YouTube URL patterns or raw 11-char ID:
   * - https://www.youtube.com/watch?v=XXXXXXXXXXX
   * - https://m.youtube.com/watch?v=XXXXXXXXXXX
   * - https://youtu.be/XXXXXXXXXXX
   * - https://www.youtube.com/embed/XXXXXXXXXXX
   * - https://www.youtube-nocookie.com/embed/XXXXXXXXXXX
   * - https://www.youtube.com/shorts/XXXXXXXXXXX
   * - https://www.youtube.com/v/XXXXXXXXXXX
   * - Raw 11-character ID: [a-zA-Z0-9_-]{11}
   */
  extractVideoId(input: string): string | null {
    if (!input || typeof input !== 'string') return null;
    const clean = input.trim();

    // 1. Check if raw 11-char ID was passed directly
    if (/^[a-zA-Z0-9_-]{11}$/.test(clean)) {
      return clean;
    }

    // 2. youtu.be short links (e.g. https://youtu.be/XXXXXXXXXXX?t=10)
    const shortMatch = clean.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/i);
    if (shortMatch && shortMatch[1]) {
      return shortMatch[1];
    }

    // 3. /watch?v= pattern
    const watchMatch = clean.match(/[?&]v=([a-zA-Z0-9_-]{11})/i);
    if (watchMatch && watchMatch[1]) {
      return watchMatch[1];
    }

    // 4. /embed/, /shorts/, /v/ paths
    const pathMatch = clean.match(/(?:embed|shorts|v)\/([a-zA-Z0-9_-]{11})/i);
    if (pathMatch && pathMatch[1]) {
      return pathMatch[1];
    }

    // 5. Query parameter id= or video_id=
    const queryMatch = clean.match(/[?&](?:video_id|id)=([a-zA-Z0-9_-]{11})/i);
    if (queryMatch && queryMatch[1]) {
      return queryMatch[1];
    }

    return null;
  }

  /**
   * Strictly validates YouTube 11-character video ID syntax
   */
  isValidVideoId(id: string): boolean {
    if (!id || typeof id !== 'string') return false;
    return /^[a-zA-Z0-9_-]{11}$/.test(id.trim());
  }

  /**
   * Generates no-cookie privacy-compliant embed URL
   * Note: In production client, YouTube IFrame Player API is used directly
   * with host 'https://www.youtube-nocookie.com'. This helper provides
   * the exact iframe src when an iframe is directly rendered (e.g. in Admin preview).
   */
  getEmbedUrl(videoId: string, options: EmbedOptions = {}): string {
    const validId = this.extractVideoId(videoId);
    if (!validId) {
      throw new Error(`معرّف يوتيوب غير صالح: "${videoId}"`);
    }

    const params = new URLSearchParams();
    params.set('playsinline', options.playsinline !== false ? '1' : '0');
    params.set('rel', options.rel !== undefined ? String(options.rel) : '0');
    params.set('modestbranding', options.modestbranding !== undefined ? String(options.modestbranding) : '1');
    params.set('enablejsapi', options.enableJsApi !== false ? '1' : '0');
    params.set('cc_lang_pref', options.ccLangPref || 'ar');
    if (options.ccLoadPolicy !== undefined) {
      params.set('cc_load_policy', String(options.ccLoadPolicy));
    }
    if (options.origin) {
      params.set('origin', options.origin);
    }
    if (options.startSeconds && options.startSeconds > 0) {
      params.set('start', String(Math.floor(options.startSeconds)));
    }
    if (options.autoplay) {
      params.set('autoplay', '1');
    }

    return `https://www.youtube-nocookie.com/embed/${validId}?${params.toString()}`;
  }

  /**
   * Returns YouTube thumbnail URL (Internal / Admin only.
   * Student-facing UI should use custom thumbnails or SVG to avoid ID leak to non-subscribers).
   */
  getThumbnailUrl(videoId: string): string | null {
    const validId = this.extractVideoId(videoId);
    if (!validId) return null;
    return `https://i.ytimg.com/vi/${validId}/hqdefault.jpg`;
  }
}

export const youtubeProvider = new YouTubeProviderAdapter();
