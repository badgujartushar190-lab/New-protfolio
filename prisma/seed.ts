import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { PORTFOLIO_PROJECTS, SERVICES, TESTIMONIALS, BRAND } from '../src/data/portfolioData';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed for TUSHA.FX...');

  // 1. Seed or update Admin
  const adminEmail = process.env.ADMIN_EMAIL || 'badgujartushar190@gmail.com';
  const defaultPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'Tusha@FX2026!Secure';
  const passwordHash = bcrypt.hashSync(defaultPassword, 10);

  const admin = await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {
      password_hash: passwordHash,
      role: 'admin',
      name: 'Tushar Badgujar'
    },
    create: {
      email: adminEmail,
      password_hash: passwordHash,
      role: 'admin',
      name: 'Tushar Badgujar'
    }
  });

  console.log(`✅ Admin seeded: ${admin.email} (Password: ${defaultPassword})`);

  // 2. Seed 8 required categories
  const categoriesData = [
    { name: 'Cinematic Reels', slug: 'cinematic-reels', sort_order: 1 },
    { name: 'Promotional Videos', slug: 'promotional-videos', sort_order: 2 },
    { name: 'Wedding Films', slug: 'wedding-films', sort_order: 3 },
    { name: 'Motion Graphics', slug: 'motion-graphics', sort_order: 4 },
    { name: 'Social Media Videos', slug: 'social-media-videos', sort_order: 5 },
    { name: 'After Effects Projects', slug: 'after-effects-projects', sort_order: 6 },
    { name: 'Video Editing Showreel', slug: 'video-editing-showreel', sort_order: 7 },
    { name: 'Web Development', slug: 'web-development', sort_order: 8 }
  ];

  const categoryMap = new Map<string, string>();

  for (const cat of categoriesData) {
    const createdCat = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, sort_order: cat.sort_order, is_active: true },
      create: { name: cat.name, slug: cat.slug, sort_order: cat.sort_order, is_active: true }
    });
    categoryMap.set(cat.name, createdCat.id);
  }

  console.log(`✅ ${categoriesData.length} Categories seeded successfully.`);

  // 3. Helper to map project category string to seeded category ID
  const getCategoryId = (catName: string): string => {
    if (categoryMap.has(catName)) return categoryMap.get(catName)!;
    if (catName === 'Video Editing') return categoryMap.get('Promotional Videos') || categoryMap.get('Cinematic Reels')!;
    // Default fallback
    return categoryMap.get('Cinematic Reels')!;
  };

  // Helper for generating slugs
  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  // 4. Seed all initial portfolio projects
  let projectIndex = 0;
  for (const proj of PORTFOLIO_PROJECTS) {
    projectIndex++;
    const slug = slugify(proj.title);
    const categoryId = getCategoryId(proj.category);

    await prisma.project.upsert({
      where: { slug },
      update: {
        title: proj.title,
        category_id: categoryId,
        description: proj.description,
        client_name: proj.client || null,
        duration: proj.duration || '1:00',
        video_url: proj.fileIds && proj.fileIds.length > 0
          ? `https://drive.google.com/file/d/${proj.fileIds[0]}/preview`
          : null,
        thumbnail_url: proj.thumbnail,
        tools_used: proj.tools.join(', '),
        is_featured: !!proj.featured,
        sort_order: projectIndex,
        file_ids: proj.fileIds ? JSON.stringify(proj.fileIds) : null,
        aspect_ratio: proj.aspectRatio || '16:9',
        fps: proj.fps || '60 FPS',
        resolution: proj.resolution || '4K UHD',
        tags: proj.tags ? JSON.stringify(proj.tags) : null,
        live_url: proj.liveUrl || null,
        github_url: proj.githubUrl || null
      },
      create: {
        title: proj.title,
        slug,
        category_id: categoryId,
        description: proj.description,
        client_name: proj.client || null,
        duration: proj.duration || '1:00',
        video_url: proj.fileIds && proj.fileIds.length > 0
          ? `https://drive.google.com/file/d/${proj.fileIds[0]}/preview`
          : null,
        thumbnail_url: proj.thumbnail,
        tools_used: proj.tools.join(', '),
        is_featured: !!proj.featured,
        sort_order: projectIndex,
        file_ids: proj.fileIds ? JSON.stringify(proj.fileIds) : null,
        aspect_ratio: proj.aspectRatio || '16:9',
        fps: proj.fps || '60 FPS',
        resolution: proj.resolution || '4K UHD',
        tags: proj.tags ? JSON.stringify(proj.tags) : null,
        live_url: proj.liveUrl || null,
        github_url: proj.githubUrl || null
      }
    });
  }

  console.log(`✅ ${PORTFOLIO_PROJECTS.length} Projects seeded with media URLs & metadata.`);

  // 5. Seed default Site Settings
  const defaultAbout = "I am Tushar Badgujar (TUSHA.FX), a creative video editor, motion graphics artist, and colorist dedicated to crafting visual masterpieces. With over 5 years of experience in high-end post-production, I specialize in transforming raw camera footage into high-retention viral reels, emotional wedding films, and cinematic commercial campaigns.";

  await prisma.siteSetting.upsert({
    where: { id: 'default' },
    update: {
      hero_title: 'Turning Ideas Into Visual Stories.',
      hero_subtitle: 'Creative Video Editor specializing in cinematic visuals, motion graphics and professional video experiences.',
      showreel_url: 'https://drive.google.com/file/d/1bvauM1Bhr_51R6n4CBqVDBl3H/preview',
      about_text: defaultAbout,
      services_json: JSON.stringify(SERVICES),
      pricing_json: JSON.stringify(SERVICES.flatMap(s => s.packages.map(p => ({ ...p, service: s.title })))),
      testimonials_json: JSON.stringify(TESTIMONIALS),
      contact_email: BRAND.email,
      contact_phone: BRAND.phone,
      social_links_json: JSON.stringify({
        whatsapp: BRAND.whatsappUrl,
        instagram: BRAND.instagramUrl,
        linkedin: BRAND.linkedinUrl,
        github: BRAND.githubUrl
      })
    },
    create: {
      id: 'default',
      hero_title: 'Turning Ideas Into Visual Stories.',
      hero_subtitle: 'Creative Video Editor specializing in cinematic visuals, motion graphics and professional video experiences.',
      showreel_url: 'https://drive.google.com/file/d/1bvauM1Bhr_51R6n4CBqVDBl3H/preview',
      about_text: defaultAbout,
      services_json: JSON.stringify(SERVICES),
      pricing_json: JSON.stringify(SERVICES.flatMap(s => s.packages.map(p => ({ ...p, service: s.title })))),
      testimonials_json: JSON.stringify(TESTIMONIALS),
      contact_email: BRAND.email,
      contact_phone: BRAND.phone,
      social_links_json: JSON.stringify({
        whatsapp: BRAND.whatsappUrl,
        instagram: BRAND.instagramUrl,
        linkedin: BRAND.linkedinUrl,
        github: BRAND.githubUrl
      })
    }
  });

  console.log('✅ Site Settings seeded successfully.');
  console.log('🎉 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
