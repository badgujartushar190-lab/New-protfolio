import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

const CATEGORIES = [
  { name: 'Wedding & Event Films', slug: 'wedding-event-films', sort_order: 1 },
  { name: 'Delivery & Celebration Videos', slug: 'delivery-celebration-videos', sort_order: 2 },
  { name: 'Instagram Reels & Shorts', slug: 'instagram-reels-shorts', sort_order: 3 },
  { name: 'Commercial & Brand Ads (UGC)', slug: 'commercial-brand-ads-ugc', sort_order: 4 },
  { name: 'Producast Video Editing', slug: 'producast-video-editing', sort_order: 5 },
  { name: 'AI Video Production', slug: 'ai-video-production', sort_order: 6 }
];

async function seedCategories() {
  console.log('🌱 Seeding 6 primary portfolio categories into database...');

  for (const cat of CATEGORIES) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        sort_order: cat.sort_order,
        is_active: true
      },
      create: {
        name: cat.name,
        slug: cat.slug,
        sort_order: cat.sort_order,
        is_active: true
      }
    });
    console.log(`✅ Category ready: [${record.sort_order}] ${record.name} (${record.slug})`);
  }

  const allCategories = await prisma.category.findMany({
    orderBy: { sort_order: 'asc' }
  });

  console.log(`🎉 Total active categories in database: ${allCategories.length}`);
}

seedCategories()
  .catch((err) => {
    console.error('Error seeding categories:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
