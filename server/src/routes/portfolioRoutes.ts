import { Router } from 'express';
import { getPortfolio, getProjectBySlugOrId } from '../controllers/portfolioController';

const router = Router();

router.get('/', getPortfolio);
router.get('/:slugOrId', getProjectBySlugOrId);

export default router;
