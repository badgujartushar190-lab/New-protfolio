import { Router } from 'express';
import { createEnquiry } from '../controllers/enquiryController';
import { enquiryLimiter } from '../middleware/rateLimiter';

const router = Router();

router.post('/', enquiryLimiter, createEnquiry);

export default router;
