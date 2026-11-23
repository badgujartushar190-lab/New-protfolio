import { Router } from 'express';
import { 
  getWeddingVideosHandler, 
  getDeliveryVideosHandler,
  streamVideoHandler 
} from '../controllers/driveStreamController';

const router = Router();

// GET /api/drive/wedding-videos - List all videos from connected Wedding Google Drive folder
router.get('/wedding-videos', getWeddingVideosHandler);

// GET /api/drive/delivery-videos - List all videos from connected Delivery & Celebration Google Drive folder
router.get('/delivery-videos', getDeliveryVideosHandler);

// GET /api/drive/stream/:fileId - Direct HTTP range video streaming proxy
router.get('/stream/:fileId', streamVideoHandler);

export default router;
