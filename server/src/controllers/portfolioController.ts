import { Request, Response } from 'express';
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
    const formattedProjects = projects.map(p => ({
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
      createdAt: p.created_at
    }));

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

    const primaryShowreel = showreel ? {
      id: showreel.id,
      title: showreel.title,
      slug: showreel.slug,
      category: showreel.category.name,
      videoUrl: showreel.video_url,
      thumbnail: showreel.thumbnail_url,
      tools: showreel.tools_used.split(',').map(t => t.trim()),
      fileIds: showreel.file_ids ? JSON.parse(showreel.file_ids) : []
    } : (allCombinedProjects[0] ? {
      id: allCombinedProjects[0].id,
      title: allCombinedProjects[0].title,
      slug: (allCombinedProjects[0] as any).slug || 'wedding-reel-master',
      category: allCombinedProjects[0].category,
      videoUrl: allCombinedProjects[0].videoUrl,
      thumbnail: allCombinedProjects[0].thumbnail,
      tools: allCombinedProjects[0].tools,
      fileIds: allCombinedProjects[0].fileIds
    } : null);

    return res.json({
      success: true,
      count: allCombinedProjects.length,
      data: {
        showreel: primaryShowreel,
        projects: allCombinedProjects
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

    // Resolve or auto-create category
    let category = await prisma.category.findFirst({
      where: {
        OR: [
          { id: validated.category_id },
          { name: { equals: validated.category_id } }
        ]
      }
    });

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
        github_url: validated.github_url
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

    await prisma.project.delete({ where: { id } });

    return res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
}
