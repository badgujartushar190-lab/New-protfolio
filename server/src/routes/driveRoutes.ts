import { Router } from 'express';
import { 
  getWeddingVideosHandler, 
  getDeliveryVideosHandler,
  getCommercialVideosHandler,
  getInstagramVideosHandler,
  getAiVideosHandler,
  streamVideoHandler,
  streamThumbnailHandler
} from '../controllers/driveStreamController';

const router = Router();

// GET /api/drive/wedding-videos - List all videos from connected Wedding Google Drive folder
router.get('/wedding-videos', getWeddingVideosHandler);

// GET /api/drive/delivery-videos - List all videos from connected Delivery & Celebration Google Drive folder
router.get('/delivery-videos', getDeliveryVideosHandler);

// GET /api/drive/commercial-videos - List all videos from connected Commercial & Brand Ads Google Drive folder
router.get('/commercial-videos', getCommercialVideosHandler);

// GET /api/drive/instagram-videos - List all videos from connected Instagram Reels Google Drive folder
router.get('/instagram-videos', getInstagramVideosHandler);

// GET /api/drive/ai-videos - List all videos for AI Video Production
router.get('/ai-videos', getAiVideosHandler);

// GET /api/drive/stream/:fileId - Direct HTTP range video streaming proxy
router.get('/stream/:fileId', streamVideoHandler);

// GET /api/drive/thumbnail/:fileId - Cached thumbnail proxy
router.get('/thumbnail/:fileId', streamThumbnailHandler);

export default router;
