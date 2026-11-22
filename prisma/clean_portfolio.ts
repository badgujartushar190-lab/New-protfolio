import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('🧹 Purging all old sample portfolio projects and dummy categories...');

  // Delete all old dummy projects
  const deletedProjects = await prisma.project.deleteMany({});
  console.log(`✅ Deleted ${deletedProjects.count} sample projects from website database.`);

  // Delete all old dummy categories
  const deletedCategories = await prisma.category.deleteMany({});
  console.log(`✅ Deleted ${deletedCategories.count} sample categories from website database.`);

  console.log('🛡️ Google Drive files are completely untouched.');
  console.log('✅ Admin accounts, inquiries, and site settings preserved.');
  console.log('🎉 Portfolio database is now clean and ready for real Google Drive links!');
}

main()
  .catch((e) => {
    console.error('Error during cleanup:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
