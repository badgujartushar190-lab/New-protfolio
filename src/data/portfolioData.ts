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
    { label: "Years Experience", value: "2+", description: "Crafting visual stories" },
    { label: "Projects Completed", value: "70", description: "Commercials, reels & films" },
    { label: "Happy Clients", value: "25+", description: "Creators, agencies & brands" },
    { label: "Industry Awards", value: "10", description: "Editing & motion honors" },
  ]
};

// Video embed helper
export const getDriveEmbedUrl = (fileId: string) => `https://drive.google.com/file/d/${fileId}/preview`;

// Structured Portfolio Projects (Dynamic - Populated via Google Drive & Admin Panel)
export const PORTFOLIO_PROJECTS: Project[] = [
  {
    "id": "gdrive-16ZwO9quF3A8dtVZ9qPHmph9qj9dYpjXf",
    "fileId": "16ZwO9quF3A8dtVZ9qPHmph9qj9dYpjXf",
    "fileIds": [
      "16ZwO9quF3A8dtVZ9qPHmph9qj9dYpjXf"
    ],
    "title": "Event Shoot Reel — Master Cut 01",
    "category": "Wedding & Event Films",
    "primaryCategory": "Wedding & Event Films",
    "description": "Emotional narrative cinema and celebratory highlights for Event Shoot Reel — Master Cut 01. Graded and timed with surgical pacing.",
    "thumbnail": "https://lh3.googleusercontent.com/d/16ZwO9quF3A8dtVZ9qPHmph9qj9dYpjXf=w1280",
    "videoUrl": "https://drive.google.com/file/d/16ZwO9quF3A8dtVZ9qPHmph9qj9dYpjXf/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Sony FX3"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Wedding Film",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1uci921vooRWy1x7sc59BQ_I6SrDpD3xQ",
    "fileId": "1uci921vooRWy1x7sc59BQ_I6SrDpD3xQ",
    "fileIds": [
      "1uci921vooRWy1x7sc59BQ_I6SrDpD3xQ"
    ],
    "title": "Event Shoot Reel — Master Cut 02",
    "category": "Wedding & Event Films",
    "primaryCategory": "Wedding & Event Films",
    "description": "Emotional narrative cinema and celebratory highlights for Event Shoot Reel — Master Cut 02. Graded and timed with surgical pacing.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1uci921vooRWy1x7sc59BQ_I6SrDpD3xQ=w1280",
    "videoUrl": "https://drive.google.com/file/d/1uci921vooRWy1x7sc59BQ_I6SrDpD3xQ/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Sony FX3"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Wedding Film",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-15JWBeVLVfcJvCfnlXUc9qntUAxBB7eHT",
    "fileId": "15JWBeVLVfcJvCfnlXUc9qntUAxBB7eHT",
    "fileIds": [
      "15JWBeVLVfcJvCfnlXUc9qntUAxBB7eHT"
    ],
    "title": "Sai & Tushar Wedding Film — Part 03",
    "category": "Wedding & Event Films",
    "primaryCategory": "Wedding & Event Films",
    "description": "Emotional narrative cinema and celebratory highlights for Sai & Tushar Wedding Film — Part 03. Graded and timed with surgical pacing.",
    "thumbnail": "https://lh3.googleusercontent.com/d/15JWBeVLVfcJvCfnlXUc9qntUAxBB7eHT=w1280",
    "videoUrl": "https://drive.google.com/file/d/15JWBeVLVfcJvCfnlXUc9qntUAxBB7eHT/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Sony FX3"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Wedding Film",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1CaNPaKuFTWAn7th55gHSUs-qhom4DbcZ",
    "fileId": "1CaNPaKuFTWAn7th55gHSUs-qhom4DbcZ",
    "fileIds": [
      "1CaNPaKuFTWAn7th55gHSUs-qhom4DbcZ"
    ],
    "title": "Sai & Tushar Wedding Film — Part 04",
    "category": "Wedding & Event Films",
    "primaryCategory": "Wedding & Event Films",
    "description": "Emotional narrative cinema and celebratory highlights for Sai & Tushar Wedding Film — Part 04. Graded and timed with surgical pacing.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1CaNPaKuFTWAn7th55gHSUs-qhom4DbcZ=w1280",
    "videoUrl": "https://drive.google.com/file/d/1CaNPaKuFTWAn7th55gHSUs-qhom4DbcZ/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Sony FX3"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Wedding Film",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1ognVG7pbeFWierDr794RMdmMeFj_S3V2",
    "fileId": "1ognVG7pbeFWierDr794RMdmMeFj_S3V2",
    "fileIds": [
      "1ognVG7pbeFWierDr794RMdmMeFj_S3V2"
    ],
    "title": "Sai & Tushar Wedding Film — Part 05",
    "category": "Wedding & Event Films",
    "primaryCategory": "Wedding & Event Films",
    "description": "Emotional narrative cinema and celebratory highlights for Sai & Tushar Wedding Film — Part 05. Graded and timed with surgical pacing.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1ognVG7pbeFWierDr794RMdmMeFj_S3V2=w1280",
    "videoUrl": "https://drive.google.com/file/d/1ognVG7pbeFWierDr794RMdmMeFj_S3V2/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Sony FX3"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Wedding Film",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1uvfNNTuXMvRSFtfg9lYzoeNs3x5OjEIV",
    "fileId": "1uvfNNTuXMvRSFtfg9lYzoeNs3x5OjEIV",
    "fileIds": [
      "1uvfNNTuXMvRSFtfg9lYzoeNs3x5OjEIV"
    ],
    "title": "The Grand Beginning — Cinematic Teaser",
    "category": "Wedding & Event Films",
    "primaryCategory": "Wedding & Event Films",
    "description": "Emotional narrative cinema and celebratory highlights for The Grand Beginning — Cinematic Teaser. Graded and timed with surgical pacing.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1uvfNNTuXMvRSFtfg9lYzoeNs3x5OjEIV=w1280",
    "videoUrl": "https://drive.google.com/file/d/1uvfNNTuXMvRSFtfg9lYzoeNs3x5OjEIV/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Sony FX3"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Wedding Film",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1lJDzkxB54dpoZneoNFEOaeRK55HsNblY",
    "fileId": "1lJDzkxB54dpoZneoNFEOaeRK55HsNblY",
    "fileIds": [
      "1lJDzkxB54dpoZneoNFEOaeRK55HsNblY"
    ],
    "title": "Sai & Tushar Wedding Film — Part 07",
    "category": "Wedding & Event Films",
    "primaryCategory": "Wedding & Event Films",
    "description": "Emotional narrative cinema and celebratory highlights for Sai & Tushar Wedding Film — Part 07. Graded and timed with surgical pacing.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1lJDzkxB54dpoZneoNFEOaeRK55HsNblY=w1280",
    "videoUrl": "https://drive.google.com/file/d/1lJDzkxB54dpoZneoNFEOaeRK55HsNblY/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Sony FX3"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Wedding Film",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1DHPbybx2IAW-PYmlz-B1ycogXXBbbkU8",
    "fileId": "1DHPbybx2IAW-PYmlz-B1ycogXXBbbkU8",
    "fileIds": [
      "1DHPbybx2IAW-PYmlz-B1ycogXXBbbkU8"
    ],
    "title": "Sai & Tushar Wedding Film — Part 08",
    "category": "Wedding & Event Films",
    "primaryCategory": "Wedding & Event Films",
    "description": "Emotional narrative cinema and celebratory highlights for Sai & Tushar Wedding Film — Part 08. Graded and timed with surgical pacing.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1DHPbybx2IAW-PYmlz-B1ycogXXBbbkU8=w1280",
    "videoUrl": "https://drive.google.com/file/d/1DHPbybx2IAW-PYmlz-B1ycogXXBbbkU8/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Sony FX3"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Wedding Film",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1bs3WVk4oqHg7_9eIXkBKxoQeFnNsxp-p",
    "fileId": "1bs3WVk4oqHg7_9eIXkBKxoQeFnNsxp-p",
    "fileIds": [
      "1bs3WVk4oqHg7_9eIXkBKxoQeFnNsxp-p"
    ],
    "title": "Sai & Tushar Wedding Film — Part 09",
    "category": "Wedding & Event Films",
    "primaryCategory": "Wedding & Event Films",
    "description": "Emotional narrative cinema and celebratory highlights for Sai & Tushar Wedding Film — Part 09. Graded and timed with surgical pacing.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1bs3WVk4oqHg7_9eIXkBKxoQeFnNsxp-p=w1280",
    "videoUrl": "https://drive.google.com/file/d/1bs3WVk4oqHg7_9eIXkBKxoQeFnNsxp-p/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Sony FX3"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Wedding Film",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1RFDyllcMzXyPAYRbj4b6mIPHnkxb34el",
    "fileId": "1RFDyllcMzXyPAYRbj4b6mIPHnkxb34el",
    "fileIds": [
      "1RFDyllcMzXyPAYRbj4b6mIPHnkxb34el"
    ],
    "title": "Video 20260308 123046 Edit",
    "category": "Wedding & Event Films",
    "primaryCategory": "Wedding & Event Films",
    "description": "Emotional narrative cinema and celebratory highlights for Video 20260308 123046 Edit. Graded and timed with surgical pacing.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1RFDyllcMzXyPAYRbj4b6mIPHnkxb34el=w1280",
    "videoUrl": "https://drive.google.com/file/d/1RFDyllcMzXyPAYRbj4b6mIPHnkxb34el/view",
    "duration": "1:00",
    "aspectRatio": "16:9",
    "tools": [
      "DaVinci Resolve",
      "Premiere Pro",
      "Sony FX3"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "4K UHD",
    "tags": [
      "Wedding Film",
      "16:9 Master",
      "4K 60FPS"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1MDAn0Vs0mIPiXX4YuUT0NO04luSBgO5a",
    "fileId": "1MDAn0Vs0mIPiXX4YuUT0NO04luSBgO5a",
    "fileIds": [
      "1MDAn0Vs0mIPiXX4YuUT0NO04luSBgO5a"
    ],
    "title": "Newborn & Baby Celebration Film",
    "category": "Delivery & Celebration Videos",
    "primaryCategory": "Delivery & Celebration Videos",
    "description": "Milestone delivery and heartfelt celebration cut for Newborn & Baby Celebration Film. Dynamic pacing, seamless cuts, and vivid color styling.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1MDAn0Vs0mIPiXX4YuUT0NO04luSBgO5a=w1280",
    "videoUrl": "https://drive.google.com/file/d/1MDAn0Vs0mIPiXX4YuUT0NO04luSBgO5a/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "Sony A7S III"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Celebration Reel",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1LUInoMF_9pSXxHpomLIToGR6N4_vGOkw",
    "fileId": "1LUInoMF_9pSXxHpomLIToGR6N4_vGOkw",
    "fileIds": [
      "1LUInoMF_9pSXxHpomLIToGR6N4_vGOkw"
    ],
    "title": "Milestone Birthday Celebration Reel",
    "category": "Delivery & Celebration Videos",
    "primaryCategory": "Delivery & Celebration Videos",
    "description": "Milestone delivery and heartfelt celebration cut for Milestone Birthday Celebration Reel. Dynamic pacing, seamless cuts, and vivid color styling.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1LUInoMF_9pSXxHpomLIToGR6N4_vGOkw=w1280",
    "videoUrl": "https://drive.google.com/file/d/1LUInoMF_9pSXxHpomLIToGR6N4_vGOkw/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "Sony A7S III"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Celebration Reel",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1Dg0Ue1DbDjz7XxBTl6-GbXlZ0UnOX3ue",
    "fileId": "1Dg0Ue1DbDjz7XxBTl6-GbXlZ0UnOX3ue",
    "fileIds": [
      "1Dg0Ue1DbDjz7XxBTl6-GbXlZ0UnOX3ue"
    ],
    "title": "Luxury Vehicle Delivery — Cinematic Cut 03",
    "category": "Delivery & Celebration Videos",
    "primaryCategory": "Delivery & Celebration Videos",
    "description": "Milestone delivery and heartfelt celebration cut for Luxury Vehicle Delivery — Cinematic Cut 03. Dynamic pacing, seamless cuts, and vivid color styling.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1Dg0Ue1DbDjz7XxBTl6-GbXlZ0UnOX3ue=w1280",
    "videoUrl": "https://drive.google.com/file/d/1Dg0Ue1DbDjz7XxBTl6-GbXlZ0UnOX3ue/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "Sony A7S III"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Celebration Reel",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-13XCLomEchMy73s9Lz7SQp1hwYpbKPyh9",
    "fileId": "13XCLomEchMy73s9Lz7SQp1hwYpbKPyh9",
    "fileIds": [
      "13XCLomEchMy73s9Lz7SQp1hwYpbKPyh9"
    ],
    "title": "Luxury Vehicle Delivery — Cinematic Cut 04",
    "category": "Delivery & Celebration Videos",
    "primaryCategory": "Delivery & Celebration Videos",
    "description": "Milestone delivery and heartfelt celebration cut for Luxury Vehicle Delivery — Cinematic Cut 04. Dynamic pacing, seamless cuts, and vivid color styling.",
    "thumbnail": "https://lh3.googleusercontent.com/d/13XCLomEchMy73s9Lz7SQp1hwYpbKPyh9=w1280",
    "videoUrl": "https://drive.google.com/file/d/13XCLomEchMy73s9Lz7SQp1hwYpbKPyh9/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "Sony A7S III"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Celebration Reel",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1V8KdNyQqa4FgwSlzObdB-xzZSdlsyf3I",
    "fileId": "1V8KdNyQqa4FgwSlzObdB-xzZSdlsyf3I",
    "fileIds": [
      "1V8KdNyQqa4FgwSlzObdB-xzZSdlsyf3I"
    ],
    "title": "Automobile Delivery Showcase (Cinematic Wide)",
    "category": "Delivery & Celebration Videos",
    "primaryCategory": "Delivery & Celebration Videos",
    "description": "Milestone delivery and heartfelt celebration cut for Automobile Delivery Showcase (Cinematic Wide). Dynamic pacing, seamless cuts, and vivid color styling.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1V8KdNyQqa4FgwSlzObdB-xzZSdlsyf3I=w1280",
    "videoUrl": "https://drive.google.com/file/d/1V8KdNyQqa4FgwSlzObdB-xzZSdlsyf3I/view",
    "duration": "1:00",
    "aspectRatio": "16:9",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "Sony A7S III"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Celebration Reel",
      "16:9 Master",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1JGkQ1dDj3KPzbmkEySVsulBu5hrGGjai",
    "fileId": "1JGkQ1dDj3KPzbmkEySVsulBu5hrGGjai",
    "fileIds": [
      "1JGkQ1dDj3KPzbmkEySVsulBu5hrGGjai"
    ],
    "title": "Anniversary & Couple Wishes Celebration",
    "category": "Delivery & Celebration Videos",
    "primaryCategory": "Delivery & Celebration Videos",
    "description": "Milestone delivery and heartfelt celebration cut for Anniversary & Couple Wishes Celebration. Dynamic pacing, seamless cuts, and vivid color styling.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1JGkQ1dDj3KPzbmkEySVsulBu5hrGGjai=w1280",
    "videoUrl": "https://drive.google.com/file/d/1JGkQ1dDj3KPzbmkEySVsulBu5hrGGjai/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "Sony A7S III"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Celebration Reel",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1Ae3fG9qAnMxqZt4o7Iy_5ldWD8QpgxuJ",
    "fileId": "1Ae3fG9qAnMxqZt4o7Iy_5ldWD8QpgxuJ",
    "fileIds": [
      "1Ae3fG9qAnMxqZt4o7Iy_5ldWD8QpgxuJ"
    ],
    "title": "VID 20260204 094428 208",
    "category": "Delivery & Celebration Videos",
    "primaryCategory": "Delivery & Celebration Videos",
    "description": "Milestone delivery and heartfelt celebration cut for VID 20260204 094428 208. Dynamic pacing, seamless cuts, and vivid color styling.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1Ae3fG9qAnMxqZt4o7Iy_5ldWD8QpgxuJ=w1280",
    "videoUrl": "https://drive.google.com/file/d/1Ae3fG9qAnMxqZt4o7Iy_5ldWD8QpgxuJ/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "Sony A7S III"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Celebration Reel",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1Xneaas4g10V6kMBXBIIdOc6Iko07rnyJ",
    "fileId": "1Xneaas4g10V6kMBXBIIdOc6Iko07rnyJ",
    "fileIds": [
      "1Xneaas4g10V6kMBXBIIdOc6Iko07rnyJ"
    ],
    "title": "Viral Aesthetic Reel — Kinetic Flow & Match Cuts",
    "category": "Instagram Reels & Shorts",
    "primaryCategory": "Instagram Reels & Shorts",
    "description": "High-retention vertical short for Viral Aesthetic Reel — Kinetic Flow & Match Cuts. Engineered with instant 3-second hook rate, velocity curves, and sound design.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1Xneaas4g10V6kMBXBIIdOc6Iko07rnyJ=w1280",
    "videoUrl": "https://drive.google.com/file/d/1Xneaas4g10V6kMBXBIIdOc6Iko07rnyJ/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "After Effects",
      "Premiere Pro",
      "CapCut Pro"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Viral Short",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1H_g_vdWbvauM1Bhr_51R6n4CBqVDBl3H",
    "fileId": "1H_g_vdWbvauM1Bhr_51R6n4CBqVDBl3H",
    "fileIds": [
      "1H_g_vdWbvauM1Bhr_51R6n4CBqVDBl3H"
    ],
    "title": "Cinematic Travel Reel — Wanderlust Cut 01",
    "category": "Instagram Reels & Shorts",
    "primaryCategory": "Instagram Reels & Shorts",
    "description": "High-retention vertical short for Cinematic Travel Reel — Wanderlust Cut 01. Engineered with instant 3-second hook rate, velocity curves, and sound design.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1H_g_vdWbvauM1Bhr_51R6n4CBqVDBl3H=w1280",
    "videoUrl": "https://drive.google.com/file/d/1H_g_vdWbvauM1Bhr_51R6n4CBqVDBl3H/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "After Effects",
      "Premiere Pro",
      "CapCut Pro"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Viral Short",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1tuYSZNdlNiNWl37c1viFvjDYfeh730DS",
    "fileId": "1tuYSZNdlNiNWl37c1viFvjDYfeh730DS",
    "fileIds": [
      "1tuYSZNdlNiNWl37c1viFvjDYfeh730DS"
    ],
    "title": "Cinematic Travel Odyssey — Widescreen Master (2:1)",
    "category": "Instagram Reels & Shorts",
    "primaryCategory": "Instagram Reels & Shorts",
    "description": "High-retention vertical short for Cinematic Travel Odyssey — Widescreen Master (2:1). Engineered with instant 3-second hook rate, velocity curves, and sound design.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1tuYSZNdlNiNWl37c1viFvjDYfeh730DS=w1280",
    "videoUrl": "https://drive.google.com/file/d/1tuYSZNdlNiNWl37c1viFvjDYfeh730DS/view",
    "duration": "1:00",
    "aspectRatio": "2:1",
    "tools": [
      "After Effects",
      "Premiere Pro",
      "CapCut Pro"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "4K UHD",
    "tags": [
      "Viral Short",
      "16:9 Master",
      "4K 60FPS"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1e68zTtYzuXtCBoVD6_KWwIJByH7SfCsy",
    "fileId": "1e68zTtYzuXtCBoVD6_KWwIJByH7SfCsy",
    "fileIds": [
      "1e68zTtYzuXtCBoVD6_KWwIJByH7SfCsy"
    ],
    "title": "Cinematic Travel Reel — Flow & Atmosphere Cut 02",
    "category": "Instagram Reels & Shorts",
    "primaryCategory": "Instagram Reels & Shorts",
    "description": "High-retention vertical short for Cinematic Travel Reel — Flow & Atmosphere Cut 02. Engineered with instant 3-second hook rate, velocity curves, and sound design.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1e68zTtYzuXtCBoVD6_KWwIJByH7SfCsy=w1280",
    "videoUrl": "https://drive.google.com/file/d/1e68zTtYzuXtCBoVD6_KWwIJByH7SfCsy/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "After Effects",
      "Premiere Pro",
      "CapCut Pro"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "Viral Short",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1qbY7etnac0FYsen_JRpall88TLJ2O7FQ",
    "fileId": "1qbY7etnac0FYsen_JRpall88TLJ2O7FQ",
    "fileIds": [
      "1qbY7etnac0FYsen_JRpall88TLJ2O7FQ"
    ],
    "title": "High-Energy Lifestyle Reel — Motion SFX Master",
    "category": "Instagram Reels & Shorts",
    "primaryCategory": "Instagram Reels & Shorts",
    "description": "High-retention vertical short for High-Energy Lifestyle Reel — Motion SFX Master. Engineered with instant 3-second hook rate, velocity curves, and sound design.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1qbY7etnac0FYsen_JRpall88TLJ2O7FQ=w1280",
    "videoUrl": "https://drive.google.com/file/d/1qbY7etnac0FYsen_JRpall88TLJ2O7FQ/view",
    "duration": "1:00",
    "aspectRatio": "16:9",
    "tools": [
      "After Effects",
      "Premiere Pro",
      "CapCut Pro"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "4K UHD",
    "tags": [
      "Viral Short",
      "16:9 Master",
      "4K 60FPS"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1CGIpTgKU4i2vjfKjDdirFR4IFjn7hSAw",
    "fileId": "1CGIpTgKU4i2vjfKjDdirFR4IFjn7hSAw",
    "fileIds": [
      "1CGIpTgKU4i2vjfKjDdirFR4IFjn7hSAw"
    ],
    "title": "Dr. Abdul Clinic — Brand Story & Medical UGC Ad",
    "category": "Commercial & Brand Ads (UGC)",
    "primaryCategory": "Commercial & Brand Ads (UGC)",
    "description": "High-converting UGC & brand ad for Dr. Abdul Clinic — Brand Story & Medical UGC Ad. Engineered with retention hooks, velocity pacing, sound design, and persuasive call-to-action.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1CGIpTgKU4i2vjfKjDdirFR4IFjn7hSAw=w1280",
    "videoUrl": "https://drive.google.com/file/d/1CGIpTgKU4i2vjfKjDdirFR4IFjn7hSAw/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "Photoshop"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "UGC Ad Creative",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-17MVZToPti7SEec2Zm1oYlGEHk7jXcFdj",
    "fileId": "17MVZToPti7SEec2Zm1oYlGEHk7jXcFdj",
    "fileIds": [
      "17MVZToPti7SEec2Zm1oYlGEHk7jXcFdj"
    ],
    "title": "Premium Brand Commercial — Direct Response Master 01",
    "category": "Commercial & Brand Ads (UGC)",
    "primaryCategory": "Commercial & Brand Ads (UGC)",
    "description": "High-converting UGC & brand ad for Premium Brand Commercial — Direct Response Master 01. Engineered with retention hooks, velocity pacing, sound design, and persuasive call-to-action.",
    "thumbnail": "https://lh3.googleusercontent.com/d/17MVZToPti7SEec2Zm1oYlGEHk7jXcFdj=w1280",
    "videoUrl": "https://drive.google.com/file/d/17MVZToPti7SEec2Zm1oYlGEHk7jXcFdj/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "Photoshop"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "UGC Ad Creative",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-128k2vqPaGn_NxQU_nmMZruGdS-KCMFJf",
    "fileId": "128k2vqPaGn_NxQU_nmMZruGdS-KCMFJf",
    "fileIds": [
      "128k2vqPaGn_NxQU_nmMZruGdS-KCMFJf"
    ],
    "title": "High-Conversion E-Commerce Ad — Hook & Conversion 02",
    "category": "Commercial & Brand Ads (UGC)",
    "primaryCategory": "Commercial & Brand Ads (UGC)",
    "description": "High-converting UGC & brand ad for High-Conversion E-Commerce Ad — Hook & Conversion 02. Engineered with retention hooks, velocity pacing, sound design, and persuasive call-to-action.",
    "thumbnail": "https://lh3.googleusercontent.com/d/128k2vqPaGn_NxQU_nmMZruGdS-KCMFJf=w1280",
    "videoUrl": "https://drive.google.com/file/d/128k2vqPaGn_NxQU_nmMZruGdS-KCMFJf/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "Photoshop"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "4K UHD",
    "tags": [
      "UGC Ad Creative",
      "9:16 Reel",
      "4K 60FPS"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-19VPmjmmnGhbXKIfpLPh80hvY2Y0wsQnz",
    "fileId": "19VPmjmmnGhbXKIfpLPh80hvY2Y0wsQnz",
    "fileIds": [
      "19VPmjmmnGhbXKIfpLPh80hvY2Y0wsQnz"
    ],
    "title": "Dynamic Product Showcase — UGC Kinetic Cut 03",
    "category": "Commercial & Brand Ads (UGC)",
    "primaryCategory": "Commercial & Brand Ads (UGC)",
    "description": "High-converting UGC & brand ad for Dynamic Product Showcase — UGC Kinetic Cut 03. Engineered with retention hooks, velocity pacing, sound design, and persuasive call-to-action.",
    "thumbnail": "https://lh3.googleusercontent.com/d/19VPmjmmnGhbXKIfpLPh80hvY2Y0wsQnz=w1280",
    "videoUrl": "https://drive.google.com/file/d/19VPmjmmnGhbXKIfpLPh80hvY2Y0wsQnz/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "Photoshop"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "UGC Ad Creative",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1XbfFRFewnqLYYjlvi6djx15DcOz8abiT",
    "fileId": "1XbfFRFewnqLYYjlvi6djx15DcOz8abiT",
    "fileIds": [
      "1XbfFRFewnqLYYjlvi6djx15DcOz8abiT"
    ],
    "title": "Surgical Pacing Brand Reel — Viral Hook Campaign",
    "category": "Commercial & Brand Ads (UGC)",
    "primaryCategory": "Commercial & Brand Ads (UGC)",
    "description": "High-converting UGC & brand ad for Surgical Pacing Brand Reel — Viral Hook Campaign. Engineered with retention hooks, velocity pacing, sound design, and persuasive call-to-action.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1XbfFRFewnqLYYjlvi6djx15DcOz8abiT=w1280",
    "videoUrl": "https://drive.google.com/file/d/1XbfFRFewnqLYYjlvi6djx15DcOz8abiT/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "Photoshop"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "UGC Ad Creative",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "gdrive-1tHxeOzX9sBUrJL5KlUa-Tv8lO_ygzFhH",
    "fileId": "1tHxeOzX9sBUrJL5KlUa-Tv8lO_ygzFhH",
    "fileIds": [
      "1tHxeOzX9sBUrJL5KlUa-Tv8lO_ygzFhH"
    ],
    "title": "Direct-to-Consumer UGC Ad — Lifestyle & Product Story",
    "category": "Commercial & Brand Ads (UGC)",
    "primaryCategory": "Commercial & Brand Ads (UGC)",
    "description": "High-converting UGC & brand ad for Direct-to-Consumer UGC Ad — Lifestyle & Product Story. Engineered with retention hooks, velocity pacing, sound design, and persuasive call-to-action.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1tHxeOzX9sBUrJL5KlUa-Tv8lO_ygzFhH=w1280",
    "videoUrl": "https://drive.google.com/file/d/1tHxeOzX9sBUrJL5KlUa-Tv8lO_ygzFhH/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "Photoshop"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "UGC Ad Creative",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "ai-video-neural-cinema",
    "fileIds": [
      "1GGgxMJ0DLcq-wHRG8a-_Ow6Q10OnbxKz"
    ],
    "title": "Neural Cinema — Generative AI Motion Sequence",
    "category": "AI Video Production",
    "primaryCategory": "AI Video Production",
    "description": "Futuristic generative video production with neural visual effects, AI character animation, prompt-to-motion transitions, and synthetic visual design.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1GGgxMJ0DLcq-wHRG8a-_Ow6Q10OnbxKz=w1280",
    "videoUrl": "https://drive.google.com/file/d/1GGgxMJ0DLcq-wHRG8a-_Ow6Q10OnbxKz/view?usp=drive_link",
    "duration": "0:45",
    "aspectRatio": "9:16",
    "tools": [
      "Midjourney",
      "Runway Gen-3",
      "After Effects",
      "Topaz Video AI"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "4K UHD",
    "tags": [
      "AI Video Production",
      "Generative Motion",
      "Runway Gen-3",
      "9:16 Reel",
      "4K UHD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  },
  {
    "id": "ai-video-motion-reel",
    "fileIds": [
      "1FtwUUj92ocEZygq64D_w_DE50AqfiUmh"
    ],
    "title": "AI Motion Reel — Generative Master Cut 01",
    "category": "AI Video Production",
    "primaryCategory": "AI Video Production",
    "description": "Next-generation generative AI video production featuring high-fidelity neural motion VFX, dynamic prompt transitions, and synthetic visual storytelling.",
    "thumbnail": "https://lh3.googleusercontent.com/d/1FtwUUj92ocEZygq64D_w_DE50AqfiUmh=w1280",
    "videoUrl": "https://drive.google.com/file/d/1FtwUUj92ocEZygq64D_w_DE50AqfiUmh/view",
    "duration": "0:30",
    "aspectRatio": "9:16",
    "tools": [
      "Midjourney",
      "Runway Gen-3",
      "After Effects",
      "Topaz AI"
    ],
    "featured": false,
    "fps": "60 FPS",
    "resolution": "1080p HD",
    "tags": [
      "AI Video Production",
      "Generative Motion",
      "Runway Gen-3",
      "9:16 Reel",
      "1080p HD"
    ],
    "source": "google-drive-sync",
    "storageType": "drive",
    "status": "published"
  }
];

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
    level: 80,
    category: "Video",
    description: "Primary non-linear editing suite for pacing, dialogue, continuity cuts, and multi-track timelines.",
    iconName: "Film"
  },
  {
    name: "Adobe After Effects",
    level: 85,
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
    level: 90,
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
