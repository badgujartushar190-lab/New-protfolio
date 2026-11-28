import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { prisma } from '../config/db';
import { projectSchema } from '../validation/schemas';
import { extractGoogleDriveId, getGoogleDriveThumbnailUrl } from '../utils/googleDrive';
import { 
  getWeddingFolderVideos, 
  getDeliveryFolderVideos,
  getCommercialFolderVideos,
  getInstagramFolderVideos,
  getAiFolderVideos
} from '../services/googleDriveFolderService';

// Helper to generate URL-safe slugs
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Public: GET /api/portfolio
 * Supports ?category= query filter and returns featured showreel + projects list
 */
export async function getPortfolio(req: Request, res: Response) {
  try {
    const { category, featured } = req.query;

    const whereClause: any = {};

    if (category && category !== 'All Projects' && category !== 'All') {
      whereClause.category = {
        OR: [
          { slug: String(category).toLowerCase() },
          { name: { equals: String(category) } }
        ]
      };
    }

    if (featured === 'true') {
      whereClause.is_featured = true;
    }

    // For public portfolio visitors, filter only published projects unless all=true is specified
    if (req.query.all !== 'true') {
      whereClause.status = { not: 'draft' };
    }

    // Get projects ordered by sort_order
    const projects = await prisma.project.findMany({
      where: whereClause,
      include: {
        category: {
          select: { id: true, name: true, slug: true }
        }
      },
      orderBy: [
        { sort_order: 'asc' },
        { created_at: 'desc' }
      ]
    });

    // Find primary featured showreel project
    const showreel = await prisma.project.findFirst({
      where: { is_featured: true },
      include: { category: true },
      orderBy: { sort_order: 'asc' }
    });

    // Format fields (parse JSON arrays if needed)
    const formattedProjects = projects.map(p => {
      const isDriveVideo = (p.file_ids && p.file_ids !== '[]' && p.file_ids.length > 2) || (p.video_url && extractGoogleDriveId(p.video_url));
      return {
        id: p.id,
        title: p.title,
        slug: p.slug,
        category: p.category.name,
        categorySlug: p.category.slug,
        categoryId: p.category_id,
        description: p.description,
        client: p.client_name,
        duration: p.duration,
        videoUrl: p.video_url,
        thumbnail: p.thumbnail_url,
        tools: p.tools_used.split(',').map(t => t.trim()),
        featured: p.is_featured,
        sortOrder: p.sort_order,
        fileIds: p.file_ids ? JSON.parse(p.file_ids) : [],
        aspectRatio: p.aspect_ratio,
        fps: p.fps,
        resolution: p.resolution,
        tags: p.tags ? JSON.parse(p.tags) : [],
        liveUrl: p.live_url,
        githubUrl: p.github_url,
        status: (p as any).status || 'published',
        source: isDriveVideo ? 'google-drive-sync' : 'direct-upload',
        storageType: isDriveVideo ? 'drive' : 'local',
        createdAt: p.created_at
      };
    });

    // Check category requests for connected Google Drive folders
    const catLower = category ? String(category).toLowerCase().trim() : '';
    const isWeddingCat = catLower === 'wedding & event films' || catLower === 'wedding-event-films';
    const isDeliveryCat = catLower === 'delivery & celebration videos' || catLower === 'delivery-celebration-videos';
    const isCommercialCat = catLower === 'commercial & brand ads (ugc)' || catLower === 'commercial-brand-ads-ugc' || catLower.includes('commercial');
    const isInstagramCat = catLower === 'instagram reels & shorts' || catLower === 'instagram-reels-shorts' || catLower.includes('instagram') || catLower.includes('shorts');
    const isAiCat = catLower === 'ai video production' || catLower === 'ai-video-production' || (catLower.includes('ai') && catLower.includes('video'));
    const isAllCat = !category || category === 'All Projects' || category === 'All';

    let allCombinedProjects: any[] = [...formattedProjects];

    if (isWeddingCat) {
      try {
        const driveWeddingVideos = await getWeddingFolderVideos();
        allCombinedProjects = [...allCombinedProjects, ...driveWeddingVideos];
      } catch (err) {
        console.warn('Could not fetch wedding drive videos for portfolio:', err);
      }
    } else if (isDeliveryCat) {
      try {
        const driveDeliveryVideos = await getDeliveryFolderVideos();
        allCombinedProjects = [...allCombinedProjects, ...driveDeliveryVideos];
      } catch (err) {
        console.warn('Could not fetch delivery drive videos for portfolio:', err);
      }
    } else if (isCommercialCat) {
      try {
        const driveCommercialVideos = await getCommercialFolderVideos();
        allCombinedProjects = [...allCombinedProjects, ...driveCommercialVideos];
      } catch (err) {
        console.warn('Could not fetch commercial drive videos for portfolio:', err);
      }
    } else if (isInstagramCat) {
      try {
        const driveInstagramVideos = await getInstagramFolderVideos();
        allCombinedProjects = [...allCombinedProjects, ...driveInstagramVideos];
      } catch (err) {
        console.warn('Could not fetch instagram drive videos for portfolio:', err);
      }
    } else if (isAiCat) {
      try {
        const driveAiVideos = await getAiFolderVideos();
        allCombinedProjects = [...allCombinedProjects, ...driveAiVideos];
      } catch (err) {
        console.warn('Could not fetch ai drive videos for portfolio:', err);
      }
    } else if (isAllCat) {
      try {
        const [driveWeddingVideos, driveDeliveryVideos, driveCommercialVideos, driveInstagramVideos, driveAiVideos] = await Promise.all([
          getWeddingFolderVideos(),
          getDeliveryFolderVideos(),
          getCommercialFolderVideos(),
          getInstagramFolderVideos(),
          getAiFolderVideos()
        ]);
        allCombinedProjects = [
          ...allCombinedProjects, 
          ...driveWeddingVideos, 
          ...driveDeliveryVideos, 
          ...driveCommercialVideos,
          ...driveInstagramVideos,
          ...driveAiVideos
        ];
      } catch (err) {
        console.warn('Could not fetch drive videos for all portfolio:', err);
      }
    }

    // Deduplicate projects to ensure unique video entries
    const seenIds = new Set<string>();
    const deduplicatedProjects = allCombinedProjects.filter(p => {
      const idKey = p.fileId || (p.fileIds && p.fileIds[0]) || p.id;
      if (!idKey) return true;
      if (seenIds.has(idKey)) return false;
      seenIds.add(idKey);
      return true;
    });

    const primaryShowreel = showreel ? {
      id: showreel.id,
      title: showreel.title,
      slug: showreel.slug,
      category: showreel.category.name,
      videoUrl: showreel.video_url,
      thumbnail: showreel.thumbnail_url,
      tools: showreel.tools_used.split(',').map(t => t.trim()),
      fileIds: showreel.file_ids ? JSON.parse(showreel.file_ids) : []
    } : (deduplicatedProjects[0] ? {
      id: deduplicatedProjects[0].id,
      title: deduplicatedProjects[0].title,
      slug: (deduplicatedProjects[0] as any).slug || 'wedding-reel-master',
      category: deduplicatedProjects[0].category,
      videoUrl: deduplicatedProjects[0].videoUrl,
      thumbnail: deduplicatedProjects[0].thumbnail,
      tools: deduplicatedProjects[0].tools,
      fileIds: deduplicatedProjects[0].fileIds
    } : null);

    return res.json({
      success: true,
      count: deduplicatedProjects.length,
      data: {
        showreel: primaryShowreel,
        projects: deduplicatedProjects
      }
    });
  } catch (error: any) {
    console.error('Error in getPortfolio:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve portfolio projects',
      error: error.message
    });
  }
}

/**
 * Public: GET /api/portfolio/:slugOrId
 */
export async function getProjectBySlugOrId(req: Request, res: Response) {
  try {
    const { slugOrId } = req.params;

    const project = await prisma.project.findFirst({
      where: {
        OR: [
          { id: slugOrId },
          { slug: slugOrId }
        ]
      },
      include: { category: true }
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: `Project not found with identifier: ${slugOrId}`
      });
    }

    return res.json({
      success: true,
      data: {
        ...project,
        tools: project.tools_used.split(',').map(t => t.trim()),
        fileIds: project.file_ids ? JSON.parse(project.file_ids) : [],
        tags: project.tags ? JSON.parse(project.tags) : []
      }
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve project details',
      error: error.message
    });
  }
}

/**
 * Admin: POST /api/admin/projects
 */
export async function createProject(req: Request, res: Response) {
  try {
    const validated = projectSchema.parse(req.body);
    const slug = validated.slug ? slugify(validated.slug) : slugify(validated.title);

    // Resolve or auto-create category with alias support for the 6 canonical categories
    let category = await prisma.category.findFirst({
      where: {
        OR: [
          { id: validated.category_id },
          { name: { equals: validated.category_id } },
          { slug: slugify(validated.category_id) }
        ]
      }
    });

    if (!category) {
      const catLower = validated.category_id.toLowerCase().trim();
      if (catLower.includes('birthday') || catLower.includes('celebration')) {
        category = await prisma.category.findFirst({
          where: { OR: [{ slug: 'delivery-celebration-videos' }, { name: 'Delivery & Celebration Videos' }] }
        });
      } else if (catLower.includes('product') || catLower.includes('producast')) {
        category = await prisma.category.findFirst({
          where: { OR: [{ slug: 'producast-video-editing' }, { name: 'Producast Video Editing' }] }
        });
      } else if (catLower.includes('wedding')) {
        category = await prisma.category.findFirst({
          where: { OR: [{ slug: 'wedding-event-films' }, { name: 'Wedding & Event Films' }] }
        });
      } else if (catLower.includes('reel') || catLower.includes('short')) {
        category = await prisma.category.findFirst({
          where: { OR: [{ slug: 'instagram-reels-shorts' }, { name: 'Instagram Reels & Shorts' }] }
        });
      } else if (catLower.includes('commercial') || catLower.includes('ugc')) {
        category = await prisma.category.findFirst({
          where: { OR: [{ slug: 'commercial-brand-ads-ugc' }, { name: 'Commercial & Brand Ads (UGC)' }] }
        });
      } else if (catLower.includes('ai')) {
        category = await prisma.category.findFirst({
          where: { OR: [{ slug: 'ai-video-production' }, { name: 'AI Video Production' }] }
        });
      }
    }

    if (!category) {
      const catSlug = slugify(validated.category_id);
      category = await prisma.category.create({
        data: {
          name: validated.category_id,
          slug: catSlug,
          sort_order: 1,
          is_active: true
        }
      });
    }

    // Parse Google Drive Video URL if provided
    let fileIds = validated.file_ids;
    let thumbnailUrl = validated.thumbnail_url;
    if (validated.video_url) {
      const driveId = extractGoogleDriveId(validated.video_url);
      if (driveId) {
        fileIds = JSON.stringify([driveId]);
        if (!thumbnailUrl || thumbnailUrl.trim() === '') {
          thumbnailUrl = getGoogleDriveThumbnailUrl(driveId) || '';
        }
      }
    }

    const project = await prisma.project.create({
      data: {
        title: validated.title,
        slug,
        category_id: category.id,
        description: validated.description,
        client_name: validated.client_name,
        duration: validated.duration,
        video_url: validated.video_url,
        thumbnail_url: thumbnailUrl,
        tools_used: validated.tools_used,
        is_featured: validated.is_featured,
        sort_order: validated.sort_order,
        file_ids: fileIds,
        aspect_ratio: validated.aspect_ratio,
        fps: validated.fps,
        resolution: validated.resolution,
        tags: validated.tags,
        live_url: validated.live_url,
        github_url: validated.github_url,
        status: validated.status || 'published'
      },
      include: { category: true }
    });

    return res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: project
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: error.errors
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Failed to create project',
      error: error.message
    });
  }
}

/**
 * Admin: PUT /api/admin/projects/:id
 */
export async function updateProject(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const validated = projectSchema.partial().parse(req.body);

    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Parse Google Drive Video URL if updated
    const updateData: any = { ...validated };

    if (validated.category_id) {
      // Resolve category with alias support
      let category = await prisma.category.findFirst({
        where: {
          OR: [
            { id: validated.category_id },
            { name: { equals: validated.category_id } },
            { slug: slugify(validated.category_id) }
          ]
        }
      });
      if (!category) {
        const catLower = validated.category_id.toLowerCase().trim();
        if (catLower.includes('birthday') || catLower.includes('celebration')) {
          category = await prisma.category.findFirst({
            where: { OR: [{ slug: 'delivery-celebration-videos' }, { name: 'Delivery & Celebration Videos' }] }
          });
        } else if (catLower.includes('product') || catLower.includes('producast')) {
          category = await prisma.category.findFirst({
            where: { OR: [{ slug: 'producast-video-editing' }, { name: 'Producast Video Editing' }] }
          });
        }
      }
      if (category) {
        updateData.category_id = category.id;
      }
    }

    if (validated.video_url) {
      const driveId = extractGoogleDriveId(validated.video_url);
      if (driveId) {
        updateData.file_ids = JSON.stringify([driveId]);
        if (!validated.thumbnail_url || validated.thumbnail_url.trim() === '') {
          updateData.thumbnail_url = getGoogleDriveThumbnailUrl(driveId) || existing.thumbnail_url;
        }
      }
    }

    const updated = await prisma.project.update({
      where: { id },
      data: updateData,
      include: { category: true }
    });

    return res.json({
      success: true,
      message: 'Project updated successfully',
      data: updated
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ success: false, errors: error.errors });
    }
    return res.status(500).json({ success: false, error: error.message });
  }
}

/**
 * Admin: DELETE /api/admin/projects/:id
 */
export async function deleteProject(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Safe deletion: remove local upload files to free up disk space
    if (existing.video_url && existing.video_url.startsWith('/uploads/')) {
      const localFilePath = path.resolve(process.cwd(), existing.video_url.replace(/^\//, ''));
      if (fs.existsSync(localFilePath)) {
        try {
          fs.unlinkSync(localFilePath);
          console.log(`Reclaimed storage: Deleted video ${localFilePath}`);
        } catch (err) {
          console.warn('Could not delete video file:', err);
        }
      }
    }
    if (existing.thumbnail_url && existing.thumbnail_url.startsWith('/uploads/')) {
      const localThumbPath = path.resolve(process.cwd(), existing.thumbnail_url.replace(/^\//, ''));
      if (fs.existsSync(localThumbPath)) {
        try {
          fs.unlinkSync(localThumbPath);
          console.log(`Reclaimed storage: Deleted thumbnail ${localThumbPath}`);
        } catch (err) {
          console.warn('Could not delete thumbnail file:', err);
        }
      }
    }

    await prisma.project.delete({ where: { id } });

    return res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

/**
 * Admin: GET /api/admin/projects
 * Returns all portfolio projects (both published and drafts, local and Google Drive synced)
 */
export async function getAdminProjects(req: Request, res: Response) {
  try {
    const projects = await prisma.project.findMany({
      include: {
        category: {
          select: { id: true, name: true, slug: true }
        }
      },
      orderBy: { created_at: 'desc' }
    });

    const formattedDbProjects = projects.map(p => {
      const isDriveVideo = (p.file_ids && p.file_ids !== '[]' && p.file_ids.length > 2) || (p.video_url && extractGoogleDriveId(p.video_url));
      return {
        id: p.id,
        title: p.title,
        slug: p.slug,
        category: p.category.name,
        categorySlug: p.category.slug,
        categoryId: p.category_id,
        description: p.description,
        client: p.client_name,
        duration: p.duration,
        videoUrl: p.video_url,
        thumbnail: p.thumbnail_url,
        tools: p.tools_used.split(',').map(t => t.trim()),
        featured: p.is_featured,
        sortOrder: p.sort_order,
        fileIds: p.file_ids ? JSON.parse(p.file_ids) : [],
        aspectRatio: p.aspect_ratio || '16:9',
        fps: p.fps,
        resolution: p.resolution,
        status: (p as any).status || 'published',
        source: isDriveVideo ? 'google-drive-sync' : 'direct-upload',
        storageType: isDriveVideo ? 'drive' : 'local',
        createdAt: p.created_at
      };
    });

    // Also include Google Drive folder videos so the admin can review the full gallery
    let driveVideos: any[] = [];
    try {
      const [wedding, delivery, commercial, instagram, ai] = await Promise.all([
        getWeddingFolderVideos(),
        getDeliveryFolderVideos(),
        getCommercialFolderVideos(),
        getInstagramFolderVideos(),
        getAiFolderVideos()
      ]);
      driveVideos = [...wedding, ...delivery, ...commercial, ...instagram, ...ai];
    } catch (err) {
      console.warn('Could not fetch drive videos for admin view:', err);
    }

    // Deduplicate against DB items
    const seenIds = new Set<string>();
    formattedDbProjects.forEach(p => {
      const key = (p.fileIds && p.fileIds[0]) || p.id;
      if (key) seenIds.add(key);
    });

    const nonDuplicateDriveVideos = driveVideos.filter(d => {
      const key = d.fileId || (d.fileIds && d.fileIds[0]) || d.id;
      if (!key) return true;
      if (seenIds.has(key)) return false;
      seenIds.add(key);
      return true;
    }).map(d => ({
      ...d,
      status: 'published',
      source: 'google-drive-folder',
      storageType: 'drive'
    }));

    const combined = [...formattedDbProjects, ...nonDuplicateDriveVideos];

    return res.json({
      success: true,
      count: combined.length,
      data: combined
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve admin projects',
      error: error.message
    });
  }
}
