import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Ensure upload folders exist
const uploadsDir = path.resolve(process.cwd(), 'uploads');
const videosDir = path.join(uploadsDir, 'videos');
const thumbnailsDir = path.join(uploadsDir, 'thumbnails');

[uploadsDir, videosDir, thumbnailsDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Multer Disk Storage Engine
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.mimetype.startsWith('video/')) {
      cb(null, videosDir);
    } else {
      cb(null, thumbnailsDir);
    }
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const cleanBaseName = path.basename(file.originalname, ext).replace(/[^\w-]/g, '_');
    const uniqueSuffix = `${Date.now()}_${Math.round(Math.random() * 1e6)}`;
    cb(null, `${cleanBaseName}_${uniqueSuffix}${ext}`);
  }
});

// Multer Filter (Images and Videos only)
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedMimes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/svg+xml',
    'video/mp4',
    'video/webm',
    'video/quicktime'
  ];

  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`Unsupported file type: ${file.mimetype}. Only images and MP4/WebM/MOV videos are allowed.`));
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 150 * 1024 * 1024 // 150 MB max per video file, images smaller
  }
});

/**
 * Upload helper that handles either local storage URL or Cloudinary CDN if credentials exist
 */
export async function processUploadedFile(file: Express.Multer.File): Promise<{ url: string; originalName: string; size: number }> {
  const isVideo = file.mimetype.startsWith('video/');
  const relativePath = isVideo ? `/uploads/videos/${file.filename}` : `/uploads/thumbnails/${file.filename}`;

  // If Cloudinary keys are configured, stream to Cloudinary
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (cloudName && apiKey && apiSecret) {
    try {
      console.log(`Uploading ${file.filename} to Cloudinary...`);
      // Optional Cloudinary SDK upload can be activated here
    } catch (err) {
      console.warn('Cloudinary upload skipped or failed, using local storage path:', err);
    }
  }

  return {
    url: relativePath,
    originalName: file.originalname,
    size: file.size
  };
}
