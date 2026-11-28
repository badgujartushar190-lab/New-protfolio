import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const category = await prisma.category.findFirst({
    where: { name: 'AI Video Production' }
  });

  if (!category) {
    console.error('AI Video Production category not found in DB');
    return;
  }

  const project = await prisma.project.upsert({
    where: { slug: 'neural-cinema-generative-ai-motion-sequence' },
    update: {
      title: 'Neural Cinema — Generative AI Motion Sequence',
      category_id: category.id,
      description: 'Futuristic generative video production with neural visual effects, AI character animation, prompt-to-motion transitions, and synthetic visual design.',
      video_url: 'https://drive.google.com/file/d/1GGgxMJ0DLcq-wHRG8a-_Ow6Q10OnbxKz/view?usp=drive_link',
      thumbnail_url: 'https://lh3.googleusercontent.com/d/1GGgxMJ0DLcq-wHRG8a-_Ow6Q10OnbxKz=w1280',
      tools_used: 'Midjourney, Runway Gen-3, After Effects, Topaz Video AI',
      is_featured: true,
      sort_order: 1,
      file_ids: JSON.stringify(['1GGgxMJ0DLcq-wHRG8a-_Ow6Q10OnbxKz']),
      aspect_ratio: '9:16',
      fps: '60 FPS',
      resolution: '4K UHD',
      duration: '0:45',
      tags: JSON.stringify(['AI Video Production', 'Generative Motion', 'Runway Gen-3', '9:16 Reel', '4K UHD'])
    },
    create: {
      id: 'ai-video-neural-cinema',
      title: 'Neural Cinema — Generative AI Motion Sequence',
      slug: 'neural-cinema-generative-ai-motion-sequence',
      category_id: category.id,
      description: 'Futuristic generative video production with neural visual effects, AI character animation, prompt-to-motion transitions, and synthetic visual design.',
      video_url: 'https://drive.google.com/file/d/1GGgxMJ0DLcq-wHRG8a-_Ow6Q10OnbxKz/view?usp=drive_link',
      thumbnail_url: 'https://lh3.googleusercontent.com/d/1GGgxMJ0DLcq-wHRG8a-_Ow6Q10OnbxKz=w1280',
      tools_used: 'Midjourney, Runway Gen-3, After Effects, Topaz Video AI',
      is_featured: true,
      sort_order: 1,
      file_ids: JSON.stringify(['1GGgxMJ0DLcq-wHRG8a-_Ow6Q10OnbxKz']),
      aspect_ratio: '9:16',
      fps: '60 FPS',
      resolution: '4K UHD',
      duration: '0:45',
      tags: JSON.stringify(['AI Video Production', 'Generative Motion', 'Runway Gen-3', '9:16 Reel', '4K UHD'])
    }
  });

  console.log('Project upserted into DB:', project.id, project.title);

  const project2 = await prisma.project.upsert({
    where: { slug: 'ai-motion-reel-generative-master-cut-01' },
    update: {
      title: 'AI Motion Reel — Generative Master Cut 01',
      category_id: category.id,
      description: 'Next-generation generative AI video production featuring high-fidelity neural motion VFX, dynamic prompt transitions, and synthetic visual storytelling.',
      video_url: 'https://drive.google.com/file/d/1FtwUUj92ocEZygq64D_w_DE50AqfiUmh/view',
      thumbnail_url: 'https://lh3.googleusercontent.com/d/1FtwUUj92ocEZygq64D_w_DE50AqfiUmh=w1280',
      tools_used: 'Midjourney, Runway Gen-3, After Effects, Topaz AI',
      is_featured: true,
      sort_order: 2,
      file_ids: JSON.stringify(['1FtwUUj92ocEZygq64D_w_DE50AqfiUmh']),
      aspect_ratio: '9:16',
      fps: '60 FPS',
      resolution: '1080p HD',
      duration: '0:30',
      tags: JSON.stringify(['AI Video Production', 'Generative Motion', 'Runway Gen-3', '9:16 Reel', '1080p HD'])
    },
    create: {
      id: 'ai-video-motion-reel',
      title: 'AI Motion Reel — Generative Master Cut 01',
      slug: 'ai-motion-reel-generative-master-cut-01',
      category_id: category.id,
      description: 'Next-generation generative AI video production featuring high-fidelity neural motion VFX, dynamic prompt transitions, and synthetic visual storytelling.',
      video_url: 'https://drive.google.com/file/d/1FtwUUj92ocEZygq64D_w_DE50AqfiUmh/view',
      thumbnail_url: 'https://lh3.googleusercontent.com/d/1FtwUUj92ocEZygq64D_w_DE50AqfiUmh=w1280',
      tools_used: 'Midjourney, Runway Gen-3, After Effects, Topaz AI',
      is_featured: true,
      sort_order: 2,
      file_ids: JSON.stringify(['1FtwUUj92ocEZygq64D_w_DE50AqfiUmh']),
      aspect_ratio: '9:16',
      fps: '60 FPS',
      resolution: '1080p HD',
      duration: '0:30',
      tags: JSON.stringify(['AI Video Production', 'Generative Motion', 'Runway Gen-3', '9:16 Reel', '1080p HD'])
    }
  });

  console.log('Project 2 upserted into DB:', project2.id, project2.title);

  // Also update SiteSettings about_text if needed
  await prisma.siteSetting.updateMany({
    data: {
      about_text: 'I am Tushar Badgujar (TUSHA.FX), a creative video editor, motion graphics artist, and colorist dedicated to crafting visual masterpieces. With over 2 years of experience in high-end post-production, I specialize in transforming raw camera footage into high-retention viral reels, emotional wedding films, and cinematic commercial campaigns.'
    }
  });
  console.log('SiteSetting about_text updated to 2 years.');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
