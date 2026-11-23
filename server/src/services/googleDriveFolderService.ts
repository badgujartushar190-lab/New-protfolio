/**
 * Google Drive Wedding & Event Video Folder Integration Service
 * Folder: https://drive.google.com/drive/folders/1DWpN2HnX155PFo2Zoxgrn1e_8yJ6HEXS
 */

export interface DriveVideoItem {
  id: string;
  title: string;
  filename: string;
  category: string;
  primaryCategory: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  streamUrl: string;
  fileId: string;
  fileIds: string[];
  duration: string;
  aspectRatio: '9:16' | '16:9' | '1:1' | '4:5' | '2.39:1';
  width: number;
  height: number;
  orientation: 'portrait' | 'landscape' | 'square';
  tools: string[];
  tags: string[];
  fps: string;
  resolution: string;
  sizeBytes: number;
  sizeMB: string;
  modifiedTime: number;
  source: 'google-drive-folder';
}

export const WEDDING_FOLDER_ID = '1DWpN2HnX155PFo2Zoxgrn1e_8yJ6HEXS';

interface CacheEntry {
  timestamp: number;
  videos: DriveVideoItem[];
}

let cachedData: CacheEntry | null = null;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes cache

function unescapeHex(str: string): string {
  return str.replace(/\\x([0-9A-Fa-f]{2})/g, (_, hex) => {
    return String.fromCharCode(parseInt(hex, 16));
  });
}

function cleanVideoTitle(filename: string, index: number): string {
  let name = filename.replace(/\.(mp4|mov|mkv|m4v|avi|webm)$/i, '').trim();

  // Custom polish for Tushar's real wedding & event cuts
  if (name.toLowerCase() === 'event shoot') {
    return `Event Shoot Reel — Master Cut 0${index + 1}`;
  }
  if (name.toLowerCase().includes('sai and tushar') || name.toLowerCase().includes('tushar and sai')) {
    return `Sai & Tushar Wedding Film — Part 0${index + 1}`;
  }
  if (name.toLowerCase().includes('small beginning')) {
    return 'The Grand Beginning — Cinematic Teaser';
  }

  // Capitalize title
  return name
    .split(/[\s_-]+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function getJpegDimensions(buffer: Buffer): { width: number; height: number } | null {
  if (buffer.length < 4 || buffer[0] !== 0xFF || buffer[1] !== 0xD8) return null;
  let i = 2;
  while (i < buffer.length - 8) {
    if (buffer[i] !== 0xFF) {
      i++;
      continue;
    }
    const marker = buffer[i + 1];
    // Baseline SOF0 (0xC0) or Progressive SOF2 (0xC2)
    if (marker === 0xC0 || marker === 0xC2) {
      const height = buffer.readUInt16BE(i + 5);
      const width = buffer.readUInt16BE(i + 7);
      return { width, height };
    }
    const len = buffer.readUInt16BE(i + 2);
    i += 2 + len;
  }
  return null;
}

/**
 * Fetch and parse all videos from the public Google Drive folder
 */
export async function getWeddingFolderVideos(forceRefresh = false): Promise<DriveVideoItem[]> {
  const now = Date.now();
  if (!forceRefresh && cachedData && now - cachedData.timestamp < CACHE_TTL_MS) {
    return cachedData.videos;
  }

  const folderUrl = `https://drive.google.com/drive/folders/${WEDDING_FOLDER_ID}`;

  try {
    const res = await fetch(folderUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9'
      }
    });

    if (!res.ok) {
      throw new Error(`Google Drive returned status ${res.status}`);
    }

    const html = await res.text();
    const match = html.match(/window\['_DRIVE_ivd'\]\s*=\s*'([^']+)'/);

    if (!match || !match[1]) {
      console.warn('Could not locate _DRIVE_ivd in Google Drive folder HTML.');
      return cachedData ? cachedData.videos : [];
    }

    const unescaped = unescapeHex(match[1]);
    const parsed = JSON.parse(unescaped);
    const rawFiles: any[] = parsed[0] || [];

    const videoEntries = rawFiles.filter((f: any) => {
      const mime = f[3] || '';
      const name = f[2] || '';
      return mime.startsWith('video/') || /\.(mp4|mov|mkv|m4v|webm)$/i.test(name);
    });

    // Process and detect aspect ratios
    const processedVideos: DriveVideoItem[] = await Promise.all(
      videoEntries.map(async (f: any, idx: number) => {
        const id = f[0];
        const filename = f[2] || `wedding_video_${idx + 1}.mp4`;
        const sizeBytes = Number(f[13]) || 0;
        const modifiedTime = Number(f[10]) || Date.now();
        const sizeMB = (sizeBytes / (1024 * 1024)).toFixed(2);
        const title = cleanVideoTitle(filename, idx);

        const thumbnailUrl = `https://drive.google.com/thumbnail?id=${id}&sz=w1280`;

        // Default aspect ratio for vertical reels
        let width = 720;
        let height = 1280;
        let aspectRatio: DriveVideoItem['aspectRatio'] = '9:16';
        let orientation: DriveVideoItem['orientation'] = 'portrait';

        // Probe JPEG thumbnail header for true dimensions
        try {
          const thumbRes = await fetch(thumbnailUrl, {
            headers: { 'User-Agent': 'Mozilla/5.0' }
          });
          if (thumbRes.ok) {
            const thumbBuf = Buffer.from(await thumbRes.arrayBuffer());
            const dims = getJpegDimensions(thumbBuf);
            if (dims && dims.width > 0 && dims.height > 0) {
              width = dims.width;
              height = dims.height;
              const ratio = width / height;

              if (ratio < 0.7) {
                aspectRatio = '9:16';
                orientation = 'portrait';
              } else if (ratio >= 0.7 && ratio < 0.9) {
                aspectRatio = '4:5';
                orientation = 'portrait';
              } else if (ratio >= 0.9 && ratio <= 1.1) {
                aspectRatio = '1:1';
                orientation = 'square';
              } else if (ratio > 2.0) {
                aspectRatio = '2.39:1';
                orientation = 'landscape';
              } else {
                aspectRatio = '16:9';
                orientation = 'landscape';
              }
            }
          }
        } catch (e) {
          // Keep defaults
        }

        return {
          id: `gdrive-${id}`,
          fileId: id,
          fileIds: [id],
          title,
          filename,
          category: 'Wedding & Event Films',
          primaryCategory: 'Wedding & Event Films',
          description: `Emotional narrative cinema and celebratory highlights for ${title}. Graded and timed with surgical pacing.`,
          thumbnail: thumbnailUrl,
          videoUrl: `https://drive.google.com/file/d/${id}/view`,
          streamUrl: `/api/drive/stream/${id}`,
          duration: '0:45',
          aspectRatio,
          width,
          height,
          orientation,
          tools: ['DaVinci Resolve', 'Premiere Pro', 'Sony FX3'],
          tags: ['Wedding Film', 'Event Shoot', '4K 60FPS', orientation === 'portrait' ? '9:16 Reel' : '16:9 Master'],
          fps: '60 FPS',
          resolution: width >= 1080 ? '4K UHD' : '1080p HD',
          sizeBytes,
          sizeMB,
          modifiedTime,
          source: 'google-drive-folder' as const
        };
      })
    );

    cachedData = {
      timestamp: now,
      videos: processedVideos
    };

    console.log(`🎬 Google Drive: Loaded ${processedVideos.length} Wedding & Event videos from folder ${WEDDING_FOLDER_ID}`);
    return processedVideos;
  } catch (err: any) {
    console.error('Error in getWeddingFolderVideos:', err.message);
    return cachedData ? cachedData.videos : [];
  }
}
