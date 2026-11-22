import { Project, Service, Testimonial, SoftwareSkill } from '../types';

export const BRAND = {
  name: "TUSHA",
  tag: "TUSHA.FX",
  fullName: "Tushar Badgujar",
  role: "Creative Video Editor & Motion Designer",
  email: "badgujartushar190@gmail.com",
  phone: "+91 7984909192",
  phoneDisplay: "+91 79849 09192",
  whatsappUrl: "https://wa.me/917984909192",
  instagramUrl: "https://www.instagram.com/tushar_badgujar402?igsh=MTVlM3doZ2syNG5pMQ==",
  instagramHandle: "@tushar_badgujar402",
  linkedinUrl: "https://www.linkedin.com/in/tushar-badgujar-1738a2384/",
  githubUrl: "https://github.com/badgujartushar190-lab/",
  location: "India / Available Worldwide Remote",
  stats: [
    { label: "Years Experience", value: "5+", description: "Crafting visual stories" },
    { label: "Projects Completed", value: "250+", description: "Commercials, reels & films" },
    { label: "Happy Clients", value: "120+", description: "Creators, agencies & brands" },
    { label: "Industry Awards", value: "12", description: "Editing & motion honors" },
  ]
};

// Video embed helper
export const getDriveEmbedUrl = (fileId: string) => `https://drive.google.com/file/d/${fileId}/preview`;

// Structured Portfolio Projects
export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Cyberpunk Commercial Campaign",
    category: "Promotional Videos",
    primaryCategory: "Promotional Videos",
    description: "High-octane commercial campaign featuring futuristic holographic overlays, chromatic aberration, rhythmic bass match-cutting, and aggressive velocity grading.",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80",
    fileIds: ["1bvauM1Bhr_51R6n4CBqVDBl3H", "1tuYSZNdlNiNWl37c1viFvjDYfeh730DS", "1e68zTtYzuXtCBoVD6_KWwIJByH7SfCsy"],
    duration: "1:24",
    aspectRatio: "16:9",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
    client: "Tech Noir Brand",
    year: "2026",
    featured: true,
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Commercial", "Cyberpunk", "Color Grading", "Sound Design"]
  },
  {
    id: "proj-2",
    title: "Web3 NFT Motion Promo & Teaser",
    category: "Motion Graphics",
    primaryCategory: "Motion Graphics",
    description: "Spatial 3D motion graphics teaser with holographic card physics, specular light refraction, and kinetic title sequences designed for digital collector drops.",
    thumbnail: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80",
    fileIds: ["1hRSyrRhwPb_S4NWXuntw0kC0Xpjp-w52", "1sp9qxTzsVuZ8CzFa1fMKh8z6U3SrlUit"],
    duration: "0:45",
    aspectRatio: "16:9",
    tools: ["Cinema 4D", "After Effects", "Photoshop"],
    client: "Ethereal Labs",
    year: "2026",
    featured: true,
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Motion Graphics", "3D UI", "Web3", "Typography"]
  },
  {
    id: "proj-3",
    title: "Apex Esports Gaming Montage",
    category: "Cinematic Reels",
    primaryCategory: "Cinematic Reels",
    description: "High-energy gameplay synchronization with micro-stutter frame cutting, speed ramping, custom impact shake effects, and bass drops timed to clutch moments.",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80",
    fileIds: ["1E-xGHdsBYBa94UKl6sLv1UrnUrYOMBlA"],
    duration: "1:10",
    aspectRatio: "16:9",
    tools: ["Premiere Pro", "After Effects"],
    client: "Pro Esports Creator",
    year: "2026",
    featured: true,
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Gaming", "Speed Ramping", "VFX", "Audio Sync"]
  },
  {
    id: "proj-4",
    title: "Midnight Neon Music Video Director's Cut",
    category: "Promotional Videos",
    primaryCategory: "Promotional Videos",
    description: "Atmospheric multi-scene music video with bespoke color separation, film emulation grain, beat-synced optical transitions, and stylized visual pacing.",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&q=80",
    fileIds: ["1pQkjRxI40gBg9xWgSsav9k6vc4DWiw00", "1zVpjbbAEhhsGYZIWFz3BbNgH87tFk5XN", "1SYHh81lAJdvGx8sMyQtqcBEwD6La-2aw"],
    duration: "3:30",
    aspectRatio: "2.39:1",
    tools: ["DaVinci Resolve", "Premiere Pro"],
    client: "Independent Artist",
    year: "2026",
    featured: true,
    fps: "24 FPS",
    resolution: "4K DCI",
    tags: ["Music Video", "Anamorphic", "Colorist", "Director's Cut"]
  },
  {
    id: "proj-5",
    title: "Cinematic Narrative Cut - 'Echoes'",
    category: "Promotional Videos",
    primaryCategory: "Promotional Videos",
    description: "Carefully paced short film sequence prioritizing subtle actor micro-expressions, multi-mic dialogue balancing, and tension-building narrative continuity.",
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80",
    fileIds: ["1Xneaas4g10V6kMBXBIIdOc6Iko07rnyJ"],
    fileId: "1Xneaas4g10V6kMBXBIIdOc6Iko07rnyJ",
    duration: "1:45",
    aspectRatio: "16:9",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    client: "Indie Film Production",
    year: "2025",
    fps: "24 FPS",
    resolution: "4K UHD",
    tags: ["Narrative", "Dialogue", "Pacing", "Storytelling"]
  },
  {
    id: "proj-6",
    title: "Dynamic Automotive M4 Showcase",
    category: "Cinematic Reels",
    primaryCategory: "Cinematic Reels",
    description: "Sleek automotive showcase featuring rolling shots, exhaust flare audio design, speed ramping curves, and reflective paint enhancement in DaVinci.",
    thumbnail: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80",
    fileIds: ["1CGIpTgKU4i2vjfKjDdirFR4IFjn7hSAw"],
    fileId: "1CGIpTgKU4i2vjfKjDdirFR4IFjn7hSAw",
    duration: "0:58",
    aspectRatio: "9:16",
    tools: ["Premiere Pro", "After Effects"],
    client: "Motorsports Media",
    year: "2026",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Automotive", "Reels", "Sound Design", "Speed Ramp"]
  },
  {
    id: "proj-7",
    title: "Luxury Island Travel Montage",
    category: "Cinematic Reels",
    primaryCategory: "Cinematic Reels",
    description: "Scenic 4K drone and gimbal montage with smooth match zooms, warm filmic color saturation, and layered natural soundscape audio design.",
    thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80",
    fileIds: ["1qbY7etnac0FYsen_JRpall88TLJ2O7FQ"],
    fileId: "1qbY7etnac0FYsen_JRpall88TLJ2O7FQ",
    duration: "2:10",
    aspectRatio: "16:9",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    client: "Luxury Resort & Travel",
    year: "2025",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Travel", "Cinematic", "Drone", "Soundscape"]
  },
  {
    id: "proj-8",
    title: "High-Intensity Fitness Apparel Commercial",
    category: "Promotional Videos",
    primaryCategory: "Promotional Videos",
    description: "Aggressive rhythmic cutting to custom percussion, kinetic title cards, muscle definition contrast grade, and motivational sound layering.",
    thumbnail: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80",
    fileIds: ["17MVZToPti7SEec2Zm1oYlGEHk7jXcFdj"],
    fileId: "17MVZToPti7SEec2Zm1oYlGEHk7jXcFdj",
    duration: "1:15",
    aspectRatio: "16:9",
    tools: ["Premiere Pro", "After Effects"],
    client: "Pulse Athletic Co.",
    year: "2026",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Commercial", "Fitness", "Kinetic", "Pacing"]
  },
  {
    id: "proj-9",
    title: "Urban Streetstyle Viral Reel",
    category: "Social Media Videos",
    primaryCategory: "Social Media Videos",
    description: "Viral 9:16 vertical short format with instant 2-second hook, auto-synced word-by-word dynamic typography, freeze frames, and paper rip transitions.",
    thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80",
    fileIds: ["128k2vqPaGn_NxQU_nmMZruGdS-KCMFJf"],
    fileId: "128k2vqPaGn_NxQU_nmMZruGdS-KCMFJf",
    duration: "0:45",
    aspectRatio: "9:16",
    tools: ["CapCut", "Premiere Pro"],
    client: "Fashion Influencer",
    year: "2026",
    fps: "60 FPS",
    resolution: "1080x1920",
    tags: ["Social Media", "Viral", "Hooks", "Typography"]
  },
  {
    id: "proj-10",
    title: "Minimalist Tech Product Reveal",
    category: "Promotional Videos",
    primaryCategory: "Promotional Videos",
    description: "Clean macroscopic depth-of-field reveal, metallic reflection highlighting, minimal ambient audio, and crisp specular text annotations.",
    thumbnail: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80",
    fileIds: ["19VPmjmmnGhbXKIfpLPh80hvY2Y0wsQnz"],
    fileId: "19VPmjmmnGhbXKIfpLPh80hvY2Y0wsQnz",
    duration: "1:00",
    aspectRatio: "16:9",
    tools: ["After Effects", "Premiere Pro"],
    client: "Nordic Sound Devices",
    year: "2025",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Product", "Minimalist", "Hardware", "Audio"]
  },
  {
    id: "proj-11",
    title: "Audio-Reactive Synthesizer Visualizer",
    category: "After Effects Projects",
    primaryCategory: "After Effects Projects",
    description: "Custom mathematical spectrum visualizer driven by multi-frequency audio stems with bloom glow passes and chromatic dispersion.",
    thumbnail: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80",
    fileIds: ["1XbfFRFewnqLYYjlvi6djx15DcOz8abiT"],
    fileId: "1XbfFRFewnqLYYjlvi6djx15DcOz8abiT",
    duration: "1:30",
    aspectRatio: "16:9",
    tools: ["After Effects"],
    client: "Electronic Music Collective",
    year: "2025",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["VFX", "Audio Reactive", "Visualizer", "Motion"]
  },
  {
    id: "proj-12",
    title: "Corporate Brand Story & Vision",
    category: "Promotional Videos",
    primaryCategory: "Promotional Videos",
    description: "Polished B2B brand documentary highlighting executive interviews, corporate headquarters b-roll, subtle infographics, and clear audio mastering.",
    thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80",
    fileIds: ["1Ae3fG9qAnMxqZt4o7Iy_5ldWD8QpgxuJ"],
    fileId: "1Ae3fG9qAnMxqZt4o7Iy_5ldWD8QpgxuJ",
    duration: "3:20",
    aspectRatio: "16:9",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    client: "Venture Capital Partners",
    year: "2025",
    fps: "30 FPS",
    resolution: "4K UHD",
    tags: ["Corporate", "Interviews", "B-Roll", "Clean"]
  },
  {
    id: "proj-13",
    title: "Speed Demon FPS Montage",
    category: "Cinematic Reels",
    primaryCategory: "Cinematic Reels",
    description: "Intense competitive shooter clips cut to trap beats, with screen shake, directional blur wipes, and frame drops for maximum momentum.",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80",
    fileIds: ["1tHxeOzX9sBUrJL5KlUa-Tv8lO_ygzFhH"],
    fileId: "1tHxeOzX9sBUrJL5KlUa-Tv8lO_ygzFhH",
    duration: "0:52",
    aspectRatio: "9:16",
    tools: ["Premiere Pro", "After Effects"],
    client: "Twitch Partner",
    year: "2026",
    fps: "60 FPS",
    resolution: "1080x1920",
    tags: ["Gaming", "Reels", "Momentum", "VFX"]
  },
  {
    id: "proj-14",
    title: "Urban Nights Hip-Hop Music Video",
    category: "Promotional Videos",
    primaryCategory: "Promotional Videos",
    description: "Gritty street-level music video edit with neon spill corrections, whip pans, tape stop audio sound effects, and stylized 16mm film emulation.",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&q=80",
    fileIds: ["1RFDyllcMzXyPAYRbj4b6mIPHnkxb34el"],
    fileId: "1RFDyllcMzXyPAYRbj4b6mIPHnkxb34el",
    duration: "3:45",
    aspectRatio: "16:9",
    tools: ["DaVinci Resolve", "Premiere Pro"],
    client: "Urban Beats Record Label",
    year: "2025",
    fps: "24 FPS",
    resolution: "4K UHD",
    tags: ["Music Video", "16mm", "Film Grain", "Street"]
  },
  {
    id: "proj-15",
    title: "Royal Heritage Wedding Trailer",
    category: "Wedding Films",
    primaryCategory: "Wedding Films",
    description: "Sweeping cinematic royal celebration with emotional vow layering, golden hour warmth, palace architectural b-roll, and orchestral scoring.",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80",
    fileIds: ["15JWBeVLVfcJvCfnlXUc9qntUAxBB7eHT"],
    fileId: "15JWBeVLVfcJvCfnlXUc9qntUAxBB7eHT",
    duration: "2:40",
    aspectRatio: "16:9",
    tools: ["DaVinci Resolve", "Premiere Pro"],
    client: "Royal Celebrations",
    year: "2026",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Wedding", "Cinematic", "Emotion", "Story"]
  },
  {
    id: "proj-16",
    title: "Destination Beach Ceremony Teaser",
    category: "Wedding Films",
    primaryCategory: "Wedding Films",
    description: "Intimate coastal wedding highlight with turquoise water color enhancements, whisper-soft audio mix, and golden sunset drone sequences.",
    thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80",
    fileIds: ["1CaNPaKuFTWAn7th55gHSUs-qhom4DbcZ"],
    fileId: "1CaNPaKuFTWAn7th55gHSUs-qhom4DbcZ",
    duration: "1:20",
    aspectRatio: "16:9",
    tools: ["Premiere Pro"],
    client: "Goa Destination Weddings",
    year: "2025",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Wedding", "Teaser", "Beach", "Golden Hour"]
  },
  {
    id: "proj-17",
    title: "Grand Sangeet & Reception Highlights",
    category: "Wedding Films",
    primaryCategory: "Wedding Films",
    description: "High-voltage multi-camera dance coverage with synchronized stage lighting, crowd reaction cutaways, and pristine bass-managed audio balance.",
    thumbnail: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80",
    fileIds: ["1ognVG7pbeFWierDr794RMdmMeFj_S3V2"],
    fileId: "1ognVG7pbeFWierDr794RMdmMeFj_S3V2",
    duration: "3:10",
    aspectRatio: "16:9",
    tools: ["Premiere Pro", "After Effects"],
    client: "Elite Event Productions",
    year: "2025",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Wedding", "Sangeet", "Energy", "Multi-Cam"]
  },
  {
    id: "proj-18",
    title: "Sunset Vows Romantic Story",
    category: "Wedding Films",
    primaryCategory: "Wedding Films",
    description: "Poetic documentary film with vintage film curves, crystal clear live audio speech synchronization, and heartfelt cinematic pacing.",
    thumbnail: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80",
    fileIds: ["1lJDzkxB54dpoZneoNFEOaeRK55HsNblY"],
    fileId: "1lJDzkxB54dpoZneoNFEOaeRK55HsNblY",
    duration: "2:15",
    aspectRatio: "16:9",
    tools: ["DaVinci Resolve"],
    client: "Private Client",
    year: "2025",
    fps: "24 FPS",
    resolution: "4K DCI",
    tags: ["Wedding", "Vows", "Romantic", "Film Grade"]
  },
  {
    id: "proj-19",
    title: "Pre-Wedding Cinematic Romance",
    category: "Wedding Films",
    primaryCategory: "Wedding Films",
    description: "Chic fashion-forward couple pre-wedding film featuring architectural framing, speed ramp transitions, and warm editorial color grade.",
    thumbnail: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80",
    fileIds: ["1DHPbybx2IAW-PYmlz-B1ycogXXBbbkU8"],
    fileId: "1DHPbybx2IAW-PYmlz-B1ycogXXBbbkU8",
    duration: "1:50",
    aspectRatio: "16:9",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    client: "Studio Signature",
    year: "2026",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Pre-Wedding", "Editorial", "Fashion", "Romance"]
  },
  {
    id: "proj-20",
    title: "Cyberpunk 3D Kinetic Title Sequence",
    category: "Motion Graphics",
    primaryCategory: "Motion Graphics",
    description: "Multi-layered 3D title design with depth-of-field rack focus, neon wireframes, custom glitch maps, and optical distortion passes.",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80",
    fileIds: ["1nyt0l1c8VYOHg_jQln_Z6I9kL3whWBs9"],
    fileId: "1nyt0l1c8VYOHg_jQln_Z6I9kL3whWBs9",
    duration: "0:30",
    aspectRatio: "16:9",
    tools: ["After Effects", "Cinema 4D"],
    client: "Studio Neon",
    year: "2026",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Motion Graphics", "3D Titles", "Cyberpunk", "VFX"]
  },
  {
    id: "proj-21",
    title: "Fluid Metallic Brand Signature Reveal",
    category: "After Effects Projects",
    primaryCategory: "After Effects Projects",
    description: "Liquid chrome vector morphing logo sting with specular highlight sweeps, physical particle dispersion, and tactile sound design.",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80",
    fileIds: ["1n_Rj8xl1LCF-9DWaLDoQ__DWc35RHCN9"],
    fileId: "1n_Rj8xl1LCF-9DWaLDoQ__DWc35RHCN9",
    duration: "0:15",
    aspectRatio: "16:9",
    tools: ["After Effects"],
    client: "Fintech Startup",
    year: "2026",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Logo Reveal", "After Effects", "Chrome", "Branding"]
  },
  {
    id: "proj-22",
    title: "Broadcast Kinetic Infographics Pack",
    category: "Motion Graphics",
    primaryCategory: "Motion Graphics",
    description: "Modular broadcast graphics package with dynamic bar charts, lower third identification bars, callout pointers, and wipe transitions.",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80",
    fileIds: ["17H8JqhVSAa_iwu0ysGpvYefa3tTnD5nP"],
    fileId: "17H8JqhVSAa_iwu0ysGpvYefa3tTnD5nP",
    duration: "1:05",
    aspectRatio: "16:9",
    tools: ["After Effects"],
    client: "Global Business News",
    year: "2025",
    fps: "60 FPS",
    resolution: "4K UHD",
    tags: ["Infographics", "Broadcast", "Data", "Lower Thirds"]
  },
  // 10% Web Development Section
  {
    id: "proj-web-1",
    title: "TUSHA.FX Spatial Liquid Glass Portfolio",
    category: "Web Development",
    primaryCategory: "Web Development",
    description: "High-craft spatial glass portfolio for video editors with real-time video streaming lightbox, NLE timeline visualizers, and iOS safe-area responsive ergonomics.",
    thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80",
    tools: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    client: "TUSHA.FX Self Brand",
    year: "2026",
    featured: true,
    liveUrl: "https://tushareditor.netlify.app/",
    githubUrl: "https://github.com/badgujartushar190-lab/",
    tags: ["Liquid Glass UI", "Full Stack", "Responsive", "Web App"]
  },
  {
    id: "proj-web-2",
    title: "CineFlow Creator Video Proofing Client Portal",
    category: "Web Development",
    primaryCategory: "Web Development",
    description: "Interactive video review workspace allowing clients to leave frame-accurate timecode comments, approve color passes, and download master deliverables.",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80",
    tools: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    client: "Creator Platform Project",
    year: "2026",
    tags: ["SaaS", "Video Review", "Timecode", "Creator Tools"]
  },
  {
    id: "proj-web-3",
    title: "Aura Motion Studio Showcase",
    category: "Web Development",
    primaryCategory: "Web Development",
    description: "Modern production agency web platform featuring inertia smooth scrolling, dynamic cursor magnetic states, and high-performance video preloading.",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80",
    tools: ["React", "Three.js", "Tailwind CSS", "Vite"],
    client: "Creative Motion Agency",
    year: "2025",
    tags: ["Interactive", "Three.js", "Showcase", "Performance"]
  }
];

// Categories for filtering
export const PORTFOLIO_CATEGORIES = [
  "All Projects",
  "Cinematic Reels",
  "Promotional Videos",
  "Wedding Films",
  "Motion Graphics",
  "Social Media Videos",
  "After Effects Projects",
  "Web Development"
] as const;

// 4 Primary Core Services (90% Video/Motion) + 1 Secondary Web Development (10%)
export const SERVICES: Service[] = [
  {
    id: "video-editing",
    title: "Video Editing",
    subtitle: "Narrative & Commercial Post-Production",
    description: "Surgical pacing, continuity editing, multi-cam synchronization, and high-impact storytelling for commercials, YouTube creators, and documentaries.",
    iconName: "Film",
    focus: "primary",
    badge: "CORE MASTERY",
    deliverablesSummary: [
      "Commercials & Brand Stories",
      "YouTube Long-form Content",
      "Multi-camera Dialogue Sync",
      "Dynamic Sound Design & SFX",
      "Color Correction & Look Grading"
    ],
    packages: [
      {
        name: "Starter Cut",
        tagline: "Essential polished edit for creators & businesses",
        turnaround: "48-72 Hours",
        revisions: "2 Rounds Included",
        deliverables: [
          "Footage assembly & clean pacing",
          "Color balance & neutral grade",
          "Audio leveling & noise removal",
          "1080p / 4K master export",
          "Licensed background music sync"
        ]
      },
      {
        name: "Creator Growth",
        tagline: "High-retention edit with sound design & visual hooks",
        turnaround: "36-48 Hours",
        revisions: "3 Rounds Included",
        recommended: true,
        deliverables: [
          "Advanced pacing & retention cuts",
          "Custom sound effects & risers",
          "Kinetic animated title overlays",
          "Thumbnail concept & framing",
          "4K 60FPS export + social cutdowns"
        ]
      },
      {
        name: "Cinematic Master",
        tagline: "High-end commercial & documentary full production",
        turnaround: "3-5 Business Days",
        revisions: "Unlimited Revisions",
        deliverables: [
          "Full DaVinci color grading pass",
          "Bespoke multi-track sound mix",
          "Multi-cam angle switching",
          "Director's cut + teaser cuts",
          "Raw project files delivery"
        ]
      }
    ]
  },
  {
    id: "cinematic-reels",
    title: "Cinematic Reels & Shorts",
    subtitle: "High-Retention Vertical 9:16 Visuals",
    description: "Viral hooks, aggressive speed ramping, kinetic captions, and micro-storytelling engineered for maximum watch-time on Instagram, TikTok, and YouTube Shorts.",
    iconName: "Smartphone",
    focus: "primary",
    badge: "VIRAL RETENTION",
    deliverablesSummary: [
      "Instant 2-Second Hook Strategy",
      "Speed Ramping & Velocity Curves",
      "Dynamic Word-by-Word Captions",
      "Impact Bass Audio Drops",
      "Trending Format Adaptation"
    ],
    packages: [
      {
        name: "Single Viral Cut",
        tagline: "Single high-impact 9:16 reel",
        turnaround: "24-36 Hours",
        revisions: "2 Rounds Included",
        deliverables: [
          "1x High-retention vertical reel",
          "Auto-synced kinetic subtitles",
          "Sound effects & audio hype",
          "Cover frame selection"
        ]
      },
      {
        name: "Pro Creator Pack",
        tagline: "Weekly content momentum bundle (5 Reels)",
        turnaround: "3-4 Days Total",
        revisions: "3 Rounds Included",
        recommended: true,
        deliverables: [
          "5x High-retention reels",
          "Custom font & brand color styling",
          "Sound design & transition wipes",
          "Optimized for Instagram & TikTok"
        ]
      },
      {
        name: "Monthly Viral Retainer",
        tagline: "Complete month of high-yield content (15 Reels)",
        turnaround: "24h Priority Turnaround",
        revisions: "Unlimited Revisions",
        deliverables: [
          "15x High-yield short-form videos",
          "Content strategy & hook consulting",
          "Dedicated Slack / WhatsApp channel",
          "Full raw asset management"
        ]
      }
    ]
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics & VFX",
    subtitle: "Kinetic Typography, 3D Assets & Titles",
    description: "Dynamic titles, animated logo stings, UI product mockups, broadcast lower thirds, and futuristic VFX elements that elevate visual prestige.",
    iconName: "Sparkles",
    focus: "primary",
    badge: "PREMIUM CRAFT",
    deliverablesSummary: [
      "2D & 3D Title Sequences",
      "Fluid Logo Reveals & Stings",
      "Kinetic Typography Explanations",
      "HUD & Holographic Interfaces",
      "Clean Alpha Channel Exports"
    ],
    packages: [
      {
        name: "Logo & Brand Sting",
        tagline: "Iconic animated reveal for your brand identity",
        turnaround: "48 Hours",
        revisions: "2 Rounds Included",
        deliverables: [
          "Custom 2D/3D logo animation",
          "Sound effect sting layering",
          "Transparent alpha video files",
          "4K 60FPS master file"
        ]
      },
      {
        name: "Motion Pack",
        tagline: "Complete stream or video broadcast motion identity",
        turnaround: "3-5 Days",
        revisions: "3 Rounds Included",
        recommended: true,
        deliverables: [
          "Animated intro + outro bumper",
          "3x Custom lower third titles",
          "2x Seamless transition stingers",
          "Motion design guideline sheet"
        ]
      },
      {
        name: "Kinetic Explainer & 3D",
        tagline: "Complex product or conceptual visualization",
        turnaround: "5-7 Business Days",
        revisions: "Unlimited Revisions",
        deliverables: [
          "Up to 60-second animated story",
          "3D product card / device physics",
          "Voiceover audio synchronization",
          "Complete source project files"
        ]
      }
    ]
  },
  {
    id: "promotional-videos",
    title: "Promotional & Wedding Films",
    subtitle: "High-End Commercials & Emotional Stories",
    description: "Timeless wedding cinema with emotional pacing and lavish color science, alongside high-converting brand promo commercials and event highlights.",
    iconName: "Camera",
    focus: "primary",
    badge: "CINEMATIC EMOTION",
    deliverablesSummary: [
      "Cinematic Wedding Film Trailers",
      "Full Ceremony & Sangeet Highlights",
      "Brand & Product Commercials",
      "Emotional Golden Hour Grading",
      "Pristine Speech & Vows Mastering"
    ],
    packages: [
      {
        name: "Commercial Brand Spot",
        tagline: "Punchy 30-60 second brand advertisement",
        turnaround: "3-4 Days",
        revisions: "2 Rounds Included",
        deliverables: [
          "30s & 60s broadcast cuts",
          "High-impact music licensing sync",
          "Commercial color treatment",
          "Vertical 9:16 + 16:9 deliverables"
        ]
      },
      {
        name: "Wedding Highlights Trailer",
        tagline: "3-5 min emotional cinematic wedding film",
        turnaround: "5-7 Days",
        revisions: "3 Rounds Included",
        recommended: true,
        deliverables: [
          "3-5 minute narrative master film",
          "60s teaser reel for Instagram",
          "Vows & ambient audio soundscape",
          "Filmic warm color grade"
        ]
      },
      {
        name: "Full Wedding Production",
        tagline: "Complete multi-ceremony heirloom documentary",
        turnaround: "10-14 Business Days",
        revisions: "Unlimited Revisions",
        deliverables: [
          "15-20 min documentary feature",
          "Separate full ceremony speeches",
          "Drone & multi-angle integration",
          "Master 4K presentation drive export"
        ]
      }
    ]
  },
  // 10% Focus Web Development Bar
  {
    id: "web-development",
    title: "Web Development",
    subtitle: "High-Craft Spatial Web & Creator Portfolios (10% Focus)",
    description: "Modern responsive web applications, creator portfolios, and client portals built with React, Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    iconName: "Code2",
    focus: "secondary",
    badge: "10% SECONDARY",
    deliverablesSummary: [
      "Custom Spatial Liquid Glass UI",
      "Production Next.js / React Apps",
      "Mobile & iOS Safe-Area Ergonomics",
      "Video Player & CMS Integrations",
      "Blazing Fast SEO & Performance"
    ],
    packages: [
      {
        name: "Creator Portfolio Landing",
        tagline: "Bespoke high-craft responsive web presence",
        turnaround: "4-6 Business Days",
        revisions: "3 Rounds Included",
        deliverables: [
          "Spatial Liquid Glass UI design",
          "Responsive mobile/tablet/desktop",
          "Interactive video portfolio showcase",
          "Contact form & social integrations",
          "Netlify / Vercel deployment"
        ]
      },
      {
        name: "Custom Full-Stack Web App",
        tagline: "Dynamic web application with database & client features",
        turnaround: "10-14 Business Days",
        revisions: "Unlimited Revisions",
        deliverables: [
          "Next.js / Node / Database architecture",
          "Client proofing & video approval flow",
          "Admin dashboard & media management",
          "Authentication & security setup"
        ]
      }
    ]
  }
];

// Software Skills & Stack
export const SOFTWARE_STACK: SoftwareSkill[] = [
  {
    name: "Adobe Premiere Pro",
    level: 95,
    category: "Video",
    description: "Primary non-linear editing suite for pacing, dialogue, continuity cuts, and multi-track timelines.",
    iconName: "Film"
  },
  {
    name: "Adobe After Effects",
    level: 90,
    category: "Motion",
    description: "Motion graphics, particle systems, 3D titles, tracking, rotoscoping, and visual effects.",
    iconName: "Sparkles"
  },
  {
    name: "DaVinci Resolve Studio",
    level: 88,
    category: "Color",
    description: "Cinematic color grading, ACES color management, film stock emulation, and Fairlight audio cleanup.",
    iconName: "Palette"
  },
  {
    name: "CapCut Pro",
    level: 92,
    category: "Video",
    description: "Rapid vertical video editing, trending audio synchronization, and high-retention social content.",
    iconName: "Smartphone"
  },
  {
    name: "Adobe Photoshop",
    level: 85,
    category: "Graphics",
    description: "Asset preparation, texture mapping, high-CTR YouTube thumbnails, and visual layout comps.",
    iconName: "Image"
  },
  {
    name: "VS Code & Web Stack",
    level: 80,
    category: "Code",
    description: "React, TypeScript, Tailwind CSS, Next.js, and Framer Motion for modern creator web presence.",
    iconName: "Code"
  }
];

// Real Testimonials
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Alex Rivera",
    role: "YouTube Creator (500K+ Subs)",
    company: "Rivera Tech",
    text: "Tushar's editing style is exactly what my channel needed. The transitions are fluid and the pacing is perfect. He truly understands storytelling through visuals and retention curves.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Sarah Chen",
    role: "Marketing Director",
    company: "Lumina Global",
    text: "Exceptional color grading! He took our product launch video from standard to premium. Professional, fast, and very responsive to feedback. Our conversion numbers spiked immediately.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Marcus Storm",
    role: "Music Producer & DJ",
    company: "Velocity Records",
    text: "The motion graphics he added to our music video were mind-blowing. He has a unique eye for detail that you don't find easily. Every bass hit was matched frame by frame.",
    rating: 5
  },
  {
    id: "test-4",
    name: "Pooja & Rohan Sharma",
    role: "Wedding Clients",
    company: "Goa Destination Ceremony",
    text: "Tushar delivered our wedding trailer in record time and captured every intimate, emotional moment so beautifully. Watching it brought tears to our families' eyes. An absolute artist!",
    rating: 5
  }
];
