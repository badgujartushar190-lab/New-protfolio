import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { categorySchema } from '../validation/schemas';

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
    const { includeEmpty } = req.query;

    const whereClause: any = { is_active: true };
    // Only return categories with at least 1 project unless includeEmpty=true is explicitly requested
    if (includeEmpty !== 'true') {
      whereClause.projects = { some: {} };
    }

    const categories = await prisma.category.findMany({
      where: whereClause,
      include: {
        _count: {
          select: { projects: true }
        }
      },
      orderBy: { sort_order: 'asc' }
    });

    const formatted = categories.map(c => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      sortOrder: c.sort_order,
      projectCount: c._count.projects
    }));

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
