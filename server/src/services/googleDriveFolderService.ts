/**
 * Google Drive Video Folder Integration Service
 * Manages dynamic synchronization with Google Drive folders:
 * 1. Wedding & Event Films: 1DWpN2HnX155PFo2Zoxgrn1e_8yJ6HEXS
 * 2. Delivery & Celebration Videos: 1JLwr-LaUbEsccKIT1oPqkKf17nFSmxoW
 * 3. Commercial & Brand Ads (UGC): 1Brfmpms9-o2eaWAk224acWya1TLu-DA4
 * 4. Instagram Reels & Shorts: 1Uhrhu-sHUBbmXd4fuUCkjgo7MY3Y26SZ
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
  aspectRatio: '9:16' | '16:9' | '1:1' | '4:5' | '2.39:1' | string;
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
export const DELIVERY_FOLDER_ID = '1JLwr-LaUbEsccKIT1oPqkKf17nFSmxoW';
export const COMMERCIAL_FOLDER_ID = '1Brfmpms9-o2eaWAk224acWya1TLu-DA4';
export const INSTAGRAM_FOLDER_ID = '1Uhrhu-sHUBbmXd4fuUCkjgo7MY3Y26SZ';
export const AI_VIDEO_FILE_ID = '1GGgxMJ0DLcq-wHRG8a-_Ow6Q10OnbxKz';
export const AI_VIDEO_FOLDER_ID = process.env.AI_VIDEO_FOLDER_ID || '1PMAAEnd7wQMxgz9z0odP3YJQo1vTBno2';

interface CacheEntry {
  timestamp: number;
  videos: DriveVideoItem[];
}

let cachedWeddingData: CacheEntry | null = null;
let cachedDeliveryData: CacheEntry | null = null;
let cachedCommercialData: CacheEntry | null = null;
let cachedInstagramData: CacheEntry | null = null;
let cachedAiData: CacheEntry | null = null;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes cache

function unescapeHex(str: string): string {
  return str.replace(/\\x([0-9A-Fa-f]{2})/g, (_, hex) => {
    return String.fromCharCode(parseInt(hex, 16));
  });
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

interface FolderConfig {
  folderId: string;
  categoryName: string;
  defaultTools: string[];
  cleanTitle: (filename: string, index: number, orientation: 'portrait' | 'landscape' | 'square') => string;
  getDescription: (title: string) => string;
}

const WEDDING_CONFIG: FolderConfig = {
  folderId: WEDDING_FOLDER_ID,
  categoryName: 'Wedding & Event Films',
  defaultTools: ['DaVinci Resolve', 'Premiere Pro', 'Sony FX3'],
  cleanTitle: (filename: string, index: number) => {
    const name = filename.replace(/\.(mp4|mov|mkv|m4v|avi|webm)$/i, '').trim();
    if (name.toLowerCase() === 'event shoot') {
      return `Event Shoot Reel — Master Cut 0${index + 1}`;
    }
    if (name.toLowerCase().includes('sai and tushar') || name.toLowerCase().includes('tushar and sai')) {
      return `Sai & Tushar Wedding Film — Part 0${index + 1}`;
    }
    if (name.toLowerCase().includes('small beginning')) {
      return 'The Grand Beginning — Cinematic Teaser';
    }
    return name
      .split(/[\s_-]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  },
  getDescription: (title: string) => 
    `Emotional narrative cinema and celebratory highlights for ${title}. Graded and timed with surgical pacing.`
};

const DELIVERY_CONFIG: FolderConfig = {
  folderId: DELIVERY_FOLDER_ID,
  categoryName: 'Delivery & Celebration Videos',
  defaultTools: ['Premiere Pro', 'After Effects', 'Sony A7S III'],
  cleanTitle: (filename: string, index: number, orientation: 'portrait' | 'landscape' | 'square') => {
    const rawClean = filename
      .replace(/\\/g, '')
      .replace(/\.(mp4|mov|mkv|m4v|avi|webm)$/i, '')
      .trim();
    const lower = rawClean.toLowerCase();

    if (lower === 'baby') {
      return 'Newborn & Baby Celebration Film';
    }
    if (lower === 'birthday') {
      return 'Milestone Birthday Celebration Reel';
    }
    if (lower.includes('couple wish')) {
      return 'Anniversary & Couple Wishes Celebration';
    }
    if (lower === 'car') {
      if (orientation === 'landscape') {
        return 'Automobile Delivery Showcase (Cinematic Wide)';
      }
      return `Luxury Vehicle Delivery — Cinematic Cut 0${index + 1}`;
    }

    return rawClean
      .split(/[\s_-]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  },
  getDescription: (title: string) =>
    `Milestone delivery and heartfelt celebration cut for ${title}. Dynamic pacing, seamless cuts, and vivid color styling.`
};

const COMMERCIAL_CONFIG: FolderConfig = {
  folderId: COMMERCIAL_FOLDER_ID,
  categoryName: 'Commercial & Brand Ads (UGC)',
  defaultTools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photoshop'],
  cleanTitle: (filename: string, index: number) => {
    const rawClean = filename
      .replace(/\\/g, '')
      .replace(/\.(mp4|mov|mkv|m4v|avi|webm)$/i, '')
      .trim();
    const lower = rawClean.toLowerCase();

    if (lower.includes('abdul')) {
      return 'Dr. Abdul Clinic — Brand Story & Medical UGC Ad';
    }
    if (lower.includes('sempal') || lower.includes('sample')) {
      return 'Surgical Pacing Brand Reel — Viral Hook Campaign';
    }
    if (lower.includes('20260302171343') || index === 1) {
      return 'Premium Brand Commercial — Direct Response Master 01';
    }
    if (lower.includes('20260307090204') || index === 2) {
      return 'High-Conversion E-Commerce Ad — Hook & Conversion 02';
    }
    if (lower.includes('20260307145317') || index === 3) {
      return 'Dynamic Product Showcase — UGC Kinetic Cut 03';
    }
    if (lower.includes('wa0017') || index === 5) {
      return 'Direct-to-Consumer UGC Ad — Lifestyle & Product Story';
    }

    return rawClean
      .split(/[\s_-]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  },
  getDescription: (title: string) =>
    `High-converting UGC & brand ad for ${title}. Engineered with retention hooks, velocity pacing, sound design, and persuasive call-to-action.`
};

const INSTAGRAM_CONFIG: FolderConfig = {
  folderId: INSTAGRAM_FOLDER_ID,
  categoryName: 'Instagram Reels & Shorts',
  defaultTools: ['After Effects', 'Premiere Pro', 'CapCut Pro'],
  cleanTitle: (filename: string, index: number, orientation: 'portrait' | 'landscape' | 'square') => {
    const rawClean = filename
      .replace(/\\/g, '')
      .replace(/\.(mp4|mov|mkv|m4v|avi|webm)$/i, '')
      .trim();
    const lower = rawClean.toLowerCase();

    if (lower.startsWith('aqnv') || index === 0) {
      return 'Viral Aesthetic Reel — Kinetic Flow & Match Cuts';
    }
    if (lower.includes('travel')) {
      if (orientation === 'landscape') {
        return 'Cinematic Travel Odyssey — Widescreen Master (2:1)';
      }
      if (index === 1) {
        return 'Cinematic Travel Reel — Wanderlust Cut 01';
      }
      return 'Cinematic Travel Reel — Flow & Atmosphere Cut 02';
    }
    if (lower.includes('lv_') || index === 4) {
      return 'High-Energy Lifestyle Reel — Motion SFX Master';
    }

    return rawClean
      .split(/[\s_-]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  },
  getDescription: (title: string) =>
    `High-retention vertical short for ${title}. Engineered with instant 3-second hook rate, velocity curves, and sound design.`
};

const AI_CONFIG: FolderConfig = {
  folderId: AI_VIDEO_FOLDER_ID,
  categoryName: 'AI Video Production',
  defaultTools: ['Midjourney', 'Runway Gen-3', 'After Effects', 'Topaz AI'],
  cleanTitle: (filename: string, index: number, orientation: 'portrait' | 'landscape' | 'square') => {
    const rawClean = filename
      .replace(/\\/g, '')
      .replace(/\.(mp4|mov|mkv|m4v|avi|webm)$/i, '')
      .trim();
    const lower = rawClean.toLowerCase();

    if (lower.includes('whatsapp') || lower.includes('video')) {
      return `AI Motion Reel — Generative Master Cut 0${index + 1}`;
    }
    if (lower.includes('neural') || lower.includes('dsah')) {
      return 'Neural Cinema — Generative AI Motion Sequence';
    }

    return rawClean
      .split(/[\s_-]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  },
  getDescription: (title: string) =>
    `Next-generation AI generative video production and neural visual motion sequence for ${title}. Crafted with prompt-to-motion transitions, character consistency, and visual VFX.`
};

/**
 * Core engine to fetch and parse any public Google Drive folder
 */
async function fetchFolderVideos(config: FolderConfig): Promise<DriveVideoItem[]> {
  const folderUrl = `https://drive.google.com/drive/folders/${config.folderId}`;

  try {
    const res = await fetch(folderUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9'
      },
      signal: AbortSignal.timeout(6000)
    });

    if (!res.ok) {
      throw new Error(`Google Drive returned status ${res.status}`);
    }

    const html = await res.text();
    const match = html.match(/window\['_DRIVE_ivd'\]\s*=\s*'([^']+)'/);

    if (!match || !match[1]) {
      console.warn(`Could not locate _DRIVE_ivd in Google Drive folder HTML for ${config.categoryName}`);
      return [];
    }

    const unescaped = unescapeHex(match[1]);
    const parsed = JSON.parse(unescaped);
    const rawFiles: any[] = parsed[0] || [];

    const videoEntries = rawFiles.filter((f: any) => {
      const mime = f[3] || '';
      const name = f[2] || '';
      return mime.startsWith('video/') || /\.(mp4|mov|mkv|m4v|webm)$/i.test(name);
    });

    // Process each video entry and detect aspect ratios
    const processedVideos: DriveVideoItem[] = await Promise.all(
      videoEntries.map(async (f: any, idx: number) => {
        const id = f[0];
        const rawFilename = f[2] || `video_${idx + 1}.mp4`;
        const filename = rawFilename.replace(/\\/g, '');
        const sizeBytes = Number(f[13]) || 0;
        const modifiedTime = Number(f[10]) || Date.now();
        const sizeMB = (sizeBytes / (1024 * 1024)).toFixed(2);

        const thumbnailUrl = `https://lh3.googleusercontent.com/d/${id}=w1280`;

        // Default dimensions
        let width = 720;
        let height = 1280;
        let aspectRatio: DriveVideoItem['aspectRatio'] = '9:16';
        let orientation: DriveVideoItem['orientation'] = 'portrait';

        // Probe JPEG thumbnail header for true pixel dimensions (timeout after 2s)
        try {
          const thumbRes = await fetch(thumbnailUrl, {
            headers: { 'User-Agent': 'Mozilla/5.0' },
            signal: AbortSignal.timeout(2000)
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
              } else if (ratio >= 1.9 && ratio <= 2.0) {
                aspectRatio = '2:1';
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

        const title = config.cleanTitle(filename, idx, orientation);
        const description = config.getDescription(title);

        const tagMap: Record<string, string> = {
          'Wedding & Event Films': 'Wedding Film',
          'Delivery & Celebration Videos': 'Celebration Reel',
          'Commercial & Brand Ads (UGC)': 'UGC Ad Creative',
          'Instagram Reels & Shorts': 'Viral Short',
          'AI Video Production': 'AI Generative Motion'
        };

        return {
          id: `gdrive-${id}`,
          fileId: id,
          fileIds: [id],
          title,
          filename,
          category: config.categoryName,
          primaryCategory: config.categoryName,
          description,
          thumbnail: thumbnailUrl,
          videoUrl: `https://drive.google.com/file/d/${id}/view`,
          streamUrl: `/api/drive/stream/${id}`,
          duration: orientation === 'portrait' ? '0:30' : '1:00',
          aspectRatio,
          width,
          height,
          orientation,
          tools: config.defaultTools,
          tags: [
            tagMap[config.categoryName] || 'Video Creative',
            orientation === 'portrait' ? '9:16 Reel' : '16:9 Master',
            width >= 1080 ? '4K 60FPS' : '1080p HD'
          ],
          fps: '60 FPS',
          resolution: width >= 1080 ? '4K UHD' : '1080p HD',
          sizeBytes,
          sizeMB,
          modifiedTime,
          source: 'google-drive-folder' as const
        };
      })
    );

    console.log(`🎬 Google Drive: Loaded ${processedVideos.length} videos from folder ${config.folderId} (${config.categoryName})`);
    return processedVideos;
  } catch (err: any) {
    console.error(`Error in fetchFolderVideos for ${config.categoryName}:`, err.message);
    return [];
  }
}

/**
 * Fetch and parse Wedding & Event Films videos
 */
export async function getWeddingFolderVideos(forceRefresh = false): Promise<DriveVideoItem[]> {
  const now = Date.now();
  if (!forceRefresh && cachedWeddingData && now - cachedWeddingData.timestamp < CACHE_TTL_MS) {
    return cachedWeddingData.videos;
  }

  const videos = await fetchFolderVideos(WEDDING_CONFIG);
  if (videos.length > 0 || !cachedWeddingData) {
    cachedWeddingData = {
      timestamp: now,
      videos
    };
  }
  return cachedWeddingData ? cachedWeddingData.videos : [];
}

/**
 * Fetch and parse Delivery & Celebration Videos
 */
export async function getDeliveryFolderVideos(forceRefresh = false): Promise<DriveVideoItem[]> {
  const now = Date.now();
  if (!forceRefresh && cachedDeliveryData && now - cachedDeliveryData.timestamp < CACHE_TTL_MS) {
    return cachedDeliveryData.videos;
  }

  const videos = await fetchFolderVideos(DELIVERY_CONFIG);
  if (videos.length > 0 || !cachedDeliveryData) {
    cachedDeliveryData = {
      timestamp: now,
      videos
    };
  }
  return cachedDeliveryData ? cachedDeliveryData.videos : [];
}

/**
 * Fetch and parse Commercial & Brand Ads (UGC) Videos
 */
export async function getCommercialFolderVideos(forceRefresh = false): Promise<DriveVideoItem[]> {
  const now = Date.now();
  if (!forceRefresh && cachedCommercialData && now - cachedCommercialData.timestamp < CACHE_TTL_MS) {
    return cachedCommercialData.videos;
  }

  const videos = await fetchFolderVideos(COMMERCIAL_CONFIG);
  if (videos.length > 0 || !cachedCommercialData) {
    cachedCommercialData = {
      timestamp: now,
      videos
    };
  }
  return cachedCommercialData ? cachedCommercialData.videos : [];
}

/**
 * Fetch and parse Instagram Reels & Shorts Videos
 */
export async function getInstagramFolderVideos(forceRefresh = false): Promise<DriveVideoItem[]> {
  const now = Date.now();
  if (!forceRefresh && cachedInstagramData && now - cachedInstagramData.timestamp < CACHE_TTL_MS) {
    return cachedInstagramData.videos;
  }

  const videos = await fetchFolderVideos(INSTAGRAM_CONFIG);
  if (videos.length > 0 || !cachedInstagramData) {
    cachedInstagramData = {
      timestamp: now,
      videos
    };
  }
  return cachedInstagramData ? cachedInstagramData.videos : [];
}

/**
 * Fetch and parse AI Video Production videos
 * Supports individual Google Drive file IDs and/or dedicated folder ID
 */
export async function getAiFolderVideos(forceRefresh = false): Promise<DriveVideoItem[]> {
  const now = Date.now();
  if (!forceRefresh && cachedAiData && now - cachedAiData.timestamp < CACHE_TTL_MS) {
    return cachedAiData.videos;
  }

  const aiVideos: DriveVideoItem[] = [];

  // 1. If AI_VIDEO_FOLDER_ID is provided, fetch dynamic videos from folder
  if (AI_VIDEO_FOLDER_ID) {
    try {
      const folderVideos = await fetchFolderVideos(AI_CONFIG);
      aiVideos.push(...folderVideos);
    } catch (e) {
      console.warn('Could not load AI video folder:', e);
    }
  }

  // 2. Load dedicated file: 1GGgxMJ0DLcq-wHRG8a-_Ow6Q10OnbxKz
  const defaultFileId = AI_VIDEO_FILE_ID;
  if (!aiVideos.some(v => v.fileId === defaultFileId)) {
    const thumbnailUrl = `https://lh3.googleusercontent.com/d/${defaultFileId}=w1280`;
    let width = 1080;
    let height = 1920;
    let aspectRatio: DriveVideoItem['aspectRatio'] = '9:16';
    let orientation: DriveVideoItem['orientation'] = 'portrait';

    try {
      const thumbRes = await fetch(thumbnailUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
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
    } catch (e) {}

    aiVideos.unshift({
      id: `gdrive-${defaultFileId}`,
      fileId: defaultFileId,
      fileIds: [defaultFileId],
      title: 'Neural Cinema — Generative AI Motion Sequence',
      filename: '1_DSAH.mp4',
      category: 'AI Video Production',
      primaryCategory: 'AI Video Production',
      description: 'Futuristic generative video production with neural visual effects, AI character animation, prompt-to-motion transitions, and synthetic visual design.',
      thumbnail: thumbnailUrl,
      videoUrl: `https://drive.google.com/file/d/${defaultFileId}/view`,
      streamUrl: `/api/drive/stream/${defaultFileId}`,
      duration: '0:45',
      aspectRatio,
      width,
      height,
      orientation,
      tools: ['Midjourney', 'Runway Gen-3', 'After Effects', 'Topaz Video AI'],
      tags: ['AI Video Production', 'Generative Motion', 'Runway Gen-3', '9:16 Reel', '4K UHD'],
      fps: '60 FPS',
      resolution: width >= 1080 ? '4K UHD' : '1080p HD',
      sizeBytes: 196376743,
      sizeMB: '187.28',
      modifiedTime: Date.now(),
      source: 'google-drive-folder' as const
    });
  }

  cachedAiData = {
    timestamp: now,
    videos: aiVideos
  };

  return aiVideos;
}

/**
 * Get all connected Google Drive videos combined
 */
export async function getAllDriveFolderVideos(forceRefresh = false): Promise<DriveVideoItem[]> {
  const [wedding, delivery, commercial, instagram, ai] = await Promise.all([
    getWeddingFolderVideos(forceRefresh),
    getDeliveryFolderVideos(forceRefresh),
    getCommercialFolderVideos(forceRefresh),
    getInstagramFolderVideos(forceRefresh),
    getAiFolderVideos(forceRefresh)
  ]);
  return [...wedding, ...delivery, ...commercial, ...instagram, ...ai];
}
