import { Router } from 'express';
import { getSiteContent } from '../controllers/siteContentController';

const router = Router();

router.get('/', getSiteContent);

export default router;
