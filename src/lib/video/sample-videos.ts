import { Video } from '../types';
import rawVideos from './videos-data.json';

/**
 * 56 High-Yield Comprehensive Medical Video Lectures & Clinical Materials
 * Complete with lecture notes, timestamps, study attachments, and quick recall MCQs.
 * 100% pure data with ZERO node/dotenv/fs imports for safe client & server bundling.
 */
export const placeholderVideos: Video[] = rawVideos as unknown as Video[];
