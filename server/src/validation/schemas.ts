import { z } from 'zod';

// Enquiry validation schema
export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name cannot exceed 100 characters'),
  email: z.string().trim().email('Please provide a valid email address'),
  phone: z.string().trim().optional().nullable(),
  project_type: z.string().trim().min(2).optional(),
  projectType: z.string().trim().min(2).optional(),
  budget: z.string().trim().optional().nullable(),
  message: z.string().trim().min(5, 'Project details must be at least 5 characters').max(5000, 'Project details cannot exceed 5000 characters'),
  hp_field: z.string().optional().nullable(),
}).transform(data => ({
  ...data,
  project_type: data.project_type || data.projectType || 'Wedding & Event Films'
}));

// Admin Login schema
export const loginSchema = z.object({
  email: z.string().email('Please provide a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Project Create/Update schema
export const projectSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters').max(200),
  slug: z.string().min(2).max(200).optional(),
  category_id: z.string().min(1, 'Category ID is required'),
  description: z.string().min(5, 'Description must be at least 5 characters'),
  client_name: z.string().optional().nullable(),
  duration: z.string().optional().nullable(),
  video_url: z.string().optional().nullable().or(z.literal('')),
  thumbnail_url: z.string().min(1, 'Thumbnail URL or path is required'),
  tools_used: z.string().default('Premiere Pro'),
  is_featured: z.boolean().default(false),
  sort_order: z.number().int().default(0),
  file_ids: z.string().optional().nullable(),
  aspect_ratio: z.string().default('16:9'),
  fps: z.string().default('60 FPS'),
  resolution: z.string().default('4K UHD'),
  tags: z.string().optional().nullable(),
  live_url: z.string().optional().nullable().or(z.literal('')),
  github_url: z.string().optional().nullable().or(z.literal('')),
  status: z.enum(['published', 'draft']).default('published').optional(),
});

// Category schema
export const categorySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  slug: z.string().min(2).max(100).optional(),
  sort_order: z.number().int().default(0),
  is_active: z.boolean().default(true),
});

// Site Settings schema
export const siteSettingsSchema = z.object({
  hero_title: z.string().min(3),
  hero_subtitle: z.string().min(3),
  showreel_url: z.string().min(3),
  about_text: z.string().min(10),
  services_json: z.string(),
  pricing_json: z.string(),
  testimonials_json: z.string(),
  contact_email: z.string().email(),
  contact_phone: z.string().min(5),
  social_links_json: z.string(),
});
