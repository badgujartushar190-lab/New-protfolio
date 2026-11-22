import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { siteSettingsSchema } from '../validation/schemas';

/**
 * Public: GET /api/site-content
 */
export async function getSiteContent(req: Request, res: Response) {
  try {
    const settings = await prisma.siteSetting.findUnique({
      where: { id: 'default' }
    });

    if (!settings) {
      return res.status(404).json({
        success: false,
        message: 'Site settings not initialized'
      });
    }

    return res.json({
      success: true,
      data: {
        hero: {
          title: settings.hero_title,
          subtitle: settings.hero_subtitle,
          showreelUrl: settings.showreel_url
        },
        about: settings.about_text,
        services: JSON.parse(settings.services_json),
        pricing: JSON.parse(settings.pricing_json),
        testimonials: JSON.parse(settings.testimonials_json),
        contact: {
          email: settings.contact_email,
          phone: settings.contact_phone,
          socials: JSON.parse(settings.social_links_json)
        },
        updatedAt: settings.updated_at
      }
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve site content',
      error: error.message
    });
  }
}

/**
 * Admin: PUT /api/admin/site-content
 */
export async function updateSiteContent(req: Request, res: Response) {
  try {
    const validated = siteSettingsSchema.partial().parse(req.body);

    const updated = await prisma.siteSetting.upsert({
      where: { id: 'default' },
      update: validated,
      create: {
        id: 'default',
        hero_title: validated.hero_title || 'Turning Ideas Into Visual Stories.',
        hero_subtitle: validated.hero_subtitle || 'Creative Video Editor specializing in cinematic visuals, motion graphics and professional video experiences.',
        showreel_url: validated.showreel_url || 'https://drive.google.com/file/d/1bvauM1Bhr_51R6n4CBqVDBl3H/preview',
        about_text: validated.about_text || '',
        services_json: validated.services_json || '[]',
        pricing_json: validated.pricing_json || '[]',
        testimonials_json: validated.testimonials_json || '[]',
        contact_email: validated.contact_email || 'badgujartushar190@gmail.com',
        contact_phone: validated.contact_phone || '+91 7984909192',
        social_links_json: validated.social_links_json || '{}'
      }
    });

    return res.json({
      success: true,
      message: 'Site content updated successfully',
      data: updated
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ success: false, errors: error.errors });
    }
    return res.status(500).json({ success: false, error: error.message });
  }
}
