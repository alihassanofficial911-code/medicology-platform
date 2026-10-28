// ============================================
// Multi-Provider Video Adapter Types
// Supports YouTube now, Swappable to Bunny/Cloudflare Stream
// ============================================

export type SupportedVideoProvider = 'youtube' | 'bunny' | 'cloudflare' | 'interactive' | 'file' | 'url' | 'html5';

export interface EmbedOptions {
  autoplay?: boolean;
  controls?: boolean;
  playsinline?: boolean;
  origin?: string;
  enableJsApi?: boolean;
  rel?: number;
  modestbranding?: number;
  ccLangPref?: string;
  ccLoadPolicy?: number;
  startSeconds?: number;
}

export interface VideoProviderAdapter {
  readonly provider: SupportedVideoProvider;
  readonly nameAr: string;
  readonly nameEn: string;

  /**
   * Extract video ID from any format (URL, short link, embed link, raw ID)
   */
  extractVideoId(input: string): string | null;

  /**
   * Validate whether the extracted ID strictly conforms to provider format
   */
  isValidVideoId(id: string): boolean;

  /**
   * Build clean, privacy-focused iframe embed URL (e.g. youtube-nocookie.com)
   */
  getEmbedUrl(videoId: string, options?: EmbedOptions): string;

  /**
   * Optional placeholder or standard thumbnail URL
   */
  getThumbnailUrl?(videoId: string): string | null;
}
