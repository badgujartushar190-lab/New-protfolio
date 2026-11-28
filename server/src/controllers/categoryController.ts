import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { categorySchema } from '../validation/schemas';
import { 
  getWeddingFolderVideos, 
  getDeliveryFolderVideos,
  getCommercialFolderVideos,
  getInstagramFolderVideos,
  getAiFolderVideos
} from '../services/googleDriveFolderService';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Public: GET /api/categories
 */
export async function getCategories(req: Request, res: Response) {
  try {
    const categories = await prisma.category.findMany({
      where: { is_active: true },
      include: {
        projects: {
          select: { id: true, video_url: true, file_ids: true, status: true }
        }
      },
      orderBy: { sort_order: 'asc' }
    });

    let weddingDriveCount = 0;
    let deliveryDriveCount = 0;
    let commercialDriveCount = 0;
    let instagramDriveCount = 0;
    let aiDriveCount = 0;
    try {
      const [weddingVids, deliveryVids, commercialVids, instagramVids, aiVids] = await Promise.all([
        getWeddingFolderVideos(),
        getDeliveryFolderVideos(),
        getCommercialFolderVideos(),
        getInstagramFolderVideos(),
        getAiFolderVideos()
      ]);
      weddingDriveCount = weddingVids.length;
      deliveryDriveCount = deliveryVids.length;
      commercialDriveCount = commercialVids.length;
      instagramDriveCount = instagramVids.length;
      aiDriveCount = aiVids.length;
    } catch (e) {}

    const formatted = categories.map(c => {
      let extraCount = 0;
      if (c.name === 'Wedding & Event Films') extraCount = weddingDriveCount;
      if (c.name === 'Delivery & Celebration Videos') extraCount = deliveryDriveCount;
      if (c.name === 'Commercial & Brand Ads (UGC)') extraCount = commercialDriveCount;
      if (c.name === 'Instagram Reels & Shorts') extraCount = instagramDriveCount;
      if (c.name === 'AI Video Production') extraCount = aiDriveCount;

      // Count published direct uploaded projects in this category (non-Google Drive synced)
      const directUploads = (c.projects || []).filter(p => 
        (p as any).status !== 'draft' && 
        (!p.file_ids || p.file_ids === '[]') && 
        (!p.video_url || !p.video_url.includes('drive.google.com'))
      ).length;

      const totalCount = extraCount + directUploads;

      return {
        id: c.id,
        name: c.name,
        slug: c.slug,
        sortOrder: c.sort_order,
        projectCount: totalCount
      };
    });

    return res.json({
      success: true,
      count: formatted.length,
      data: formatted
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve categories',
      error: error.message
    });
  }
}

/**
 * Admin: POST /api/admin/categories
 */
export async function createCategory(req: Request, res: Response) {
  try {
    const validated = categorySchema.parse(req.body);
    const slug = validated.slug ? slugify(validated.slug) : slugify(validated.name);

    const category = await prisma.category.create({
      data: {
        name: validated.name,
        slug,
        sort_order: validated.sort_order,
        is_active: validated.is_active
      }
    });

    return res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: category
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ success: false, errors: error.errors });
    }
    return res.status(500).json({ success: false, error: error.message });
  }
}

/**
 * Admin: PUT /api/admin/categories/:id
 */
export async function updateCategory(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const validated = categorySchema.partial().parse(req.body);

    const updated = await prisma.category.update({
      where: { id },
      data: validated
    });

    return res.json({
      success: true,
      message: 'Category updated successfully',
      data: updated
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

/**
 * Admin: DELETE /api/admin/categories/:id
 */
export async function deleteCategory(req: Request, res: Response) {
  try {
    const { id } = req.params;
    await prisma.category.delete({ where: { id } });

    return res.json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
}
