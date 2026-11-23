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

// Structured Portfolio Projects (Dynamic - Populated via Google Drive & Admin Panel)
export const PORTFOLIO_PROJECTS: Project[] = [];

// Dynamic Categories for filtering
export const PORTFOLIO_CATEGORIES = [
  "All Projects",
  "Wedding & Event Films",
  "Delivery & Celebration Videos",
  "Instagram Reels & Shorts",
  "Commercial & Brand Ads (UGC)",
  "Producast Video Editing",
  "AI Video Production"
] as const;

export interface CategoryShowcase {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  iconName: string;
  badge: string;
  accentColor: string;
  gradientOverlay: string;
  tools: string[];
  deliverables: string[];
}

export const CATEGORY_SHOWCASE_DATA: CategoryShowcase[] = [
  {
    name: "Wedding & Event Films",
    slug: "wedding-event-films",
    tagline: "Cinematic Wedding Trailers & Event Coverage",
    description: "Emotional storytelling, multi-camera ceremony synchronization, bespoke color grading, and intimate wedding highlight films.",
    iconName: "Heart",
    badge: "CINEMATIC LOVE",
    accentColor: "#F43F5E",
    gradientOverlay: "from-rose-500/15 via-pink-500/5 to-transparent",
    tools: ["DaVinci Resolve", "Premiere Pro", "FilmConvert"],
    deliverables: ["Full Ceremony Cut", "Cinematic Teaser", "Color Graded Master", "4K Delivery"]
  },
  {
    name: "Delivery & Celebration Videos",
    slug: "delivery-celebration-videos",
    tagline: "Milestone Deliveries & Joyous Celebrations",
    description: "Heartwarming baby reveals, luxury automobile handovers, milestone birthdays, and festive family celebration films.",
    iconName: "PartyPopper",
    badge: "CELEBRATIONS",
    accentColor: "#F59E0B",
    gradientOverlay: "from-amber-500/15 via-orange-500/5 to-transparent",
    tools: ["Premiere Pro", "After Effects", "Audition"],
    deliverables: ["Event Highlight Reel", "Surprise Reveal Cut", "Upbeat Music Sync", "Social Clips"]
  },
  {
    name: "Instagram Reels & Shorts",
    slug: "instagram-reels-shorts",
    tagline: "High-Retention 9:16 Vertical Storytelling",
    description: "Viral hooks, punchy kinetic typography, sound design match-cuts, and micro-pacing engineered for maximum algorithmic watch time.",
    iconName: "Smartphone",
    badge: "VIRAL GROWTH",
    accentColor: "#8B5CF6",
    gradientOverlay: "from-violet-500/15 via-purple-500/5 to-transparent",
    tools: ["After Effects", "Premiere Pro", "CapCut Pro"],
    deliverables: ["9:16 Vertical Video", "Kinetic Subtitles", "Sound Effects (SFX)", "Hook Variations"]
  },
  {
    name: "Commercial & Brand Ads (UGC)",
    slug: "commercial-brand-ads-ugc",
    tagline: "Conversion-Driven E-Commerce & UGC Ads",
    description: "High-CTR direct response creatives, visual product spotlights, UGC mashups, and dynamic velocity commercial campaigns.",
    iconName: "Target",
    badge: "HIGH CONVERSION",
    accentColor: "#3B82F6",
    gradientOverlay: "from-blue-500/15 via-cyan-500/5 to-transparent",
    tools: ["DaVinci Resolve", "Premiere Pro", "Photoshop"],
    deliverables: ["Ad Creative (1:1 & 9:16)", "Call-to-Action End Card", "A/B Hook Splits", "Color Correction"]
  },
  {
    name: "Producast Video Editing",
    slug: "producast-video-editing",
    tagline: "Multi-Camera Studio Podcast Production",
    description: "Seamless multi-speaker switching, studio audio mastering, noise reduction, lower thirds, and short-form viral clip extraction.",
    iconName: "Mic",
    badge: "STUDIO AUDIO & MULTI-CAM",
    accentColor: "#10B981",
    gradientOverlay: "from-emerald-500/15 via-teal-500/5 to-transparent",
    tools: ["DaVinci Resolve", "Audition", "Premiere Pro"],
    deliverables: ["Multi-Camera Episode Cut", "Podcast Clips & Reels", "Cleaned Audio Stem", "Timestamped Captions"]
  },
  {
    name: "AI Video Production",
    slug: "ai-video-production",
    tagline: "Next-Gen AI Generation & Motion VFX",
    description: "Futuristic generative video sequences, AI voice synthesis, prompt-to-motion design, and cinematic neural visual effects.",
    iconName: "Bot",
    badge: "NEXT-GEN AI",
    accentColor: "#D946EF",
    gradientOverlay: "from-fuchsia-500/15 via-violet-500/5 to-transparent",
    tools: ["Midjourney", "Runway Gen-3", "After Effects", "Topaz AI"],
    deliverables: ["Generative B-Roll", "AI Concept Teaser", "Visual Upscaling", "Custom Motion Graphics"]
  }
];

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
