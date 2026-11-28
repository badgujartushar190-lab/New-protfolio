import { Request, Response } from 'express';
import { 
  getWeddingFolderVideos, 
  getDeliveryFolderVideos,
  getCommercialFolderVideos,
  getInstagramFolderVideos,
  getAiFolderVideos,
  WEDDING_FOLDER_ID,
  DELIVERY_FOLDER_ID,
  COMMERCIAL_FOLDER_ID,
  INSTAGRAM_FOLDER_ID,
  AI_VIDEO_FOLDER_ID
} from '../services/googleDriveFolderService';

/**
 * GET /api/drive/wedding-videos
 * Returns the list of video files from the Google Drive Wedding & Event folder
 */
export async function getWeddingVideosHandler(req: Request, res: Response) {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const videos = await getWeddingFolderVideos(forceRefresh);

    return res.json({
      success: true,
      count: videos.length,
      category: 'Wedding & Event Films',
      folderId: WEDDING_FOLDER_ID,
      data: videos
    });
  } catch (error: any) {
    console.error('getWeddingVideosHandler error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch wedding videos from Google Drive folder',
      error: error.message
    });
  }
}

/**
 * GET /api/drive/delivery-videos
 * Returns the list of video files from the Google Drive Delivery & Celebration folder
 */
export async function getDeliveryVideosHandler(req: Request, res: Response) {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const videos = await getDeliveryFolderVideos(forceRefresh);

    return res.json({
      success: true,
      count: videos.length,
      category: 'Delivery & Celebration Videos',
      folderId: DELIVERY_FOLDER_ID,
      data: videos
    });
  } catch (error: any) {
    console.error('getDeliveryVideosHandler error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch delivery videos from Google Drive folder',
      error: error.message
    });
  }
}

/**
 * GET /api/drive/commercial-videos
 * Returns the list of video files from the Google Drive Commercial & Brand Ads folder
 */
export async function getCommercialVideosHandler(req: Request, res: Response) {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const videos = await getCommercialFolderVideos(forceRefresh);

    return res.json({
      success: true,
      count: videos.length,
      category: 'Commercial & Brand Ads (UGC)',
      folderId: COMMERCIAL_FOLDER_ID,
      data: videos
    });
  } catch (error: any) {
    console.error('getCommercialVideosHandler error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch commercial ads videos from Google Drive folder',
      error: error.message
    });
  }
}

/**
 * GET /api/drive/instagram-videos
 * Returns the list of video files from the Google Drive Instagram Reels & Shorts folder
 */
export async function getInstagramVideosHandler(req: Request, res: Response) {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const videos = await getInstagramFolderVideos(forceRefresh);

    return res.json({
      success: true,
      count: videos.length,
      category: 'Instagram Reels & Shorts',
      folderId: INSTAGRAM_FOLDER_ID,
      data: videos
    });
  } catch (error: any) {
    console.error('getInstagramVideosHandler error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch Instagram reels videos from Google Drive folder',
      error: error.message
    });
  }
}

/**
 * GET /api/drive/ai-videos
 * Returns the list of video files from Google Drive for AI Video Production
 */
export async function getAiVideosHandler(req: Request, res: Response) {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const videos = await getAiFolderVideos(forceRefresh);

    return res.json({
      success: true,
      count: videos.length,
      category: 'AI Video Production',
      folderId: AI_VIDEO_FOLDER_ID,
      data: videos
    });
  } catch (error: any) {
    console.error('getAiVideosHandler error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch AI videos from Google Drive',
      error: error.message
    });
  }
}

/**
 * GET /api/drive/stream/:fileId
 * Streams video directly from Google Drive with HTTP Range support for seeking & buffering
 */
export async function streamVideoHandler(req: Request, res: Response) {
  const { fileId } = req.params;

  if (!fileId || !/^[a-zA-Z0-9_-]{20,}$/.test(fileId)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid Google Drive File ID'
    });
  }

  const range = req.headers.range;
  const driveUrl = `https://drive.usercontent.google.com/download?id=${fileId}&export=download&confirm=t`;

  const headers: Record<string, string> = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  };

  if (range) {
    headers['Range'] = range;
  }

  try {
    const upstreamRes = await fetch(driveUrl, { headers });

    if (!upstreamRes.ok && upstreamRes.status !== 206) {
      console.warn(`Upstream Google Drive stream returned status ${upstreamRes.status} for ${fileId}`);
      return res.status(upstreamRes.status).json({
        success: false,
        message: `Google Drive stream returned status ${upstreamRes.status}`,
        fileId
      });
    }

    const contentType = upstreamRes.headers.get('content-type') || 'video/mp4';
    const contentLength = upstreamRes.headers.get('content-length');
    const contentRange = upstreamRes.headers.get('content-range');
    const acceptRanges = upstreamRes.headers.get('accept-ranges') || 'bytes';

    res.status(upstreamRes.status);
    res.setHeader('Content-Type', contentType);
    res.setHeader('Accept-Ranges', acceptRanges);

    if (contentLength) {
      res.setHeader('Content-Length', contentLength);
    }
    if (contentRange) {
      res.setHeader('Content-Range', contentRange);
    }

    // Cache control for media streaming
    res.setHeader('Cache-Control', 'public, max-age=3600');

    if (!upstreamRes.body) {
      return res.end();
    }

    // Pipe upstream response stream to Express response
    const reader = upstreamRes.body.getReader();

    req.on('close', () => {
      reader.cancel().catch(() => {});
    });

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!res.write(value)) {
        await new Promise(resolve => res.once('drain', resolve));
      }
    }

    return res.end();
  } catch (err: any) {
    console.error(`Streaming error for fileId ${fileId}:`, err.message);
    if (!res.headersSent) {
      return res.status(502).json({
        success: false,
        message: 'Error streaming video from Google Drive upstream',
        error: err.message
      });
    }
    res.end();
  }
}

/**
 * GET /api/drive/thumbnail/:fileId
 * Proxies Google Drive thumbnails to avoid CORS, 429 rate limits, and referrer blocks in browser
 */
export async function streamThumbnailHandler(req: Request, res: Response) {
  const { fileId } = req.params;

  if (!fileId || !/^[a-zA-Z0-9_-]{20,}$/.test(fileId)) {
    return res.status(400).send('Invalid Google Drive File ID');
  }

  const lh3Url = `https://lh3.googleusercontent.com/d/${fileId}=w1280`;

  try {
    const upstreamRes = await fetch(lh3Url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (upstreamRes.ok && upstreamRes.body) {
      res.setHeader('Content-Type', upstreamRes.headers.get('content-type') || 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      const reader = upstreamRes.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!res.write(value)) {
          await new Promise(resolve => res.once('drain', resolve));
        }
      }
      return res.end();
    }

    // Fallback to drive.google.com/thumbnail
    const driveThumbUrl = `https://drive.google.com/thumbnail?id=${fileId}&sz=w1280`;
    const fallbackRes = await fetch(driveThumbUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (fallbackRes.ok && fallbackRes.body) {
      res.setHeader('Content-Type', fallbackRes.headers.get('content-type') || 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      const reader = fallbackRes.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!res.write(value)) {
          await new Promise(resolve => res.once('drain', resolve));
        }
      }
      return res.end();
    }

    return res.status(upstreamRes.status || 500).send('Thumbnail unavailable');
  } catch (err: any) {
    console.error(`Thumbnail stream error for fileId ${fileId}:`, err.message);
    if (!res.headersSent) {
      return res.status(502).send('Error streaming thumbnail');
    }
    res.end();
  }
}
