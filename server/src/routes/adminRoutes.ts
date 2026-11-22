import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { upload } from '../services/storageService';
import { createProject, updateProject, deleteProject } from '../controllers/portfolioController';
import { createCategory, updateCategory, deleteCategory } from '../controllers/categoryController';
import { getEnquiries, updateEnquiryStatus, deleteEnquiry } from '../controllers/enquiryController';
import { updateSiteContent } from '../controllers/siteContentController';
import { uploadMedia } from '../controllers/uploadController';

const router = Router();

// Protect all admin routes
router.use(authMiddleware as any);

// Projects
router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);

// Categories
router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

// Enquiries
router.get('/enquiries', getEnquiries);
router.patch('/enquiries/:id', updateEnquiryStatus);
router.delete('/enquiries/:id', deleteEnquiry);

// Site Content & Settings
router.put('/site-content', updateSiteContent);

// Media Upload (Videos & Thumbnails)
router.post('/upload', upload.single('file'), uploadMedia);

export default router;
